import type { APIRoute } from "astro";
import { absoluteUrl } from "../data/site.mjs";

export const GET: APIRoute = () => {
  const body = `# Public URL: SITE and BASE. See site.config.mjs.
User-agent: *
Allow: /

Sitemap: ${absoluteUrl("/sitemap.xml")}
`;
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
