import { Link } from 'react-router-dom';
import { Mail, Heart } from 'lucide-react';
import { LogoMark } from '@/components/Logo';

const toolsLinks = [
  { to: '/#profit', label: 'Profit Check' },
  { to: '/#breakeven', label: 'Break-Even Goal' },
  { to: '/#invoice', label: 'Payment Reminder' },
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

        <div className="mt-8 flex flex-col items-center gap-2 border-t border-line pt-6 md:flex-row md:justify-between">
          <p className="text-xs text-muted">© 2026 iLoveMyProfit.com — All rights reserved.</p>
          <a
            href="mailto:ilovemyprofit.official@gmail.com"
            className="flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-accent"
          >
            <Mail size={13} aria-hidden="true" />
            ilovemyprofit.official@gmail.com
          </a>
        </div>

        <p className="mt-4 flex items-center justify-center gap-1 text-[11px] text-muted">
          Built with <Heart size={11} className="text-accent" aria-hidden="true" /> for sellers and freelancers worldwide
        </p>
      </div>
    </footer>
  );
}
