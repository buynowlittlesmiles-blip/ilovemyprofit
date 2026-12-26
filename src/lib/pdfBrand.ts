import { LogoMark } from '@/components/Logo';
import { formatMoney, formatNumber } from '@/lib/format';
import type { Currency } from '@/context/AppContext';

const BRAND_TAGLINE = 'Generated free at iLoveMyProfit.com — Calculate Profit, Break-Even & Invoices in Seconds';

const BRAND_URL = 'iLoveMyProfit.com';

interface PageCounter {
  page: number;
  total: number;
}

interface RenderCtx {
  doc: jsPDF;
  currency: Currency;
  reportTitle: string;
  margin: number;
  pageW: number;
  pageH: number;
  headerH: number;
  footerH: number;
  counter: PageCounter;
  dateStr: string;
}

type jsPDF = any;

export function buildPdf(
  doc: jsPDF,
  currency: Currency,
  reportTitle: string,
  bodyFn: (ctx: RenderCtx) => { y: number }
) {
  const margin = 14;
  const pageW = doc.internal.pageSize.getWidth();
  const pageH = doc.internal.pageSize.getHeight();
  const headerH = 26;
  const footerH = 14;
  const counter: PageCounter = { page: 0, total: 0 };
  const dateStr = new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  const ctx: RenderCtx = {
    doc,
    currency,
    reportTitle,
    margin,
    pageW,
    pageH,
    headerH,
    footerH,
    counter,
    dateStr,
  };

  counter.page = 1;
  drawChrome(doc, pageW, pageH, margin, headerH, footerH, currency, reportTitle, dateStr, counter);
  let y = headerH + 8;
  const result = bodyFn(ctx);
  counter.total = counter.page;
  // Redraw footers with correct total: we stamped "Page X of ?" already, so we
  // stamp again only if total differs from page (multi-page). Simpler: draw footer
  // text during body when we know total; here we just re-draw the page numbers.
  if (counter.total > 1) {
    // iterate pages to fix the footer page numbers
    for (let p = 1; p <= counter.total; p++) {
      doc.setPage(p);
      // overwrite old footer page text area with white/bg then draw correct
      doc.setFillColor(255, 255, 255);
      doc.rect(margin, pageH - footerH + 4, pageW - margin * 2, 6, 'F');
      doc.setFontSize(8);
      doc.setTextColor(100, 116, 139);
      doc.text(`${BRAND_TAGLINE}`, pageW / 2, pageH - footerH + 9, { align: 'center' });
      doc.text(`Page ${p} of ${counter.total}`, pageW - margin, pageH - footerH + 9, {
        align: 'right',
      });
    }
  }
  return result.y;
}

function drawChrome(
  doc: jsPDF,
  pageW: number,
  pageH: number,
  margin: number,
  headerH: number,
  footerH: number,
  currency: Currency,
  reportTitle: string,
  dateStr: string,
  counter: PageCounter
) {
  const drawHeaderFooter = (pageNum: number) => {
    // Header background
    doc.setFillColor(11, 17, 32);
    doc.rect(0, 0, pageW, headerH, 'F');
    // Accent stripe
    doc.setFillColor(5, 150, 105);
    doc.rect(0, headerH - 1.2, pageW, 1.2, 'F');
    // Logo heart
    drawHeartLogo(doc, margin, 5, 16);
    // Brand + title
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.text(BRAND_URL, margin + 20, 11);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(203, 213, 225);
    doc.text(`${reportTitle}  |  ${dateStr}  |  ${currency.code}`, margin + 20, 18.5);
    // Right side "free tool" tag
    doc.setFontSize(8);
    doc.setTextColor(16, 185, 129);
    doc.text('Free Business Toolkit', pageW - margin, 11, { align: 'right' });

    // Footer line
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.3);
    doc.line(margin, pageH - footerH, pageW - margin, pageH - footerH);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text(BRAND_TAGLINE, pageW / 2, pageH - footerH + 9, { align: 'center' });
    doc.text(`Page ${pageNum}`, pageW - margin, pageH - footerH + 9, { align: 'right' });
  };

  drawHeaderFooter(1);
  doc.internal.events.subscribe('addPage', () => {
    counter.page += 1;
    drawHeaderFooter(counter.page);
  });
}

function drawHeartLogo(doc: jsPDF, x: number, y: number, size: number) {
  const s = size / 24;
  // Draw a simplified heart with a rising chart line.
  doc.setFillColor(16, 185, 129);
  doc.circle(x + 5 * s, y + 6 * s, 4.5 * s, 'F');
  doc.circle(x + 13 * s, y + 6 * s, 4.5 * s, 'F');
  doc.triangle(x + 1.2 * s, y + 9 * s, x + 16.8 * s, y + 9 * s, x + 9 * s, y + 19 * s, 'F');
  // White accent line (chart tick)
  doc.setDrawColor(255, 255, 255);
  doc.setLineWidth(1.6 * s);
  doc.line(x + 5 * s, y + 12 * s, x + 9 * s, y + 8 * s);
  doc.line(x + 9 * s, y + 8 * s, x + 13 * s, y + 11 * s);
}

export function summaryBox(
  doc: jsPDF,
  x: number,
  y: number,
  w: number,
  title: string,
  value: string,
  color: [number, number, number]
) {
  const h = 16;
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(x, y, w, h, 2, 2, 'F');
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.3);
  doc.roundedRect(x, y, w, h, 2, 2, 'S');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text(title.toUpperCase(), x + 4, y + 6);
  doc.setFontSize(12);
  doc.setTextColor(color[0], color[1], color[2]);
  doc.text(value, x + 4, y + 13);
}

export interface PdfTableRow {
  label: string;
  value: string;
  tone?: 'normal' | 'green' | 'red' | 'bold';
}

export function summaryTable(doc: jsPDF, x: number, y: number, w: number, rows: PdfTableRow[]): number {
  const rh = 9;
  doc.setFont('helvetica', 'normal');
  rows.forEach((row, i) => {
    const fillColor = i % 2 === 0 ? [248, 250, 252] : [255, 255, 255];
    doc.setFillColor(fillColor[0], fillColor[1], fillColor[2]);
    doc.rect(x, y + i * rh, w, rh, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.2);
    doc.rect(x, y + i * rh, w, rh, 'S');
    const isBold = row.tone === 'bold' || row.tone === 'green' || row.tone === 'red';
    doc.setFont('helvetica', isBold ? 'bold' : 'normal');
    doc.setFontSize(9);
    if (row.tone === 'green') doc.setTextColor(5, 150, 105);
    else if (row.tone === 'red') doc.setTextColor(220, 38, 38);
    else doc.setTextColor(30, 41, 59);
    doc.text(row.label, x + 4, y + i * rh + 6);
    doc.text(row.value, x + w - 4, y + i * rh + 6, { align: 'right' });
  });
  return y + rows.length * rh;
}

export function sectionHeading(doc: jsPDF, x: number, y: number, text: string): number {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(11, 17, 32);
  doc.text(text, x, y);
  doc.setDrawColor(5, 150, 105);
  doc.setLineWidth(1);
  doc.line(x, y + 2, x + doc.getTextWidth(text), y + 2);
  return y + 8;
}

export function money(v: number, symbol: string): string {
  return formatMoney(v, symbol);
}

export function count(v: number): string {
  return formatNumber(v);
}
