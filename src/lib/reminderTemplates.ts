export interface TemplateVars {
  name: string;
  amtStr: string;
  totalStr: string;
  dueStr: string;
  days: number;
  fee: number;
}

type TemplateFn = (v: TemplateVars) => string;

const daysOverdueNote = (days: number) =>
  days > 0 ? ` — ${days} day${days === 1 ? '' : 's'} overdue` : '';

const feeClause = (fee: number) => (fee > 0 ? ` (including ${fee}% late fee)` : '');

export const TEMPLATES: Record<'Polite' | 'Firm' | 'Urgent', TemplateFn[]> = {
  Polite: [
    (v) =>
      `Hi ${v.name},\n\nHope you're doing well! Just a gentle reminder that the payment of ${v.amtStr}, due on ${v.dueStr}, is still open${daysOverdueNote(v.days)}.\n\nWhenever you get a chance, could you arrange the payment? Total payable: ${v.totalStr}${feeClause(v.fee)}.\n\nThank you so much!`,
    (v) =>
      `Hello ${v.name},\n\nI hope all is well on your side. I wanted to flag that the payment of ${v.amtStr}, which was due on ${v.dueStr}, hasn't come through yet${v.days > 0 ? ` (${v.days} day${v.days === 1 ? '' : 's'} overdue)` : ''}.\n\nIf anything is holding it up, just let me know — happy to work something out. Otherwise, the total payable is ${v.totalStr}.\n\nThanks for your prompt attention!`,
    (v) =>
      `Hi ${v.name},\n\nQuick follow-up on my invoice of ${v.amtStr}, which was due on ${v.dueStr}. It may have simply slipped through the cracks.\n\nCould you confirm when I can expect the payment? The current total payable is ${v.totalStr}${feeClause(v.fee)}.\n\nI really appreciate it!`,
  ],
  Firm: [
    (v) =>
      `Dear ${v.name},\n\nThis is a formal reminder that your payment of ${v.amtStr}, due on ${v.dueStr}, remains outstanding${daysOverdueNote(v.days)}.\n\nTotal payable: ${v.totalStr}${v.fee > 0 ? ` (includes ${v.fee}% late fee as per agreed terms)` : ''}.\n\nPlease settle this within the next 3 business days to avoid further late fees or service pause.\n\nRegards`,
    (v) =>
      `Hello ${v.name},\n\nDespite our previous communication, the payment of ${v.amtStr} (due ${v.dueStr}) is still unpaid${v.days > 0 ? ` and is now ${v.days} day${v.days === 1 ? '' : 's'} overdue` : ''}.\n\nThe outstanding balance is ${v.totalStr}. We kindly ask you to treat this as a priority and arrange payment by the end of this week.\n\nPlease contact us if you need a revised payment plan.`,
    (v) =>
      `Dear ${v.name},\n\nPayment of ${v.amtStr} remains outstanding since ${v.dueStr}${v.days > 0 ? ` (${v.days} days past due)` : ''}.\n\nAs per our agreed terms, a late fee now applies, bringing the total payable to ${v.totalStr}. We expect settlement within 7 days, failing which the matter may be handed to our collections process.\n\nWe value our business relationship and trust this will be resolved promptly.`,
  ],
  Urgent: [
    (v) =>
      `${v.name.toUpperCase()} — URGENT PAYMENT NOTICE\n\nDespite previous reminders, your payment of ${v.amtStr} (due ${v.dueStr}) is now ${v.days} day${v.days === 1 ? '' : 's'} overdue.\n\nTOTAL PAYABLE: ${v.totalStr}${v.fee > 0 ? ` (includes ${v.fee}% late fee)` : ''}\n\nImmediate payment is required within 48 hours to avoid account suspension and legal collection steps.`,
    (v) =>
      `FINAL NOTICE — ${v.name.toUpperCase()}\n\nYour account shows an unpaid balance of ${v.totalStr} (payment of ${v.amtStr}, due ${v.dueStr}, overdue by ${v.days} day${v.days === 1 ? '' : 's'}).\n\nThis is our final request before we initiate collection proceedings and suspend all services. Please make payment within 24 hours.`,
    (v) =>
      `${v.name.toUpperCase()}, ACTION REQUIRED\n\nThe overdue amount of ${v.totalStr} (${v.amtStr} invoiced, due ${v.dueStr}, now ${v.days} day${v.days === 1 ? '' : 's'} late) must be settled immediately.\n\nFailure to pay within 48 hours will result in the matter being escalated to a debt recovery agency, with additional costs added to your balance.`,
  ],
};
