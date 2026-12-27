# Patronage ledger API

Read-only Vercel serverless endpoint that publishes aggregate Stripe fundraising and withdrawal figures for the Patronage page at <https://aeon8701.github.io/support/>.

This folder is self-contained. It is not part of the Astro GitHub Pages build.

## Endpoint

`GET /api/ledger`

Returns JSON with:

- gross raised (succeeded charges minus refunds)
- Stripe fees
- net raised
- contribution count
- current Stripe balance (available, pending, currency)
- total withdrawn
- withdrawals, newest first, including standard payouts and Stripe outbound payments
- `updatedAt`

The response never includes supporter names, emails, billing addresses, card details, IP addresses, routing numbers, full account numbers, or raw bank-account identifiers.

CORS is enabled for `https://aeon8701.github.io` and localhost development origins. Successful responses use:

```
Cache-Control: public, s-maxage=60, stale-while-revalidate=300
```

## Stripe restricted key

Create a restricted key in the Stripe Dashboard. Do not use an unrestricted secret key.

Grant **Read** only on these resources, and leave every other resource at **None**:

| Dashboard resource | API permission | Used for |
| --- | --- | --- |
| Balance | `balance_read` | Current available and pending balance |
| Balance transactions | `balance_read` | Processing fees, Radar / Stripe fees, and outbound-payment withdrawals |
| Charges | `charge_read` | Gross raised, refunds, and contribution count |
| Payouts | `payout_read` | Standard payout withdrawals in the public withdrawal log |

No write permissions are required. The key cannot create charges, issue refunds, or send payouts.

If payout destination expansion is refused, the API still lists each withdrawal and labels the destination as a bank account without last-four digits. Outbound payments are read from balance transactions already fetched for fees, so they need no extra Stripe permission. Those entries always use the generic destination label `Bank account`.

Store the key only as the Vercel environment variable `STRIPE_RESTRICTED_KEY`. Never put it in the Astro site, GitHub Pages workflow, or browser code.

## Deploy on Vercel

1. Import this GitHub repository into Vercel.
2. Set **Root Directory** to `services/patronage-api`.
3. Leave the framework preset as Other. The function is `api/ledger.ts`.
4. Add environment variable `STRIPE_RESTRICTED_KEY` with the restricted key.
5. Deploy.

Then set the GitHub Actions repository variable `PUBLIC_PATRONAGE_API_URL` to the Vercel origin, for example `https://your-project.vercel.app`, and rebuild GitHub Pages so the Patronage page can fetch `/api/ledger`.

## Local checks

```sh
cd services/patronage-api
npm install
npm run typecheck
npm test
```

The Astro site continues to build from the repository root with `npm run build`.
