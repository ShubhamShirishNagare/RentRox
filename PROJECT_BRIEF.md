COMPANY
Name: RENTROX (one word, capitals). Descriptor: "IT Solutions & IT Services". Domain: www.rentroxitsolutions.com.

BUSINESS
RENTROX provides: (1) IT equipment rental: laptops, desktops, workstations, servers, switches, routers, access points, projectors, and IT peripherals; (2) IT sales and reselling of the same categories; (3) configuration of PCs and workstations; (4) network solutions and management; (5) e-waste collection; (6) CCTV installation, a minor side service.

POSITIONING
National, business-focused brand. NOT local. Never write the words "Wagholi", "near me" or "local" anywhere. Pune appears only as the base address in the footer and Contact page. Do not claim a delivery area; use the placeholder [[SERVICE_AREA]].

GOAL
Lead generation. No online payments, no cart, no login. Primary action: Get a Quote. Secondary action: WhatsApp.

HOMEPAGE HEADLINE
"Rent, Buy or Build Your IT Setup. One Partner, Complete Support."

TONE
Professional, clear, plain English. No hype, no buzzword stuffing, no exclamation marks.

HARD CONTENT RULES (never break these)
1. Never invent facts. No years in business, client names, statistics, certifications, awards, testimonials, delivery times, coverage claims, prices, or hardware specs. Use placeholders.
2. Placeholder format is [[NAME]], for example [[PHONE]], [[PRICE]]. All company facts live in src/data/site.ts. Pages must read from that file, never hard-code phone, email, address, GST, or social links.
3. E-waste wording: always "collection and handover to authorised recyclers". Never say or imply RENTROX recycles, refurbishes or destroys e-waste.
4. CCTV is low-profile: it must NOT appear in the main navigation, the header, the homepage service cards, or the hero. It appears only (a) in the footer, (b) as a short mention on the Network & Support page, (c) as an "Other" option in the quote form, and (d) on its own page /cctv/.
5. No fake counters, fake testimonials, fake blog posts, fake logos or fake client names. Sections that need real data (testimonials, brand logos, certifications, client logos) are built but hidden behind boolean flags in site.ts, default false.
6. No stock photo URLs and no remote images. Use an <ImagePlaceholder> component (navy-to-blue gradient block with a simple inline SVG icon and a visible-in-dev-only label) wherever a photo will go.
7. Prices: if an item's price is null or a placeholder, show "Request a quote", never a number.

DESIGN
Brand colours (from the logo): navy #0B1F3A (headings, footer, dark sections), blue #1F5FD6 with lighter #3B82F6 (links, highlights, gradients), orange #F57C00 (primary buttons and accents only), white backgrounds, light grey #F4F7FB alternating sections. Define these as Tailwind theme tokens: navy, brand (blue), accent (orange).
Typography: Inter, self-hosted via @fontsource (weights 400, 500, 600, 700). H1 36-48px desktop, 30px mobile.
Style: clean, modern, spacious, rounded-xl cards, subtle shadows, generous white space. Premium feel. No carousels, no autoplay, no popups, no parallax.
Mobile first. Test layouts at 360px, 768px, 1280px. Tap targets at least 44px.
Logo: public/images/logo.jpg (white background). Use it in a white header. In the dark footer place it inside a white rounded badge.
Persistent UI: sticky "Get a Quote" button and a floating WhatsApp button on every page (WhatsApp bottom-right, quote button in the header and as a sticky bottom bar on mobile).

TECH
Astro (latest stable), Tailwind CSS, TypeScript strict, static output. Cloudflare Pages Functions for the quote form (in /functions/api/). Minimal JavaScript: only the mobile menu and the quote form are interactive. No jQuery, no heavy UI libraries, no sliders.

SITEMAP (URLs, all with trailing slash)
/ 
/rent/ 
/rent/laptops/ 
/rent/desktops-workstations/ 
/rent/servers/ 
/rent/networking-equipment/ 
/rent/projectors-events/ 
/rent/peripherals/ 
/buy/ 
/build/ 
/network-support/ 
/e-waste/ 
/cctv/ (footer-only) 
/industries/ 
/about/ 
/contact/ 
/get-a-quote/ 
/blog/ 
/privacy-policy/ 
/terms/ 
/thank-you/ 
404

MAIN NAV (in this order): Rent (dropdown with the 6 rent subpages), Buy, Build, Network & Support, E-Waste, Industries, About, Contact, then a "Get a Quote" button. Mobile: hamburger menu with the same items.

SEO RULES
Every page has a unique title (about 60 chars), meta description (about 155 chars), one H1, logical H2/H3, canonical URL, Open Graph and Twitter tags, descriptive image alt text, and internal links to related pages. Key pages have roughly 500+ words of real, specific copy with an FAQ. JSON-LD where applicable: Organization (all pages), Service (service pages), FAQPage (pages with FAQ), BreadcrumbList (all but home). Do NOT output Product or Offer schema while prices are placeholders.

DEFINITION OF DONE for every task
- npm run build passes with zero errors and zero warnings you can fix.
- No console errors in the browser.
- Looks correct at 360px, 768px, 1280px.
- No rule above is violated.
- Summarise what you changed and list any assumptions.
