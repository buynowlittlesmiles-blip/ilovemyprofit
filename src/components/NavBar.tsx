import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom';
import { BookOpen, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Logo } from '@/components/Logo';
import { ThemeToggle } from '@/components/ThemeToggle';
import { CurrencyPicker } from '@/components/CurrencyPicker';
import { TOOL_ROUTES, TOOL_ROUTE_BY_TAB, PLATFORM_ROUTES } from '@/lib/seoRoutes';

const TABS = [
  { id: 'profit', label: 'Profit Check' },
  { id: 'breakeven', label: 'Break-Even Goal' },
  { id: 'invoice', label: 'Payment Reminder' },
] as const;

const CALCULATOR_PATHS = new Set([
  '/',
  ...TOOL_ROUTES.map((t) => t.path),
  ...PLATFORM_ROUTES.map((p) => p.path),
]);

export function NavBar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const toolRoute = TOOL_ROUTES.find((t) => t.path === location.pathname);
  const activeTab = toolRoute
    ? toolRoute.tab
    : location.pathname === '/'
      ? 'profit'
      : CALCULATOR_PATHS.has(location.pathname)
        ? 'profit'
        : '';

  const goTab = (id: (typeof TABS)[number]['id']) => {
    setMobileOpen(false);
    navigate(TOOL_ROUTE_BY_TAB[id].path);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-app/90 backdrop-blur-md transition-colors duration-300">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3" aria-label="Main navigation">
        <Logo />

        {activeTab !== '' && (
          <div className="hidden lg:flex" role="tablist" aria-label="Calculator tools">
            <div className="flex items-center gap-1 rounded-full border border-line bg-card p-1">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === t.id}
                  onClick={() => goTab(t.id)}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-200 ${
                    activeTab === t.id
                      ? 'bg-accent text-white shadow-sm'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center gap-2">
          <NavLink
            to="/guides"
            className={({ isActive }) =>
              `hidden items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 md:flex ${
                isActive ? 'text-accent' : 'text-muted hover:text-ink'
              }`
            }
          >
            <BookOpen size={15} aria-hidden="true" />
            Guides
          </NavLink>
          <CurrencyPicker />
          <ThemeToggle />
          <button
            type="button"
            className="lg:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-line text-muted"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-line bg-card px-4 py-3 lg:hidden animate-fade-up">
          {activeTab !== '' && (
            <div className="flex flex-col gap-1 mb-3" role="tablist" aria-label="Calculator tools">
              {TABS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === t.id}
                  onClick={() => goTab(t.id)}
                  className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    activeTab === t.id ? 'bg-accent/10 text-accent' : 'text-muted hover:text-ink'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}
          <Link
            to="/guides"
            onClick={() => setMobileOpen(false)}
            className="block rounded-lg px-3 py-2.5 text-sm font-medium text-muted hover:text-ink"
          >
            Guides
          </Link>
        </div>
      )}
    </header>
  );
}
