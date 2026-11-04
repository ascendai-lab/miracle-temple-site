# Miracle Temple C.O.G.I.C website

Rebuild of miracletemplecogic.org (previously WordPress) on **Astro 5 + Sanity + Netlify**, started from `agency-template`.
Managed by Ascend AI Marketing.

## Stack

- **Astro** static pages, plus one Netlify Function: `/api/give` (Stripe Checkout).
- **Sanity Studio** embedded at [`/studio`](http://localhost:4321/studio). Project `s9lxrned`, dataset `production`.
- **Netlify** hosting, redirects in `public/_redirects`.

## Local setup

```sh
pnpm install
cp .env.example .env   # fill in values
pnpm dev               # http://localhost:4321
```

`SANITY_OFFLINE=1 pnpm build` builds without network (pages render with empty content).

## Environment variables (Netlify → Site configuration → Environment variables)

| Variable | Required | Notes |
| --- | --- | --- |
| `SITE_URL` | No | Set to `https://miracletemplecogic.org` at DNS cutover. Until then Netlify's own URL is used automatically. |
| `PUBLIC_SANITY_PROJECT_ID` | No | Defaults to `s9lxrned` |
| `PUBLIC_SANITY_DATASET` | No | Defaults to `production` |
| `STRIPE_SECRET_KEY` | For card giving | Church's Stripe secret key. Without it, /give shows each fund's external link (e.g. PayPal) or a "call the office" note. |

Never put `SANITY_WRITE_TOKEN` in Netlify. It's only for the local import script.

## Content

| In Studio | Shows on |
| --- | --- |
| Site Settings | Header, footer, service times, prayer line, SEO defaults |
| Home / About / Leadership / Contact / Give pages | Those pages |
| Leaders | /miracle-temple-leadership/ |
| Events + Event Categories | /events/, /event/&lt;slug&gt;/, /events/category/&lt;slug&gt;/, /events.ics |
| Giving Funds | Fund buttons on /give/ (add "Building Fund" etc. here) |
| Legal Pages | /privacy-policy/, /terms/ |

**Events:** past events drop off the list on the next build. Set up a daily rebuild (below).
To repeat an event, open it and use **Duplicate** in the document menu.

## Giving

`/give/` lets people pick a fund, an amount, one-time or monthly, and optionally cover fees. `/api/give` creates a Stripe Checkout Session and redirects to Stripe. Stripe emails the receipt; the giver returns to `/give/thank-you/`.

To turn it on:
1. Church creates/owns a Stripe account (apply for the nonprofit rate).
2. Stripe → Settings → Emails: turn on "Successful payments" receipts.
3. Stripe → Settings → Customer portal: enable, copy the login link into **Give Page → Manage recurring gifts link**.
4. Add `STRIPE_SECRET_KEY` in Netlify and redeploy.

To use PayPal/Givelify instead for a fund, paste its link into that fund's **External giving link**.

## Netlify

- Build command `pnpm build`, publish dir `dist` (from `netlify.toml`).
- **Publish on edit:** Netlify → Build hooks → create one, then Sanity → API → Webhooks → add it (trigger on create/update/delete).
- **Daily rebuild** (so past events disappear): call the same build hook once a day, e.g. a scheduled GitHub Action or Netlify scheduled function.
- Sanity CORS: add the Netlify URL and the live domain (with credentials) so `/studio` works.

## One-time WordPress copy import

`pnpm import:wp` (dry run) then `pnpm import:wp -- --write` pulls the Affirmation of Faith, pastor message, ministries, food bank/youth text and leader bios from the old site into Sanity as drafts. Needs `SANITY_WRITE_TOKEN` in `.env` and must run from a machine that can reach the old site.

## Redirects

Old WordPress URLs (GiveWP pages, donor dashboards, event calendar views, stale pages) are mapped in `public/_redirects`. Event URLs (`/event/<slug>/`) and main pages keep the same paths.
