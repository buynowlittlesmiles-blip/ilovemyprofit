# Project memory

## Product intent & audience

- "iLoveMyProfit" — web app with three calculator tabs: Profit Check, Break-Even Goal, and Payment Reminder (tab names canonical).
- Each tool generates a branded PDF report (title: "iLoveMyProfit Report") plus a WhatsApp share flow.
- Audience: small-business/freelancer users, mobile-first, WhatsApp-heavy markets.
- Footer navigation includes content/legal pages: Guides, About Us, Contact Us, Privacy Policy, Terms of Service, Affiliate Disclosure (existence not verified).
- Brand email: ilovemyprofit.official@gmail.com.

## Brand personality & voice

- Professional, polished identity; branding is for sender's own outputs (PDF), not client-facing message text.
- Payment Reminder messages: professionally written, read as if from the user directly — clean, no site mentions/URLs.
- Assistant tone: plain, helpful, action-oriented; toasts phrased as direct instructions.

## Visual design & UX direction

- Stack: Vite + React, Tailwind CSS with custom theme/utility classes.
- In-project toast system (no library); green "downloading now" toast on PDF download.
- Payment Reminder: template switcher bar above the Ready-to-Send Message box — numbered pills (Template 1–3) plus a cycle/switch button; sleek, 1-click wording change.
- Footer top: 3-column desktop grid — logo/tagline, "Tools & Guides" list, "Company & Legal" list; stacks centered on mobile. Bottom bar: copyright left, email right.
- UX pattern: silent success paths — no toast on canceled share sheets; visible backup download link on desktop flows.

## Decisions, constraints & rationale

- Client-facing Payment Reminder messages contain zero iLoveMyProfit branding — no "Sent via iLoveMyProfit.com" signature or any URL — in the Ready-to-Send box, Copy Message text, and WhatsApp message. Branding stays only inside the downloaded PDF.
- Payment Reminder has 9 unique templates (3 per tone: Polite, Firm, Urgent — e.g., gentle nudge/friendly check-in/follow-up; formal reminder/priority/collections warning; 48-hour notice/final notice/escalation). All auto-populate live fields: Client Name, Invoice Amount, Due Date, Days Overdue, Late Fee, Total Payable. Switching tone resets to Template 1.
- PDF date: header uses the user's exact local system date via `toLocaleDateString('en-US', { year:'numeric', month:'short', day:'numeric' })` — never UTC-derived or hardcoded dates (UTC caused wrong-day reports in many timezones).
- WhatsApp share (`src/lib/pdfShare.ts`, shared across all tabs):
  - Mobile with file support: share the actual PDF file plus an itemized text breakdown with real calculated values (facts, no branding/URLs in message text).
  - Desktop / no file-share support: download the PDF AND open `https://api.whatsapp.com/send?text=...` via temporary anchor (`target="_blank" rel="noopener noreferrer"`, popup-blocker-proof) with the breakdown pre-filled.
  - Breakdowns must always be itemized with real numbers — never generic placeholder sentences. Per-tool fields:
    - Profit Check: Platform/Market, Selling Price, Product Cost, Fee %, Ad/Delivery Cost, Total Fees, Net Profit, Profit Margin %.
    - Break-Even Goal: Monthly Fixed Costs, Selling Price, Cost Per Order, Monthly Break-Even Orders, Daily Orders Target, Daily Revenue Target.
    - Payment Reminder: invoice facts plus the full reminder message (branding-free per above).
- PDF download uses Blob + temporary hidden anchor; backup link remains as fallback.
- Footer tool links deep-link to homepage tabs via hashes (e.g., `/#breakeven`).
- PDF/download/share helpers centralized in shared lib (`src/lib/pdfShare.ts`, `src/lib/pdfBrand.ts`) rather than duplicated per tab.

## Open questions & assumptions

- Exact PDF branding assets (logo, colors, fonts) not yet captured.
- Whether WhatsApp Web/desktop needs deeper integration is unresolved.
- `navigator.share`-with-files edge cases beyond the desktop fallback not documented; feature-detection assumed sufficient.
- Footer legal/content pages — actual routes not verified to exist.