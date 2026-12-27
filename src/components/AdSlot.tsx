import { useEffect, useRef } from 'react';
import { AlertTriangle } from 'lucide-react';

interface AdSlotProps {
  id: string;
  label?: string;
  className?: string;
}

export function AdSlot({ id, label = 'Advertisement', className = '' }: AdSlotProps) {
  const adContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = adContainerRef.current;
    if (!container) return;

    // Sirf doosre (neechy wale) ad box ko target karega
    const allSlots = document.querySelectorAll('[data-ad-slot="true"]');
    const isBottomSlot = allSlots.length > 1 && allSlots[allSlots.length - 1] === container;

    if (!isBottomSlot) return;

    // Purana content saaf karke Adsterra script load karega
    container.innerHTML = '';

    const iframe = document.createElement('iframe');
    iframe.width = '728';
    iframe.height = '90';
    iframe.style.border = 'none';
    iframe.style.overflow = 'hidden';
    iframe.style.maxWidth = '100%';
    iframe.scrolling = 'no';

    container.appendChild(iframe);

    const doc = iframe.contentWindow?.document;
    if (doc) {
      doc.open();
      doc.write(`
        <!DOCTYPE html>
        <html>
          <body style="margin:0;padding:0;display:flex;justify-content:center;align-items:center;background:transparent;">
            <script>
              atOptions = {
                'key' : '1ac308a91f15080e08e0e50190eb1555',
                'format' : 'iframe',
                'height' : 90,
                'width' : 728,
                'params' : {}
              };
            <\/script>
            <script data-cfasync="false" src="https://bauval.org"><\/script>
          </body>
        </html>
      `);
      doc.close();
    }
  }, []);

  return (
    <aside
      id={id}
      aria-label={label}
      className={`w-full rounded-xl border border-dashed border-line bg-card/60 px-4 py-6 text-center flex justify-center items-center overflow-hidden ${className}`}
    >
      <div ref={adContainerRef} data-ad-slot="true" className="w-full flex flex-col items-center justify-center gap-1.5 text-muted">
        <AlertTriangle size={18} strokeWidth={1.5} aria-hidden="true" />
        <span className="text-xs font-medium uppercase tracking-widest">{label}</span>
        <span className="text-[11px]">Your ad unit loads here</span>
      </div>
    </aside>
  );
}
