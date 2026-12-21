import { handleLedgerRequest } from "../src/handler.ts";

export const config = {
  runtime: "nodejs",
};

export default async function handler(
  req: { method?: string; headers: Record<string, string | string[] | undefined> },
  res: {
    statusCode: number;
    setHeader: (name: string, value: string) => void;
    end: (body?: string) => void;
  },
): Promise<void> {
  const headers = new Headers();
  for (const [name, value] of Object.entries(req.headers ?? {})) {
    if (typeof value === "string") headers.set(name, value);
    else if (Array.isArray(value) && value[0]) headers.set(name, value[0]);
  }

  const request = new Request("https://patronage.local/api/ledger", {
    method: req.method ?? "GET",
    headers,
  });
  const response = await handleLedgerRequest(request);
  res.statusCode = response.status;
  response.headers.forEach((value, name) => {
    res.setHeader(name, value);
  });
  res.end(await response.text());
}

export async function GET(request: Request): Promise<Response> {
  return handleLedgerRequest(request);
}

export async function OPTIONS(request: Request): Promise<Response> {
  return handleLedgerRequest(request);
}
