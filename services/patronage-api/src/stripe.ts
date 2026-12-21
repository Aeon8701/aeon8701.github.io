import type {
  StripeBalance,
  StripeBalanceTransaction,
  StripeCharge,
  StripeList,
  StripePayout,
} from "./types.ts";

const STRIPE_API = "https://api.stripe.com/v1";
const PAGE_LIMIT = "100";
const MAX_PAGES = 500;

export class StripeRequestError extends Error {
  status: number;

  constructor(status: number, message = "Stripe request failed") {
    super(message);
    this.name = "StripeRequestError";
    this.status = status;
  }
}

type QueryValue = string | string[] | undefined;

function buildUrl(path: string, query: Record<string, QueryValue> = {}): URL {
  const url = new URL(`${STRIPE_API}${path}`);
  for (const [key, value] of Object.entries(query)) {
    if (value == null) continue;
    if (Array.isArray(value)) {
      for (const item of value) url.searchParams.append(key, item);
    } else {
      url.searchParams.set(key, value);
    }
  }
  return url;
}

export async function stripeGet<T>(
  key: string,
  path: string,
  query: Record<string, QueryValue> = {},
  fetchImpl: typeof fetch = fetch,
): Promise<T> {
  const response = await fetchImpl(buildUrl(path, query), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${key}`,
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new StripeRequestError(response.status);
  }

  return (await response.json()) as T;
}

export async function listAll<T extends { id: string }>(
  key: string,
  path: string,
  query: Record<string, QueryValue> = {},
  fetchImpl: typeof fetch = fetch,
): Promise<T[]> {
  const items: T[] = [];
  let startingAfter: string | undefined;

  for (let page = 0; page < MAX_PAGES; page += 1) {
    const payload = await stripeGet<StripeList<T>>(
      key,
      path,
      {
        ...query,
        limit: PAGE_LIMIT,
        starting_after: startingAfter,
      },
      fetchImpl,
    );
    const batch = Array.isArray(payload.data) ? payload.data : [];
    items.push(...batch);
    if (!payload.has_more || batch.length === 0) return items;
    startingAfter = batch[batch.length - 1]?.id;
    if (!startingAfter) return items;
  }

  throw new StripeRequestError(502, "Stripe pagination exceeded the safety limit");
}

export async function fetchLedgerSources(key: string, fetchImpl: typeof fetch = fetch) {
  const [balance, charges, balanceTransactions, payouts] = await Promise.all([
    stripeGet<StripeBalance>(key, "/balance", {}, fetchImpl),
    listAll<StripeCharge>(key, "/charges", {}, fetchImpl),
    listAll<StripeBalanceTransaction>(key, "/balance_transactions", {}, fetchImpl),
    listPayouts(key, fetchImpl),
  ]);

  return { balance, charges, balanceTransactions, payouts };
}

async function listPayouts(key: string, fetchImpl: typeof fetch): Promise<StripePayout[]> {
  try {
    return await listAll<StripePayout>(
      key,
      "/payouts",
      { "expand[]": ["data.destination"] },
      fetchImpl,
    );
  } catch (error) {
    if (error instanceof StripeRequestError && (error.status === 400 || error.status === 403)) {
      return listAll<StripePayout>(key, "/payouts", {}, fetchImpl);
    }
    throw error;
  }
}
