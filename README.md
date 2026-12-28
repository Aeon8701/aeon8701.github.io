# The Open-Ground Society

Website of The Open-Ground Society. Æon Timæus Crux, founder and author, is the person the pages and structured data identify. The HTML is static, so it stays fast and crawlable.

The visual language is original: a black field, white hairline architecture, and pastel orbs for the concepts and the five books. It does not use artwork from any other site.

## Run locally

```sh
npm install
npm run dev
```

The dev server listens at <http://127.0.0.1:4327>.

Production build and local preview:

```sh
npm run build
npm run preview
```

Check the built HTML, sitemap, robots file, and JSON-LD (including the schema.org validator):

```sh
npm run validate
```

`npm run validate` reads `dist/`, so run `npm run build` first.

## GitHub Pages

`.github/workflows/pages.yml` builds the site and deploys it to GitHub Pages on every push to `main`. In the repository settings, open Pages and set the source to GitHub Actions. This repo does not publish itself.

This repository is the user site, so the workflow publishes:

`https://aeon8701.github.io/`

with `SITE=https://aeon8701.github.io` and `BASE=/`.

`SITE` and `BASE` in `site.config.mjs` build every canonical URL, Open Graph URL, sitemap location, robots sitemap line, and schema.org `@id`. Unset, they serve the site at `/`, which is what `npm run dev` uses. Repository variables override the workflow:

| | Project site | Custom domain |
| --- | --- | --- |
| `SITE` | `https://aeon8701.github.io` | `https://your-domain.example` |
| `BASE` | `/<repository-name>/` | `/` |

### Custom domain and CNAME

Do not add a CNAME file until the domain is chosen. A `CNAME` file in the published site tells GitHub Pages to serve that hostname instead of `github.io`.

When the domain is ready:

1. Create `public/CNAME` containing only the hostname, one line, for example `your-domain.example`. Astro copies it into the site root.
2. Set the Actions variables `SITE` to `https://your-domain.example` and `BASE` to `/`.
3. In the repository, under Settings → Pages, enter the same custom domain.
4. Point DNS at GitHub Pages: an `A`/`AAAA` record for an apex domain, or a `CNAME` record for a subdomain, using the values GitHub shows for Pages.

After that, rebuild. The canonical URLs follow `SITE` and `BASE`.

## Pages

- `/` — name, the line “Independent philosopher and author.”, a short biography, concepts, and the books
- `/books` — the five books, with ISBN, date, publisher, and Amazon link
- `/writing` — the Open Ontology canonical statement and the public channels
- `/about` — the supplied biography, pen-name note, and principal contributions
- `/contact` — links only, no form
- `/etvrna` — ETVRNA, an Open-Ground Society clothing label. The catalogue is driven by `src/data/etvrna.mjs`. While `catalogueIsExample` is true, the pages stay noindex and the listed pieces are labelled examples.

Biographical copy is limited to facts that were supplied. Do not add credentials, quotations, or reviews. Where a field has no approved text, leave it off the page.

Publisher of the books, and the society named on the site: The Open-Ground Society.

## Patronage ledger

The Patronage page can display a live public ledger of contributions and manual Stripe payouts. Stripe keys never belong in this static site. A read-only Vercel endpoint lives in `services/patronage-api/` and is documented there.

After that endpoint is deployed, set the GitHub Actions repository variable `PUBLIC_PATRONAGE_API_URL` to the Vercel origin and rebuild Pages. Until that variable is set, `/support/` still builds and shows a quiet placeholder in place of the live figures.
