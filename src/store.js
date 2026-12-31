// What a visitor leaves stays on their own device; a hall travels only inside its link.
import { STORE, DEFAULT } from './content.js';
const get = (k) => { try { return JSON.parse(localStorage.getItem(STORE + '.' + k) || 'null'); } catch { return null; } };
const put = (k, v) => { try { v == null ? localStorage.removeItem(STORE + '.' + k) : localStorage.setItem(STORE + '.' + k, JSON.stringify(v)); return true; } catch { return false; } };
const b64 = (u8) => { let s = ''; for (let i = 0; i < u8.length; i += 8192) s += String.fromCharCode(...u8.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const un64 = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
const pipe = async (u8, S) => new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(new S('deflate-raw'))).arrayBuffer());
const KEYS = [['rel', 'r'], ['xing', 'x'], ['ming', 'm'], ['tablet', 't'], ['born', 'b'], ['died', 'd'], ['gate', 'g'], ['plaque', 'p'], ['up', 'u'], ['down', 'w'], ['notice', 'n'], ['lantern', 'l']];
const clip = (s, n) => [...String(s ?? '')].slice(0, n).join('');
const LIMIT = { rel: 12, xing: 4, ming: 12, tablet: 22, born: 20, died: 20, gate: 6, plaque: 6, up: 14, down: 14, notice: 3, lantern: 2 };
export const clean = (h) => { const o = { ...DEFAULT }; for (const [k] of KEYS) if (typeof h?.[k] === 'string') o[k] = clip(h[k].replace(/[\u0000-\u001f<>]/g, ''), LIMIT[k]); return o; };

export async function encode(h, photo) {
  const o = {}; for (const [k, s] of KEYS) if (h[k] !== DEFAULT[k]) o[s] = h[k]; if (photo) o.i = photo.replace(/^data:image\/(\w+);base64,/, '$1,');
  const raw = new TextEncoder().encode(JSON.stringify(o)); try { return 'a' + b64(await pipe(raw, CompressionStream)); } catch { return 'b' + b64(raw); }
}
export async function decode(s) {
  try {
    const u = un64(s.slice(1)), raw = s[0] === 'a' ? await pipe(u, DecompressionStream) : u, o = JSON.parse(new TextDecoder().decode(raw)), h = { ...DEFAULT }; for (const [k, q] of KEYS) if (typeof o[q] === 'string') h[k] = o[q];
    const m = typeof o.i === 'string' && /^(jpeg|webp|png),([A-Za-z0-9+/=]{16,60000})$/.exec(o.i); return { hall: clean(h), photo: m ? { src: `data:image/${m[1]};base64,${m[2]}`, x: 0.5, y: 0.5, z: 1 } : null };
  } catch { return null; }
}
export const store = { get, put };
