import { AlertTriangle } from 'lucide-react';

interface AdSlotProps {
  id: string;
  label?: string;
  className?: string;
}

export function AdSlot({ id, label = 'Advertisement', className = '' }: AdSlotProps) {
  return (
    <aside
      id={id}
      aria-label={label}
      className={`w-full rounded-xl border border-dashed border-line bg-card/60 px-4 py-8 text-center ${className}`}
    >
      {/*
        AD SLOT PLACEHOLDER: paste your AdSense / Adsterra ad unit script below.
        The container is responsive and will not break the page layout.
      */}
      <div className="flex flex-col items-center gap-1.5 text-muted">
        <AlertTriangle size={18} strokeWidth={1.5} aria-hidden="true" />
        <span className="text-xs font-medium uppercase tracking-widest">{label}</span>
        <span className="text-[11px]">Your ad unit loads here</span>
      </div>
    </aside>
  );
}
