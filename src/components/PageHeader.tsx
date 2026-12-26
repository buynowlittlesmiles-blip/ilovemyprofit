import type { ReactNode } from 'react';

interface PageHeaderProps {
  h1: string;
  lead: string;
  children?: ReactNode;
}

export function PageHeader({ h1, lead }: PageHeaderProps) {
  return (
    <header className="border-b border-line bg-card transition-colors duration-300">
      <div className="mx-auto max-w-4xl px-4 py-10 text-center sm:py-14">
        <h1 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">{h1}</h1>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">{lead}</p>
      </div>
    </header>
  );
}
