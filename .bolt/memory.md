# Project memory

## Product intent & audience

- "iLoveMyProfit" — web app with three calculator tabs: Profit Check, Break-Even Goal, and Payment Reminder (tab names now canonical per user).
- Each tool generates a branded PDF report (title: "iLoveMyProfit Report") with per-tool summary text: Profit = net profit + margin; Break-Even = target orders + daily goals; Payment Reminder = client, days overdue, total payable.
- Core flows: PDF download, PDF sharing via WhatsApp. Audience: small-business/freelancer users, mobile-first, WhatsApp-heavy markets.
- Footer navigation includes content/legal pages: Guides, About Us, Contact Us, Privacy Policy, Terms of Service, Affiliate Disclosure (pages may exist or be aspirational).
- Brand email: ilovemyprofit.official@gmail.com.

## Brand personality & voice

- Professional, polished identity ("iLoveMyProfit" branding on PDFs and footer).
- Assistant tone: plain, helpful, action-oriented; toasts phrased as direct instructions (e.g., "PDF downloaded! Attach it directly in WhatsApp.").

## Visual design & UX direction

- Stack: Vite + React, Tailwind CSS with custom theme/utility classes.
- Toast system built in-project (no external library); green "downloading now" toast on PDF download.
- Footer top section: 3-column desktop grid — (1) logo + short tagline, (2) "Tools & Guides" vertical list, (3) "Company & Legal" vertical list; stacks cleanly (centered) on mobile. Bottom bar: copyright left, email right.
- UX pattern: silent success paths — no message when user cancels a share sheet; visible backup link on downloads for hesitant browsers.

## Decisions, constraints & rationale

- WhatsApp share flow (shared handler in `src/lib/pdfShare.ts`, used by all three tabs):
  - Mobile with file support (`navigator.canShare` + files check): `navigator.share({ files: [pdfFile], title: 'iLoveMyProfit Report', text: summaryText })`.
  - Desktop / no file-share support: download PDF AND open `https://api.whatsapp.com/send?text=...` in a new tab via temporary `<a target="_blank" rel="noopener noreferrer">` click (popup-blocker-proof), plus toast "PDF downloaded! Attach it directly in WhatsApp."
- PDF download uses Blob + hidden anchor link kept briefly in DOM; backup link remains as fallback.
- Footer tool links deep-link to homepage tabs via hashes (e.g., `/#breakeven`); revisit if routing changes.
- PDF/download/share helpers centralized in shared lib rather than duplicated per tab.

## Open questions & assumptions

- Exact PDF branding assets (logo, colors, fonts) not yet captured.
- Assumed all three tabs share identical PDF behavior beyond their summary text.
- Whether WhatsApp Web/desktop needs deeper integration is unresolved.
- `navigator.share`-with-files edge cases beyond the desktop fallback not documented; feature-detection assumed sufficient.
- Footer legal/content pages (Guides, About, etc.) — actual pages/routes not yet verified to exist.