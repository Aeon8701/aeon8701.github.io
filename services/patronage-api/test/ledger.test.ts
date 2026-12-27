import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { corsHeaders, isAllowedOrigin } from "../src/cors.ts";
import { handleLedgerRequest } from "../src/handler.ts";
import {
  assembleLedger,
  emptyLedger,
  toPublicOutboundWithdrawal,
  toPublicWithdrawal,
} from "../src/ledger.ts";
import {
  containsSensitiveLiteral,
  findForbiddenPublicKeys,
  sanitizeDestination,
} from "../src/privacy.ts";
import { listAll } from "../src/stripe.ts";
import type {
  PublicLedger,
  StripeBalance,
  StripeBalanceTransaction,
  StripeCharge,
  StripePayout,
} from "../src/types.ts";

const NOW = new Date("2026-12-21T18:00:00.000Z");

const emptyBalance: StripeBalance = {
  available: [{ amount: 0, currency: "usd" }],
  pending: [{ amount: 0, currency: "usd" }],
};

describe("assembleLedger", () => {
  it("returns a clean empty ledger", () => {
    const ledger = emptyLedger(NOW);
    assert.equal(ledger.grossRaised, 0);
    assert.equal(ledger.stripeFees, 0);
    assert.equal(ledger.netRaised, 0);
    assert.equal(ledger.contributionCount, 0);
    assert.equal(ledger.totalWithdrawn, 0);
    assert.deepEqual(ledger.withdrawals, []);
    assert.equal(ledger.updatedAt, NOW.toISOString());
    assert.deepEqual(findForbiddenPublicKeys(ledger), []);
  });

  it("computes gross raised from succeeded charges minus refunds", () => {
    const charges: StripeCharge[] = [
      {
        id: "ch_ok",
        amount: 1500,
        amount_captured: 1500,
        amount_refunded: 0,
        currency: "usd",
        paid: true,
        status: "succeeded",
        billing_details: { email: "donor@example.com", name: "Donor Name" },
        receipt_email: "donor@example.com",
      },
      {
        id: "ch_partial",
        amount: 2000,
        amount_captured: 2000,
        amount_refunded: 500,
        currency: "usd",
        paid: true,
        status: "succeeded",
      },
      {
        id: "ch_full_refund",
        amount: 900,
        amount_captured: 900,
        amount_refunded: 900,
        currency: "usd",
        paid: true,
        status: "succeeded",
        refunded: true,
      },
      {
        id: "ch_failed",
        amount: 4000,
        amount_refunded: 0,
        currency: "usd",
        paid: false,
        status: "failed",
      },
    ];

    const ledger = assembleLedger({
      charges,
      balanceTransactions: [
        { id: "txn_1", type: "charge", currency: "usd", fee: 74, amount: 1500, net: 1426 },
        { id: "txn_2", type: "charge", currency: "usd", fee: 88, amount: 2000, net: 1912 },
        { id: "txn_3", type: "refund", currency: "usd", fee: 0, amount: -500, net: -500 },
        { id: "txn_4", type: "stripe_fee", currency: "usd", fee: 0, amount: -5, net: -5, description: "Radar fee" },
      ],
      payouts: [],
      balance: {
        available: [{ amount: 2845, currency: "usd" }],
        pending: [{ amount: 0, currency: "usd" }],
      },
      now: NOW,
    });

    assert.equal(ledger.grossRaised, 3000);
    assert.equal(ledger.contributionCount, 2);
    assert.equal(ledger.stripeFees, 167);
    assert.equal(ledger.netRaised, 2833);
    assert.equal(ledger.balance.available, 2845);
    assert.equal(ledger.balance.pending, 0);
    assert.equal(ledger.balance.currency, "usd");
  });

  it("lists withdrawals newest first and totals paid, pending, and in-transit payouts", () => {
    const payouts: StripePayout[] = [
      {
        id: "po_old",
        amount: 1000,
        currency: "usd",
        status: "paid",
        created: 1_700_000_000,
        arrival_date: 1_700_086_400,
        description: "Archive storage",
        type: "bank_account",
        destination: {
          object: "bank_account",
          bank_name: "Chase",
          last4: "6789",
          routing_number: "021000021",
          account_holder_name: "Richard Roberson",
          fingerprint: "abc123fingerprint",
        },
      },
      {
        id: "po_new",
        amount: 2500,
        currency: "usd",
        status: "in_transit",
        created: 1_710_000_000,
        arrival_date: 1_710_086_400,
        metadata: { purpose: "Research materials", category: "research" },
        type: "bank_account",
        destination: "ba_secret_should_not_leak",
      },
      {
        id: "po_failed",
        amount: 800,
        currency: "usd",
        status: "failed",
        created: 1_720_000_000,
        type: "bank_account",
      },
      {
        id: "po_pending",
        amount: 400,
        currency: "usd",
        status: "pending",
        created: 1_705_000_000,
        metadata: { purpose: "Contact donor@example.com about hosting" },
        type: "bank_account",
        destination: {
          object: "bank_account",
          bank_name: "Chase",
          last4: "6789",
        },
      },
    ];

    const ledger = assembleLedger({
      charges: [],
      balanceTransactions: [],
      payouts,
      balance: emptyBalance,
      now: NOW,
    });

    assert.equal(ledger.totalWithdrawn, 3900);
    assert.deepEqual(
      ledger.withdrawals.map((entry) => entry.id),
      ["po_new", "po_pending", "po_old"],
    );
    assert.equal(ledger.withdrawals[0]?.destination, "Bank account");
    assert.equal(ledger.withdrawals[0]?.purpose, "Research materials");
    assert.equal(ledger.withdrawals[0]?.category, "research");
    assert.equal(ledger.withdrawals[1]?.purpose, "Contact [redacted] about hosting");
    assert.equal(ledger.withdrawals[2]?.destination, "Chase ···· 6789");
    assert.equal(ledger.withdrawals[2]?.purpose, "Archive storage");

    const serialized = JSON.stringify(ledger);
    assert.deepEqual(findForbiddenPublicKeys(ledger), []);
    assert.deepEqual(
      containsSensitiveLiteral(serialized, [
        "021000021",
        "Richard Roberson",
        "abc123fingerprint",
        "ba_secret_should_not_leak",
        "donor@example.com",
        "Donor Name",
      ]),
      [],
    );
  });

  it("excludes canceled payouts and counts outbound_payment balance transactions", () => {
    const payouts: StripePayout[] = [
      {
        id: "po_canceled",
        amount: 2842,
        currency: "usd",
        status: "canceled",
        created: 1_766_700_000,
        type: "bank_account",
        destination: {
          object: "bank_account",
          bank_name: "Chase",
          last4: "6789",
          account_holder_name: "Recipient Legal Name",
        },
      },
    ];
    const balanceTransactions: StripeBalanceTransaction[] = [
      {
        id: "txn_charge",
        type: "charge",
        currency: "usd",
        amount: 3000,
        fee: 158,
        net: 2842,
        created: 1_766_600_000,
        status: "available",
      },
      {
        id: "txn_outbound",
        type: "outbound_payment",
        currency: "usd",
        amount: -2842,
        fee: 0,
        net: -2842,
        created: 1_766_710_000,
        available_on: 1_766_710_000,
        status: "available",
        description: "LULU BOOKS PAYMENT",
        source: "obp_live_outbound",
      },
      {
        id: "txn_outbound_reversal",
        type: "outbound_payment",
        currency: "usd",
        amount: 2842,
        fee: 0,
        net: 2842,
        created: 1_766_720_000,
        status: "available",
        description: "LULU BOOKS PAYMENT reversal",
        source: "obp_reversal",
      },
      {
        id: "txn_outbound_fallback",
        type: "outbound_payment",
        currency: "usd",
        amount: -500,
        created: 1_766_500_000,
        status: "pending",
        description: "Earlier outbound payment",
        source: { id: "obp_expanded_should_not_leak", recipient_name: "Recipient Legal Name" },
      },
    ];

    const ledger = assembleLedger({
      charges: [],
      balanceTransactions,
      payouts,
      balance: emptyBalance,
      now: NOW,
    });

    assert.equal(ledger.totalWithdrawn, 3342);
    assert.deepEqual(
      ledger.withdrawals.map((entry) => entry.id),
      ["obp_live_outbound", "txn_outbound_fallback"],
    );
    assert.equal(ledger.withdrawals[0]?.amount, 2842);
    assert.equal(ledger.withdrawals[0]?.status, "posted");
    assert.equal(ledger.withdrawals[0]?.destination, "Bank account");
    assert.equal(ledger.withdrawals[0]?.purpose, "LULU BOOKS PAYMENT");
    assert.equal(ledger.withdrawals[0]?.category, null);
    assert.equal(ledger.withdrawals[0]?.createdAt, new Date(1_766_710_000 * 1000).toISOString());
    assert.equal(ledger.withdrawals[0]?.arrivalDate, new Date(1_766_710_000 * 1000).toISOString());
    assert.equal(ledger.withdrawals[1]?.status, "pending");
    assert.equal(ledger.withdrawals[1]?.destination, "Bank account");
    assert.equal(toPublicWithdrawal(payouts[0]!), null);
    assert.equal(
      toPublicOutboundWithdrawal({
        id: "txn_payout",
        type: "payout",
        amount: -2842,
        created: 1_766_710_000,
      }),
      null,
    );

    const serialized = JSON.stringify(ledger);
    assert.deepEqual(findForbiddenPublicKeys(ledger), []);
    assert.deepEqual(
      containsSensitiveLiteral(serialized, [
        "Recipient Legal Name",
        "obp_expanded_should_not_leak",
        "po_canceled",
        "obp_reversal",
      ]),
      [],
    );
  });

  it("sorts standard payouts and outbound payments newest first", () => {
    const ledger = assembleLedger({
      charges: [],
      balanceTransactions: [
        {
          id: "txn_mid",
          type: "outbound_payment",
          currency: "usd",
          amount: -700,
          created: 1_710_000_000,
          status: "available",
          source: "obp_mid",
        },
      ],
      payouts: [
        {
          id: "po_old",
          amount: 1000,
          currency: "usd",
          status: "paid",
          created: 1_700_000_000,
          type: "bank_account",
        },
        {
          id: "po_new",
          amount: 400,
          currency: "usd",
          status: "pending",
          created: 1_720_000_000,
          type: "bank_account",
        },
        {
          id: "po_canceled",
          amount: 900,
          currency: "usd",
          status: "canceled",
          created: 1_730_000_000,
          type: "bank_account",
        },
      ],
      balance: emptyBalance,
      now: NOW,
    });

    assert.equal(ledger.totalWithdrawn, 2100);
    assert.deepEqual(
      ledger.withdrawals.map((entry) => entry.id),
      ["po_new", "obp_mid", "po_old"],
    );
    assert.equal(ledger.withdrawals[1]?.destination, "Bank account");
    assert.equal(ledger.withdrawals[1]?.status, "posted");
  });
});

describe("privacy helpers", () => {
  it("never returns routing numbers, fingerprints, or raw destination ids", () => {
    assert.equal(
      sanitizeDestination({
        object: "bank_account",
        bank_name: "Chase",
        last4: "4321",
        routing_number: "111000025",
        fingerprint: "fp_live",
      }),
      "Chase ···· 4321",
    );
    assert.equal(sanitizeDestination("ba_123456789"), "Bank account");
    assert.equal(toPublicWithdrawal({ id: "ch_not_a_payout", status: "paid", created: 1 }), null);
  });
});

describe("pagination and handler", () => {
  it("follows Stripe pagination until has_more is false", async () => {
    const pages = [
      { object: "list", data: [{ id: "ch_1" }, { id: "ch_2" }], has_more: true },
      { object: "list", data: [{ id: "ch_3" }], has_more: false },
    ];
    let calls = 0;
    const fetchImpl: typeof fetch = async (input) => {
      const url = new URL(String(input));
      const page = pages[calls] ?? { object: "list", data: [], has_more: false };
      calls += 1;
      if (calls === 2) {
        assert.equal(url.searchParams.get("starting_after"), "ch_2");
      }
      return new Response(JSON.stringify(page), { status: 200 });
    };

    const items = await listAll<{ id: string }>("rk_test_dummy", "/charges", {}, fetchImpl);
    assert.deepEqual(
      items.map((item) => item.id),
      ["ch_1", "ch_2", "ch_3"],
    );
    assert.equal(calls, 2);
  });

  it("returns CORS headers for the public site and localhost", () => {
    assert.equal(isAllowedOrigin("https://aeon8701.github.io"), true);
    assert.equal(isAllowedOrigin("http://127.0.0.1:4327"), true);
    assert.equal(isAllowedOrigin("http://localhost:4327"), true);
    assert.equal(isAllowedOrigin("https://evil.example"), false);
    assert.equal(corsHeaders("https://aeon8701.github.io")["Access-Control-Allow-Origin"], "https://aeon8701.github.io");
    assert.equal(corsHeaders("https://evil.example")["Access-Control-Allow-Origin"], undefined);
  });

  it("handles unconfigured, empty, and populated mock states without leaking secrets", async () => {
    const unconfigured = await handleLedgerRequest(new Request("https://example.test/api/ledger"), {
      env: {},
    });
    assert.equal(unconfigured.status, 503);
    assert.equal(unconfigured.headers.get("Cache-Control"), "no-store");

    const fetchImpl: typeof fetch = async (input) => {
      const url = String(input);
      if (url.includes("/balance") && !url.includes("balance_transactions")) {
        return Response.json({
          available: [{ amount: 0, currency: "usd" }],
          pending: [{ amount: 0, currency: "usd" }],
        });
      }
      return Response.json({ object: "list", data: [], has_more: false });
    };

    const empty = await handleLedgerRequest(
      new Request("https://example.test/api/ledger", {
        headers: { Origin: "https://aeon8701.github.io" },
      }),
      {
        env: { STRIPE_RESTRICTED_KEY: "rk_test_dummy" },
        fetchImpl,
        now: () => NOW,
      },
    );
    assert.equal(empty.status, 200);
    assert.equal(empty.headers.get("Access-Control-Allow-Origin"), "https://aeon8701.github.io");
    assert.equal(empty.headers.get("Cache-Control"), "public, s-maxage=60, stale-while-revalidate=300");
    const emptyBody = (await empty.json()) as PublicLedger;
    assert.equal(emptyBody.contributionCount, 0);
    assert.deepEqual(emptyBody.withdrawals, []);
    assert.equal(JSON.stringify(emptyBody).includes("rk_test_dummy"), false);

    const populatedFetch: typeof fetch = async (input) => {
      const url = String(input);
      if (url.includes("/v1/balance") && !url.includes("balance_transactions")) {
        return Response.json({
          available: [{ amount: 1426, currency: "usd" }],
          pending: [{ amount: 0, currency: "usd" }],
        });
      }
      if (url.includes("/charges")) {
        return Response.json({
          object: "list",
          has_more: false,
          data: [
            {
              id: "ch_live",
              amount: 1500,
              amount_captured: 1500,
              amount_refunded: 0,
              currency: "usd",
              paid: true,
              status: "succeeded",
              receipt_email: "secret-donor@example.com",
              billing_details: {
                email: "secret-donor@example.com",
                name: "Secret Donor",
                address: { line1: "1 Hidden Street" },
              },
            },
          ],
        });
      }
      if (url.includes("/balance_transactions")) {
        return Response.json({
          object: "list",
          has_more: false,
          data: [
            { id: "txn_live", type: "charge", currency: "usd", fee: 74, amount: 1500, net: 1426 },
            {
              id: "txn_outbound_live",
              type: "outbound_payment",
              currency: "usd",
              amount: -426,
              fee: 0,
              net: -426,
              created: 1_710_000_000,
              available_on: 1_710_000_000,
              status: "available",
              description: "LULU BOOKS PAYMENT",
              source: "obp_live",
            },
          ],
        });
      }
      return Response.json({
        object: "list",
        has_more: false,
        data: [
          {
            id: "po_live",
            amount: 1000,
            currency: "usd",
            status: "paid",
            created: 1_700_000_000,
            arrival_date: 1_700_086_400,
            type: "bank_account",
            metadata: { purpose: "Publication costs", category: "publishing" },
            destination: {
              object: "bank_account",
              bank_name: "Chase",
              last4: "6789",
              routing_number: "021000021",
              account_holder_name: "Account Holder",
            },
          },
          {
            id: "po_canceled_live",
            amount: 426,
            currency: "usd",
            status: "canceled",
            created: 1_709_000_000,
            type: "bank_account",
            destination: {
              object: "bank_account",
              account_holder_name: "Account Holder",
            },
          },
        ],
      });
    };

    const populated = await handleLedgerRequest(new Request("https://example.test/api/ledger"), {
      env: { STRIPE_RESTRICTED_KEY: "rk_test_dummy" },
      fetchImpl: populatedFetch,
      now: () => NOW,
    });
    const body = (await populated.json()) as PublicLedger;
    const serialized = JSON.stringify(body);
    assert.equal(populated.status, 200);
    assert.equal(body.grossRaised, 1500);
    assert.equal(body.stripeFees, 74);
    assert.equal(body.netRaised, 1426);
    assert.equal(body.contributionCount, 1);
    assert.equal(body.totalWithdrawn, 1426);
    assert.deepEqual(
      body.withdrawals.map((entry) => entry.id),
      ["obp_live", "po_live"],
    );
    assert.equal(body.withdrawals[0]?.destination, "Bank account");
    assert.equal(body.withdrawals[0]?.status, "posted");
    assert.equal(body.withdrawals[1]?.destination, "Chase ···· 6789");
    assert.deepEqual(
      containsSensitiveLiteral(serialized, [
        "secret-donor@example.com",
        "Secret Donor",
        "1 Hidden Street",
        "021000021",
        "Account Holder",
        "rk_test_dummy",
        "po_canceled_live",
      ]),
      [],
    );
  });
});
