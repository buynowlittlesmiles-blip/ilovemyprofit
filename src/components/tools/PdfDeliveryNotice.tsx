import { CheckCircle2, Download } from 'lucide-react';

interface PdfDeliveryNoticeProps {
  message: string;
  downloadUrl: string | null;
  filename: string;
}

export function PdfDeliveryNotice({ message, downloadUrl, filename }: PdfDeliveryNoticeProps) {
  return (
    <div role="status" className="mt-3 rounded-lg bg-accent/10 px-3 py-2 text-xs font-medium text-accent animate-fade-up">
      <p className="flex items-start gap-2">
        <CheckCircle2 size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
        <span>{message}</span>
      </p>
      {downloadUrl && (
        <a
          href={downloadUrl}
          download={filename}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-accent/30 bg-card px-2.5 py-1.5 font-semibold text-accent transition-colors hover:bg-accent/10"
        >
          <Download size={13} aria-hidden="true" />
          Tap here to download the PDF
        </a>
      )}
    </div>
  );
}
