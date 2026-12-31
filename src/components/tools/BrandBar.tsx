import { useRef, useState } from 'react';
import { ImagePlus, X } from 'lucide-react';
import { loadBrandProfile, saveBrandProfile, clearBrandLogo, processLogoImage, type BrandProfile } from '@/lib/brandProfile';
import { useToast } from '@/components/Toast';

/**
 * Single-line branding row shared by every tool so branding state, logo
 * processing, and the business-name input exist exactly once app-wide.
 */
export function useBrandProfile() {
  const [brand, setBrand] = useState<BrandProfile>(() => loadBrandProfile());

  const updateBrand = (patch: Partial<BrandProfile>) => {
    setBrand((b) => {
      const next = { ...b, ...patch };
      saveBrandProfile(next);
      return next;
    });
  };

  return { brand, updateBrand };
}

export function BrandBar({ brand, updateBrand }: { brand: BrandProfile; updateBrand: (patch: Partial<BrandProfile>) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [processing, setProcessing] = useState(false);
  const { showToast } = useToast();

  const handleFile = async (file: File) => {
    setProcessing(true);
    try {
      const { processed, raw } = await processLogoImage(file, brand.removeBg);
      updateBrand({ logoDataUrl: processed, rawLogoDataUrl: raw });
      showToast('Logo added — it will appear at the top of your PDF.', 'success');
    } catch (err) {
      showToast((err as Error).message || 'Could not process that image.', 'info');
    } finally {
      setProcessing(false);
    }
  };

  const toggleRemoveBg = async (removeBg: boolean) => {
    updateBrand({ removeBg });
    const raw = brand.rawLogoDataUrl;
    if (!raw) return;
    setProcessing(true);
    try {
      const blob = await (await fetch(raw)).blob();
      const { processed } = await processLogoImage(
        new File([blob], 'logo.png', { type: blob.type || 'image/png' }),
        removeBg
      );
      updateBrand({ logoDataUrl: processed });
    } catch {
      showToast('Could not re-process the logo.', 'info');
    } finally {
      setProcessing(false);
    }
  };

  const handleRemove = () => {
    updateBrand(clearBrandLogo(brand));
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 rounded-xl border border-line bg-app px-3 py-2">
      <input
        ref={inputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) void handleFile(file);
        }}
      />
      {brand.logoDataUrl && (
        <span className="shrink-0 rounded bg-white p-0.5">
          <img src={brand.logoDataUrl} alt="Your logo" className="h-7 w-7 object-contain" />
        </span>
      )}
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={processing}
        className="flex shrink-0 items-center gap-1.5 rounded-lg border border-line bg-app px-2.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent disabled:opacity-60"
      >
        <ImagePlus size={13} aria-hidden="true" />
        {processing ? 'Processing…' : 'Upload your logo'}
      </button>
      {brand.logoDataUrl && (
        <button
          type="button"
          onClick={handleRemove}
          aria-label="Remove logo"
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-red-500/10 hover:text-red-500"
        >
          <X size={14} aria-hidden="true" />
        </button>
      )}
      <label className="flex shrink-0 cursor-pointer items-center gap-1.5 text-[11px] font-medium text-muted" title="Remove background locally in your browser">
        <input
          type="checkbox"
          checked={brand.removeBg}
          onChange={(e) => void toggleRemoveBg(e.target.checked)}
          className="h-3.5 w-3.5 accent-[#059669]"
        />
        Remove BG
      </label>
      <input
        type="text"
        value={brand.businessName}
        onChange={(e) => updateBrand({ businessName: e.target.value })}
        placeholder="Your Business / Freelancer Name (for PDF)"
        aria-label="Your Business / Freelancer Name (for PDF)"
        className="min-w-0 flex-1 rounded-lg border border-line bg-app px-3 py-1.5 text-xs font-semibold text-ink outline-none transition-colors duration-200 placeholder:font-normal placeholder:text-muted/70 focus:border-accent focus:ring-2 focus:ring-accent/20"
      />
    </div>
  );
}
