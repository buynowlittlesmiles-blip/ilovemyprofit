import { Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { Trash2, RotateCcw, ChevronDown, History } from 'lucide-react';
import { useState } from 'react';
import type { RecentEntry } from '@/context/AppContext';

const typeLabels: Record<RecentEntry['type'], string> = {
  profit: 'Profit Check',
  breakeven: 'Break-Even',
  invoice: 'Payment Reminder',
};

interface RecentCalculationsProps {
  onRestore?: (entry: RecentEntry) => void;
}

export function RecentCalculations({ onRestore }: RecentCalculationsProps) {
  const { recent, removeRecent, clearRecent } = useApp();
  const [open, setOpen] = useState(false);

  return (
    <section aria-label="Recent calculations" className="mt-6">
      <div className="rounded-2xl border border-line bg-card shadow-soft">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="flex w-full items-center justify-between rounded-2xl px-5 py-3.5 text-left"
          aria-expanded={open}
        >
          <span className="flex items-center gap-2.5 text-sm font-semibold text-ink">
            <History size={17} className="text-accent" aria-hidden="true" />
            Recent Calculations (Saved in Browser)
            <span className="rounded-full bg-app px-2 py-0.5 text-xs font-medium text-muted tnum">
              {recent.length}/5
            </span>
          </span>
          <ChevronDown
            size={17}
            className={`text-muted transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
            aria-hidden="true"
          />
        </button>

        {open && (
          <div className="border-t border-line px-4 py-3 animate-fade-up">
            {recent.length === 0 ? (
              <p className="py-3 text-center text-sm text-muted">
                No saved calculations yet. Run a calculation above and it will appear here.
              </p>
            ) : (
              <>
                <ul className="flex flex-col gap-1.5">
                  {recent.map((entry) => (
                    <li
                      key={entry.id}
                      className="flex items-center justify-between gap-3 rounded-lg border border-line bg-app px-3.5 py-2.5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-ink">{entry.label}</p>
                        <p className="truncate text-xs text-muted">
                          <span className="font-medium text-accent">{typeLabels[entry.type]}</span> · {entry.currency} · {entry.subline}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5">
                        {onRestore && (
                          <button
                            type="button"
                            onClick={() => onRestore(entry)}
                            className="flex items-center gap-1 rounded-md border border-line px-2.5 py-1.5 text-xs font-medium text-muted transition-colors hover:border-accent hover:text-accent"
                            aria-label={`Reload calculation: ${entry.label}`}
                          >
                            <RotateCcw size={12} aria-hidden="true" />
                            Reload
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => removeRecent(entry.id)}
                          className="flex items-center rounded-md border border-line p-1.5 text-muted transition-colors hover:border-red-400 hover:text-red-500"
                          aria-label={`Delete calculation: ${entry.label}`}
                        >
                          <Trash2 size={13} aria-hidden="true" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex justify-end">
                  <button
                    type="button"
                    onClick={clearRecent}
                    className="rounded-md px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:text-red-500"
                  >
                    Clear All History
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
