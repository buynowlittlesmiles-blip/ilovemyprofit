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
  return { ...profile, logoDataUrl: null, rawLogoDataUrl: null };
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
  return { processed: removeBgAndFit(img, removeBg), raw };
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

/** Samples border pixels for the dominant background color, clears the whole
 *  connected outer region (multi-seed flood fill with generous tolerance, so
 *  anti-aliased JPEG edges don't stop the fill), feathers boundary alpha,
 *  trims transparent margins, and scales to fit 320×100 at 2x DPI. */
function removeBgAndFit(img: HTMLImageElement, removeBg: boolean): string {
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

  if (removeBg) {
    const bg = dominantBorderColor(data, w, h);
    borderFloodFill(data, w, h, bg);
    clearCornerRemnants(data, w, h, bg);
    featherEdges(data, w, h);
  }

  return scaleToFitted(canvas, trimBox(data, w, h));
}

/** Most common quantized color along the outer border rows/columns. */
function dominantBorderColor(data: Uint8ClampedArray, w: number, h: number): [number, number, number] {
  const counts = new Map<number, number>();
  const sample = (x: number, y: number) => {
    const p = (y * w + x) * 4;
    if (data[p + 3] < 8) return;
    const key = ((data[p] >> 3) << 10) | ((data[p + 1] >> 3) << 5) | (data[p + 2] >> 3);
    counts.set(key, (counts.get(key) ?? 0) + 1);
  };
  for (let x = 0; x < w; x++) {
    sample(x, 0);
    sample(x, h - 1);
  }
  for (let y = 0; y < h; y++) {
    sample(0, y);
    sample(w - 1, y);
  }
  let bestKey = -1;
  let bestCount = -1;
  counts.forEach((count, key) => {
    if (count > bestCount) {
      bestCount = count;
      bestKey = key;
    }
  });
  if (bestKey < 0) return [255, 255, 255];
  // Decode the 5-5-5 quantized key back to an RGB midpoint.
  return [
    (((bestKey >> 10) & 31) << 3) + 4,
    (((bestKey >> 5) & 31) << 3) + 4,
    ((bestKey & 31) << 3) + 4,
  ];
}

function dist2(r: number, g: number, b: number, bg: [number, number, number]): number {
  const dr = r - bg[0];
  const dg = g - bg[1];
  const db = b - bg[2];
  return dr * dr + dg * dg + db * db;
}

/** Flood-fills from every border pixel whose color is within 55 RGB distance
 *  of the background; clearing propagates through connected same-color pixels
 *  so dark navy/black and JPEG-noise backgrounds are removed fully. */
function borderFloodFill(data: Uint8ClampedArray, w: number, h: number, bg: [number, number, number]): void {
  const CLEAR_DIST2 = 55 * 55;
  const visited = new Uint8Array(w * h);
  const queue: number[] = [];
  const push = (i: number) => {
    if (!visited[i]) {
      visited[i] = 1;
      queue.push(i);
    }
  };

  for (let x = 0; x < w; x++) {
    push(x);
    push((h - 1) * w + x);
  }
  for (let y = 0; y < h; y++) {
    push(y * w);
    push(y * w + w - 1);
  }

  while (queue.length > 0) {
    const i = queue.pop()!;
    const p = i * 4;
    if (data[p + 3] === 0) continue;
    if (dist2(data[p], data[p + 1], data[p + 2], bg) >= CLEAR_DIST2) continue;
    data[p + 3] = 0;
    const x = i % w;
    const y = (i - x) / w;
    if (x > 0) push(i - 1);
    if (x < w - 1) push(i + 1);
    if (y > 0) push(i - w);
    if (y < h - 1) push(i + w);
  }
}

/** Corner specks left outside the central content box that are near the
 *  background (or near pure black/white) are cleared even if the flood fill
 *  was cut off by an anti-aliased seam. */
function clearCornerRemnants(data: Uint8ClampedArray, w: number, h: number, bg: [number, number, number]): void {
  const REMNANT_DIST2 = 42 * 42;
  // Central bounding box of opaque pixels; anything outside it is "edge".
  let minX = w, minY = h, maxX = -1, maxY = -1;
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
  if (maxX < 0) return;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (x >= minX && x <= maxX && y >= minY && y <= maxY) continue;
      const i = y * w + x;
      const p = i * 4;
      if (data[p + 3] === 0) continue;
      const d = dist2(data[p], data[p + 1], data[p + 2], bg);
      const nearBg = d < REMNANT_DIST2;
      const nearBlack = dist2(data[p], data[p + 1], data[p + 2], [0, 0, 0]) < REMNANT_DIST2;
      const nearWhite = dist2(data[p], data[p + 1], data[p + 2], [255, 255, 255]) < REMNANT_DIST2;
      if (nearBg || nearBlack || nearWhite) data[p + 3] = 0;
    }
  }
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
  const ratio = Math.min(FIT_W / box.w, FIT_H / box.h, 1);
  out.width = Math.max(1, Math.round(box.w * ratio * SCALE));
  out.height = Math.max(1, Math.round(box.h * ratio * SCALE));
  const ctx = out.getContext('2d');
  if (!ctx) throw new Error('Your browser could not process this image.');
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(source, box.x, box.y, box.w, box.h, 0, 0, out.width, out.height);
  return out.toDataURL('image/png');
}
