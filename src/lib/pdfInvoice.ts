import type { jsPDF } from 'jspdf';
import { buildPdf, summaryBox, summaryTable, sectionHeading, type PdfTableRow } from '@/lib/pdfBrand';
import type { Currency } from '@/context/AppContext';
import type { FeeMode, Stage } from '@/lib/reminderTemplates';
import { formatMoney, formatDate } from '@/lib/format';

export interface InvoiceReportData {
  clientName: string;
  senderName: string;
  amount: number;
  dueDate: string;
  lateFeePercent: number;
  feeMode: FeeMode;
  tone: string;
  status: Stage;
  daysLeft: number;
  daysOverdue: number;
  lateFeeAmount: number;
  totalPayable: number;
  message: string;
}

export function statusText(data: Pick<InvoiceReportData, 'status' | 'daysLeft' | 'daysOverdue'>): string {
  if (data.status === 'overdue') return `${data.daysOverdue} day${data.daysOverdue === 1 ? '' : 's'} overdue`;
  if (data.status === 'today') return 'Due today';
  if (data.daysLeft >= 1) return `Due in ${data.daysLeft} day${data.daysLeft === 1 ? '' : 's'}`;
  return 'Awaiting due date';
}

export function generateInvoicePdf(doc: jsPDF, data: InvoiceReportData, currency: Currency) {
  const s = currency.symbol;
  buildPdf(doc, currency, 'Payment Reminder Notice', (ctx) => {
    const { doc: d, margin, pageW, pageH, footerH } = ctx;
    let y = ctx.headerH + 16;
    const w = pageW - margin * 2;

    const feeLabel =
      data.lateFeePercent > 0
        ? `${data.lateFeePercent}%${data.feeMode === 'perday' ? '/day' : ' flat'}${
            data.status === 'overdue' ? ` — ${formatMoney(data.lateFeeAmount, s)} applied` : ' — not applied yet'
          }`
        : 'None';

    y = sectionHeading(d, margin, y, 'Invoice Details');
    const inputRows: PdfTableRow[] = [
      { label: 'Client Name', value: data.clientName || '-' },
      { label: 'From', value: data.senderName || '-' },
      { label: 'Pending Amount', value: formatMoney(data.amount, s) },
      { label: 'Due Date', value: data.dueDate ? formatDate(data.dueDate) : '-' },
      { label: 'Status', value: statusText(data) },
      { label: 'Late Fee', value: feeLabel },
      { label: 'Total Payable', value: formatMoney(data.totalPayable, s), tone: 'bold' },
    ];
    y = summaryTable(d, margin, y, w, inputRows) + 8;

    y = sectionHeading(d, margin, y, 'Message Preview');
    const boxW = (w - 6) / 2;
    summaryBox(d, margin, y, boxW, 'Tone', data.tone, [30, 41, 59]);
    summaryBox(d, margin + boxW + 6, y, boxW, 'Status', statusText(data), [220, 38, 38]);
    y += 22;

    const msgLines = d.splitTextToSize(data.message, w - 8) as string[];
    const boxH = msgLines.length * 5 + 10;
    if (y + boxH > pageH - footerH - 6) {
      d.addPage();
      y = ctx.headerH + 16;
    }
    d.setFillColor(248, 250, 252);
    d.roundedRect(margin, y, w, boxH, 2, 2, 'F');
    d.setDrawColor(226, 232, 240);
    d.roundedRect(margin, y, w, boxH, 2, 2, 'S');
    d.setFont('helvetica', 'normal');
    d.setFontSize(9);
    d.setTextColor(30, 41, 59);
    msgLines.forEach((line, i) => {
      d.text(line, margin + 4, y + 8 + i * 5);
    });
    return { y };
  });
}
