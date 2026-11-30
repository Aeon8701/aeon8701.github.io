import type { APIRoute } from "astro";
import { SITE_ORIGIN, BASE_PATH } from "../../site.config.mjs";
import { absoluteUrl, indexablePaths } from "../data/site.mjs";

function xmlEscape(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export const GET: APIRoute = () => {
  const urls = indexablePaths()
    .map((path) => `  <url><loc>${xmlEscape(absoluteUrl(path))}</loc></url>`)
    .join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<!-- SITE=${SITE_ORIGIN} BASE=${BASE_PATH} -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(body, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
