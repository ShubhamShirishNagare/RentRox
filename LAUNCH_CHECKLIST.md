# RENTROX Launch Checklist

Everything that must be completed before the site goes live. Generated from `npm run check:placeholders` plus manual launch tasks.

## 1. Company details — `src/data/site.ts`

Replace every `[[...]]` value with real company information:

| Token | Real value needed |
| --- | --- |
| `[[PHONE]]` | Business phone number (digits + country code for tel:/wa.me links) |
| `[[WHATSAPP_NUMBER]]` | WhatsApp business number, digits only with country code |
| `[[EMAIL]]` | Public contact email address |
| `[[SUPPORT_EMAIL]]` | Support/after-sales email address |
| `[[ADDRESS_STREET]]` `[[ADDRESS_CITY]]` `[[ADDRESS_STATE]]` `[[ADDRESS_PINCODE]]` | Registered office address |
| `[[GST_NUMBER]]` | GST registration number |
| `[[LEGAL_NAME]]` | Registered legal entity name |
| `[[SERVICE_AREA]]` | Cities/regions served (used in copy and LocalBusiness schema) |
| `[[BUSINESS_HOURS]]` | Business hours text |
| `[[YEARS]]` | Years in business — only if a real, verifiable number exists |
| `[[URL]]` (×5) | Real social profile URLs: LinkedIn, Facebook, Instagram, YouTube, X — or leave as `[[URL]]` to keep icons hidden |

## 2. Rental & service policy placeholders

| File | Tokens | Real value needed |
| --- | --- | --- |
| `src/data/faqs.ts` | `[[MIN_RENTAL_PERIOD]]`, `[[DEPOSIT_POLICY]]`, `[[RETURN_POLICY]]`, `[[UPGRADE_POLICY]]`, `[[PAYMENT_TERMS]]`, `[[SUPPORT_SLA]]`, `[[WARRANTY_TERMS]]`, `[[DELIVERY_TIMELINE]]`, `[[SERVICE_AREA]]`, `[[PICKUP_MIN_QUANTITY]]`, `[[EWASTE_FEE_POLICY]]`, `[[HANDOVER_DOCUMENTS]]` | Confirmed rental, deposit, return, upgrade, payment, SLA, warranty, delivery and e-waste policies |
| `src/layouts/RentCategoryLayout.astro` | `[[MIN_RENTAL_PERIOD]]`, `[[DEPOSIT_POLICY]]`, `[[DELIVERY_AND_SETUP]]`, `[[REPLACEMENT_POLICY]]` | Same policies shown in the rental-terms box on every category page |
| `src/pages/buy/index.astro` | `[[WARRANTY_POLICY]]`, `[[PAYMENT_TERMS]]`, `[[DELIVERY_TIMELINE]]` | Purchase warranty, payment and dispatch terms |
| `src/pages/network-support/index.astro` | `[[CABLING_COORDINATION_SCOPE]]` | Whether cabling work is in-house or coordinated |
| `src/pages/e-waste/index.astro` | `[[EWASTE_COMPLIANCE_DETAILS]]` | E-waste collection registration / recycler tie-up details — **also needs wording review** (see §7) |
| `src/pages/thank-you/index.astro`, `functions/api/quote.ts` | `[[RESPONSE_TIME]]` | Expected reply time shown to customers (e.g. "within 1 business day") |
| `src/pages/privacy-policy/index.astro` | `[[PRIVACY_POLICY_EFFECTIVE_DATE]]` | Policy effective date |
| `src/pages/terms/index.astro` | `[[TERMS_EFFECTIVE_DATE]]`, `[[JURISDICTION_CITY]]` | Terms effective date and jurisdiction city |
| `src/lib/schema.ts`, `src/pages/contact/index.astro` | `[[PLACEHOLDER]]` | Internal sentinel used to hide unfinished fields — no action, resolves automatically when real values are set |

## 3. Equipment catalogue — `src/data/equipment.ts`

All 24 spec tokens are placeholders inside the sample equipment items. Either replace the sample items with the real rental catalogue (models, specs, quantities) or remove items you do not offer. Tokens: `[[CPU]]`, `[[RAM]]`, `[[STORAGE]]`, `[[GPU]]`, `[[PRICE]]`-style fields are all `null`/placeholder — **no prices are published anywhere** (intentional while quotes are manual).

## 4. Brand, team, testimonial, certification sections

All hidden behind flags in `src/data/site.ts` (`showTestimonials`, `showBrandLogos`, `showCertifications`, `showClientLogos`, `showTeam` — all `false`). Only enable a flag after adding real, verifiable content.

## 5. Assets

- [ ] Add logo variants (`logo-light`, `logo-dark` if needed) and `public/images/logo.jpg` — the header currently falls back to a text wordmark
- [ ] Add `public/favicon/favicon.ico` and `public/favicon/apple-touch-icon.png` (only `favicon.svg` exists)
- [ ] Add real photography for hero/section images (currently `ImagePlaceholder` blocks everywhere)
- [ ] Add `og-image` and pass `ogImage` to `BaseLayout` on key pages for social sharing
- [ ] Delete `src/pages/styleguide.astro` (internal component gallery, `noindex,nofollow` — not for production)

## 6. Infrastructure & integrations

- [ ] Cloudflare Pages project connected to this repo; `PUBLIC_SITE_ENV=production` set so pages emit `index,follow`
- [ ] Turnstile: create widget, set `PUBLIC_TURNSTILE_SITE_KEY` (build-time) and `TURNSTILE_SECRET_KEY` (Pages env)
- [ ] Email: set `EMAIL_API_KEY`, `LEADS_TO_EMAIL`, `FROM_EMAIL` (Resend) — or swap `functions/lib/email.ts` to Brevo
- [ ] Optional: `QUOTE_RATE_LIMIT_KV` KV namespace binding and `SHEETS_WEBHOOK_URL` for lead logging
- [ ] Domain email authentication: SPF, DKIM and DMARC records for the sending domain
- [ ] Verify `public/_headers` CSP still matches any new third-party embeds before launch

## 6b. Analytics

- [ ] Set `googleAnalyticsId` in `src/data/site.ts` to the real GA4 measurement ID — the consent banner, gtag loader and event tracking (`form_submit`, `whatsapp_click`, `phone_click`, `quote_cta_click`) activate automatically
- [ ] Test consent accept/decline flow and confirm no gtag request fires before acceptance

## 7. Content & legal review

- [ ] Legal review of `src/pages/privacy-policy/` and `src/pages/terms/` (drafts contain a dev-only warning banner)
- [ ] E-waste wording review — only "collection and handover to authorised recyclers" may be claimed; verify `[[EWASTE_COMPLIANCE_DETAILS]]` content before publishing
- [ ] CCTV page review — keep it out of nav/header/homepage (footer link only, as built)

## 8. Search engine verification

- [ ] Google Search Console: verify domain, submit `sitemap-index.xml`
- [ ] Bing Webmaster Tools: verify and submit sitemap
- [ ] Google Business Profile: create/claim listing (only when address is real — it feeds LocalBusiness schema on `/contact/`)

## 9. Final verification

- [ ] `PUBLIC_SITE_ENV=production npm run build` — confirm `index,follow` robots meta and sitemap contents
- [ ] Run Lighthouse (mobile) on `/`, `/rent/laptops/`, `/get-a-quote/` — target 95+ in all categories
- [ ] Manual keyboard pass: nav dropdown, mobile menu, quote form steps, cookie banner
- [ ] Submit a real test quote end-to-end (`wrangler pages dev dist` locally, then staging) and confirm both emails arrive
