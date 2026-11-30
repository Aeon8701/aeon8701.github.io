/**
 * Public URL of The Open-Ground Society.
 *
 * SITE  Origin only, no path and no trailing slash.
 *       Project site:  https://aeon8701.github.io
 *       Custom domain: https://your-domain.example
 * BASE  Path prefix.
 *       "/" locally, and on a custom domain or a user site.
 *       "/<repository>/" for https://aeon8701.github.io/<repository>/
 *
 * Leave both unset for `npm run dev` (the app is served at /).
 * GitHub Actions sets them for Pages. Repository variables SITE and BASE
 * override that. See the README before adding a CNAME.
 */

function stripTrailingSlashes(value) {
  return String(value).trim().replace(/\/+$/, "");
}

export function normalizeBase(value) {
  if (value == null || String(value).trim() === "" || String(value).trim() === "/") return "/";
  let base = String(value).trim();
  if (!base.startsWith("/")) base = `/${base}`;
  if (!base.endsWith("/")) base += "/";
  return base;
}

export const SITE_ORIGIN = stripTrailingSlashes(process.env.SITE || "https://aeon8701.github.io");
export const BASE_PATH = normalizeBase(process.env.BASE ?? "/");

/** Origin only, without the base path. */
export const CANONICAL_ORIGIN = SITE_ORIGIN;
