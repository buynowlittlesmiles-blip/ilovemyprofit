# Project memory

## Product intent & audience

- "iLoveMyProfit" — web app with three calculator tabs: Profit Check, Break-Even Goal, and Payment Reminder (tab names canonical).
- Each tool generates a branded PDF report (title: "iLoveMyProfit Report") plus a WhatsApp share flow.
- Audience: small-business/freelancer users, mobile-first, WhatsApp-heavy markets.
- Footer includes content/legal pages: Guides, About Us, Contact Us, Privacy Policy, Terms of Service, Affiliate Disclosure (existence not fully verified).
- Brand email: ilovemyprofit.official@gmail.com.
- SEO growth direction: dedicated crawlable URLs per tool and per platform (fee-calculator landing pages), monetized via recurring software affiliate partners.

## Brand personality & voice

- Professional, polished identity; branding is for sender's own outputs (PDF), not client-facing message text.
- Payment Reminder messages: professionally written, read as if from the user directly — clean, no site mentions/URLs.
- Assistant tone: plain, helpful, action-oriented; toasts phrased as direct instructions.

## Visual design & UX direction

- Stack: Vite + React, Tailwind CSS with custom theme/utility classes.
- In-project toast system (no library); green "downloading now" toast on PDF download.
- Payment Reminder: template switcher bar — numbered pills (Template 1–3) plus cycle button; 9 templates (3 tones: Polite/Firm/Urgent), switching tone resets to Template 1.
- Footer renders exactly ONCE app-wide (a wrapper that mounted a second Footer/NavBar was removed). Top: 3-column desktop grid — logo/tagline, "Tools & Guides", "Company & Legal" — plus "Popular Platform Calculators" link grid. Bottom bar: single horizontal flex row on desktop (stacks mobile): copyright left, centered "Built with ♥" (spaced heart), clickable email right with mail icon.
- Affiliate "Recommended Business Software" section: 4-card SaaS comparison grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch`), uniform card height via `flex flex-col justify-between h-full p-5 rounded-2xl border`, CTAs bottom-aligned. Cards: favicon (Google s2 favicons, 40×40 rounded container with initials fallback) + offer pill badge. Shown on Home (above bottom Adsterra banner), all tool/platform routes, and /guides. Zoho Books removed from the section (2025 update).
- UX pattern: silent success paths — no toast on canceled share sheets; visible backup download link on desktop flows.

## Decisions, constraints & rationale

- Preserve exactly: existing design/theme colors, Adsterra ad slots, multi-currency selector, PDF export, WhatsApp share, core calculator logic.
- Client-facing Payment Reminder messages contain zero iLoveMyProfit branding — branding stays only in the PDF.
- Affiliates in central `affiliates.ts`: Systeme.io and Hostinger live with active emerald sponsored CTAs (`target="_blank" rel="noopener noreferrer sponsored"`); Brevo and GetResponse pending — render muted disabled "Coming Soon" buttons (cards with empty URLs hidden on calculator tabs, shown in software directory). Pasting a URL activates the card.
- All 11 SEO routes are client-side (SPA) with `public/_redirects` (`/* /index.html 200`):
  - Tool routes: `/profit-calculator`, `/break-even-calculator`, `/payment-reminder-generator`; `/` defaults to Profit Check.
  - Platform routes (pre-select platform + default fee in Profit Check, dynamic `<title>`/meta description, ~250-word fee guide + 3 FAQs): `/shopify-profit-calculator` (2.9%), `/amazon-fba-profit-calculator` (15%), `/ebay-profit-calculator` (13.25%), `/etsy-profit-calculator` (6.5%), `/tiktok-shop-profit-calculator` (6%), `/upwork-fee-calculator` (10%), `/fiverr-fee-calculator` (20%), `/daraz-profit-calculator` (12%).
- URL sync is enforced: tool tab clicks and major-platform dropdown selection navigate to their routes (real navigation, not just state); active tab derived from URL. Logo is a plain home link (never nested inside another link).
- Internal linking: "Popular Platform Calculators" grid in Footer and /guides links all 11 URLs; `public/sitemap.xml` lists all 11 (`https://ilovemyprofit.com/...`).
- PDF date: header uses user's exact local system date via `toLocaleDateString('en-US', …)` — never UTC-derived or hardcoded.
- WhatsApp share (`src/lib/pdfShare.ts`, shared across tabs): mobile-with-file-support shares PDF + itemized text breakdown with real values; desktop fallback downloads PDF and opens WhatsApp `send?text=` via temporary anchor. Breakdowns always itemized with real numbers — never placeholders.
- PDF download uses Blob + temporary hidden anchor with backup link fallback; helpers centralized in `src/lib/pdfShare.ts`, `src/lib/pdfBrand.ts`.
- Profit Check accepts `presetPlatform`/`presetFee` props so platform pages pre-select calculator state.

## Open questions & assumptions

- Exact PDF branding assets (logo, colors, fonts) not yet captured.
- Brevo, GetResponse affiliate URLs pending — paste into `affiliates.ts` when ready (Zoho Books removed entirely).
- Footer legal/content pages — actual routes not fully verified.
- Recent URL-sync, footer dedup, and 4-column affiliate grid changes verified via typecheck/build only; runtime click-through (tab switch, platform selection, favicon fallback, 4-col layout) not browser-tested yet.
- `navigator.share`-with-files edge cases beyond the desktop fallback not documented; feature-detection assumed sufficient.
- Pre-existing lint errors in RecentCalculations and pdfBrand (untouched files).