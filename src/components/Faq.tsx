import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export interface FaqItem {
  q: string;
  a: string;
}

export function Faq({ items, title = 'Frequently Asked Questions' }: { items: FaqItem[]; title?: string }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section aria-labelledby="faq-heading" className="mx-auto max-w-3xl">
      <h2 id="faq-heading" className="text-center text-2xl font-bold text-ink sm:text-3xl">
        {title}
      </h2>
      <ul className="mt-8 flex flex-col gap-3">
        {items.map((item, i) => (
          <li key={i} className="overflow-hidden rounded-xl border border-line bg-card shadow-soft">
            <h3>
              <button
                type="button"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-ink transition-colors duration-200 hover:text-accent"
              >
                {item.q}
                <ChevronDown
                  size={16}
                  className={`shrink-0 text-muted transition-transform duration-300 ${open === i ? 'rotate-180 text-accent' : ''}`}
                  aria-hidden="true"
                />
              </button>
            </h3>
            {open === i && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              >
                <p className="border-t border-line px-5 py-4 text-sm leading-relaxed text-muted">{item.a}</p>
              </motion.div>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
