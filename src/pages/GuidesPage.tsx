import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { NavBar } from '@/components/NavBar';
import { Footer } from '@/components/Footer';
import { PageHeader } from '@/components/PageHeader';
import { AffiliateDirectory } from '@/components/AffiliateShowcase';
import { TOOL_ROUTES, PLATFORM_ROUTES, SEMANTIC_ROUTES } from '@/lib/seoRoutes';

const GUIDES = [
  {
    id: 'true-ecommerce-margins',
    tag: 'Profitability',
    title: 'How to Calculate Your True E-Commerce Profit Margin',
    minutes: 5,
    excerpt:
      'Most sellers only track revenue. Learn the exact formula that reveals what you actually keep after product costs, platform commissions, payment gateways and delivery.',
    body: [
      ['h2', 'Revenue is not profit'],
      ['p', 'A sale of 2,000 that costs you 1,400 in product, platform commission and delivery is only 600 of profit — a 30% margin, not the 100% it feels like. E-commerce margins look healthy on dashboards and collapse once every per-order fee is counted. The discipline is simple: for every order, list every rupee, dollar or taka that leaves your pocket.'],
      ['h2', 'The four costs in every online sale'],
      ['p', 'First, your product or making cost — what you pay to stock or produce the item. Second, the platform commission: marketplaces commonly take 5–15% and gig platforms 10–20%. Third, payment gateway and processing fees, typically around 2.9% on Shopify-style checkouts. Fourth, advertising and delivery — the costs sellers most often forget, because they are paid in bulk rather than per sale.'],
      ['h2', 'The true margin formula'],
      ['p', 'Net Profit = Selling Price − Product Cost − (Selling Price × Fee %) − Ad/Delivery Cost. Margin % = Net Profit ÷ Selling Price × 100. If your margin is under 20% after all four costs, one returns spike or promo discount can wipe out the month.'],
      ['h2', 'Worked example'],
      ['p', 'You sell an item at 2,500. Product cost 1,100, platform fee 2.9% (72.50), ad and delivery 150. Net profit = 2,500 − 1,100 − 72.50 − 150 = 1,177.50 — a healthy 47% margin. Change only the fee to Foodpanda-style 30% and profit drops to 500, a 20% margin. Same product, same price, radically different business.'],
      ['h2', 'Use the free calculator'],
      ['p', 'Run your own numbers in the Profit Check tool above or on the home page — the result updates live as you type, and you can download a branded PDF report to share with your accountant or business partner.'],
    ],
  },
  {
    id: 'hidden-marketplace-cod-fees',
    tag: 'Fees',
    title: 'Hidden Marketplace & COD Fees That Quietly Eat Your Profit',
    minutes: 6,
    excerpt:
      'Commission is just the beginning. Storage, returns, COD handling, payment cycles and ad surcharges can add 10–20% in costs you never priced in. Here is the full list.',
    body: [
      ['h2', 'The fee stack behind one sale'],
      ['p', 'Marketplaces advertise one commission number, but the real deduction is a stack: referral commission, closing or fixed fees per order, payment collection charges, and — on COD orders — a handling fee plus a settlement delay of one to three weeks. On food delivery platforms, commissions of 25–30% are common before delivery fees and promotions.'],
      ['h2', 'COD: convenience now, cost later'],
      ['p', 'Cash on delivery wins customers in cash-first markets, but each COD order adds handling fees, higher return rates (often 15–30% versus under 5% prepaid), and a working-capital gap while you wait for settlement. Price COD orders with their own fee line — they are never as profitable as prepaid ones.'],
      ['h2', 'Returns, storage and the long tail'],
      ['p', 'Fulfilment-based platforms charge storage per cubic foot per month and pick-pack fees per unit. Add return processing, and a returned item can cost more than the original commission. If returns run above 10%, your effective margin on every sold unit should absorb that loss.'],
      ['h2', 'Build the fees into your price'],
      ['p', 'The fix is not avoiding platforms — it is pricing with the full stack in view. Take your top platform, list every fee line it deducts, convert them to a single effective percentage, and enter that number in the Profit Check tool. Most sellers discover their real fee load is 1.5–2× the advertised commission.'],
    ],
  },
  {
    id: 'break-even-targets',
    tag: 'Planning',
    title: 'Break-Even Points & Daily Sales Targets: A Practical Guide',
    minutes: 4,
    excerpt:
      "Turn rent, salaries and bills into a number of orders per day. Once you know your break-even point, every sale after it is real profit — here's how to find yours.",
    body: [
      ['h2', 'Fixed costs, variable costs, and the line between'],
      ['p', 'Fixed costs stay the same whether you sell 10 units or 1,000: rent, salaries, software subscriptions, loan instalments. Variable costs scale with each order: product cost, packaging, delivery. The break-even calculation needs both — fixed costs per month, and profit per order (selling price minus variable cost per order).'],
      ['h2', 'The break-even formula'],
      ['p', 'Break-Even Orders = Monthly Fixed Costs ÷ Profit Per Order. Daily Target = Break-Even Orders ÷ 30. Daily Revenue Target = Daily Orders × Average Selling Price.'],
      ['h2', 'Worked example'],
      ['p', 'Your monthly fixed costs are 60,000. Average order value is 1,500 with 900 of cost per order, leaving 600 profit per order. Break-even = 60,000 ÷ 600 = 100 orders a month. That is 3.3 orders per day, or roughly 5,000 in daily revenue. Every order beyond that is 600 of pure contribution.'],
      ['h2', 'Three levers to move break-even down'],
      ['p', 'Raise prices (even 5% flows straight to profit per order), cut variable cost (negotiate delivery rates, repackage), or trim fixed costs (subscriptions you forgot, unused shelf space). Test each change in the Break-Even Goal tool and watch the daily target fall.'],
      ['h2', 'A target you can actually act on'],
      ['p', '"Grow revenue" is a wish. "3.3 orders a day" is a plan. Check your daily number every morning, and download the PDF report each month to track how the target moves as your costs change.'],
    ],
  },
  {
    id: 'recover-overdue-invoices',
    tag: 'Payments',
    title: 'Recovering Overdue Invoices: Scripts, Timing & Late Fees',
    minutes: 5,
    excerpt:
      'Late payments are a cash-flow killer. Use this escalation path — friendly nudge, firm reminder, final notice — with exact scripts and a defensible late-fee policy.',
    body: [
      ['h2', 'Timing beats tone'],
      ['p', 'The best collection message is the one sent before the invoice is badly late. A reminder three days before the due date feels like service, not pressure. Then follow an escalation path: a polite nudge at 1–7 days overdue, a firm reminder at 8–15, and a final urgent notice after 30.'],
      ['h2', 'The polite nudge (1–7 days overdue)'],
      ['p', 'Lead with warmth and assume good faith: "Hi, hope you are doing well — a quick reminder that invoice for 45,000 was due on the 1st. Could you arrange payment at your earliest convenience?" Most late payments at this stage are simple oversight, and one message recovers the majority.'],
      ['h2', 'The firm reminder (8–15 days overdue)'],
      ['p', 'Drop the softeners, keep the respect: state the amount, the original due date, the days overdue, and a specific deadline — "please settle within 3 business days." Mention any late fee per your agreed terms. Clarity here is kindness; vague reminders breed vague replies.'],
      ['h2', 'The final notice (30+ days overdue)'],
      ['p', 'Now be unambiguous: total payable, a 48-hour deadline, and the next step if payment does not arrive — service suspension, collections, or legal action. Keep it factual, never abusive. A calm, documented final notice settles most disputes and strengthens your position if escalation is needed.'],
      ['h2', 'Late fees: agreed, not improvised'],
      ['p', 'Late fees work when they were agreed in advance. A common structure is 1.5–2% per month on overdue balances. Put the clause in your invoices and quotes, then apply it consistently. The Payment Reminder tool computes days overdue and late-fee totals automatically and generates all three tones — copy the message, send it on WhatsApp, or download a formal PDF notice.'],
    ],
  },
];

export default function GuidesPage() {
  return (
    <>
      <NavBar />
      <main id="main-content">
        <PageHeader
          h1="Business Profit & Payment Guides"
          lead="Practical, no-fluff guides for online sellers, freelancers and small business owners — real margins, real fees, real cash flow."
        />

        <div className="mx-auto max-w-4xl px-4 py-12">
          <nav aria-label="Guide list" className="mb-12">
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {GUIDES.map((g) => (
                <li key={g.id}>
                  <a
                    href={`#${g.id}`}
                    className="card-lift block h-full rounded-xl border border-line bg-card p-4 shadow-soft"
                  >
                    <span className="text-xs font-bold uppercase tracking-wide text-accent">{g.tag}</span>
                    <span className="mt-1 block text-sm font-semibold text-ink">{g.title}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-14">
            {GUIDES.map((guide) => (
              <article key={guide.id} id={guide.id} className="scroll-mt-24 rounded-2xl border border-line bg-card p-6 shadow-soft sm:p-8">
                <header>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-bold text-accent">{guide.tag}</span>
                    <span className="flex items-center gap-1 text-xs text-muted">
                      <Clock size={12} aria-hidden="true" />
                      {guide.minutes} min read
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-bold text-ink sm:text-2xl">{guide.title}</h2>
                  <p className="mt-2 text-sm italic leading-relaxed text-muted">{guide.excerpt}</p>
                </header>

                <div className="mt-6 flex flex-col gap-4">
                  {guide.body.map(([tag, text], i) =>
                    tag === 'h2' ? (
                      <h3 key={i} className="mt-2 text-base font-bold text-ink">
                        {text}
                      </h3>
                    ) : (
                      <p key={i} className="text-sm leading-relaxed text-muted">
                        {text}
                      </p>
                    )
                  )}
                </div>

                <footer className="mt-6 border-t border-line pt-4">
                  <Link
                    to="/"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors hover:brightness-110"
                  >
                    Try the free calculator
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </footer>
              </article>
            ))}
          </div>
        </div>

        <section aria-label="Popular platform calculators" className="mx-auto max-w-4xl px-4 pb-8">
          <div className="rounded-2xl border border-line bg-card p-6 shadow-soft sm:p-8">
            <h2 className="text-xl font-bold text-ink sm:text-2xl">Popular Platform Calculators</h2>
            <p className="mt-2 text-sm text-muted">
              Free, no-signup calculators for every major platform — check your true profit after fees in seconds.
            </p>
            <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {TOOL_ROUTES.map((t) => (
                <li key={t.path}>
                  <Link
                    to={t.path}
                    className="card-lift flex items-center justify-between rounded-xl border border-line bg-app px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    {t.name}
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </li>
              ))}
              {PLATFORM_ROUTES.map((p) => (
                <li key={p.path}>
                  <Link
                    to={p.path}
                    className="card-lift flex items-center justify-between rounded-xl border border-line bg-app px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    {p.platformName} Profit Calculator ({p.fee}%)
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </li>
              ))}
              {SEMANTIC_ROUTES.map((s) => (
                <li key={s.path}>
                  <Link
                    to={s.path}
                    className="card-lift flex items-center justify-between rounded-xl border border-line bg-app px-4 py-3 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    {s.h1.split(' (')[0]}
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="mx-auto max-w-4xl px-4 pb-4">
          <AffiliateDirectory />
        </div>
      </main>
      <Footer />
    </>
  );
}
