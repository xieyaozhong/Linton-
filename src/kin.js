// Relatives in the same hall. Everything sent is sealed with a key that exists only inside the hall's link, then passed
// along by public relays (Nostr, NIP-01). Two kinds of slips travel: a short-lived note while someone is here, and one
// page per visitor saying who came and what they offered, of which a relay keeps only the latest. The owner of the hall
// leaves one more page, the hall as it is laid out now, so that links sent earlier do not go out of date.
// Several relays run by different people are used at once, so any of them may be down.
import { schnorr } from '@noble/secp256k1';
import { store, b64, un64 } from './store.js';

const RELAYS = ['wss://nos.lol', 'wss://relay.primal.net', 'wss://relay.snort.social', 'wss://offchain.pub', 'wss://nostr.mom', 'wss://relay.nostr.net'];
const PAGE = 30078, NOTE = 23478, BEAT = 30, GONE = 80, KEEP = 400 * 86400;           // seconds
const enc = new TextEncoder(), dec = new TextDecoder(), hex = (u) => Array.from(u, (b) => b.toString(16).padStart(2, '0')).join(''), unhex = (s) => Uint8Array.from(s.match(/../g), (x) => parseInt(x, 16));
const sha = async (s) => new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(s))), rand = (n) => crypto.getRandomValues(new Uint8Array(n));
const tag = (e, k) => (Array.isArray(e.tags) ? e.tags : []).find((t) => t[0] === k)?.[1];
export const now = () => Math.floor(Date.now() / 1000);
export const newRoom = () => b64(rand(16));
export const able = () => !!(window.WebSocket && window.crypto?.subtle);
// the key this device signs with in a hall, the same each time; and whether the hall was set up on this device
const self = (k, room) => sha('linton/me/' + k + '/' + room);
export const owns = async ({ room, own }) => { const k = store.get('me')?.k; return !!(k && room && own && able()) && hex(schnorr.getPublicKey(await self(k, room))).startsWith(own); };
export const LOOKS = ['ji', 'zan', 'chang', 'lao', 'tong'];
export const NAME = 12;
const text = (s, n) => [...String(s ?? '').replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2066-\u2069<>]/g, '').trim()].slice(0, n).join('');
export const cleanName = (s) => text(s, NAME);
const secs = (a, n) => (Array.isArray(a) ? a : []).filter((t) => Number.isFinite(t) && t > 1.7e9 && t < now() + 600).map(Math.floor).slice(-n), sec = (t) => secs([t], 1)[0] || 0;
const tidy = (o) => ({ n: text(o.n, NAME), f: LOOKS.includes(o.f) ? o.f : LOOKS[0], s: sec(o.s), l: sec(o.l), i: secs(o.i, 3), w: secs(o.w, 14), t: sec(o.t), p: Array.isArray(o.p) && sec(o.p[0]) ? [sec(o.p[0]), Math.min(999, Math.max(1, o.p[1] | 0))] : null, x: (Array.isArray(o.x) ? o.x : []).filter((k) => /^[0-9a-f]{64}$/.test(k)).slice(0, 60) });

class Line {
  constructor(url, kin) { this.url = url; this.kin = kin; this.pause = 1; this.open(); }
  open() {
    if (this.dead) return; let w; this.has = new Map(); this.wallAt = 0; this.caught = this.tuned = false; try { w = this.ws = new WebSocket(this.url); } catch { return this.again(); }
    const slow = setTimeout(() => w.readyState === 0 && w.close(), 12e3); w.onopen = () => { if (this.dead) return w.close(); clearTimeout(slow); this.up = true; this.since = now(); const t = this.kin.topic; this.send(['REQ', 'p', { kinds: [PAGE], '#d': [t], limit: 200 }]); this.send(['REQ', 'h', { kinds: [PAGE], '#d': [this.kin.wall], limit: 3 }]); this.send(['REQ', 'n', { kinds: [NOTE], '#t': [t], since: now() - 90 }]); this.kin.greet(this); };
    w.onmessage = (m) => { if (this.ws !== w) return; let d; try { d = JSON.parse(m.data); } catch { return; } if (d[0] === 'EVENT') this.kin.take(d[2], this); else if (d[0] === 'EOSE' && d[1] === 'p') { this.caught = true; this.kin.caught(this); } else if (d[0] === 'EOSE' && d[1] === 'h') this.kin.rehang(this); else if (d[0] === 'EOSE' && d[1] === 'n') this.tuned = true; };
    w.onerror = () => w.close(); w.onclose = () => { clearTimeout(slow); if (this.ws !== w) return; if (this.up && now() - this.since > 30) this.pause = 1; this.up = false; this.kin.changed(); this.again(); };
  }
  again() { if (this.dead) return; clearTimeout(this.timer); this.timer = setTimeout(() => this.open(), this.pause * 1000 * (0.7 + Math.random() * 0.6)); this.pause = Math.min(60, this.pause * 2); }
  fresh() { const w = this.ws; this.ws = null; this.up = false; this.pause = 1; clearTimeout(this.timer); try { w?.close(); } catch { /* already gone */ } this.open(); }
  send(a) { if (this.up && this.ws.readyState === 1) this.ws.send(typeof a === 'string' ? a : JSON.stringify(a)); }
  end() { this.dead = true; clearTimeout(this.timer); try { this.ws?.close(); } catch { /* already gone */ } }
}

export class Kin {
  // on: { come(p, quiet), go(p), was(p), act(p, what, n), bowl(p), pages(), line(), hall(o) }
  constructor(on) {
    this.on = on; this.lines = []; this.here = new Map(); this.book = new Map(); this.seen = new Set(); this.byes = new Map(); this.me = store.get('me') || {}; if (!this.me.k) { this.me.k = b64(rand(32)); this.me.n = ''; store.put('me', this.me); } if (!LOOKS.includes(this.me.f)) this.me.f = LOOKS[un64(this.me.k)[0] % 3]; this.mine = null; this.last = 0;
    addEventListener('pagehide', () => this.away()); document.addEventListener('visibilitychange', () => { if (document.hidden) { this.hid = now(); this.away(); } else this.back(); }); addEventListener('online', () => this.lines.forEach((l) => l.up || l.fresh()));
  }
  get live() { return this.lines.some((l) => l.up); }
  get relays() { const q = new URLSearchParams(location.search).get('relay'); return q && /^ws:\/\/(127\.0\.0\.1|localhost)(:\d+)?\/?$/.test(q.split(',')[0]) ? q.split(',') : RELAYS; }
  async join(room, own = '', mine = {}) {
    if (this.room === room) { this.own = own || this.own; return this; } this.leave(); const turn = (this.turn = (this.turn || 0) + 1); this.room = room; this.own = own;
    const [t, k, s, l] = await Promise.all([sha('linton/room/' + room), sha('linton/key/' + room), self(this.me.k, room), sha('linton/hall/' + room)]), key = await crypto.subtle.importKey('raw', k, 'AES-GCM', false, ['encrypt', 'decrypt']); if (turn !== this.turn) return this;
    this.topic = hex(t).slice(0, 40); this.wall = hex(l).slice(0, 40); this.key = key; this.sk = s; this.id = hex(schnorr.getPublicKey(s)); this.mine = tidy({ ...mine, n: this.me.n, f: this.me.f, ...(this.own && this.id.startsWith(this.own) ? { x: store.get('hidden') } : {}) }); this.ready = false;
    for (const e of [store.get('hung.' + this.topic.slice(0, 8)), ...(store.get('book.' + this.topic.slice(0, 8)) || [])]) if (e) await this.take(e, null); if (turn !== this.turn) return this;
    this.lines = this.relays.map((u) => new Line(u, this)); this.beat = setInterval(() => { if (this.inside && !document.hidden) this.hi(); this.sweep(); }, BEAT * 1000); this.brush = setInterval(() => this.sweep(), 9e3); return this;
  }
  async ident(room) { return hex(schnorr.getPublicKey(await self(this.me.k, room))); }
  leave() { if (!this.room) return; this.away(); this.lines.forEach((l) => l.end()); this.lines = []; clearInterval(this.beat); clearInterval(this.brush); clearTimeout(this.rt); this.rt = 0; for (const p of this.here.values()) { clearTimeout(p.bye); this.on.go(p, true); } this.here.clear(); this.book.clear(); this.seen.clear(); this.byes.clear(); this.own = ''; this.room = this.id = this.raw = this.bye = this.slate = null; this.inside = this.ready = false; this.changed(); }
  get host() { return !!(this.room && this.own && this.id?.startsWith(this.own)); }
  get hidden() { for (const [id, b] of this.book) if (this.own && id.startsWith(this.own)) return b.o.x; return this.host ? this.mine.x : []; }

  // ---- sealing
  async seal(kind, o, d) { const iv = rand(12), c = new Uint8Array(await crypto.subtle.encrypt({ name: 'AES-GCM', iv, additionalData: enc.encode(this.id + kind + d) }, this.key, enc.encode(JSON.stringify(o)))), u = new Uint8Array(12 + c.length); u.set(iv); u.set(c, 12); return b64(u); }
  async unseal(e) { const u = un64(e.content); return JSON.parse(dec.decode(await crypto.subtle.decrypt({ name: 'AES-GCM', iv: u.subarray(0, 12), additionalData: enc.encode(e.pubkey + e.kind + (tag(e, 'd') || '')) }, this.key, u.subarray(12)))); }
  async slip(kind, o, d = kind === PAGE ? this.topic : '') {
    const at = kind === PAGE ? (this.last = Math.max(now(), this.last + 1)) : Math.max(now(), (this.left || 0) + 1), e = { pubkey: this.id, created_at: at, kind, tags: kind === PAGE ? [['d', d], ['expiration', String(at + KEEP)]] : [['t', this.topic]], content: await this.seal(kind, o, d) };
    const id = await sha(JSON.stringify([0, e.pubkey, e.created_at, e.kind, e.tags, e.content])); e.id = hex(id); e.sig = hex(await schnorr.signAsync(id, this.sk)); this.seen.add(e.id); return e;
  }
  post(e) { const s = JSON.stringify(['EVENT', e]); for (const l of this.lines) l.send(s); }

  // ---- being here
  async hi(ask, line) { const room = this.room; if (!room) return; const o = { k: 'hi', n: this.me.n, f: this.me.f, j: this.since }; if (ask) o.a = 1; const e = await this.slip(NOTE, o), bye = await this.slip(NOTE, { k: 'bye' }); if (this.room !== room || document.hidden) return; this.bye = bye; if (line) return line.send(['EVENT', e]); this.post(e); this.said = Date.now(); }
  async greet(line) { this.changed(); if (this.inside) return this.hi(1, line); line.send(['EVENT', await this.slip(NOTE, { k: 'ask' })]); }
  enter() { if (!this.room || this.inside) return; this.inside = true; this.since = now(); this.hi(1); this.write({ s: this.mine.s || now(), l: now() }); }
  away() { if (this.inside && this.bye) { this.post(this.bye); this.left = this.bye.created_at; } }
  back() { if (!this.room) return; const long = now() - (this.hid || now()) > 20; for (const l of this.lines) if (long || !l.up) l.fresh(); if (this.inside && !long) this.hi(1); this.sweep(); }
  bowl() { if (!this.inside || Date.now() - (this.rang || 0) < 2500) return; this.rang = Date.now(); this.slip(NOTE, { k: 'bowl' }).then((e) => this.post(e)); }
  name(n, f) { this.me.n = cleanName(n); if (LOOKS.includes(f)) this.me.f = f; store.put('me', this.me); if (!this.room) return; clearTimeout(this.nt); this.nt = setTimeout(() => { if (this.inside) { this.hi(); this.write({}); } }, 700); Object.assign(this.mine, { n: this.me.n, f: this.me.f }); }
  sweep() { const t = Date.now(); for (const p of [...this.here.values()]) if (t - p.t > GONE * 1000) this.out(p); }
  out(p) { clearTimeout(p.bye); if (this.here.get(p.id) !== p) return; this.here.delete(p.id); this.on.go(p); }
  // the page this visitor leaves in the book
  async write(o) { if (!this.room) return; const room = this.room; this.mine = tidy({ ...this.mine, n: this.me.n, f: this.me.f, ...o }); clearTimeout(this.wt); await new Promise((ok) => (this.wt = setTimeout(ok, 120))); if (this.room !== room) return; const e = await this.slip(PAGE, this.mine); if (this.room !== room) return; this.raw = e; this.post(e); this.book.set(this.id, { e, o: this.mine }); this.shelve(); this.on.pages(); }
  hide(id) { this.mine.x = [...new Set([...this.mine.x, id])]; store.put('hidden', this.mine.x); const p = this.here.get(id); if (p) this.out(p); return this.write({ x: this.mine.x }); }

  // ---- hearing from others
  async take(e, line) {
    if (!e || typeof e.pubkey !== 'string' || typeof e.content !== 'string' || e.content.length > (e.kind === PAGE && tag(e, 'd') === this.wall ? 9e4 : 6000) || (e.kind !== PAGE && e.kind !== NOTE)) return; if (e.kind === PAGE && tag(e, 'd') === this.wall) return this.hung(e, line); if (e.kind === PAGE && line) line.has.set(e.pubkey, Math.max(e.created_at, line.has.get(e.pubkey) || 0));
    if (this.seen.has(e.id)) return; this.seen.add(e.id); if (this.seen.size > 3000) this.seen = new Set([...this.seen].slice(-1200)); const room = this.room, fresh = !!line?.caught, live = !!line && (line.tuned || e.created_at >= line.since); let o; try { o = await this.unseal(e); } catch { return; } if (this.room !== room || !o) return;           // sealed with some other key
    if (e.kind === PAGE) return this.page(e, o, fresh); if (!live) this.seen.delete(e.id); if (Math.abs(now() - e.created_at) < 900) this.note(e.pubkey, o, e.created_at, live);
  }
  // Relays repeat the notes of the last minutes, newest first, to whoever connects. From those one learns only who has said
  // goodbye; who is here shows from the answers, since everybody inside greets a newcomer within a second or two
  note(id, o, at, live) {
    if (id === this.id || this.hidden.includes(id)) return; const p = this.here.get(id), t = Date.now(); if (o.k === 'bye') { this.byes.set(id, Math.max(at, this.byes.get(id) || 0)); if (p && !p.bye && at >= p.at) p.bye = setTimeout(() => this.out(p), 6000); return; }
    if (!live) return; if (o.k === 'ask') return this.reply(); if (o.k === 'bowl') { if (p) this.on.bowl(p); return; } if (o.k !== 'hi' || at <= (this.byes.get(id) || 0) || at < p?.at) return;
    const n = text(o.n, NAME), f = LOOKS.includes(o.f) ? o.f : LOOKS[0]; if (p) { clearTimeout(p.bye); p.bye = 0; p.t = t; p.at = at; if (p.n !== n || p.f !== f) { const old = { ...p }; p.n = n; p.f = f; this.on.was(p, old); } } else { const q = { id, n, f, j: sec(o.j) || now(), t, at }; this.here.set(id, q); this.on.come(q, !this.inside || now() - this.since < 4); } if (o.a) this.reply();
  }
  // one answer serves several questions: a newcomer asks once on every relay
  reply() { if (this.inside && !document.hidden) this.rt ||= setTimeout(() => { this.rt = 0; if (this.inside) this.hi(); }, Math.max(0, (this.said || 0) + 1500 - Date.now()) + 60 + Math.random() * 700); }
  page(e, raw, fresh) {
    const was = this.book.get(e.pubkey); if (was && was.e.created_at >= e.created_at) return; const o = tidy(raw), own = e.pubkey === this.id; this.book.set(e.pubkey, { e, o });
    if (own) { this.last = Math.max(this.last, e.created_at); if (!this.raw || this.raw.created_at < e.created_at) { this.raw = e; const m = this.mine; this.mine = tidy({ ...o, n: this.me.n || o.n, f: this.me.f, s: Math.min(o.s || 9e9, m.s || 9e9), i: [...new Set([...o.i, ...m.i])].sort(), w: [...new Set([...o.w, ...m.w])].sort(), t: Math.max(o.t, m.t), x: o.x.length ? o.x : m.x }); } }
    else if (this.own && e.pubkey.startsWith(this.own)) for (const id of o.x) { const p = this.here.get(id); if (p) this.out(p); }
    if (!own && fresh && this.inside && !this.hidden.includes(e.pubkey)) { const p = { id: e.pubkey, n: o.n, f: o.f }, b = was?.o, T = now() - 600; if (o.i.some((t) => t > T && !b?.i.includes(t))) this.on.act(p, 'incense'); if (o.w.some((t) => t > T && !b?.w.includes(t))) this.on.act(p, 'flower'); if (o.t > T && o.t !== b?.t) this.on.act(p, 'tea'); if (o.p && o.p[0] > T && o.p[0] !== b?.p?.[0]) this.on.act(p, 'paper', o.p[1]); }
    this.shelve(); clearTimeout(this.pt); this.pt = setTimeout(() => this.on.pages(), 60);
  }
  // a relay has told all it knows: give it back what it has lost
  caught(line) {
    this.ready = true; this.on.pages(); if (line.fed > 4) return; line.fed = (line.fed || 0) + 1; const T = now() - KEEP + 86400, L = [...this.book.values()].filter((b) => b.e.created_at > T && (line.has.get(b.e.pubkey) || 0) < b.e.created_at).slice(-24); L.forEach((b, i) => setTimeout(() => line.send(['EVENT', b.e]), 400 + i * 120));
  }
  shelve() { clearTimeout(this.st); const k = 'book.' + this.topic.slice(0, 8); this.st = setTimeout(() => { if (this.room) store.put(k, [...this.book.values()].map((b) => b.e).sort((a, b) => a.created_at - b.created_at).slice(-80)); }, 900); }
  // the hall as its owner last laid it out; only the owner's own page counts
  async hang(o) { if (!this.host) return; const room = this.room, e = await this.slip(PAGE, o, this.wall); if (this.room !== room) return; this.slate = e; store.put('hung.' + this.topic.slice(0, 8), e); this.post(e); }
  async hung(e, line) { if (!this.own || !e.pubkey.startsWith(this.own)) return; if (line) line.wallAt = Math.max(line.wallAt, e.created_at); if (this.slate && this.slate.created_at >= e.created_at) return; const room = this.room; let o; try { o = await this.unseal(e); } catch { return; } if (this.room !== room || !o || (this.slate && this.slate.created_at >= e.created_at)) return; this.slate = e; this.last = this.host ? Math.max(this.last, e.created_at) : this.last; store.put('hung.' + this.topic.slice(0, 8), e); this.on.hall(o); }
  rehang(line) { if (this.slate && line.wallAt < this.slate.created_at) line.send(['EVENT', this.slate]); }
  // everyone who has signed, latest first
  pages() { const h = this.hidden; return [...this.book].filter(([id]) => !h.includes(id)).map(([id, b]) => ({ id, ...b.o, me: id === this.id })).sort((a, b) => b.l - a.l); }
  changed() { this.on.line(); }
}

// halls laid out before relatives could meet have no room of their own: everyone holding the same link works out the same one
export const oldRoom = async (words) => b64((await sha('linton/old/' + words)).slice(0, 16));
