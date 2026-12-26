import type { jsPDF } from 'jspdf';

export interface PdfDownloadResult {
  url: string;
  filename: string;
}

/**
 * Downloads a PDF via a Blob URL and a temporarily appended hidden anchor,
 * which works across mobile and desktop browsers where direct doc.save()
 * navigation can be blocked. Returns a backup link for restricted previews.
 */
export function downloadPdf(doc: jsPDF, filename: string): PdfDownloadResult {
  const blob = doc.output('blob');
  const url = URL.createObjectURL(new Blob([blob], { type: 'application/pdf' }));

  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  // Hidden but rendered: display:none anchors can be ignored by some mobile browsers.
  a.style.position = 'fixed';
  a.style.opacity = '0';
  a.style.pointerEvents = 'none';
  document.body.appendChild(a);
  a.click();

  // Some mobile browsers start the download asynchronously; removing the
  // anchor too early can abort it, so wait a full frame budget.
  setTimeout(() => {
    if (a.parentNode) a.parentNode.removeChild(a);
  }, 2000);
  setTimeout(() => URL.revokeObjectURL(url), 120000);

  return { url, filename };
}

/**
 * Opens a URL in a new tab via a temporary anchor click. A user-gesture
 * programmatic click is not popup-blocked, unlike window.open from async code.
 */
function openInNewTab(url: string): void {
  const a = document.createElement('a');
  a.href = url;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  a.style.position = 'fixed';
  a.style.opacity = '0';
  a.style.pointerEvents = 'none';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    if (a.parentNode) a.parentNode.removeChild(a);
  }, 1000);
}

export type PdfShareStatus = 'shared' | 'cancelled' | 'downloaded';

export interface PdfShareResult {
  status: PdfShareStatus;
  download?: PdfDownloadResult;
}

export interface PdfShareOptions {
  /** Skips the iLoveMyProfit footer line for clean client-facing messages. */
  omitBrandingFooter?: boolean;
}

/**
 * Mobile path: shares the actual PDF file through the OS share sheet so the
 * user picks WhatsApp with the file attached. Desktop path (or when file
 * sharing is unavailable): downloads the PDF and opens WhatsApp Web with a
 * pre-filled message so the user attaches the downloaded file.
 */
export async function sharePdfFile(
  doc: jsPDF,
  filename: string,
  message = 'Here is my iLoveMyProfit report.',
  options: PdfShareOptions = {}
): Promise<PdfShareResult> {
  const nav = navigator as Navigator & {
    canShare?: (data: { files?: File[] }) => boolean;
  };

  if (typeof nav.share === 'function' && typeof window.File === 'function') {
    try {
      const blob = doc.output('blob');
      const pdfFile = new File([blob], filename, { type: 'application/pdf' });
      const fileShareAllowed = typeof nav.canShare !== 'function' || nav.canShare({ files: [pdfFile] });
      if (fileShareAllowed) {
        await nav.share({ files: [pdfFile], title: 'iLoveMyProfit Report', text: message });
        return { status: 'shared' };
      }
    } catch (err) {
      // User closed the share sheet — not an error, and nothing to fall back to.
      if ((err as DOMException)?.name === 'AbortError') return { status: 'cancelled' };
    }
  }

  // No file-share support: download + open WhatsApp with the full itemized
  // breakdown pre-filled, since the file itself must be attached manually.
  const download = downloadPdf(doc, filename);
  const fullMessage = options.omitBrandingFooter
    ? message
    : `${message}\n\nGenerated via iLoveMyProfit.com (Full PDF report downloaded — attach PDF if needed).`;
  openInNewTab(`https://api.whatsapp.com/send?text=${encodeURIComponent(fullMessage)}`);
  return { status: 'downloaded', download };
}
