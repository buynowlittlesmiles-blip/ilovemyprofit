import { useId } from 'react';

interface LogoProps {
  size?: number;
  className?: string;
}

/** Branded vector mark: an upward profit chart inside a heart. */
export function LogoMark({ size = 32, className = '' }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      role="img"
      aria-label="iLoveMyProfit Logo"
    >
      <title>iLoveMyProfit Logo</title>
      <path
        d="M24 42C24 42 5 30.5 5 17.5C5 10.6 10.6 5 17.5 5C20 5 22.3 5.8 24 7.2C25.7 5.8 28 5 30.5 5C37.4 5 43 10.6 43 17.5C43 30.5 24 42 24 42Z"
        fill="currentColor"
        className="text-accent"
      />
      <path
        d="M15 27L21 20.5L25.5 25L34 15"
        stroke="white"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="34" cy="15" r="2.8" fill="white" />
    </svg>
  );
}

/** Full lockup: mark + wordmark, wrapped in an accessible home link. */
export function Logo({ size = 34 }: { size?: number }) {
  const linkId = useId();
  return (
    <a
      href="/"
      className="flex items-center gap-2.5 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      aria-labelledby={linkId}
    >
      <LogoMark size={size} />
      <span id={linkId} className="text-lg font-bold tracking-tight text-ink">
        iLoveMyProfit
      </span>
    </a>
  );
}
