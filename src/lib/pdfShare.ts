import type { jsPDF } from 'jspdf';

export interface PdfDownloadResult {
  url: string;
  filename: string;
}

/** Creates a browser-visible download and returns a backup link for restricted previews. */
export function downloadPdf(doc: jsPDF, filename: string): PdfDownloadResult {
  const blob = doc.output('blob');
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.rel = 'noopener';
  a.style.display = 'none';
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    if (a.parentNode) a.parentNode.removeChild(a);
  }, 1000);
  setTimeout(() => URL.revokeObjectURL(url), 120000);
  return { url, filename };
}

export type PdfShareStatus = 'shared' | 'downloaded';

export interface PdfShareResult {
  status: PdfShareStatus;
  download?: PdfDownloadResult;
}

/** Shares the actual PDF file when supported; otherwise downloads it with a visible backup link. */
export async function sharePdfFile(doc: jsPDF, filename: string): Promise<PdfShareResult> {
  const nav = navigator as Navigator & {
    canShare?: (data: { files?: File[] }) => boolean;
  };

  if (typeof nav.share === 'function' && typeof window.File === 'function') {
    try {
      const blob = doc.output('blob');
      const file = new File([blob], filename, { type: 'application/pdf' });
      const fileShareAllowed = typeof nav.canShare !== 'function' || nav.canShare({ files: [file] });
      if (fileShareAllowed) {
        await nav.share({ files: [file], title: 'iLoveMyProfit Report' });
        return { status: 'shared' };
      }
    } catch (err) {
      if ((err as DOMException)?.name === 'AbortError') return { status: 'shared' };
    }
  }

  return { status: 'downloaded', download: downloadPdf(doc, filename) };
}
