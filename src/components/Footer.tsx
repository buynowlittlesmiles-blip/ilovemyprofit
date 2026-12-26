import { Link } from 'react-router-dom';
import { Mail, Heart } from 'lucide-react';
import { LogoMark } from '@/components/Logo';

const footerLinks = [
  { to: '/guides', label: 'Guides' },
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact Us' },
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/terms', label: 'Terms of Service' },
  { to: '/disclosure', label: 'Affiliate Disclosure' },
];

export function Footer() {
  return (
    <footer className="border-t border-line bg-card transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="flex flex-col items-center gap-6 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col items-center gap-2 md:items-start">
            <div className="flex items-center gap-2">
              <LogoMark size={26} />
              <span className="font-bold text-ink">iLoveMyProfit</span>
            </div>
            <p className="max-w-xs text-center text-sm text-muted md:text-left">
              Free 3-in-1 toolkit: profit calculator, break-even planner and payment recovery for sellers, freelancers and small businesses.
            </p>
          </div>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 md:max-w-sm md:justify-end">
              {footerLinks.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-muted transition-colors hover:text-accent">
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
