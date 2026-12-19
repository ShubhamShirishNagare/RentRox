# RENTROX Website

Static production website for RENTROX (`IT Solutions & IT Services`), built with Astro, Tailwind CSS, TypeScript (strict), `@astrojs/sitemap`, and self-hosted Inter via `@fontsource/inter`.

See [PROJECT_BRIEF.md](./PROJECT_BRIEF.md) for business positioning, content rules, design tokens, sitemap, and SEO requirements.

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Astro development server |
| `npm run build` | Build the static production site into `dist/` |
| `npm run preview` | Preview the built site locally |
| `npm run check:placeholders` | Scan `dist/` and `src/data/` for remaining `[[` placeholders (exits with code `1` if any are found) |

## Folder Structure

```text
.
├── functions/
│   └── api/              # Cloudflare Pages Functions (quote form backend)
├── public/
│   ├── favicon/          # Favicon assets
│   └── images/           # Static images (place logo.jpg here)
├── scripts/
│   └── check-placeholders.mjs
├── src/
│   ├── components/       # Reusable UI components
│   ├── content/          # Astro content collections (blog)
│   ├── data/
│   │   └── site.ts       # Single source of truth for company facts and flags
│   ├── layouts/          # Shared page layouts
│   ├── pages/            # File-based Astro routes
│   └── styles/
│       └── global.css    # Fonts, Tailwind import, and theme tokens
├── .env.example          # Environment variable template
├── astro.config.mjs      # Astro configuration (static output, trailing slashes)
├── PROJECT_BRIEF.md      # Project brief and hard content rules
└── tsconfig.json         # Strict TypeScript configuration
```

## Updating Placeholders

1. All company facts, contact details, legal information, social URLs, and optional section flags live in `src/data/site.ts`.
2. Placeholder values use the `[[NAME]]` format (for example, `[[PHONE]]`, `[[EMAIL]]`, `[[GST_NUMBER]]`).
3. Replace each `[[...]]` value in `src/data/site.ts` (and any future data files) with verified real values before launch. Keep `whatsappNumber` as digits only when populated.
4. Optional sections backed by real data (`showTestimonials`, `showBrandLogos`, `showCertifications`, `showClientLogos`) default to `false` and should only be enabled once genuine content is added.
5. Run the pre-launch check after building:

```bash
npm run build
npm run check:placeholders
```

Any remaining `[[` token in `dist/` or `src/data/` will be printed with its file path and line number, and the command will exit with code `1`.

## Environment Variables

Copy `.env.example` to `.env` for local development (never commit `.env`):

- `TURNSTILE_SITE_KEY` / `PUBLIC_TURNSTILE_SITE_KEY` — Cloudflare Turnstile site key (server + browser widget; set both to the same value)
- `TURNSTILE_SECRET_KEY` — verifies Turnstile tokens in `functions/api/quote.ts`; leave empty in local dev to skip verification
- `EMAIL_API_KEY` — Resend API key used by `functions/lib/email.ts`
- `LEADS_TO_EMAIL` — inbox that receives new quote-request notifications
- `FROM_EMAIL` — verified sender address for Resend (e.g. `quotes@yourdomain.com`)
- `SHEETS_WEBHOOK_URL` (optional) — Google Sheets / webhook URL that receives each lead as JSON
- `QUOTE_RATE_LIMIT_KV` (optional) — bind a Cloudflare KV namespace to rate-limit quote submissions (max 5 per IP per 10 minutes); skipped when unbound
- `PUBLIC_SITE_ENV` (`staging` or `production`)

## Testing the Quote Form Locally

The site is static; the form posts to a Cloudflare Pages Function in `functions/api/quote.ts`. To run both together:

```bash
npm run build
npx wrangler pages dev dist --port 8788
```

`wrangler pages dev` serves `dist/` and executes the Functions in `functions/` with `.env` values loaded. With `TURNSTILE_SECRET_KEY` and `EMAIL_API_KEY` empty, submissions skip Turnstile verification and email sending is skipped with a logged error — enough to verify the full client flow up to the API call. Set the env vars to test email delivery end-to-end.

To test a single submission manually:

```bash
curl -X POST http://localhost:8788/api/quote \
  -H "content-type: application/json" \
  -d '{"service":"rent","serviceLabel":"IT Equipment Rental","fields":[{"label":"City","value":"Pune"}],"contact":{"name":"Test User","phone":"9876543210","email":"test@example.com","preferredContact":"phone","company":""},"consent":true,"website":"","pageUrl":"http://localhost:8788/get-a-quote/","turnstileToken":""}'
```

Expected response with no email configured: `{ "ok": false, "error": "Quote service is not configured." }` — set `EMAIL_API_KEY`, `LEADS_TO_EMAIL`, and `FROM_EMAIL` for a full pass.

## Pre-Launch Checklist

- Delete the temporary internal review page `src/pages/styleguide.astro` (and remove `/styleguide/` from `EXCLUDED_PATHS` in `astro.config.mjs` once deleted).
- Replace all `[[...]]` placeholders in `src/data/site.ts`, `src/data/equipment.ts`, and `src/data/faqs.ts` with verified real values.
- Place the real brand logo at `public/images/logo.jpg`.
- Set `PUBLIC_SITE_ENV=production` in the production deployment environment so indexable pages output `index, follow`.
- Have a legal professional review the draft Privacy Policy and Terms of Service pages before launch (both show a dev-only draft notice).
- Run `npm run build` and `npm run check:placeholders` and confirm both pass with zero errors.
