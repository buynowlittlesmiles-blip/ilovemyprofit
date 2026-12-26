import { type ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'section' | 'aside' | 'article';
  id?: string;
  ariaLabel?: string;
}

export function Card({ children, className = '', as: Tag = 'div', id, ariaLabel }: CardProps) {
  return (
    <Tag
      id={id}
      aria-label={ariaLabel}
      className={`rounded-2xl border border-line bg-card shadow-soft ${className}`}
    >
      {children}
    </Tag>
  );
}
