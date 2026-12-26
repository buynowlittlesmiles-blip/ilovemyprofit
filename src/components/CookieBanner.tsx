import { useApp } from '@/context/AppContext';
import { Cookie } from 'lucide-react';

export function CookieBanner() {
  const { cookieChoice, setCookieChoice } = useApp();
  if (cookieChoice) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-line bg-card/95 px-4 py-3 shadow-lift backdrop-blur-md animate-fade-up"
    >
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
        <p className="flex items-center gap-2 text-center text-xs text-muted sm:text-left">
          <Cookie size={15} className="shrink-0 text-accent" aria-hidden="true" />
          We use cookies and local storage to save your currency preferences and improve your experience on iLoveMyProfit.com.
        </p>
        <button
          type="button"
          onClick={() => setCookieChoice('accepted')}
          className="shrink-0 rounded-full bg-accent px-5 py-1.5 text-sm font-semibold text-white transition-all duration-200 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Got It
        </button>
      </div>
    </div>
  );
}
