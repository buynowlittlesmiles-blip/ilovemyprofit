import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search, Check } from 'lucide-react';
import { CURRENCIES, useApp } from '@/context/AppContext';

export function CurrencyPicker() {
  const { currency, setCurrency } = useApp();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) setOpen(false);
    };
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    document.addEventListener('keydown', onEsc);
    return () => {
      document.removeEventListener('mousedown', onClick);
      document.removeEventListener('keydown', onEsc);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      // slight delay so the panel mounts first
      requestAnimationFrame(() => searchRef.current?.focus());
    }
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return CURRENCIES;
    return CURRENCIES.filter(
      (c) => c.code.toLowerCase().includes(q) || c.name.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 rounded-lg border border-line bg-card px-2.5 py-1.5 text-sm font-semibold text-ink transition-colors duration-200 hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        aria-label={`Currency: ${currency.code}. Change currency`}
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <span className="tnum">{currency.code}</span>
        <ChevronDown
          size={14}
          className={`text-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          className="absolute right-0 z-50 mt-2 w-72 rounded-xl border border-line bg-card shadow-lift animate-pop-in"
          role="dialog"
          aria-label="Select currency"
        >
          <div className="flex items-center gap-2 border-b border-line px-3 py-2">
            <Search size={14} className="text-muted" aria-hidden="true" />
            <input
              ref={searchRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search currency..."
              className="w-full bg-transparent text-sm text-ink placeholder-muted outline-none"
              aria-label="Search currencies"
            />
          </div>
          <ul role="listbox" className="thin-scroll max-h-64 overflow-y-auto py-1" aria-label="Currencies A to Z">
            {filtered.length === 0 && (
              <li className="px-3 py-3 text-center text-sm text-muted">No currency found</li>
            )}
            {filtered.map((c) => (
              <li key={c.code} role="option" aria-selected={c.code === currency.code}>
                <button
                  type="button"
                  onClick={() => {
                    setCurrency(c);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between px-3 py-2 text-left text-sm transition-colors duration-100 hover:bg-app ${
                    c.code === currency.code ? 'font-semibold text-accent' : 'text-ink'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="tnum w-10 font-semibold">{c.code}</span>
                    <span className="text-muted">{c.name}</span>
                  </span>
                  {c.code === currency.code && <Check size={14} className="text-accent" aria-hidden="true" />}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
