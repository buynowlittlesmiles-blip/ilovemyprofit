const STORAGE_KEY = 'ilmp_brand_profile';
const MAX_FILE_BYTES = 5 * 1024 * 1024;
const FIT_W = 320;
const FIT_H = 100;
const SCALE = 2; // 2x DPI for crisp PDF rendering

export interface BrandProfile {
  logoDataUrl: string | null;
  rawLogoDataUrl: string | null;
  removeBg: boolean;
  businessName: string;
  email: string;
}

const EMPTY_PROFILE: BrandProfile = {
  logoDataUrl: null,
  rawLogoDataUrl: null,
  removeBg: true,
  businessName: '',
  email: '',
};

export function loadBrandProfile(): BrandProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...EMPTY_PROFILE };
    const parsed = JSON.parse(raw) as Partial<BrandProfile>;
    return {
      logoDataUrl: typeof parsed.logoDataUrl === 'string' ? parsed.logoDataUrl : null,
      rawLogoDataUrl: typeof parsed.rawLogoDataUrl === 'string' ? parsed.rawLogoDataUrl : null,
      removeBg: typeof parsed.removeBg === 'boolean' ? parsed.removeBg : true,
      businessName: typeof parsed.businessName === 'string' ? parsed.businessName : '',
      email: typeof parsed.email === 'string' ? parsed.email : '',
    };
  } catch {
    return { ...EMPTY_PROFILE };
  }
}

export function saveBrandProfile(profile: BrandProfile): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    /* storage full or unavailable — branding simply won't persist */
  }
}

export function clearBrandLogo(profile: BrandProfile): BrandProfile {
  const next = { ...profile, logoDataUrl: null, rawLogoDataUrl: null };
  saveBrandProfile(next);
  return next;
}

export async function processLogoImage(
  file: File,
  removeBg = true
): Promise<{ processed: string; raw: string }> {
  if (file.size > MAX_FILE_BYTES) {
    throw new Error('Logo must be 5 MB or smaller.');
  }
  if (!/^image\/(png|jpe?g|webp)$/i.test(file.type)) {
    throw new Error('Please upload a PNG, JPG, or WebP image.');
  }

  const raw = await fileToDataUrl(file);
  const img = await loadImage(raw);
  const processed = removeBgAndFit(img);
  return { processed, raw };
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = () => reject(new Error('Could not read the selected file.'));
    reader.readAsDataURL(file);
  });
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not decode the selected image.'));
    img.src = src;
  });
}

/** Flood-fills the outer background (sampled from the 4 corners) to transparent,
 *  trims empty margins, then scales to fit 320×100 at 2x DPI. */
function removeBgAndFit(img: HTMLImageElement): string {
  const w = img.naturalWidth;
  const h = img.naturalHeight;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('Your browser could not process this image.');
  ctx.drawImage(img, 0, 0);

  const imageData = ctx.getImageData(0, 0, w, h);
  const data = imageData.data;

  if (hasUniformCornerBackground(data, w, h)) {
    floodFillBackground(data, w, h);
  }

  const box = trimBox(data, w, h);
  return scaleToFitted(canvas, box);
}

/** Corner sample: all 4 corners must sit on one near-uniform, opaque color
 *  before background removal runs, so photos/busy artwork are left intact. */
function hasUniformCornerBackground(data: Uint8ClampedArray, w: number, h: number): boolean {
  const corners = [0, (w - 1) * 4, (h - 1) * w * 4, ((h - 1) * w + (w - 1)) * 4].map((i) => [
    data[i],
    data[i + 1],
    data[i + 2],
    data[i + 3],
  ]);
  if (corners.some((c) => c[3] < 250)) return false;
  const [r0, g0, b0] = corners[0];
  return corners.every(
    ([r, g, b]) => Math.abs(r - r0) <= 12 && Math.abs(g - g0) <= 12 && Math.abs(b - b0) <= 12
  );
}

/** Edge-connected BFS from every border pixel whose color matches the corner
 *  background (with tolerance). Only pixels connected to the border are
 *  cleared, so background-colored shapes inside the logo survive. */
function floodFillBackground(data: Uint8ClampedArray, w: number, h: number): void {
  const [br, bg, bb] = [data[0], data[1], data[2]];
  const visited = new Uint8Array(w * h);
  const queue: number[] = [];

  const match = (i: number): boolean => {
    const p = i * 4;
    return (
      Math.abs(data[p] - br) <= 28 &&
      Math.abs(data[p + 1] - bg) <= 28 &&
      Math.abs(data[p + 2] - bb) <= 28 &&
      data[p + 3] > 0
    );
  };

  for (let x = 0; x < w; x++) {
    queue.push(x, (h - 1) * w + x);
  }
  for (let y = 0; y < h; y++) {
    queue.push(y * w, y * w + w - 1);
  }

  while (queue.length > 0) {
    const i = queue.pop()!;
    if (visited[i]) continue;
    visited[i] = 1;
    if (!match(i)) continue;
    const p = i * 4;
    data[p + 3] = 0;
    const x = i % w;
    const y = (i - x) / w;
    if (x > 0) queue.push(i - 1);
    if (x < w - 1) queue.push(i + 1);
    if (y > 0) queue.push(i - w);
    if (y < h - 1) queue.push(i + w);
  }

  featherEdges(data, w, h);
}

/** Pixels adjacent to transparency get softened alpha for smooth PDF edges. */
function featherEdges(data: Uint8ClampedArray, w: number, h: number): void {
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const p = i * 4;
      if (data[p + 3] === 0) continue;
      let transparentNeighbors = 0;
      if (x > 0 && data[(i - 1) * 4 + 3] === 0) transparentNeighbors++;
      if (x < w - 1 && data[(i + 1) * 4 + 3] === 0) transparentNeighbors++;
      if (y > 0 && data[(i - w) * 4 + 3] === 0) transparentNeighbors++;
      if (y < h - 1 && data[(i + w) * 4 + 3] === 0) transparentNeighbors++;
      if (transparentNeighbors > 0) {
        data[p + 3] = Math.round(data[p + 3] * (1 - transparentNeighbors * 0.18));
      }
    }
  }
}

function trimBox(data: Uint8ClampedArray, w: number, h: number) {
  let minX = w;
  let minY = h;
  let maxX = -1;
  let maxY = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (data[(y * w + x) * 4 + 3] > 8) {
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
    }
  }
  if (maxX < 0) return { x: 0, y: 0, w, h };
  return { x: minX, y: minY, w: maxX - minX + 1, h: maxY - minY + 1 };
}

function scaleToFitted(source: HTMLCanvasElement, box: { x: number; y: number; w: number; h: number }): string {
  const out = document.createElement('canvas');
  const fit = fitWithin(box.w, box.h, FIT_W, FIT_H);
  out.width = Math.max(1, Math.round(fit.w * SCALE));
  out.height = Math.max(1, Math.round(fit.h * SCALE));
  const ctx = out.getContext('2d');
  if (!ctx) throw new Error('Your browser could not process this image.');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(source, box.x, box.y, box.w, box.h, 0, 0, out.width, out.height);
  return out.toDataURL('image/png');
}

function fitWithin(srcW: number, srcH: number, maxW: number, maxH: number) {
  const ratio = Math.min(maxW / srcW, maxH / srcH, 1);
  return { w: srcW * ratio, h: srcH * ratio };
}
