import type { jsPDF } from 'jspdf';
import { buildPdf, summaryBox, summaryTable, sectionHeading, type PdfTableRow } from '@/lib/pdfBrand';
import type { Currency } from '@/context/AppContext';
import { formatMoney } from '@/lib/format';

export interface ProfitReportData {
  platformName: string;
  sellingPrice: number;
  productCost: number;
  feePercent: number;
  adCost: number;
  netProfit: number;
  marginPct: number;
  totalFees: number;
  totalCost: number;
  revenue: number;
}

export function generateProfitPdf(doc: jsPDF, data: ProfitReportData, currency: Currency) {
  const s = currency.symbol;
  buildPdf(doc, currency, 'True Profit Report', (ctx) => {
    const { doc: d, margin, pageW } = ctx;
    let y = ctx.headerH + 16;
    const w = pageW - margin * 2;

    y = sectionHeading(d, margin, y, 'Inputs');
    const inputRows: PdfTableRow[] = [
      { label: 'Market / Platform', value: data.platformName },
      { label: 'Selling Price', value: formatMoney(data.sellingPrice, s) },
      { label: 'Product / Making Cost', value: formatMoney(data.productCost, s) },
      { label: 'Platform / Gateway Fee', value: `${data.feePercent}%` },
      { label: 'Ad / Delivery Cost', value: formatMoney(data.adCost, s) },
    ];
    y = summaryTable(d, margin, y, w, inputRows) + 8;

    y = sectionHeading(d, margin, y, 'Itemized Breakdown');
    const boxW = (w - 12) / 3;
    summaryBox(d, margin, y, boxW, 'Net Profit', formatMoney(data.netProfit, s),
      data.netProfit >= 0 ? [5, 150, 105] : [220, 38, 38]);
    summaryBox(d, margin + boxW + 6, y, boxW, 'Profit Margin', `${data.marginPct.toFixed(1)}%`,
      data.netProfit >= 0 ? [5, 150, 105] : [220, 38, 38]);
    summaryBox(d, margin + (boxW + 6) * 2, y, boxW, 'Total Fees', formatMoney(data.totalFees, s), [30, 41, 59]);
    y += 24;

    const resultRows: PdfTableRow[] = [
      { label: 'Revenue', value: formatMoney(data.revenue, s) },
      { label: 'Product Cost', value: formatMoney(data.productCost, s) },
      { label: 'Ad / Delivery Cost', value: formatMoney(data.adCost, s) },
      { label: `Platform Fee (${data.feePercent}%)`, value: formatMoney(data.totalFees, s) },
      { label: 'Net Profit', value: formatMoney(data.netProfit, s),
        tone: data.netProfit >= 0 ? 'green' : 'red' },
    ];
    y = summaryTable(d, margin, y, w, resultRows) + 10;

    d.setFont('helvetica', 'italic');
    d.setFontSize(8);
    d.setTextColor(100, 116, 139);
    d.text('This report is an estimate. Actual platform fees may vary by market, region and promotion.', margin, y);
    return { y };
  });
}
