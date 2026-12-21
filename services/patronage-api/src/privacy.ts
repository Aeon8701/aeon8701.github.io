const EMAIL_PATTERN = /[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi;
const CONTROL_PATTERN = /[\u0000-\u001F\u007F]/g;
const LAST4_PATTERN = /^\d{4}$/;

export const FORBIDDEN_PUBLIC_KEYS = [
  "email",
  "receipt_email",
  "billing_details",
  "billing_address",
  "customer",
  "customer_email",
  "name",
  "phone",
  "address",
  "ip",
  "ip_address",
  "payment_method",
  "payment_method_details",
  "card",
  "fingerprint",
  "routing_number",
  "account_number",
  "account_holder_name",
  "receipt_url",
  "receipt_number",
] as const;

export function sanitizePublicText(value: unknown, maxLength = 280): string | null {
  if (typeof value !== "string") return null;
  const cleaned = value
    .replace(CONTROL_PATTERN, " ")
    .replace(EMAIL_PATTERN, "[redacted]")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) return null;
  return cleaned.slice(0, maxLength);
}

export function sanitizeLast4(value: unknown): string | null {
  return typeof value === "string" && LAST4_PATTERN.test(value) ? value : null;
}

export function sanitizeBankName(value: unknown): string | null {
  const text = sanitizePublicText(value, 80);
  if (!text) return null;
  if (/^\d+$/.test(text.replace(/\s/g, ""))) return null;
  return text;
}

export function sanitizeDestination(destination: unknown, payoutType?: string): string {
  if (destination && typeof destination === "object") {
    const record = destination as Record<string, unknown>;
    const last4 = sanitizeLast4(record.last4);
    const objectType = typeof record.object === "string" ? record.object : "";
    const isCard = objectType === "card" || payoutType === "card";
    if (isCard) {
      const brand = sanitizeBankName(record.brand) ?? "Card";
      return last4 ? `${brand} ···· ${last4}` : brand;
    }
    const bankName = sanitizeBankName(record.bank_name) ?? "Bank account";
    return last4 ? `${bankName} ···· ${last4}` : bankName;
  }

  if (payoutType === "card") return "Card";
  return "Bank account";
}

export function collectKeys(value: unknown, found = new Set<string>()): Set<string> {
  if (Array.isArray(value)) {
    for (const item of value) collectKeys(item, found);
    return found;
  }
  if (value && typeof value === "object") {
    for (const [key, nested] of Object.entries(value)) {
      found.add(key);
      collectKeys(nested, found);
    }
  }
  return found;
}

export function findForbiddenPublicKeys(value: unknown): string[] {
  const keys = collectKeys(value);
  return FORBIDDEN_PUBLIC_KEYS.filter((key) => keys.has(key));
}

export function containsSensitiveLiteral(serialized: string, literals: string[]): string[] {
  return literals.filter((literal) => literal && serialized.includes(literal));
}
