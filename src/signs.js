// Everything written in the hall is brushed onto canvases here, so any name can be set.
import * as THREE from 'three';
import { WIN, print } from './photo.js';
import { units } from './content.js';
const BRUSH = "'Yuji Core','Yuji More'", PEN = "'WenKai'";
export const FONT = `${BRUSH},${PEN},'Kaiti TC','BiauKai',serif`;

let yujiSet = null;
export function setBrushCoverage(ranges) { yujiSet = ranges; }
const inBrush = (ch) => {
  const c = ch.codePointAt(0); if (c < 0x2e80 || !yujiSet) return true;
  let lo = 0, hi = yujiSet.length - 1;
  while (lo <= hi) { const m = (lo + hi) >> 1; if (c < yujiSet[m][0]) hi = m - 1; else if (c > yujiSet[m][1]) lo = m + 1; else return true; }
  return false;
};
// one sign, one hand: if any character is missing from the brush face the whole sign uses the pen face, thickened
export function face(text) { return [...text].every(inBrush) ? { fam: BRUSH + ',serif', fat: 0 } : { fam: PEN + ',' + "'Kaiti TC','BiauKai',serif", fat: 0.035 }; }
export async function ready(text) {
  if (!document.fonts || !text) return;
  const f = face(text), t = [...new Set(text)].join('');
  try { await Promise.race([Promise.all(f.fam.split(',').filter((x) => x.startsWith("'")).slice(0, 2).map((n) => document.fonts.load(`40px ${n}`, t))), new Promise((r) => setTimeout(r, 6000))]); } catch { /* fall back to a system face */ }
}
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }
function glyph(g, ch, x, y, size, f) {
  g.font = `${size}px ${f.fam}`; const m = g.measureText(ch);
  const cx = (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2, cy = (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
  // keep the natural optical position, only pulling strays back towards the cell centre
  const dx = Math.max(-size * 0.06, Math.min(size * 0.06, cx)) , dy = cy;
  g.fillText(ch, x - (cx - dx * 0.35), y + dy);
  if (f.fat) { g.lineWidth = size * f.fat; g.lineJoin = 'round'; g.strokeText(ch, x - (cx - dx * 0.35), y + dy); }
}
function tex(c, srgb = false) {
  const t = new THREE.CanvasTexture(c); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace; t.anisotropy = 8; t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; return t;
}
// red = letter, green = the same letter softened, used as relief for gilding
function maskTex(c, relief) {
  const { width: w, height: h } = c, [o, g] = canvas(w, h);
  if (!relief) return tex(c);
  g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'lighter';
  const tint = (src, col) => { const [t, k] = canvas(w, h); k.drawImage(src, 0, 0); k.globalCompositeOperation = 'multiply'; k.fillStyle = col; k.fillRect(0, 0, w, h); return t; };
  g.drawImage(tint(c, '#f00'), 0, 0);
  const [b, k] = canvas(w, h); const s = 0.5, [d, dk] = canvas(w * s, h * s); dk.drawImage(c, 0, 0, w * s, h * s); k.imageSmoothingQuality = 'high';
  k.fillStyle = '#000'; k.fillRect(0, 0, w, h); k.globalAlpha = 1 / 5; k.globalCompositeOperation = 'lighter';
  for (const [x, y] of [[0, 0], [1.6, 0], [-1.6, 0], [0, 1.6], [0, -1.6]]) k.drawImage(d, x, y, w, h);
  g.drawImage(tint(b, '#0f0'), 0, 0); return tex(o);
}
function start(w, h) { const [c, g] = canvas(w, h); g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.fillStyle = g.strokeStyle = '#fff'; g.textAlign = 'left'; g.textBaseline = 'alphabetic'; return [c, g]; }

export async function plaque(text, w = 1024, h = 296) {
  await ready(text); const [c, g] = start(w, h), f = face(text), ch = [...text].reverse();       // read from right to left
  const n = ch.length, size = Math.min(h * 0.80, (w * 0.90) / n * 0.96), pitch = (w * 0.93) / n;
  ch.forEach((q, i) => glyph(g, q, w / 2 + (i - (n - 1) / 2) * pitch, h / 2, size, f)); return maskTex(c, true);
}
export async function couplet(text, w = 208, h = 1152) {
  await ready(text); const [c, g] = start(w, h), f = face(text), ch = [...text], n = Math.max(ch.length, 5), top = h * 0.19, pitch = (h * 0.975 - top) / n, size = Math.min(w * 0.80, pitch * 0.97);
  ch.forEach((q, i) => glyph(g, q, w / 2, top + pitch * (i + 0.5), size, f)); return maskTex(c, false);
}
export async function tablet({ text, born, died }, w = 288, h = 752) {
  await ready(text + (born || '') + (died || '')); const [c, g] = start(w, h), f = face(text), ch = [...text], side = born || died;
  const n = Math.max(ch.length, 7), top = h * 0.035, pitch = (h - top * 2) / n, size = Math.min(w * (side ? 0.40 : 0.50), pitch * 1.0);
  if (/[\x21-\x7e]/.test(text)) column(g, text, w / 2, top, h - top * 2, w * (side ? 0.40 : 0.46), f); else ch.forEach((q, i) => glyph(g, q, w / 2, top + pitch * (i + (n - ch.length) / 2 + 0.5), size, f));
  const col = (s, x) => { if (!s) return; const a = [...s], k = face(s), p = Math.min(w * 0.125, (h * 0.86) / a.length), y0 = h * 0.07; a.forEach((q, i) => glyph(g, q, x, y0 + p * (i + 0.5), p * 0.92, k)); };
  col(born && '生於' + born, w * 0.865); col(died && '歿於' + died, w * 0.135); return maskTex(c, true);
}
export async function notice(text, w = 160, h = 448) {
  if (!text) return null; await ready(text); const [c, g] = start(w, h), f = face(text), ch = [...text];
  ch.forEach((q, i) => glyph(g, q, w / 2, h * (0.5 + (i - (ch.length - 1) / 2) * 0.36), w * 0.80, f)); return maskTex(c, false);
}
export async function lantern(text, w = 1024, h = 512) {
  await ready(text); const [c, g] = canvas(w, h); g.fillStyle = '#fff'; g.fillRect(0, 0, w, h);
  g.strokeStyle = 'rgba(120,84,46,.34)'; g.lineWidth = 2.4;
  for (let i = 1; i < 17; i++) { g.beginPath(); g.moveTo(0, (h * i) / 17); g.lineTo(w, (h * i) / 17); g.stroke(); }
  g.fillStyle = 'rgba(150,110,60,.10)'; for (let i = 0; i < 12; i++) g.fillRect((w * i) / 12, 0, w / 24, h);
  g.fillStyle = g.strokeStyle = '#1a120d'; const ch = [...text].slice(0, 2), f = face(text);
  ch.forEach((q, i) => glyph(g, q, w * 0.25, h * (0.5 + (i - (ch.length - 1) / 2) * 0.42), ch.length > 1 ? h * 0.40 : h * 0.58, f)); return tex(c, true);
}
export async function portrait({ img, photo, word }, paper, w = 488, h = 648) {
  const [c, g] = canvas(w, h), mx = (w - WIN.w) / 2, my = (h - WIN.h) / 2;
  if (paper) g.drawImage(paper, 0, 0, w, h); else { g.fillStyle = '#e9dfc8'; g.fillRect(0, 0, w, h); }
  if (img) { print(g, img, photo, mx, my, WIN.w, WIN.h); g.strokeStyle = 'rgba(40,28,18,.55)'; g.lineWidth = 1.5; g.strokeRect(mx, my, WIN.w, WIN.h); }
  else { await ready(word); g.fillStyle = g.strokeStyle = '#1d1612'; glyph(g, word, w / 2, h / 2, w * 0.74, face(word)); }
  return tex(c, true);
}
// one column of writing; a western name lies on its side the way it does on a spine
function column(g, text, x, top, height, size, f, fill = 1) {
  const list = units(text), step = 1.10, len = (t) => (/[\x21-\x7e\u00c0-\u024f]/.test(t[0]) ? ((g.font = `100px ${f.fam}`), g.measureText(t).width / 100 * 0.80 + 0.30) : step);
  const L = list.map(len), sum = L.reduce((a, b) => a + b, 0) || 1, s = Math.min(size, (height * fill) / sum); let y = top + (height - sum * s) / 2;
  list.forEach((t, i) => { if (L[i] === step && !/[\x21-\x7e]/.test(t)) glyph(g, t, x, y + (L[i] * s) / 2, s, f); else { g.save(); g.translate(x, y + (L[i] * s) / 2); g.rotate(Math.PI / 2); g.font = `${s * 0.80}px ${f.fam}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, 0, 0); g.restore(); } y += L[i] * s; });
  return s;
}
// lacquered boards that hang beside the portrait: the name on the right, the years on the left
const PXM = 1240;
export async function board(cols, wood, metres) {
  await ready(cols.join('')); const wide = 0.135, w = Math.round(wide * PXM), one = cols.length === 1, f = cols.map(face), n = Math.max(...cols.map((t) => units(t).length));
  const m = metres ?? Math.min(0.62, Math.max(0.30, 0.055 + n * 0.117)), h = Math.round(m * PXM), [c, g] = canvas(w, h), [k, q] = canvas(w, h);
  if (wood) { g.drawImage(wood, 0, 0, w, h * (wood.height ? w / h * 1.6 : 1)); for (let y = 0; y < h; y += w) g.drawImage(wood, 0, y, w, w); } else { g.fillStyle = '#4a2a18'; g.fillRect(0, 0, w, h); }
  g.fillStyle = 'rgba(16,8,5,.80)'; g.fillRect(9, 9, w - 18, h - 18); g.strokeStyle = '#a9803f'; g.lineWidth = 2; g.strokeRect(12, 12, w - 24, h - 24); g.strokeStyle = 'rgba(0,0,0,.55)'; g.lineWidth = 2; g.strokeRect(8, 8, w - 16, h - 16);
  q.fillStyle = q.strokeStyle = '#fff'; q.textAlign = 'left'; q.textBaseline = 'alphabetic';
  if (one) column(q, cols[0], w / 2, 22, h - 44, w * 0.72, f[0]); else cols.forEach((t, i) => column(q, t, w * (i ? 0.29 : 0.71), 24, h - 48, w * 0.30, f[i], 1));
  const dye = (col) => { const [t, z] = canvas(w, h); z.drawImage(k, 0, 0); z.globalCompositeOperation = 'source-in'; z.fillStyle = col; z.fillRect(0, 0, w, h); return t; };
  g.drawImage(dye('rgba(0,0,0,.75)'), 1.4, 2.2); g.drawImage(dye('#fff0c4'), -0.8, -1.2); const G = g.createLinearGradient(0, 0, 0, h); G.addColorStop(0, '#edc983'); G.addColorStop(0.5, '#d9ab5c'); G.addColorStop(1, '#e8c27a'); g.drawImage(dye(G), 0, 0);
  return { map: tex(c, true), w: wide, h: m };
}
export function softShadow() { const [c, g] = canvas(64, 128), n = 9; for (let i = 0; i < n; i++) { g.fillStyle = `rgba(0,0,0,${0.13})`; const e = 2 + i * 2; g.fillRect(e, e, 64 - e * 2, 128 - e * 2); } return tex(c, true); }
const LOW = '。，、！？；：」』）';
// the letter: brushed in columns from the right, returns where every character landed
export async function letter(text, w = 768, h = 1088) {
  const fam = `'WenKai','Kaiti TC','BiauKai',serif`, body = text.replace(/\r/g, '').trim();
  if (document.fonts) try { await Promise.race([document.fonts.load("40px 'WenKai'", [...new Set(body)].join('')), new Promise((r) => setTimeout(r, 5000))]); } catch { /* system face */ }
  const [c, g] = canvas(w, h), [k, q] = canvas(w, h); g.fillStyle = '#efe6cf'; g.fillRect(0, 0, w, h); q.clearRect(0, 0, w, h);
  const mx = w * 0.075, my = h * 0.07, lines = body.split('\n'); let cols = 8, rows = 0;
  for (; cols <= 24; cols++) { const cw = (w - mx * 2) / cols; rows = Math.floor((h - my * 2) / (cw * 0.80)); if (lines.reduce((s, l) => { let c = 1, r = 0; for (const ch of l) { if (r >= rows && !(LOW.includes(ch) && r === rows)) { r = 0; c++; } r++; } return s + c; }, 0) <= cols) break; }
  const cw = (w - mx * 2) / cols, rh = (h - my * 2) / rows, size = Math.min(cw * 0.72, rh * 0.96);
  g.strokeStyle = 'rgba(58,84,112,.55)'; g.lineWidth = 1.5; for (let i = 0; i <= cols; i++) { g.beginPath(); g.moveTo(mx + cw * i, my); g.lineTo(mx + cw * i, h - my); g.stroke(); }
  g.lineWidth = 3.5; g.strokeRect(mx - 7, my - 7, w - mx * 2 + 14, h - my * 2 + 14); g.lineWidth = 1.2; g.strokeRect(mx, my, w - mx * 2, h - my * 2);
  const at = [], turn = '，。、；：！？…」』）,.!?', low = LOW; let col = 0, row = 0;
  for (const z of [g, q]) { z.font = `${size}px ${fam}`; z.textAlign = 'center'; z.textBaseline = 'middle'; }
  g.fillStyle = '#221a14'; q.fillStyle = '#fff';
  outer: for (const l of lines) {
    for (const ch of l) {
      if (row >= rows && !(low.includes(ch) && row === rows)) { row = 0; col++; } if (col >= cols) break outer;      // closing marks hang at the foot of the column
      const x = w - mx - cw * (col + 0.5), y = my + rh * (row + 0.5), p = turn.includes(ch); const px = p ? x + size * 0.34 : x, py = p ? y - size * 0.30 : y;
      if (ch.trim()) { g.fillText(ch, px, py); q.fillText(ch, px, py); if (!p) at.push({ u: x / w, v: 1 - y / h, s: size }); } row++;
    }
    col++; row = 0; if (col >= cols) break;
  }
  return { map: tex(c, true), glyphs: tex(k), at, size: size / w, sizeV: size / h };
}
// two hanging scrolls on the side walls: ink hills with a small boat, and four lines from the Book of Songs
export async function scrolls(lines, w = 320, h = 992) {
  await ready(lines.join('') + '詩小雅蓼莪'); const [c, g] = start(w * 2, h); let sd = 7; const R = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  const hill = (y0, amp, dens, fade, f, ph) => { const y = (x) => y0 - amp * (0.55 * Math.sin(x * f + ph) + 0.30 * Math.sin(x * f * 2.3 + ph * 2) + 0.16 * Math.sin(x * f * 5.1 + ph * 3)) - amp * 0.9 * Math.exp(-(((x - w * (0.3 + 0.4 * Math.sin(ph))) / (w * 0.17)) ** 2));
    for (let x = 0; x < w; x++) { const t = y(x) + (R() - 0.5) * 2.4, k = g.createLinearGradient(0, t, 0, t + fade); k.addColorStop(0, `rgba(255,255,255,${dens})`); k.addColorStop(0.12, `rgba(255,255,255,${dens * 0.55})`); k.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = k; g.fillRect(x, t, 1.2, fade); }
    g.strokeStyle = `rgba(255,255,255,${dens * 0.42})`; for (let i = 0; i < 90; i++) { const x = R() * w, t = y(x) + 4 + R() * fade * 0.5, l = 8 + R() * 26, dx = (y(x + 4) - y(x - 4)) * -0.5; g.lineWidth = 0.6 + R() * 1.3; g.beginPath(); g.moveTo(x, t); g.quadraticCurveTo(x + dx * 0.6, t + l * 0.5, x + dx + (R() - 0.5) * 6, t + l); g.stroke(); } };
  g.save(); g.beginPath(); g.rect(0, 0, w, h); g.clip(); const q = g.createRadialGradient(w * 0.68, h * 0.15, 26, w * 0.68, h * 0.15, 92); q.addColorStop(0, 'rgba(255,255,255,.26)'); q.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = q; g.fillRect(0, 0, w, h * 0.32); g.fillStyle = '#000'; g.beginPath(); g.arc(w * 0.68, h * 0.15, 26, 0, 7); g.fill();
  hill(h * 0.42, 70, 0.20, 130, 0.017, 1.1); hill(h * 0.52, 84, 0.34, 150, 0.021, 2.6); hill(h * 0.63, 74, 0.52, 150, 0.019, 4.4); hill(h * 0.745, 38, 0.80, 90, 0.026, 5.7);
  for (const [x, y, s] of [[52, h * 0.735, 1], [84, h * 0.752, 0.74], [268, h * 0.765, 0.62]]) { g.strokeStyle = 'rgba(255,255,255,.95)'; g.lineWidth = 3.4 * s; g.beginPath(); g.moveTo(x, y + 22); g.quadraticCurveTo(x + 7 * s, y - 22 * s, x + 2 * s, y - 58 * s); g.stroke(); for (let i = 0; i < 6; i++) { const cy = y - (8 + i * 10.5) * s, cx = x + (i % 2 ? 1 : -1) * (15 - i * 1.7) * s; for (let j = 0; j < 22; j++) { g.fillStyle = `rgba(255,255,255,${0.35 + R() * 0.5})`; g.beginPath(); g.ellipse(cx + (R() - 0.5) * 30 * s, cy + (R() - 0.5) * 8 * s, 2.6 * s, 1.1 * s, 0, 0, 7); g.fill(); } } }
  for (let i = 0; i < 26; i++) { g.strokeStyle = `rgba(255,255,255,${0.07 + R() * 0.12})`; g.lineWidth = 1.1; const y = h * 0.84 + R() * h * 0.12, x = R() * w; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 22, y - 2.5, x + 34 + R() * 60, y); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,.96)'; g.beginPath(); g.moveTo(150, h * 0.878); g.quadraticCurveTo(190, h * 0.897, 236, h * 0.874); g.quadraticCurveTo(192, h * 0.886, 150, h * 0.878); g.fill(); g.beginPath(); g.arc(187, h * 0.862, 3.6, 0, 7); g.fill(); g.beginPath(); g.moveTo(180, h * 0.884); g.quadraticCurveTo(183, h * 0.866, 187, h * 0.866); g.quadraticCurveTo(193, h * 0.868, 195, h * 0.884); g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(203, h * 0.852); g.lineTo(178, h * 0.905); g.stroke(); g.restore();
  g.fillStyle = g.strokeStyle = '#fff'; const f = face(lines.join('')), cw = w * 0.205, rh = (h * 0.86) / 8; lines.forEach((l, i) => [...l].forEach((ch, j) => glyph(g, ch, w * 2 - w * 0.145 - cw * i, h * 0.055 + rh * (j + 0.5), Math.min(cw * 0.98, rh * 0.72), f)));
  [...'詩小雅蓼莪'].forEach((ch, j) => glyph(g, ch, w + w * 0.115, h * 0.60 + 30 * j, 25, face('詩小雅蓼莪'))); return tex(c);
}
export function joss() {
  const w = 256, h = 340, [c, g] = canvas(w, h); g.fillStyle = '#c9ae72'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 1500; i++) { g.fillStyle = `rgba(${90 + Math.random() * 60},${64 + Math.random() * 40},30,${Math.random() * 0.22})`; g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 14, 1); }
  const s = g.createLinearGradient(60, 90, 200, 250); s.addColorStop(0, '#d9d8d2'); s.addColorStop(0.45, '#a9a8a2'); s.addColorStop(0.6, '#e4e3dd'); s.addColorStop(1, '#b4b2ab');
  g.fillStyle = s; g.fillRect(w * 0.20, h * 0.26, w * 0.60, h * 0.48); g.strokeStyle = 'rgba(70,58,40,.35)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(w * 0.2 + Math.random() * w * 0.6, h * 0.26); g.lineTo(w * 0.2 + Math.random() * w * 0.6, h * 0.74); g.stroke(); }
  return tex(c, true);
}
