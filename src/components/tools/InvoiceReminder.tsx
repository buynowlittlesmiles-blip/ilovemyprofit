import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Eraser, Download, MessageCircle, Copy, Check, Clock, AlertCircle, RefreshCw } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { Card } from '@/components/Card';
import { NumField, num } from './NumField';
import { formatMoney, todayISO, formatDate } from '@/lib/format';
import { generateInvoicePdf, type InvoiceReportData } from '@/lib/pdfInvoice';
import { TEMPLATES } from '@/lib/reminderTemplates';
import { downloadPdf, sharePdfFile, type PdfDownloadResult } from '@/lib/pdfShare';
import { useToast } from '@/components/Toast';
import { PdfDeliveryNotice } from './PdfDeliveryNotice';
import { jsPDF } from 'jspdf';

const TONES = [
  { id: 'Polite', desc: 'Friendly nudge' },
  { id: 'Firm', desc: 'Clear & direct' },
  { id: 'Urgent', desc: 'Final notice' },
] as const;

type Tone = (typeof TONES)[number]['id'];

export function InvoiceReminder({
  presetLateFee,
  presetSample,
}: {
  presetLateFee?: string;
  presetSample?: boolean;
} = {}) {
  const { currency, addRecent } = useApp();
  const { showToast } = useToast();
  const [clientName, setClientName] = useState(presetSample ? 'Acme Trading Co.' : '');
  const [senderName, setSenderName] = useState('');
  const [amount, setAmount] = useState(presetSample ? '45000' : '');
  const [dueDate, setDueDate] = useState(() => {
    if (!presetSample) return '';
    const d = new Date();
    d.setDate(d.getDate() - 7);
    return d.toISOString().split('T')[0];
  });
  const [lateFeePct, setLateFeePct] = useState(presetLateFee ?? '0');
  const [tone, setTone] = useState<Tone>('Polite');
  const [templateIdx, setTemplateIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [download, setDownload] = useState<PdfDownloadResult | null>(null);

  const loadExample = () => {
    setClientName('Acme Trading Co.');
    setAmount('45000');
    const d = new Date();
    d.setDate(d.getDate() - 7);
    setDueDate(d.toISOString().split('T')[0]);
    setLateFeePct('2');
    setTone('Firm');
    setTemplateIdx(0);
  };

  useEffect(() => {
    if (!presetSample) return;
    setClientName('Acme Trading Co.');
    setAmount('45000');
    const d = new Date();
    d.setDate(d.getDate() - 7);
    setDueDate(d.toISOString().split('T')[0]);
    if (presetLateFee) setLateFeePct(presetLateFee);
    setTone('Polite');
    setTemplateIdx(0);
  }, [presetSample, presetLateFee]);

  const clearAll = () => {
    setClientName('');
    setSenderName('');
    setAmount('');
    setDueDate('');
    setLateFeePct('0');
    setTone('Polite');
    setTemplateIdx(0);
  };

  const amt = num(amount);
  const fee = num(lateFeePct);

  const daysOverdue = useMemo(() => {
    if (!dueDate) return 0;
    const due = new Date(dueDate + 'T00:00:00').getTime();
    const now = new Date(todayISO() + 'T00:00:00').getTime();
    return Math.max(0, Math.floor((now - due) / 86400000));
  }, [dueDate]);

  // A late fee only applies once the due date has actually passed.
  const appliedFee = daysOverdue >= 1 ? fee : 0;
  const lateFeeAmount = (amt * appliedFee) / 100;
  const totalPayable = amt + lateFeeAmount;

  const message = useMemo(() => {
    const vars = {
      name: clientName.trim() || 'there',
      amtStr: formatMoney(amt, currency.symbol),
      totalStr: formatMoney(totalPayable, currency.symbol),
      dueStr: dueDate ? formatDate(dueDate) : 'the agreed due date',
      days: daysOverdue,
      fee: appliedFee,
      senderName: senderName.trim(),
    };
    const templates = TEMPLATES[tone];
    return templates[templateIdx % templates.length](vars);
  }, [clientName, amt, totalPayable, dueDate, daysOverdue, appliedFee, tone, templateIdx, currency.symbol, senderName]);

  const cycleTemplate = () => {
    setTemplateIdx((i) => (i + 1) % TEMPLATES[tone].length);
  };

  const selectTemplate = (idx: number) => {
    setTemplateIdx(idx);
  };

  const changeTone = (t: Tone) => {
    setTone(t);
    setTemplateIdx(0);
  };

  const saveAndLog = () => {
    const data: InvoiceReportData = {
      clientName,
      senderName: senderName.trim(),
      amount: amt,
      dueDate,
      lateFeePercent: appliedFee,
      tone,
      daysOverdue,
      lateFeeAmount,
      totalPayable,
      message,
    };
    addRecent({
      type: 'invoice',
      label: `Reminder — ${clientName || 'Client'}`,
      subline: `${formatMoney(totalPayable, currency.symbol)} · ${daysOverdue > 0 ? `${daysOverdue}d overdue` : 'not overdue'}`,
    });
    return data;
  };

  const buildDoc = (): jsPDF => {
    saveAndLog();
    const doc = new jsPDF();
    generateInvoicePdf(doc, {
      clientName,
      senderName: senderName.trim(),
      amount: amt,
      dueDate,
      lateFeePercent: appliedFee,
      tone,
      daysOverdue,
      lateFeeAmount,
      totalPayable,
      message,
    }, currency);
    return doc;
  };

  const whatsappMessage = [
    `Client Name: ${clientName.trim() || '—'}`,
    `Invoice Amount: ${formatMoney(amt, currency.symbol)}`,
    `Due Date: ${dueDate ? formatDate(dueDate) : '—'}`,
    `Days Overdue: ${daysOverdue}`,
    `Late Fee (${appliedFee}%): ${formatMoney(lateFeeAmount, currency.symbol)}`,
    `Total Payable: ${formatMoney(totalPayable, currency.symbol)}`,
    '',
    message,
  ].join('\n');

  const handlePdf = () => {
    const doc = buildDoc();
    const result = downloadPdf(doc, 'iLoveMyProfit-Payment-Reminder.pdf');
    setDownload(result);
    setNotice('PDF download started. If it did not appear, use the link below.');
    showToast('Your PDF notice is downloading now.', 'success');
  };

  const handleWhatsApp = async () => {
    const doc = buildDoc();
    const result = await sharePdfFile(
      doc,
      'iLoveMyProfit-Payment-Reminder.pdf',
      whatsappMessage,
      { omitBrandingFooter: true }
    );
    if (result.status === 'downloaded') {
      setDownload(result.download ?? null);
      setNotice('Your browser cannot attach files directly. Download the PDF below, then attach it in WhatsApp.');
      showToast('PDF downloaded! Attach it directly in WhatsApp.', 'info');
      setTimeout(() => setNotice(null), 6000);
    }
  };

  const handleCopy = async () => {
    saveAndLog();
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <div className="grid gap-5 lg:grid-cols-2">
      {/* ============ LEFT: INPUTS ============ */}
      <Card as="section" ariaLabel="Payment reminder inputs" className="p-5 sm:p-6">
        <div className="mb-5 flex items-center justify-between gap-2">
          <h2 className="text-base font-bold text-ink">Invoice Details</h2>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={loadExample}
              className="flex items-center gap-1.5 rounded-lg border border-line bg-app px-3 py-1.5 text-xs font-semibold text-muted transition-colors hover:border-accent hover:text-accent"
            >
              <Sparkles size={13} aria-hidden="true" />
              Load Example
            </button>
            <button
              type="button"
              onClick={clearAll}
              className="flex items-center gap-1.5 rounded-lg border border-line bg-app px-3 py-1.5 text-xs font-semibold text-muted transition-colors hover:border-red-400 hover:text-red-500"
            >
              <Eraser size={13} aria-hidden="true" />
              Clear
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="inv-client" className="text-sm font-medium text-ink">
              Client Name <span className="text-red-500" aria-hidden="true">*</span>
            </label>
            <input
              id="inv-client"
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="e.g. Acme Trading Co."
              className="rounded-xl border border-line bg-app px-3.5 py-2.5 text-sm font-semibold text-ink outline-none transition-colors duration-200 placeholder:font-normal placeholder:text-muted/70 focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="inv-sender" className="text-sm font-medium text-ink">
              Your Name / Business Name <span className="text-xs font-normal text-muted">(optional)</span>
            </label>
            <input
              id="inv-sender"
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              placeholder="e.g. Mohsin Traders"
              className="rounded-xl border border-line bg-app px-3.5 py-2.5 text-sm font-semibold text-ink outline-none transition-colors duration-200 placeholder:font-normal placeholder:text-muted/70 focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>

          <NumField
            id="inv-amount"
            label="Pending Amount"
            value={amount}
            onChange={setAmount}
            symbol={currency.symbol}
            required
          />

          <div className="flex flex-col gap-1.5">
            <label htmlFor="inv-due" className="text-sm font-medium text-ink">
              Due Date
            </label>
            <input
              id="inv-due"
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="tnum rounded-xl border border-line bg-app px-3.5 py-2.5 text-sm font-semibold text-ink outline-none transition-colors duration-200 focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
          </div>

          <NumField id="inv-fee" label="Late Fee % (optional)" value={lateFeePct} onChange={setLateFeePct} suffix="%" />
          {daysOverdue <= 0 && (
            <p className="flex items-center gap-1.5 rounded-lg bg-amber-500/10 px-3 py-2 text-xs font-medium text-amber-700 dark:text-amber-400">
              <Clock size={12} aria-hidden="true" />
              Not overdue yet — late fee applies once due date passes
            </p>
          )}

          <fieldset>
            <legend className="mb-2 text-sm font-medium text-ink">Message Tone</legend>
            <div className="flex flex-wrap gap-2">
              {TONES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => changeTone(t.id)}
                  aria-pressed={tone === t.id}
                  className={`flex flex-col items-start rounded-xl px-4 py-2.5 transition-all duration-200 ${
                    tone === t.id
                      ? 'bg-accent text-white shadow-sm'
                      : 'border border-line bg-app text-muted hover:border-accent hover:text-accent'
                  }`}
                >
                  <span className="text-xs font-bold">{t.id}</span>
                  <span className={`text-[10px] ${tone === t.id ? 'text-white/80' : 'text-muted'}`}>{t.desc}</span>
                </button>
              ))}
            </div>
          </fieldset>
        </div>
      </Card>

      {/* ============ RIGHT: RESULTS + MESSAGE ============ */}
      <Card as="aside" ariaLabel="Payment reminder preview" className="flex flex-col p-5 sm:p-6">
        <h2 className="mb-5 text-base font-bold text-ink">Live Preview</h2>

        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-xl bg-app p-4">
            <div className="mb-1 flex items-center gap-2">
              <Clock size={15} className="text-amber-500" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wide text-muted">Days Overdue</span>
            </div>
            <p className="tnum text-2xl font-extrabold text-ink">{daysOverdue}</p>
          </div>
          <div className="rounded-xl bg-accent/10 p-4">
            <div className="mb-1 flex items-center gap-2">
              <AlertCircle size={15} className="text-accent" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wide text-muted">Total Payable</span>
            </div>
            <p className="tnum text-2xl font-extrabold text-accent">{formatMoney(totalPayable, currency.symbol)}</p>
            {appliedFee > 0 && <p className="mt-1 text-xs text-muted">incl. {formatMoney(lateFeeAmount, currency.symbol)} late fee</p>}
          </div>
        </div>

        <div className="mt-5 flex-1">
          <div className="mb-2 flex items-center justify-between gap-2">
            <label htmlFor="inv-message" className="text-xs font-semibold uppercase tracking-wide text-muted">
              Ready-to-Send Message
            </label>
            <div className="flex items-center gap-1.5" role="group" aria-label="Message template variation">
              {[0, 1, 2].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => selectTemplate(idx)}
                  aria-pressed={templateIdx === idx}
                  aria-label={`Template ${idx + 1}`}
                  className={`h-6 w-6 rounded-full text-[11px] font-bold transition-all duration-200 ${
                    templateIdx === idx
                      ? 'bg-accent text-white shadow-sm'
                      : 'border border-line bg-app text-muted hover:border-accent hover:text-accent'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
              <button
                type="button"
                onClick={cycleTemplate}
                aria-label="Switch to next template"
                className="flex items-center gap-1 rounded-full border border-line bg-app px-2.5 py-1 text-[11px] font-semibold text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <RefreshCw size={11} aria-hidden="true" />
                Switch
              </button>
            </div>
          </div>
          <textarea
            id="inv-message"
            value={message}
            readOnly
            rows={10}
            className="thin-scroll w-full resize-none rounded-xl border border-line bg-app px-4 py-3 text-sm leading-relaxed text-ink outline-none focus:border-accent focus:ring-2 focus:ring-accent/20"
            aria-label="Generated payment reminder message"
          />
        </div>

        <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
          <motion.button
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={handleCopy}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-line bg-app px-4 py-3 text-sm font-semibold text-ink transition-all duration-200 hover:border-accent hover:text-accent"
          >
            {copied ? <Check size={16} className="text-accent" aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
            {copied ? 'Copied!' : 'Copy Message'}
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={handlePdf}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-semibold text-white transition-all duration-200 hover:brightness-110"
          >
            <Download size={16} aria-hidden="true" />
            Download PDF Notice
          </motion.button>
        </div>
        <motion.button
          whileTap={{ scale: 0.97 }}
          type="button"
          onClick={handleWhatsApp}
          className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-500 bg-emerald-500/10 px-4 py-3 text-sm font-semibold text-emerald-700 transition-all duration-200 hover:bg-emerald-500/20 dark:text-emerald-300"
        >
          <MessageCircle size={16} aria-hidden="true" />
          Send PDF via WhatsApp
        </motion.button>

        {notice && (
          <PdfDeliveryNotice
            message={notice}
            downloadUrl={download?.url ?? null}
            filename={download?.filename ?? 'iLoveMyProfit-Payment-Reminder.pdf'}
          />
        )}
      </Card>
    </div>
  );
}
