import type { jsPDF } from 'jspdf';
import { buildPdf, summaryBox, summaryTable, sectionHeading, type PdfTableRow } from '@/lib/pdfBrand';
import type { Currency } from '@/context/AppContext';
import { formatMoney, formatNumber } from '@/lib/format';

export interface BreakEvenReportData {
  monthlyFixedCosts: number;
  avgSellingPrice: number;
  costPerOrder: number;
  breakevenOrders: number;
  dailyOrders: number;
  dailyRevenueTarget: number;
  profitPerOrder: number;
}

export function generateBreakEvenPdf(doc: jsPDF, data: BreakEvenReportData, currency: Currency) {
  const s = currency.symbol;
  buildPdf(doc, currency, 'Break-Even & Daily Sales Goal Report', (ctx) => {
    const { doc: d, margin, pageW } = ctx;
    let y = ctx.headerH + 16;
    const w = pageW - margin * 2;

    y = sectionHeading(d, margin, y, 'Inputs');
    const inputRows: PdfTableRow[] = [
      { label: 'Monthly Fixed Costs', value: formatMoney(data.monthlyFixedCosts, s) },
      { label: 'Average Selling Price', value: formatMoney(data.avgSellingPrice, s) },
      { label: 'Cost Per Order', value: formatMoney(data.costPerOrder, s) },
      { label: 'Profit Per Order', value: formatMoney(data.profitPerOrder, s) },
    ];
    y = summaryTable(d, margin, y, w, inputRows) + 8;

    y = sectionHeading(d, margin, y, 'Targets');
    const boxW = (w - 12) / 3;
    summaryBox(d, margin, y, boxW, 'Break-Even Orders / mo', formatNumber(data.breakevenOrders), [30, 41, 59]);
    summaryBox(d, margin + boxW + 6, y, boxW, 'Daily Orders Needed', formatNumber(data.dailyOrders, 1), [30, 41, 59]);
    summaryBox(d, margin + (boxW + 6) * 2, y, boxW, 'Daily Revenue Target', formatMoney(data.dailyRevenueTarget, s), [5, 150, 105]);
    y += 24;

    const resultRows: PdfTableRow[] = [
      { label: 'Break-Even Orders (Monthly)', value: formatNumber(data.breakevenOrders) },
      { label: 'Daily Orders Needed (30-day basis)', value: formatNumber(data.dailyOrders, 1) },
      { label: 'Daily Revenue Target', value: formatMoney(data.dailyRevenueTarget, s), tone: 'green' },
    ];
    y = summaryTable(d, margin, y, w, resultRows) + 10;

    d.setFont('helvetica', 'italic');
    d.setFontSize(8);
    d.setTextColor(100, 116, 139);
    d.text('Targets based on a standard 30-day month. Adjust for seasonality and growth targets.', margin, y);
    return { y };
  });
}
