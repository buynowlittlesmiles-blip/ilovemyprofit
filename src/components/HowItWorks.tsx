import { motion } from 'framer-motion';
import { Calculator, Target, BellRing, FileDown } from 'lucide-react';

const STEPS = [
  {
    icon: Calculator,
    title: '1. Enter Your Real Numbers',
    desc: 'Pick your market or platform, drop in your selling price, product cost and platform fee. No signup, no email — just type and see results instantly.',
  },
  {
    icon: Target,
    title: '2. Set Goals That Make Sense',
    desc: 'The break-even tool converts your monthly fixed costs into a realistic daily sales target so you know exactly what to chase.',
  },
  {
    icon: BellRing,
    title: '3. Recover What You Are Owed',
    desc: 'Generate a Polite, Firm or Urgent payment reminder in seconds — copy it, send it on WhatsApp, or download a formal PDF notice.',
  },
  {
    icon: FileDown,
    title: '4. Share Branded Reports',
    desc: 'Every calculation exports as a clean, multi-page iLoveMyProfit PDF report — perfect for partners, accountants or your own records.',
  },
];

export function HowItWorks() {
  return (
    <section aria-labelledby="how-heading" className="mt-14">
      <h2 id="how-heading" className="text-center text-2xl font-bold text-ink sm:text-3xl">
        How It Works
      </h2>
      <p className="mx-auto mt-2 max-w-xl text-center text-sm text-muted">
        Three tools, zero friction. From "what am I actually earning?" to "how do I get paid?" — in under a minute.
      </p>

      <ol className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STEPS.map((step, i) => (
          <motion.li
            key={step.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <article className="card-lift h-full rounded-2xl border border-line bg-card p-5 shadow-soft">
              <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <step.icon size={20} aria-hidden="true" />
              </div>
              <h3 className="text-sm font-bold text-ink">{step.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">{step.desc}</p>
            </article>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
