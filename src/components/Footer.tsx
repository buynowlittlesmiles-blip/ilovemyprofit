import { Link } from 'react-router-dom';
import { Mail, Heart } from 'lucide-react';
import { LogoMark } from '@/components/Logo';
import { TOOL_ROUTES, PLATFORM_ROUTES } from '@/lib/seoRoutes';

const toolsLinks = [
  ...TOOL_ROUTES.map((t) => ({ to: t.path, label: t.name })),
  { to: '/guides', label: 'Guides' },
];

const companyLinks = [
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact Us' },
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/terms', label: 'Terms of Service' },
  { to: '/disclosure', label: 'Affiliate Disclosure' },
];

const linkClass = 'text-sm text-muted transition-colors hover:text-accent';

export function Footer() {
  return (
    <footer className="border-t border-line bg-card transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
          <div className="flex flex-col items-center gap-2 text-center sm:items-start sm:text-left">
            <div className="flex items-center gap-2">
              <LogoMark size={26} />
              <span className="font-bold text-ink">iLoveMyProfit</span>
            </div>
            <p className="max-w-xs text-sm text-muted">
              Free 3-in-1 toolkit: profit calculator, break-even planner and payment recovery for sellers, freelancers and small businesses.
            </p>
          </div>

          <nav aria-label="Tools and guides" className="flex flex-col items-center gap-3 sm:items-start">
            <h3 className="text-xs font-bold uppercase tracking-wider text-ink">Tools &amp; Guides</h3>
            <ul className="flex flex-col items-center gap-2 sm:items-start">
              {toolsLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company and legal" className="flex flex-col items-center gap-3 sm:col-start-2 sm:items-start md:col-start-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-ink">Company &amp; Legal</h3>
            <ul className="flex flex-col items-center gap-2 sm:items-start">
              {companyLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={linkClass}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <nav aria-label="Popular platform calculators" className="mt-8 border-t border-line pt-6">
          <h3 className="text-xs font-bold uppercase tracking-wider text-ink">Popular Platform Calculators</h3>
          <ul className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-2 sm:justify-start">
            {TOOL_ROUTES.map((t) => (
              <li key={t.path}>
                <Link to={t.path} className="text-sm font-semibold text-muted transition-colors hover:text-accent">
                  {t.name}
                </Link>
              </li>
            ))}
            {PLATFORM_ROUTES.map((p) => (
              <li key={p.path}>
                <Link to={p.path} className="text-sm text-muted transition-colors hover:text-accent">
                  {p.platformName} Profit Calculator
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-400 md:flex-row">
          <p className="text-center md:text-left">© 2026 iLoveMyProfit.com — All rights reserved.</p>
          <p className="flex items-center justify-center gap-1.5">
            Built with
            <Heart size={11} className="shrink-0 text-accent" aria-hidden="true" />
            <span>for sellers and freelancers worldwide</span>
          </p>
          <a
            href="mailto:ilovemyprofit.official@gmail.com"
            className="flex items-center gap-1.5 transition-colors hover:text-accent"
          >
            <Mail size={13} aria-hidden="true" />
            ilovemyprofit.official@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
