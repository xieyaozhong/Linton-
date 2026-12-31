// A portrait is developed once, on this device: turned to black and white, its light evened out.
// The colour original is never kept.
export const WIN = { w: 434, h: 594 };                       // the opening of the mount inside the frame
const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d', { willReadFrequently: true })]; };
export const load = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
const size = (i) => [i.naturalWidth || i.width, i.naturalHeight || i.height];

// where the window sits on the picture: x, y = its centre (0..1), z = how far it is zoomed in
export function place(img, p, W = WIN.w, H = WIN.h) {
  const [w, h] = size(img), z = clamp(p?.z || 1, 1, 6), r = Math.max(W / w, H / h) * z, sw = W / r, sh = H / r;
  const x = clamp((p?.x ?? 0.5) * w - sw / 2, 0, w - sw), y = clamp(p?.y == null ? (h - sh) * 0.30 : p.y * h - sh / 2, 0, h - sh);
  return { x, y, w: sw, h: sh, r, W: w, H: h };
}

// photos kept by the first version of the page were in colour
export const redevelop = async (p) => (p && 'mono' in p ? develop(await (await fetch(p.src)).blob()) : p);

export async function develop(file) {
  const url = URL.createObjectURL(file);
  try {
    const img = await load(url), [iw, ih] = size(img), k = Math.min(1, 1600 / Math.max(iw, ih)), w = Math.max(1, Math.round(iw * k)), h = Math.max(1, Math.round(ih * k)), [c, g] = canvas(w, h);
    g.imageSmoothingQuality = 'high'; g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.drawImage(img, 0, 0, w, h);
    const d = g.getImageData(0, 0, w, h), a = d.data, n = w * h, L = new Uint8Array(n), hist = new Uint32Array(256);
    for (let i = 0, j = 0; j < n; i += 4, j++) { const l = (a[i] * 0.34 + a[i + 1] * 0.56 + a[i + 2] * 0.10) | 0; L[j] = l; hist[l]++; }
    // black and white points, never stretching a soft picture until it breaks up
    let lo = 0, hi = 255, s = 0; const cut = n * 0.004; while (lo < 254 && s + hist[lo] < cut) s += hist[lo++]; s = 0; while (hi > lo + 1 && s + hist[hi] < cut) s += hist[hi--];
    const span = Math.max(hi - lo, 118); lo = clamp((hi + lo) / 2 - span / 2, 0, 255 - span);
    // expose for the middle of the picture, where the face usually is
    let m = 0, q = 0; for (let y = Math.floor(h * 0.12); y < h * 0.64; y += 3) for (let x = Math.floor(w * 0.26); x < w * 0.74; x += 3) { m += clamp((L[y * w + x] - lo) / span); q++; }
    const gamma = clamp(Math.log(0.52) / Math.log(clamp(m / Math.max(q, 1), 0.06, 0.94)), 0.70, 1.30), lut = new Uint8Array(256);
    for (let i = 0; i < 256; i++) { let v = clamp((i - lo) / span) ** gamma; v += (v * v * (3 - 2 * v) - v) * 0.32; lut[i] = Math.round(9 + v * 239); }
    for (let i = 0, j = 0; j < n; i += 4, j++) a[i] = a[i + 1] = a[i + 2] = lut[L[j]];
    g.putImageData(d, 0, 0); return { src: c.toDataURL('image/jpeg', 0.87), z: 1 };
  } finally { URL.revokeObjectURL(url); }
}

// the visible part, as a print, corners a little burnt in
export function print(g, img, p, x, y, W, H) {
  const s = place(img, p); g.imageSmoothingQuality = 'high'; g.drawImage(img, s.x, s.y, s.w, s.h, x, y, W, H);
  const d = g.getImageData(x, y, W, H), a = d.data; for (let v = 0, i = 0; v < H; v++) for (let u = 0; u < W; u++, i += 4) { const e = ((u / W - 0.5) * 2) ** 2 + ((v / H - 0.46) * 1.9) ** 2, l = (a[i] * 0.34 + a[i + 1] * 0.56 + a[i + 2] * 0.10) * (1 - 0.30 * clamp((e - 0.55) / 1.4)); a[i] = a[i + 1] = a[i + 2] = l; }
  g.putImageData(d, x, y);
}

// a small print to send to relatives
export async function pocket(photo, W = 324, H = 443) {
  const img = await load(photo.src), [c, g] = canvas(W, H), s = place(img, photo); g.imageSmoothingQuality = 'high'; g.drawImage(img, s.x, s.y, s.w, s.h, 0, 0, W, H);
  const d = g.getImageData(0, 0, W, H), a = d.data; for (let i = 0; i < a.length; i += 4) a[i] = a[i + 1] = a[i + 2] = a[i] * 0.34 + a[i + 1] * 0.56 + a[i + 2] * 0.10; g.putImageData(d, 0, 0);
  for (const q of [0.72, 0.55, 0.38]) { let u = c.toDataURL('image/webp', q); if (!u.startsWith('data:image/webp')) u = c.toDataURL('image/jpeg', q); if (u.length < 42e3) return u; } return c.toDataURL('image/jpeg', 0.25);
}
