import { useId, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export interface FaqItem {
  q: string;
  a: string;
}

interface FaqProps {
  items: FaqItem[];
  title?: string;
  className?: string;
  headingClassName?: string;
  listClassName?: string;
}

export function Faq({
  items,
  title = 'Frequently Asked Questions',
  className = '',
  headingClassName = 'text-center',
  listClassName = 'mt-8',
}: FaqProps) {
  const [open, setOpen] = useState<number | null>(0);
  const idPrefix = useId();

  return (
    <section aria-labelledby={`${idPrefix}-heading`} className={`mx-auto max-w-3xl ${className}`}>
      <h2 id={`${idPrefix}-heading`} className={`${headingClassName} text-2xl font-bold text-ink sm:text-3xl`}>
        {title}
      </h2>
      <ul className={`${listClassName} flex flex-col gap-3`}>
        {items.map((item, i) => {
          const isOpen = open === i;
          const answerId = `${idPrefix}-answer-${i}`;

          return (
            <li key={item.q} className="overflow-hidden rounded-xl border border-line bg-card shadow-soft">
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  id={`${idPrefix}-question-${i}`}
                  aria-expanded={isOpen}
                  aria-controls={answerId}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-ink transition-colors duration-200 hover:text-accent"
                >
                  {item.q}
                  <ChevronDown
                    size={16}
                    className={`shrink-0 text-muted transition-transform duration-300 ${isOpen ? 'rotate-180 text-accent' : ''}`}
                    aria-hidden="true"
                  />
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={answerId}
                    role="region"
                    aria-labelledby={`${idPrefix}-question-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="border-t border-line px-5 py-4 text-sm leading-relaxed text-muted">{item.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
