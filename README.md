# Agency Template

Marketing site template for Ascend AI agencies. Built with Astro 5, Sanity Studio, and Starwind UI. Hosted on Netlify (locked by Mark Johnson, Ascend AI Marketing, 4 Sep 2026).

## Setup

Requires Node 22 and [pnpm](https://pnpm.io/).

```sh
pnpm install
cp .env.example .env
# fill in Sanity + site values, then:
pnpm dev
```

The site runs at `http://localhost:4321`. Sanity Studio is at [`/studio`](http://localhost:4321/studio).

## Scripts

| Command | Action |
| --- | --- |
| `pnpm install` | Install dependencies |
| `pnpm dev` | Local Astro server (`localhost:4321`) |
| `pnpm build` | Production build to `./dist/` |
| `pnpm preview` | Preview the production build |
| `pnpm astro …` | Astro CLI (`check`, `add`, etc.) |

## Environment variables

Copy `.env.example` to `.env` locally. In Netlify, set the same keys on the site (Site configuration → Environment variables). Do not commit secrets.

| Variable | Required | Notes |
| --- | --- | --- |
| `SITE_URL` | Yes for production | Canonical site URL (sitemap, OG, JSON-LD) |
| `PUBLIC_SANITY_PROJECT_ID` | Yes | Sanity project ID (used by Astro + Studio) |
| `PUBLIC_SANITY_DATASET` | Yes | Defaults to `production` |
| `SANITY_API_TOKEN` | For drafts / write | Server-side Sanity token |
| `PUBLIC_TURNSTILE_SITE_KEY` | Optional | Client Turnstile widget (Cloudflare bot UI) |
| `TURNSTILE_SECRET_KEY` | For `/api/contact` | Server verification — not wired yet |
| `RESEND_API_KEY` | For `/api/contact` | Email send — not wired yet |
| `CONTACT_EMAIL` | For `/api/contact` | Inbox for form submissions |
| `CRM_WEBHOOK_URL` | Optional | Forward leads when the contact API exists |
| `PUBLIC_GA4_ID` | Optional | GA4 measurement ID |
| `PUBLIC_GTM_ID` | Optional | Google Tag Manager container |

Sanity Studio and the Astro Sanity integration both read `PUBLIC_SANITY_PROJECT_ID` and `PUBLIC_SANITY_DATASET`.

## Sanity Studio

Studio is embedded at **`/studio`** (`studioBasePath` in `astro.config.mjs`). After setting the public Sanity env vars:

1. Run `pnpm dev` and open `/studio`.
2. Sign in with a Sanity account that has access to the project.
3. Edit `siteSettings`, services, areas, blog posts, FAQs, and testimonials.

CORS: add `http://localhost:4321` and the Netlify site URL as allowed origins in the Sanity project settings.

## Deploy on Netlify

This repo includes `netlify.toml` (`pnpm build`, publish `dist`, Node 22). Netlify picks up `pnpm-lock.yaml` automatically.

1. Create a site from this GitHub repo (or link an existing one). Do not change live production settings from this PR.
2. Set the environment variables from the table above, at least `SITE_URL`, `PUBLIC_SANITY_PROJECT_ID`, and `PUBLIC_SANITY_DATASET`.
3. Confirm the build command is `pnpm build` and the publish directory is `dist`.
4. Trigger a deploy preview and check `/`, `/studio`, and `/contact`.

The contact form still POSTs to `/api/contact`. That endpoint is not implemented. Turnstile can render in the UI, but secret verification and email (Resend) need a follow-up Netlify function.

## Follow-ups (out of scope here)

- Align Sanity schema field names with the GROQ queries (e.g. `turnstileSiteKey`).
- Implement `/api/contact` with Turnstile verification and Resend.
- Unify design tokens (navy/amber vs Starwind defaults).
