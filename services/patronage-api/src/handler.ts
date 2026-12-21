import { corsHeaders } from "./cors.ts";
import { assembleLedger } from "./ledger.ts";
import { findForbiddenPublicKeys } from "./privacy.ts";
import { fetchLedgerSources } from "./stripe.ts";
import type { PublicLedger } from "./types.ts";

export const CACHE_CONTROL = "public, s-maxage=60, stale-while-revalidate=300";

export type LedgerHandlerDeps = {
  env?: NodeJS.ProcessEnv;
  fetchImpl?: typeof fetch;
  now?: () => Date;
};

function jsonResponse(
  status: number,
  body: unknown,
  origin: string | null,
  extraHeaders: Record<string, string> = {},
): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": CACHE_CONTROL,
      "X-Content-Type-Options": "nosniff",
      ...corsHeaders(origin),
      ...extraHeaders,
    },
  });
}

function publicError(status: number, origin: string | null, message: string): Response {
  return jsonResponse(status, { error: message }, origin, {
    "Cache-Control": "no-store",
  });
}

export async function handleLedgerRequest(
  request: Request,
  deps: LedgerHandlerDeps = {},
): Promise<Response> {
  const origin = request.headers.get("origin");
  const method = request.method.toUpperCase();

  if (method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Cache-Control": CACHE_CONTROL,
        ...corsHeaders(origin),
      },
    });
  }

  if (method !== "GET") {
    return publicError(405, origin, "Method not allowed");
  }

  const key = (deps.env ?? process.env).STRIPE_RESTRICTED_KEY?.trim();
  if (!key) {
    return publicError(503, origin, "Ledger is not configured");
  }

  try {
    const sources = await fetchLedgerSources(key, deps.fetchImpl ?? fetch);
    const ledger: PublicLedger = assembleLedger({
      ...sources,
      now: deps.now?.() ?? new Date(),
    });
    const leaked = findForbiddenPublicKeys(ledger);
    if (leaked.length > 0) {
      return publicError(500, origin, "Ledger unavailable");
    }
    return jsonResponse(200, ledger, origin);
  } catch {
    return publicError(502, origin, "Ledger unavailable");
  }
}
