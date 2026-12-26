# Project memory

## Product intent & audience

- Utility web app with three calculator tabs: Profit, Break-Even, and Invoice Reminder (names inferred from assistant turn).
- Key flows: branded PDF report generation, PDF download, and PDF sharing via WhatsApp.
- Audience likely small-business/freelancer users on mobile and desktop; WhatsApp sharing suggests mobile-first usage in WhatsApp-heavy markets.

## Brand personality & voice

- Branded PDF output implies a professional, polished identity.
- Assistant tone: plain, helpful, action-oriented (e.g., toasts phrased as instructions: "PDF downloaded — open WhatsApp and attach this file").

## Visual design & UX direction

- Stack: Vite + React, Tailwind CSS with a custom theme file containing utility classes.
- Toast notification system (built in-project, no external library); green "downloading now" toast on PDF download.
- UX patterns: silent success paths — intentionally no message when user cancels a share sheet, so it doesn't feel like an error.
- Downloads should include a visible backup link as fallback for hesitant browsers.

## Decisions, constraints & rationale

- PDF downloads use Blob + hidden anchor link (kept in DOM briefly) for cross-browser reliability; a backup link remains as fallback.
- WhatsApp sharing: generate real PDF `File` object and call `navigator.share({ files: [pdfFile] })` on mobile; on desktop without file-share support, auto-download the PDF and show a toast instructing the user to attach it manually in WhatsApp.
- PDF/download/share helpers are centralized/shared across all three calculator tabs rather than duplicated.
- Toast system added in-project since none existed.

## Open questions & assumptions

- Exact branding (logo, colors, fonts) used in the PDF is not yet captured.
- Assumed all three tabs share identical PDF behavior; per-tab differences unknown.
- Whether WhatsApp Web/desktop flows need deeper integration is unresolved.
- Browser support matrix for `navigator.share` with files assumed handled by the desktop fallback; no feature-detection edge cases documented.