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

export type PdfShareStatus = 'shared' | 'cancelled' | 'downloaded';

export interface PdfShareResult {
  status: PdfShareStatus;
  download?: PdfDownloadResult;
}

export function buildPdfFile(doc: jsPDF, filename: string): File {
  const blob = doc.output('blob');
  return new File([blob], filename, { type: 'application/pdf' });
}

/** Shares the actual PDF file when supported; otherwise downloads it with a visible backup link. */
export async function sharePdfFile(doc: jsPDF, filename: string): Promise<PdfShareResult> {
  const nav = navigator as Navigator & {
    canShare?: (data: { files?: File[] }) => boolean;
  };

  if (typeof nav.share === 'function' && typeof window.File === 'function') {
    try {
      const file = buildPdfFile(doc, filename);
      const fileShareAllowed = typeof nav.canShare !== 'function' || nav.canShare({ files: [file] });
      if (fileShareAllowed) {
        await nav.share({ files: [file], title: 'iLoveMyProfit Report' });
        return { status: 'shared' };
      }
    } catch (err) {
      // User closed the share sheet — not an error, and nothing to fall back to.
      if ((err as DOMException)?.name === 'AbortError') return { status: 'cancelled' };
    }
  }

  return { status: 'downloaded', download: downloadPdf(doc, filename) };
}
