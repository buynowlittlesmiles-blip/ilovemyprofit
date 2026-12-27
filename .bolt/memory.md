# Project memory

## Product intent & audience

- "iLoveMyProfit" — web app with three calculator tabs: Profit Check, Break-Even Goal, and Payment Reminder (tab names canonical).
- Each tool generates a branded PDF report (title: "iLoveMyProfit Report") plus a WhatsApp share flow.
- Audience: small-business/freelancer users, mobile-first, WhatsApp-heavy markets.
- Footer navigation includes content/legal pages: Guides, About Us, Contact Us, Privacy Policy, Terms of Service, Affiliate Disclosure (existence not fully verified).
- Brand email: ilovemyprofit.official@gmail.com.
- SEO growth direction: dedicated crawlable URLs per tool and per platform (fee-calculator landing pages), monetized via recurring software affiliate partners.

## Brand personality & voice

- Professional, polished identity; branding is for sender's own outputs (PDF), not client-facing message text.
- Payment Reminder messages: professionally written, read as if from the user directly — clean, no site mentions/URLs.
- Assistant tone: plain, helpful, action-oriented; toasts phrased as direct instructions.

## Visual design & UX direction

- Stack: Vite + React, Tailwind CSS with custom theme/utility classes.
- In-project toast system (no library); green "downloading now" toast on PDF download.
- Payment Reminder: template switcher bar above the Ready-to-Send Message box — numbered pills (Template 1–3) plus a cycle/switch button; 9 templates (3 tones: Polite/Firm/Urgent), switching tone resets to Template 1.
- Footer top: 3-column desktop grid — logo/tagline, "Tools & Guides", "Company & Legal" — plus a "Popular Platform Calculators" link grid; stacks centered on mobile. Bottom bar: copyright left, email right.
- Affiliate cards: badge + headline + description + CTA (sponsored `target="_blank"` links); pending partners render as "Link Coming Soon" on /guides only.
- UX pattern: silent success paths — no toast on canceled share sheets; visible backup download link on desktop flows.

## Decisions, constraints & rationale

- Preserve exactly: existing design/theme colors, Adsterra ad slots, multi-currency selector, PDF export, WhatsApp share.
- Client-facing Payment Reminder messages contain zero iLoveMyProfit branding — no signature or URL in Ready-to-Send box, Copy Message text, or WhatsApp message. Branding stays only in the PDF.
- Affiliates live in one central `affiliates.ts` config: Systeme.io (live, shows under Profit Check + Payment Reminder) and Hostinger (live, under Break-Even Goal); Brevo, GetResponse, Zoho Books entries exist with `url: ""` — cards with empty URLs are hidden on calculator tabs (zero broken `#` links) and shown only in the /guides "Recommended Business Software" directory strip. Pasting a URL into config activates the card automatically.
- All 11 SEO routes are client-side (SPA) with `public/_redirects` containing `/* /index.html 200` so refreshes never 404:
  - Tool routes: `/profit-calculator`, `/break-even-calculator`, `/payment-reminder-generator` (open the respective tab).
  - Platform routes (pre-select platform + default fee in Profit Check, dynamic `<title>`/meta description, ~250-word fee guide + 3 FAQs below calculator): `/shopify-profit-calculator` (2.9%), `/amazon-fba-profit-calculator` (15%), `/ebay-profit-calculator` (13.25%), `/etsy-profit-calculator` (6.5%), `/tiktok-shop-profit-calculator` (6%), `/upwork-fee-calculator` (10%), `/fiverr-fee-calculator` (20%), `/daraz-profit-calculator` (12%).
- Internal linking: "Popular Platform Calculators" grid in Footer and on /guides links all 11 URLs; `public/sitemap.xml` lists all 11 (`https://ilovemyprofit.com/...`).
- PDF date: header uses user's exact local system date via `toLocaleDateString('en-US', { year:'numeric', month:'short', day:'numeric' })` — never UTC-derived or hardcoded (UTC caused wrong-day reports).
- WhatsApp share (`src/lib/pdfShare.ts`, shared across all tabs): mobile-with-file-support shares the PDF file plus itemized text breakdown with real calculated values; desktop fallback downloads the PDF and opens `https://api.whatsapp.com/send?text=...` via temporary anchor (`target="_blank" rel="noopener noreferrer"`). Breakdowns must always be itemized with real numbers — never generic placeholders. Per-tool fields: Profit Check (Platform, Selling Price, Product Cost, Fee %, Ad/Delivery Cost, Total Fees, Net Profit, Margin %); Break-Even Goal (Fixed Costs, Selling Price, Cost Per Order, Monthly Break-Even Orders, Daily Orders Target, Daily Revenue Target); Payment Reminder (invoice facts + branding-free message).
- PDF download uses Blob + temporary hidden anchor with backup link fallback; helpers centralized in shared libs (`src/lib/pdfShare.ts`, `src/lib/pdfBrand.ts`).
- Profit Check accepts `presetPlatform`/`presetFee` props so platform pages can pre-select the calculator state.

## Open questions & assumptions

- Exact PDF branding assets (logo, colors, fonts) not yet captured.
- Brevo, GetResponse, Zoho Books affiliate URLs pending — paste into `affiliates.ts` when ready.
- Footer legal/content pages — actual routes not fully verified.
- New SPA routes verified via build/typecheck only; runtime behavior of platform pages (preset selection, dynamic meta) not browser-tested yet.
- `navigator.share`-with-files edge cases beyond the desktop fallback not documented; feature-detection assumed sufficient.