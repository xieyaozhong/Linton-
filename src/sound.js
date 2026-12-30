// Every sound is synthesised here: door, bowl, wooden fish, fire, tea, and a sparse seven-string zither.
const rnd = (a = 1, b = 0) => b + Math.random() * (a - b);
export class Sound {
  constructor() { this.on = true; this.ctx = null; }
  start(ctx) {
    if (this.ctx) { this.ctx.resume?.(); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC && !ctx) return;
    const c = (this.ctx = ctx || new AC()); this.out = c.createGain(); this.out.gain.value = this.on ? 0.9 : 0;
    const lim = c.createDynamicsCompressor(); lim.threshold.value = -9; lim.ratio.value = 8; lim.attack.value = 0.004; lim.release.value = 0.25; this.out.connect(lim).connect(c.destination);
    this.dry = c.createGain(); this.dry.connect(this.out); this.wet = c.createGain(); this.wet.gain.value = 0.55; const v = c.createConvolver(); v.buffer = this.room(2.9); this.wet.connect(v).connect(this.out);
    this.noise = this.buf(2.5, (d) => { for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }); c.resume?.();
  }
  set(on) { this.on = on; if (this.ctx) { this.ctx.resume?.(); this.out.gain.setTargetAtTime(on ? 0.9 : 0, this.ctx.currentTime, 0.12); } }
  buf(s, fn, ch = 1) { const c = this.ctx, b = c.createBuffer(ch, Math.ceil(s * c.sampleRate), c.sampleRate); for (let i = 0; i < ch; i++) fn(b.getChannelData(i), c.sampleRate, i); return b; }
  room(s) { return this.buf(s, (d, r) => { let l = 0; for (let i = 0; i < d.length; i++) { const t = i / r, k = 0.55 * Math.exp(-t * 1.1) + 0.06; l += ((Math.random() * 2 - 1) - l) * k; d[i] = l * Math.exp(-t * 2.5) * Math.min(1, t / 0.012) * 0.9; } }, 2); }
  send(n, wet = 0.5, dry = 1) { const a = this.ctx.createGain(), b = this.ctx.createGain(); a.gain.value = dry; b.gain.value = wet; n.connect(a).connect(this.dry); n.connect(b).connect(this.wet); }
  env(g, t, a, peak, d) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }
  partials(f, set, gain, wet, t = this.ctx.currentTime) {
    const c = this.ctx, bus = c.createGain(); bus.gain.value = gain; this.send(bus, wet);
    for (const [r, a, d, beat = 0] of set) for (const s of beat ? [-0.5, 0.5] : [0]) { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = f * r + s * beat; this.env(g, t, 0.004, a * (beat ? 0.55 : 1), d); o.connect(g).connect(bus); o.start(t); o.stop(t + d + 0.1); }
  }
  hiss(t, dur, type, f, q, peak, wet = 0.2, a = 0.02, f2 = f) {
    const c = this.ctx, s = c.createBufferSource(), b = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.noise; s.loop = true; b.type = type; b.frequency.setValueAtTime(f, t); b.frequency.linearRampToValueAtTime(f2, t + dur); b.Q.value = q; this.env(g, t, a, peak, dur); s.connect(b).connect(g); this.send(g, wet); s.start(t, rnd(2)); s.stop(t + a + dur + 0.05);
  }
  bowl(v = 1) { if (!this.ctx) return; const t = this.ctx.currentTime; this.partials(293.7, [[1, 0.50, 8.5, 0.9], [2.76, 0.30, 5.6, 1.5], [5.12, 0.13, 3.0, 2.1], [8.05, 0.05, 1.5], [11.4, 0.02, 0.7]], 0.42 * v, 0.7); this.hiss(t, 0.05, 'bandpass', 2300, 1.2, 0.10 * v, 0.3, 0.001); }
  fish(v = 1, k = 1) { if (!this.ctx) return; const c = this.ctx, t = c.currentTime; for (const [f, a, d] of [[565 * k, 0.55, 0.11], [905 * k, 0.24, 0.07], [1490 * k, 0.09, 0.035]]) { const o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(f * 1.10, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.035); this.env(g, t, 0.0015, a * v * 1.15, d); o.connect(g); this.send(g, 0.35); o.start(t); o.stop(t + 0.3); } this.hiss(t, 0.018, 'bandpass', 2600, 0.8, 0.20 * v, 0.2, 0.001); }
  knock() { if (!this.ctx) return; const t = this.ctx.currentTime; for (const d of [0, 0.34]) { this.partials(1870, [[1, 0.16, 0.28], [1.51, 0.11, 0.20], [2.27, 0.07, 0.13], [3.4, 0.03, 0.08]], 0.20, 0.45, t + d); this.partials(118, [[1, 0.8, 0.12], [2.3, 0.3, 0.06]], 0.32, 0.4, t + d); this.hiss(t + d, 0.03, 'bandpass', 1300, 0.7, 0.16, 0.3, 0.001); } }
  door(dur = 2.8) {
    if (!this.ctx) return; const c = this.ctx, t = c.currentTime;
    // stick-slip: a train of little releases whose rate wanders, ringing through the wood
    const b = this.buf(dur, (d, r) => { let ph = 0; const seed = rnd(9); for (let i = 0; i < d.length; i++) { const x = i / d.length, w = 0.5 + 0.5 * Math.sin(seed + x * 7.0 + 1.4 * Math.sin(x * 11 + seed)); const f = 34 + 92 * w * (1 - x * 0.55) + 14 * Math.sin(x * 60); ph += f / r; if (ph >= 1) { ph -= 1; d[i] += (0.5 + 0.5 * Math.random()) * Math.sin(Math.PI * Math.min(1, x * 1.06)) ** 0.7 * (0.25 + 0.75 * w); } } });
    const s = c.createBufferSource(); s.buffer = b; const bus = c.createGain(); bus.gain.value = 0.85;
    for (const [f, q, a] of [[310, 9, 1.0], [640, 12, 0.8], [1080, 14, 0.42], [1890, 12, 0.16]]) { const p = c.createBiquadFilter(), g = c.createGain(); p.type = 'bandpass'; p.frequency.value = f; p.Q.value = q; g.gain.value = a * 2.4; s.connect(p).connect(g).connect(bus); }
    this.send(bus, 0.5); s.start(t); this.hiss(t, dur, 'lowpass', 260, 0.4, 0.05, 0.4, 0.4); this.partials(64, [[1, 0.9, 0.35], [1.9, 0.4, 0.2]], 0.42, 0.5, t + dur * 0.92);
  }
  ignite(v = 1) { if (!this.ctx) return; const t = this.ctx.currentTime; this.hiss(t, 0.42, 'bandpass', 900, 0.7, 0.15 * v, 0.35, 0.05, 420); this.hiss(t, 0.12, 'highpass', 3800, 0.5, 0.03 * v, 0.2, 0.01); }
  plant() { if (!this.ctx) return; const t = this.ctx.currentTime; for (let i = 0; i < 7; i++) this.hiss(t + i * 0.016 + rnd(0.01), 0.03, 'bandpass', rnd(5200, 2600), 1.4, 0.075, 0.15, 0.003); }
  rustle(v = 1) { if (!this.ctx) return; const t = this.ctx.currentTime; for (let i = 0; i < 9; i++) this.hiss(t + rnd(0.42), rnd(0.09, 0.03), 'bandpass', rnd(6200, 2200), 0.9, rnd(0.075, 0.025) * v, 0.2, 0.008); }
  pour() { if (!this.ctx) return; const c = this.ctx, t = c.currentTime; for (let i = 0; i < 26; i++) { const at = t + 0.05 + i * 0.036 + rnd(0.02), o = c.createOscillator(), g = c.createGain(), f = rnd(980, 480) * (1 + i * 0.018); o.frequency.setValueAtTime(f, at); o.frequency.exponentialRampToValueAtTime(f * rnd(1.7, 1.25), at + 0.05); this.env(g, at, 0.004, rnd(0.085, 0.028), rnd(0.07, 0.03)); o.connect(g); this.send(g, 0.25); o.start(at); o.stop(at + 0.12); } this.hiss(t, 1.0, 'bandpass', 1500, 0.8, 0.014, 0.2, 0.08); }
  fireOn() {
    if (!this.ctx || this.fireBus) return; const c = this.ctx, g = (this.fireBus = c.createGain()); g.gain.value = 0; this.send(g, 0.25);
    const s = c.createBufferSource(), f = c.createBiquadFilter(), k = c.createGain(); s.buffer = this.noise; s.loop = true; f.type = 'lowpass'; f.frequency.value = 300; k.gain.value = 0.26; s.connect(f).connect(k).connect(g); s.start();
  }
  fireLevel(x) { if (!this.fireBus) return; this.fireBus.gain.setTargetAtTime(x * 0.8, this.ctx.currentTime, 0.15); if (Math.random() < x * 0.16) { const t = this.ctx.currentTime; this.hiss(t, rnd(0.028, 0.006), 'bandpass', rnd(4200, 900), rnd(3, 0.8), rnd(0.16, 0.03) * Math.min(1, x), 0.3, 0.001); } }
  night() {
    if (!this.ctx || this.nightBus) return; const c = this.ctx, t = c.currentTime, g = (this.nightBus = c.createGain()); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + 3); this.send(g, 0.3);
    const wind = c.createBufferSource(), f = c.createBiquadFilter(), a = c.createGain(), l = c.createOscillator(), lg = c.createGain(); wind.buffer = this.noise; wind.loop = true; f.type = 'bandpass'; f.frequency.value = 240; f.Q.value = 0.5; a.gain.value = 0.030; l.frequency.value = 0.07; lg.gain.value = 0.018; l.connect(lg).connect(a.gain); wind.connect(f).connect(a).connect(g); wind.start(); l.start();
    // two crickets, far off
    for (const [fr, rate, gap, pan] of [[4180, 31, 1.9, -0.6], [4620, 27, 2.7, 0.7]]) { const b = this.buf(gap * 2, (d, r) => { for (let i = 0; i < d.length; i++) { const x = (i / r) % gap; d[i] = x < 0.42 ? Math.sin(2 * Math.PI * fr * (i / r)) * Math.max(0, Math.sin(2 * Math.PI * rate * x)) ** 2 * Math.sin((Math.PI * x) / 0.42) : 0; } }), s = c.createBufferSource(), k = c.createGain(); s.buffer = b; s.loop = true; k.gain.value = 0.0055; let n = s.connect(k); if (c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; n = n.connect(p); } n.connect(g); s.start(); }
  }
  inside() { if (this.nightBus) this.nightBus.gain.setTargetAtTime(0.38, this.ctx.currentTime, 1.5); }

  // ---- zither
  string(f, dur, damp = 0.9965, bright = 0.30) {
    return this.buf(dur, (d, r) => {
      const n = r / f, N = Math.floor(n - 0.5), fr = n - 0.5 - N, C = (1 - fr) / (1 + fr), z = new Float32Array(N); let l = 0, m0 = 0; const pick = 0.14; for (let i = 0; i < N; i++) { const u = i / N, tri = u < pick ? u / pick : (1 - u) / (1 - pick); l += ((Math.random() * 2 - 1) - l) * bright; z[i] = tri + l * 0.55; m0 += z[i]; } m0 /= N; for (let i = 0; i < N; i++) z[i] -= m0;
      let p = 0, last = 0, ax = 0, ay = 0; for (let i = 0; i < d.length; i++) { const x = z[p], y = (x + last) * 0.5 * damp; last = x; const ap = C * y + ax - C * ay; ax = y; ay = ap; z[p] = ap; p = (p + 1) % N; d[i] = x * Math.min(1, i / 40) * Math.min(1, (d.length - i) / (r * 0.4)); }
      let m = 0; for (const x of d) m = Math.max(m, Math.abs(x)); for (let i = 0; i < d.length; i++) d[i] /= m || 1;
    });
  }
  pluck(f, t, v = 1, { slide = 0, vib = 0, harm = false } = {}) {
    const c = this.ctx; if (harm) { this.partials(f, [[1, 0.42, 3.4], [2, 0.16, 2.0], [3, 0.05, 1.0]], 0.24 * v, 0.9, t); return; }
    this.cache ||= {}; const k = Math.round(f * 10), b = (this.cache[k] ||= this.string(f, 6.5, f < 100 ? 0.9985 : 0.9972)), s = c.createBufferSource(), g = c.createGain(), lp = c.createBiquadFilter(); s.buffer = b; lp.type = 'lowpass'; lp.frequency.setValueAtTime(3000, t); lp.frequency.exponentialRampToValueAtTime(800, t + 2.4); g.gain.value = (f < 120 ? 0.17 : 0.13) * v;
    if (slide) { const r = 2 ** (slide / 12); s.playbackRate.setValueAtTime(1, t); s.playbackRate.setValueAtTime(1, t + 0.42); s.playbackRate.linearRampToValueAtTime(r, t + 0.78); }
    if (vib) { const o = c.createOscillator(), q = c.createGain(); o.frequency.value = 4.6; q.gain.setValueAtTime(0, t); q.gain.linearRampToValueAtTime(0.0075, t + 0.5); q.gain.linearRampToValueAtTime(0, t + 2.4); o.connect(q).connect(s.playbackRate); o.start(t); o.stop(t + 2.6); }
    s.connect(lp).connect(g); this.send(g, 0.75); s.start(t); s.stop(t + 6.4);
  }
  music(run = true) {
    clearTimeout(this.mt); if (!run || !this.ctx) return; const S = [65.41, 73.42, 87.31, 98.0, 110.0, 130.81, 146.83, 174.61, 196.0, 220.0, 261.63, 293.66, 349.23, 392.0, 440.0];
    const P = [ // [string, beats, ornament]
      [[1, 2.0], [6, 1.0, 'v'], [8, 1.5], [6, 2.5, 'd']], [[4, 1.5], [9, 1.0], [8, 0.5], [6, 1.0, 'v'], [4, 3.0]], [[0, 2.0], [7, 1.0], [8, 1.0, 'u'], [9, 2.0, 'v'], [6, 2.5]],
      [[11, 1.0, 'h'], [13, 1.0, 'h'], [14, 1.0, 'h'], [11, 2.5, 'h']], [[3, 1.5], [8, 1.0, 'v'], [9, 0.75], [8, 0.75], [6, 1.0, 'd'], [1, 3.0]], [[6, 1.5, 'u'], [8, 1.5, 'v'], [4, 1.0], [1, 3.5]], [[13, 1.0, 'h'], [11, 1.0, 'h'], [9, 1.5, 'h'], [1, 3.0]]];
    let last = -1; const go = () => { let i; do i = Math.floor(rnd(P.length)); while (i === last); last = i; let t = this.ctx.currentTime + 0.15; const beat = rnd(1.02, 0.88); for (const [n, b, o] of P[i]) { this.pluck(S[n], t + rnd(0.03), rnd(1.0, 0.74), { slide: o === 'u' ? 2 : o === 'd' ? -2 : 0, vib: o === 'v', harm: o === 'h' }); t += b * beat; } this.mt = setTimeout(go, (t - this.ctx.currentTime + rnd(4.5, 1.6)) * 1000); }; go();
  }
}
