import { sanitizeDestination, sanitizePublicText } from "./privacy.ts";
import type {
  LedgerSources,
  PublicLedger,
  PublicWithdrawal,
  StripeBalance,
  StripeBalanceAmount,
  StripeBalanceTransaction,
  StripeCharge,
  StripePayout,
} from "./types.ts";

const DEFAULT_CURRENCY = "usd";
const WITHDRAWAL_STATUSES = new Set(["paid", "in_transit", "pending"]);
const CHARGE_FEE_TYPES = new Set([
  "charge",
  "payment",
  "refund",
  "payment_refund",
  "payment_failure_refund",
  "refund_failure",
]);
const STANDALONE_FEE_TYPES = new Set(["stripe_fee", "stripe_fx_fee", "tax_fee"]);

function asInteger(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? Math.trunc(value) : 0;
}

function currencyOf(value: unknown): string {
  return typeof value === "string" && value.trim() ? value.trim().toLowerCase() : DEFAULT_CURRENCY;
}

function unixToIso(value: unknown): string | null {
  const seconds = asInteger(value);
  if (seconds <= 0) return null;
  return new Date(seconds * 1000).toISOString();
}

function pickBalanceAmount(entries: StripeBalanceAmount[] | undefined, currency: string): number {
  if (!Array.isArray(entries) || entries.length === 0) return 0;
  const match = entries.find((entry) => currencyOf(entry.currency) === currency);
  if (match) return asInteger(match.amount);
  return asInteger(entries[0]?.amount);
}

function pickBalanceCurrency(balance: StripeBalance): string {
  const available = balance.available?.[0]?.currency;
  const pending = balance.pending?.[0]?.currency;
  return currencyOf(available || pending || DEFAULT_CURRENCY);
}

function chargeGross(charge: StripeCharge): number {
  if (charge.status !== "succeeded" || charge.paid === false) return 0;
  const captured = charge.amount_captured == null ? asInteger(charge.amount) : asInteger(charge.amount_captured);
  const refunded = Math.max(0, asInteger(charge.amount_refunded));
  return Math.max(0, captured - refunded);
}

function feeFromTransaction(transaction: StripeBalanceTransaction): number {
  const type = transaction.type ?? "";
  if (STANDALONE_FEE_TYPES.has(type)) {
    const net = asInteger(transaction.net);
    if (net < 0) return Math.abs(net);
    const amount = asInteger(transaction.amount);
    if (amount < 0) return Math.abs(amount);
    return Math.max(0, asInteger(transaction.fee));
  }
  if (CHARGE_FEE_TYPES.has(type) || type === "payout") {
    return Math.max(0, asInteger(transaction.fee));
  }
  return Math.max(0, asInteger(transaction.fee));
}

function payoutPurpose(payout: StripePayout): string | null {
  return sanitizePublicText(payout.metadata?.purpose) ?? sanitizePublicText(payout.description);
}

function payoutCategory(payout: StripePayout): string | null {
  return sanitizePublicText(payout.metadata?.category, 80);
}

export function toPublicWithdrawal(payout: StripePayout): PublicWithdrawal | null {
  const status = typeof payout.status === "string" ? payout.status : "";
  if (!WITHDRAWAL_STATUSES.has(status)) return null;
  const createdAt = unixToIso(payout.created);
  if (!createdAt || typeof payout.id !== "string" || !payout.id.startsWith("po_")) return null;

  return {
    id: payout.id,
    amount: Math.max(0, asInteger(payout.amount)),
    currency: currencyOf(payout.currency),
    status,
    createdAt,
    arrivalDate: unixToIso(payout.arrival_date),
    destination: sanitizeDestination(payout.destination, payout.type),
    purpose: payoutPurpose(payout),
    category: payoutCategory(payout),
  };
}

function outboundPaymentId(transaction: StripeBalanceTransaction): string | null {
  if (typeof transaction.source === "string" && transaction.source.trim()) {
    return transaction.source.trim();
  }
  if (typeof transaction.id === "string" && transaction.id.trim()) {
    return transaction.id.trim();
  }
  return null;
}

function outboundPaymentStatus(status: unknown): string {
  if (status === "available") return "posted";
  if (status === "pending") return "pending";
  if (typeof status === "string" && status.trim()) return status.trim();
  return "posted";
}

export function toPublicOutboundWithdrawal(
  transaction: StripeBalanceTransaction,
): PublicWithdrawal | null {
  if (transaction.type !== "outbound_payment") return null;
  const amount = asInteger(transaction.amount);
  if (amount >= 0) return null;
  const createdAt = unixToIso(transaction.created);
  const id = outboundPaymentId(transaction);
  if (!createdAt || !id) return null;

  return {
    id,
    amount: Math.abs(amount),
    currency: currencyOf(transaction.currency),
    status: outboundPaymentStatus(transaction.status),
    createdAt,
    arrivalDate: unixToIso(transaction.available_on),
    destination: "Bank account",
    purpose: sanitizePublicText(transaction.description),
    category: null,
  };
}

export function assembleLedger(sources: LedgerSources): PublicLedger {
  const currency = pickBalanceCurrency(sources.balance);
  let grossRaised = 0;
  let contributionCount = 0;

  for (const charge of sources.charges) {
    if (currencyOf(charge.currency) !== currency) continue;
    const remaining = chargeGross(charge);
    if (remaining <= 0) continue;
    grossRaised += remaining;
    contributionCount += 1;
  }

  let stripeFees = 0;
  for (const transaction of sources.balanceTransactions) {
    if (currencyOf(transaction.currency) !== currency) continue;
    stripeFees += feeFromTransaction(transaction);
  }

  const withdrawals = [
    ...sources.payouts.map(toPublicWithdrawal),
    ...sources.balanceTransactions.map(toPublicOutboundWithdrawal),
  ]
    .filter((entry): entry is PublicWithdrawal => entry !== null)
    .filter((entry) => entry.currency === currency)
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));

  const totalWithdrawn = withdrawals.reduce((sum, entry) => sum + entry.amount, 0);
  const netRaised = grossRaised - stripeFees;

  return {
    currency,
    grossRaised,
    stripeFees,
    netRaised,
    contributionCount,
    balance: {
      available: pickBalanceAmount(sources.balance.available, currency),
      pending: pickBalanceAmount(sources.balance.pending, currency),
      currency,
    },
    totalWithdrawn,
    withdrawals,
    updatedAt: (sources.now ?? new Date()).toISOString(),
  };
}

export function emptyLedger(now = new Date()): PublicLedger {
  return assembleLedger({
    charges: [],
    balanceTransactions: [],
    payouts: [],
    balance: { available: [{ amount: 0, currency: DEFAULT_CURRENCY }], pending: [{ amount: 0, currency: DEFAULT_CURRENCY }] },
    now,
  });
}
