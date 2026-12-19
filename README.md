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

- `TURNSTILE_SITE_KEY`
- `TURNSTILE_SECRET_KEY`
- `EMAIL_API_KEY`
- `LEADS_TO_EMAIL`
- `FROM_EMAIL`
- `SHEETS_WEBHOOK_URL` (optional)
- `PUBLIC_SITE_ENV` (`staging` or `production`)

## Pre-Launch Checklist

- Delete the temporary internal review page `src/pages/styleguide.astro` (and remove `/styleguide/` from `EXCLUDED_PATHS` in `astro.config.mjs` once deleted).
- Replace all `[[...]]` placeholders in `src/data/site.ts`, `src/data/equipment.ts`, and `src/data/faqs.ts` with verified real values.
- Place the real brand logo at `public/images/logo.jpg`.
- Set `PUBLIC_SITE_ENV=production` in the production deployment environment so indexable pages output `index, follow`.
- Have a legal professional review the draft Privacy Policy and Terms of Service pages before launch (both show a dev-only draft notice).
- Run `npm run build` and `npm run check:placeholders` and confirm both pass with zero errors.
