import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Search, Check, Store } from 'lucide-react';
import { PLATFORM_GROUPS, type Platform } from '@/lib/platforms';

interface PlatformSelectProps {
  selected: Platform | null;
  onSelect: (p: Platform) => void;
}

export function PlatformSelect({ selected, onSelect }: PlatformSelectProps) {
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
      requestAnimationFrame(() => searchRef.current?.focus());
    }
  }, [open]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PLATFORM_GROUPS;
    return PLATFORM_GROUPS.map((g) => ({
      ...g,
      platforms: g.platforms.filter((p) => p.name.toLowerCase().includes(q)),
    })).filter((g) => g.platforms.length > 0);
  }, [query]);

  return (
    <div ref={rootRef} className="relative">
      <label htmlFor="platform-select-btn" className="mb-1.5 block text-sm font-medium text-ink">
        Select Market / Platform
      </label>
      <button
        id="platform-select-btn"
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="dialog"
        className="flex w-full items-center justify-between gap-2 rounded-xl border border-line bg-app px-3.5 py-2.5 text-left transition-colors duration-200 hover:border-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <span className="flex min-w-0 items-center gap-2">
          <Store size={15} className="shrink-0 text-accent" aria-hidden="true" />
          <span className={`truncate text-sm font-semibold ${selected ? 'text-ink' : 'font-normal text-muted'}`}>
            {selected ? selected.name : 'Choose your selling platform...'}
          </span>
        </span>
        {selected && (
          <span className="tnum shrink-0 rounded-full bg-accent/10 px-2 py-0.5 text-xs font-bold text-accent">
            {selected.fee}%
          </span>
        )}
        <ChevronDown
          size={15}
          className={`shrink-0 text-muted transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          className="absolute left-0 right-0 z-50 mt-2 overflow-hidden rounded-xl border border-line bg-card shadow-lift animate-pop-in"
          role="dialog"
          aria-label="Select market or platform"
        >
          <div className="flex items-center gap-2 border-b border-line px-3 py-2">
            <Search size={14} className="shrink-0 text-muted" aria-hidden="true" />
            <input
              ref={searchRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search platform (e.g. Shopify, Daraz)..."
              className="w-full bg-transparent text-sm text-ink placeholder-muted outline-none"
              aria-label="Search platforms"
            />
          </div>
          <ul className="thin-scroll max-h-72 overflow-y-auto py-1" aria-label="Platforms by market">
            {filtered.length === 0 && (
              <li className="px-3 py-4 text-center text-sm text-muted">No platform found</li>
            )}
            {filtered.map((group) => (
              <li key={group.label}>
                <p className="px-3 pb-1 pt-2 text-[11px] font-bold uppercase tracking-wider text-muted">
                  {group.label}
                </p>
                <ul>
                  {group.platforms.map((p) => (
                    <li key={p.name}>
                      <button
                        type="button"
                        onClick={() => {
                          onSelect(p);
                          setOpen(false);
                        }}
                        className={`flex w-full items-center justify-between px-3 py-2 text-left text-sm transition-colors duration-100 hover:bg-app ${
                          selected?.name === p.name ? 'font-semibold text-accent' : 'text-ink'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <Check
                            size={13}
                            className={selected?.name === p.name ? 'text-accent' : 'opacity-0'}
                            aria-hidden="true"
                          />
                          {p.name}
                        </span>
                        <span className="tnum text-xs text-muted">~{p.fee}%</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
