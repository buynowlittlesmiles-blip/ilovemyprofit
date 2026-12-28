export type FeeMode = 'flat' | 'perday';
export type Stage = 'upcoming' | 'today' | 'overdue';

export interface TemplateVars {
  name: string;
  amtStr: string;
  totalStr: string;
  dueStr: string;
  /** "3 days" / "1 day" — empty when no due date is set. */
  dayTxt: string;
  fee: number;
  feeOn: boolean;
  feeMode: FeeMode;
  /** Projected one-time fee amount (amount × fee%). */
  flatStr: string;
  /** Per-day fee amount (amount × fee%). */
  dailyStr: string;
  /** Applied late fee amount (overdue only). */
  feeAmtStr: string;
  /** Effective applied percentage, e.g. "10%" or "2%/day × 5 days". */
  effStr: string;
  senderName: string;
}

type TemplateFn = (v: TemplateVars) => string;

const dayWord = (n: number) => `${n} ${n === 1 ? 'day' : 'days'}`;

export const formatDayTxt = dayWord;

const signOff = (v: TemplateVars) =>
  v.senderName ? `Regards,\n${v.senderName}` : 'Regards';

const feeTag = (v: TemplateVars) =>
  v.feeMode === 'flat'
    ? `${v.fee}% (${v.flatStr})`
    : `${v.fee}%/day (${v.dailyStr}/day)`;

export const TEMPLATES: Record<'Polite' | 'Firm' | 'Urgent', Record<Stage, TemplateFn[]>> = {
  Polite: {
    upcoming: [
      (v) =>
        `Hi ${v.name},\n\nJust a friendly heads-up that the payment of ${v.amtStr} is due on ${v.dueStr}${v.dayTxt ? ` — in ${v.dayTxt}` : ''}. No action is needed right now; I only wanted to keep it on your radar.${v.feeOn ? `\n\nKindly note that if it remains unpaid after ${v.dueStr}, a ${feeTag(v)} late fee will apply as per our terms.` : ''}\n\nThank you so much!\n\n${signOff(v)}`,
      (v) =>
        `Hello ${v.name},\n\nHope all is well! A quick advance notice that the invoice of ${v.amtStr} falls due on ${v.dueStr}${v.dayTxt ? ` (${v.dayTxt} from today)` : ''}.${v.feeOn ? ` If it is still open after that date, a ${feeTag(v)} late fee will be added automatically.` : ''} If anything needs reconfirming before then, just let me know.\n\nAppreciate it!\n\n${signOff(v)}`,
      (v) =>
        `Hi ${v.name},\n\nA gentle early reminder about the payment of ${v.amtStr}, which is due on ${v.dueStr}${v.dayTxt ? ` — ${v.dayTxt} away` : ''}.${v.feeOn ? ` To avoid a ${feeTag(v)} late fee, the amount needs to be settled on or before that date.` : ''}\n\nThanks for your cooperation!\n\n${signOff(v)}`,
    ],
    today: [
      (v) =>
        `Hi ${v.name},\n\nA friendly reminder that today, ${v.dueStr}, is the final due date for the payment of ${v.amtStr}.${v.feeOn ? ` Settling today means the ${feeTag(v)} late fee, which starts tomorrow, won't be added.` : ' Settling today would wrap things up nicely.'}\n\nThank you so much!\n\n${signOff(v)}`,
      (v) =>
        `Hello ${v.name},\n\nQuick note that the invoice of ${v.amtStr} reaches its due date today, ${v.dueStr}.${v.feeOn ? ` If it carries past today, a ${feeTag(v)} late fee is added from tomorrow onward, so paying today is worthwhile.` : ' A payment today would close it out perfectly.'} Do let me know if anything is holding it up.\n\nThanks a lot!\n\n${signOff(v)}`,
      (v) =>
        `Hi ${v.name},\n\nToday, ${v.dueStr}, is the last day to clear the balance of ${v.amtStr} without any extra cost.${v.feeOn ? ` From tomorrow, the ${feeTag(v)} late fee comes into effect per our terms.` : ''} If the payment is already on its way, kindly ignore this note.\n\nMany thanks!\n\n${signOff(v)}`,
    ],
    overdue: [
      (v) =>
        `Hi ${v.name},\n\nA gentle reminder that the due date of ${v.dueStr} has passed and the payment of ${v.amtStr} is now ${v.dayTxt} overdue.${v.feeOn ? ` A late fee of ${v.feeAmtStr} (${v.effStr}) has been added, bringing the total payable to ${v.totalStr}.` : ` The outstanding amount of ${v.totalStr} is now due.`}\n\nCould you arrange the payment at your earliest convenience?\n\nThank you!\n\n${signOff(v)}`,
      (v) =>
        `Hello ${v.name},\n\nI hope all is well. The invoice of ${v.amtStr}, due on ${v.dueStr}, is now ${v.dayTxt} past its due date.${v.feeOn ? ` As per our terms, the late fee of ${v.feeAmtStr} (${v.effStr}) applies, making the total payable ${v.totalStr}.` : ` The balance of ${v.totalStr} remains open.`}\n\nIf the payment is already scheduled, just share the expected date.\n\nThanks for your attention!\n\n${signOff(v)}`,
      (v) =>
        `Hi ${v.name},\n\nFollowing up on the payment of ${v.amtStr}, which was due on ${v.dueStr} and is now ${v.dayTxt} overdue. The current total payable is ${v.totalStr}${v.feeOn ? `, which includes the late fee of ${v.feeAmtStr} (${v.effStr})` : ''}.\n\nPlease let me know when I can expect the settlement.\n\nI really appreciate it!\n\n${signOff(v)}`,
    ],
  },
  Firm: {
    upcoming: [
      (v) =>
        `Dear ${v.name},\n\nThis is a scheduled reminder that the payment of ${v.amtStr} is due on ${v.dueStr}${v.dayTxt ? `, in ${v.dayTxt}` : ''}. Please arrange settlement on or before ${v.dueStr}${v.feeOn ? ` to avoid the ${feeTag(v)} late fee` : ''}.\n\nKindly treat this as a planning priority so the account stays current.\n\n${signOff(v)}`,
      (v) =>
        `Hello ${v.name},\n\nAs per our agreed schedule, the invoice of ${v.amtStr} becomes due on ${v.dueStr}${v.dayTxt ? ` — ${v.dayTxt} from today` : ''}. ${v.feeOn ? `Payment after ${v.dueStr} attracts a ${feeTag(v)} late fee, so on-time settlement is strongly advised.` : 'Please ensure the payment is completed by the due date.'}\n\nWe appreciate a prompt confirmation.\n\n${signOff(v)}`,
      (v) =>
        `Dear ${v.name},\n\nAdvance notice: the amount of ${v.amtStr} is payable on ${v.dueStr}${v.dayTxt ? ` (${v.dayTxt} away)` : ''}.${v.feeOn ? ` A ${feeTag(v)} late fee will apply to any balance still open after that date.` : ''} If the payment is already scheduled, a quick confirmation would be appreciated.\n\nThank you.\n\n${signOff(v)}`,
    ],
    today: [
      (v) =>
        `Dear ${v.name},\n\nThis is a formal reminder that today, ${v.dueStr}, is the final due date for the payment of ${v.amtStr}. Please complete the payment before the end of day${v.feeOn ? ` to avoid the ${feeTag(v)} late fee taking effect tomorrow` : ''}.\n\nA confirmation of payment today would settle this matter fully.\n\n${signOff(v)}`,
      (v) =>
        `Hello ${v.name},\n\nThe invoice of ${v.amtStr} falls due today, ${v.dueStr}, and no further extension applies. ${v.feeOn ? `From tomorrow, the ${feeTag(v)} late fee is applied automatically, so settlement before end of day is strongly advised.` : 'Settlement before the end of day is strongly advised.'}\n\nPlease share the payment confirmation once done.\n\n${signOff(v)}`,
      (v) =>
        `Dear ${v.name},\n\nFinal notice of the due date: the balance of ${v.amtStr} must be cleared today, ${v.dueStr}.${v.feeOn ? ` The ${feeTag(v)} late fee takes effect tomorrow on any unpaid amount.` : ''} Kindly arrange the payment before business hours end today.\n\nWe expect your prompt action.\n\n${signOff(v)}`,
    ],
    overdue: [
      (v) =>
        `Dear ${v.name},\n\nThis is a formal notice that the due date of ${v.dueStr} has passed and the payment of ${v.amtStr} is ${v.dayTxt} overdue. ${v.feeOn ? `A late fee of ${v.feeAmtStr} (${v.effStr}) has been applied, making the total payable ${v.totalStr}. ` : `The outstanding balance is ${v.totalStr}. `}Please arrange the payment within 3 business days.\n\nWe value our business relationship and trust this will be resolved promptly.\n\n${signOff(v)}`,
      (v) =>
        `Hello ${v.name},\n\nDespite previous reminders, the amount of ${v.amtStr} remains unpaid, ${v.dayTxt} past the due date of ${v.dueStr}. ${v.feeOn ? `The applied late fee of ${v.feeAmtStr} (${v.effStr}) brings the total payable to ${v.totalStr}.` : `The total payable stands at ${v.totalStr}.`} Kindly settle within 3 business days to avoid further charges.\n\nPlease reach out if a revised payment plan is genuinely required.\n\n${signOff(v)}`,
      (v) =>
        `Dear ${v.name},\n\nOur records show the invoice of ${v.amtStr} unpaid since ${v.dueStr} — now ${v.dayTxt} overdue. ${v.feeOn ? `With the late fee of ${v.feeAmtStr} (${v.effStr}) applied, the total payable is ${v.totalStr}. ` : `The payable amount is ${v.totalStr}. `}We require settlement within 3 business days, failing which the account moves to our collections process.\n\nA prompt payment closes this matter immediately.\n\n${signOff(v)}`,
    ],
  },
  Urgent: {
    upcoming: [
      (v) =>
        `${v.name.toUpperCase()} — UPCOMING PAYMENT NOTICE\n\nThe payment of ${v.amtStr} is due on ${v.dueStr}${v.dayTxt ? ` — in ${v.dayTxt}` : ''}. It must be paid on or before ${v.dueStr}${v.feeOn ? ` to avoid an automatic ${feeTag(v)} late fee` : ''} and a possible pause of services.\n\nArrange the payment before the due date. Delay will not be accommodated.\n\n${signOff(v)}`,
      (v) =>
        `${v.name.toUpperCase()} — PAYMENT DUE ALERT\n\nOur records show the amount of ${v.amtStr} falling due on ${v.dueStr}${v.dayTxt ? ` (${v.dayTxt} from today)` : ''}. ${v.feeOn ? `Once the due date passes, a ${feeTag(v)} late fee applies immediately and service privileges may be suspended.` : 'Once the due date passes, service privileges may be suspended.'} Settle before ${v.dueStr} to remain in good standing.\n\n${signOff(v)}`,
      (v) =>
        `${v.name.toUpperCase()} — ACTION SCHEDULED\n\nThe invoice of ${v.amtStr} is due on ${v.dueStr}${v.dayTxt ? `, ${v.dayTxt} away` : ''}. ${v.feeOn ? `An automatic ${feeTag(v)} late fee takes effect the moment the date passes.` : 'No extension will be granted beyond this date.'} Complete the payment on or before ${v.dueStr} to avoid escalation.\n\n${signOff(v)}`,
    ],
    today: [
      (v) =>
        `${v.name.toUpperCase()} — FINAL DAY TO PAY (DUE TODAY)\n\nToday, ${v.dueStr}, is the last day to pay ${v.amtStr}.${v.feeOn ? ` A ${feeTag(v)} late fee is automatically added tomorrow.` : ''} Pay within today to avoid the fee and an immediate account review.\n\n${signOff(v)}`,
      (v) =>
        `${v.name.toUpperCase()} — PAYMENT REQUIRED BEFORE END OF DAY\n\nThe outstanding amount of ${v.amtStr} reaches its deadline today, ${v.dueStr}.${v.feeOn ? ` Tomorrow, the ${feeTag(v)} late fee is applied with no exceptions.` : ' No exceptions apply after today.'} Complete the payment now to keep the account active.\n\n${signOff(v)}`,
      (v) =>
        `${v.name.toUpperCase()} — LAST CHANCE TODAY\n\nThe balance of ${v.amtStr} must be settled today, ${v.dueStr}.${v.feeOn ? ` Starting tomorrow, the ${feeTag(v)} late fee increases the amount owed.` : ''} Failure to pay today triggers account suspension proceedings.\n\n${signOff(v)}`,
    ],
    overdue: [
      (v) =>
        `${v.name.toUpperCase()} — OVERDUE PAYMENT NOTICE\n\nThe due date of ${v.dueStr} has passed, and the payment of ${v.amtStr} is ${v.dayTxt} overdue. ${v.feeOn ? `A late fee of ${v.feeAmtStr} (${v.effStr}) has been applied. TOTAL PAYABLE: ${v.totalStr}. ` : `TOTAL PAYABLE: ${v.totalStr}. `}Payment is required within 48 hours to avoid account suspension and formal collection steps.\n\n${signOff(v)}`,
      (v) =>
        `${v.name.toUpperCase()} — FINAL DEMAND\n\nThe amount of ${v.amtStr}, due on ${v.dueStr}, is now ${v.dayTxt} overdue with no payment received. ${v.feeOn ? `Late charges of ${v.feeAmtStr} (${v.effStr}) have been added — TOTAL PAYABLE: ${v.totalStr}. ` : `TOTAL PAYABLE: ${v.totalStr}. `}You have 48 hours to settle before services are suspended and the matter proceeds to formal collections.\n\n${signOff(v)}`,
      (v) =>
        `${v.name.toUpperCase()} — IMMEDIATE ACTION REQUIRED\n\nThe overdue balance of ${v.amtStr} (due ${v.dueStr}, now ${v.dayTxt} late) must be cleared at once. ${v.feeOn ? `The applied late fee of ${v.feeAmtStr} (${v.effStr}) brings the TOTAL PAYABLE to ${v.totalStr}. ` : `TOTAL PAYABLE: ${v.totalStr}. `}If payment is not received within 48 hours, the account will be suspended and handed to a debt recovery agency.\n\n${signOff(v)}`,
    ],
  },
};
