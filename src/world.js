// Loads the baked hall and gives every surface its material.
import * as THREE from 'three';
import { VERT, FRAG } from './shaders.js';

export const P = (x, y, z) => new THREE.Vector3(x, z, -y);          // model space (z up, y into the hall) -> page space

export const U = {
  uT: { value: 0 }, uBase: { value: 2.3 }, uOut: { value: 1.22 }, uCandle: { value: 0 }, uFire: { value: 0 }, uPaper: { value: 0 }, uExpo: { value: 1 },
  uK: { value: new THREE.Vector3(0.1, 0.22, 0.14) }, uFl: { value: Array.from({ length: 8 }, () => new THREE.Vector4(0, 1, 0, 0)) },
  uEnv: { value: null }, uEnvMix: { value: 0 },
};

const TILE = { wood_dark: 'wood_dark', wood_door: 'wood_door', wood_table: 'wood_table', floor: 'floor', greybrick: 'greybrick', plaster: 'plaster', cloth: 'cloth', paper: 'paper', stone: 'stone', tile: 'stone',
  carve_skirt: 'carve_skirt', carve_band: 'carve_band', carve_band_dark: 'carve_band_dark', carve_meander: 'carve_meander', altarcloth: 'altarcloth', winpaper: 'paper', lantern: 'paper', scroll: 'paper',
  txt_couplet_r: 'paper', txt_couplet_l: 'paper', txt_notice: 'paper' };
const lin = (r, g, b) => new THREE.Color().setRGB(r, g, b, THREE.LinearSRGBColorSpace);
// tint, roughness, base reflectance, metal
const LOOK = {
  bronze: [lin(0.44, 0.245, 0.09), 0.32, 0.04, 1], gold: [lin(0.80, 0.55, 0.22), 0.32, 0.04, 1], iron: [lin(0.06, 0.055, 0.052), 0.55, 0.04, 0.5], porcelain: [lin(0.78, 0.78, 0.74), 0.16, 0.045, 0], cobalt: [lin(0.10, 0.17, 0.36), 0.18, 0.045, 0],
  wax: [lin(0.86, 0.80, 0.66), 0.45, 0.035, 0], petal: [lin(0.86, 0.85, 0.78)], petalin: [lin(0.80, 0.74, 0.42)], leaf: [lin(0.09, 0.15, 0.06), 0.5, 0.03, 0], stem: [lin(0.13, 0.20, 0.08)], orange: [lin(0.62, 0.150, 0.003), 0.46, 0.020, 0], apple: [lin(0.30, 0.010, 0.005), 0.26, 0.030, 0],
  ash: [lin(0.36, 0.33, 0.30)], straw: [lin(0.45, 0.33, 0.17)], indigo: [lin(0.05, 0.075, 0.13)], incense: [lin(0.40, 0.07, 0.05)], cord: [lin(0.16, 0.05, 0.04)], ember: [lin(0.10, 0.05, 0.03)], joss: [lin(0.60, 0.48, 0.26)],
  wood_table: [lin(1, 1, 1), 0.36, 0.04, 0], wood_dark: [lin(1, 1, 1), 0.52, 0.03, 0], carve_band_dark: [lin(1, 1, 1), 0.45, 0.03, 0], carve_meander: [lin(1, 1, 1), 0.4, 0.04, 0], tile: [lin(0.42, 0.42, 0.44)],
  txt_plaque_out: [lin(0.030, 0.022, 0.019), 0.42, 0.04, 0], txt_plaque_in: [lin(0.030, 0.022, 0.019), 0.38, 0.04, 0], txt_tablet: [lin(0.075, 0.022, 0.014), 0.36, 0.04, 0], winpaper: [lin(0.52, 0.44, 0.31)], scroll: [lin(0.80, 0.76, 0.68)],
};
const DOUBLE = new Set(['cloth', 'petal', 'leaf', 'altarcloth', 'petalin']);
const OUTSIDE = new Set(['facade', 'side', 'eave', 'yard', 'leafL', 'leafR', 'lbL', 'lbR', 'fbars', 'facade_paper', 'leafL_paper', 'leafR_paper', 'notice']);
const GILT = lin(0.86, 0.60, 0.25), INK = lin(0.018, 0.013, 0.011);

const black = () => { const t = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); t.needsUpdate = true; return t; };
export const BLACK = black();

export async function inflate(buf) {
  const b = new Uint8Array(buf); if (b[0] !== 0x1f || b[1] !== 0x8b) return buf;               // the host already unpacked it
  return new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}

export class World {
  constructor(base, aniso) {
    this.base = base; this.root = new THREE.Group(); this.out = new THREE.Group(); this.hall = new THREE.Group(); this.leafL = new THREE.Group(); this.leafR = new THREE.Group();
    this.root.add(this.out, this.hall, this.leafL, this.leafR); this.root.rotation.x = -Math.PI / 2; this.tex = {}; this.mats = {}; this.signs = {}; this.aniso = aniso; this.pend = [];
  }
  image(url, { srgb = false, repeat = false, mip = true } = {}) {
    const t = new THREE.Texture(); t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
    if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping; t.generateMipmaps = mip; t.minFilter = mip ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter; t.anisotropy = mip ? this.aniso : 1;
    const i = new Image(); i.decoding = 'async'; i.src = this.base + url; this.pend.push((i.decode ? i.decode() : new Promise((ok, no) => { i.onload = ok; i.onerror = no; })).then(() => { t.image = i; t.needsUpdate = true; })); return t;
  }
  tile(name) { return (this.tex[name] ||= this.image(`tex_${name}.webp`, { srgb: true, repeat: true })); }
  light(g, tag) { const k = `lm_${g}_${tag}`; return (this.tex[k] ||= this.image(`${k}.webp`, { mip: false })); }
  material(m, o, lm) {
    const key = m + '|' + (lm || (OUTSIDE.has(o) ? 'vo' : o === 'lanterns' ? 'la' : 'vi')); if (this.mats[key]) return this.mats[key];
    const L = LOOK[m] || [lin(1, 1, 1)], def = {}, u = { ...U, uUvR: { value: new THREE.Vector4(0, 0, 1, 1) }, uTint: { value: L[0] }, uRough: { value: L[1] ?? 1 }, uF0: { value: L[2] ?? 0 }, uMetal: { value: L[3] ?? 0 } };
    if (OUTSIDE.has(o)) def.OUTSIDE = 1;
    if (TILE[m]) { def.TILE = 1; u.map = { value: this.tile(TILE[m]) }; }
    if (lm) { def.LM = 1; u.lm0 = { value: this.light(lm, 'base') }; u.lm1 = { value: lm === 'out' ? BLACK : this.light(lm, 'candle') }; u.lm2 = { value: lm === 'out' ? BLACK : this.light(lm, 'fire') }; }
    else if (o !== 'lanterns') def.VL = 1;
    if (L[1] !== undefined && !(OUTSIDE.has(o) && !m.startsWith('txt') && m !== 'bronze' && m !== 'gold')) def.GLOSS = 1;
    if (m.startsWith('txt_')) {
      def.SIGN = 1; u.sign = { value: BLACK }; u.uTexel = { value: new THREE.Vector2(1 / 512, 1 / 512) }; const g = m.includes('plaque') || m.includes('tablet'); u.uGild = { value: g ? 1 : 0 }; u.uInk = { value: g ? GILT : INK };
      if (m === 'txt_portrait') def.PHOTO = def.PRINT = 1; this.signs[m.slice(4)] = u;
    }
    if (m === 'scroll') { def.SCROLL = 1; u.sign = { value: BLACK }; u.uTexel = { value: new THREE.Vector2() }; this.signs.scrolls = u; }
    if (m === 'winpaper') def.PAPERGLOW = 1;
    if (m === 'lantern') { def.LANTERN = 1; def.SIGN = 1; def.PHOTO = 1; u.sign = { value: BLACK }; u.uTexel = { value: new THREE.Vector2() }; u.uGild = { value: 0 }; u.uInk = { value: INK }; this.signs.lantern = u; }
    if (m === 'wax') def.WAX = 1; if (m === 'ember') def.EMBER = 1;
    const mt = new THREE.ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: u, defines: def, side: DOUBLE.has(m) ? THREE.DoubleSide : THREE.FrontSide }); mt.name = key; return (this.mats[key] = mt);
  }
  async load() {
    const buf = await inflate(await (await fetch(this.base + 'hall.bin')).arrayBuffer()), dv = new DataView(buf), n = dv.getUint32(0, true), H = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))), B = 4 + n;
    this.meta = H.meta; U.uK.value.set(H.K.base, H.K.candle, H.K.fire); const s = 1 / H.S;
    for (const p of H.parts) {
      const g = new THREE.BufferGeometry(), il = (A, off, w, k, norm) => new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(new A(buf, B + off, p.n * w), w), k, 0, norm);
      g.setAttribute('position', il(Int16Array, p.pos, 4, 3, false)); g.setAttribute('normal', il(Int8Array, p.nor, 4, 3, true)); g.setAttribute('uv', new THREE.BufferAttribute(new Uint16Array(buf, B + p.uvo, p.n * 2), 2, true));
      if (p.lm) g.setAttribute('lmuv', new THREE.BufferAttribute(new Uint16Array(buf, B + p.lmo, p.n * 2), 2, true));
      if (p.vl) for (let i = 0; i < 3; i++) g.setAttribute('v' + i, il(Uint8Array, p.vl[i] ?? p.vl[0], 4, 3, true));
      g.setIndex(new THREE.BufferAttribute(new (p.i32 ? Uint32Array : Uint16Array)(buf, B + p.ix, p.i), 1));
      const mt = this.material(p.m, p.o, p.lm), mesh = new THREE.Mesh(g, mt), r = new THREE.Vector4(...p.uv); mesh.scale.setScalar(s); mesh.name = p.o + ':' + p.m;
      mesh.onBeforeRender = () => { mt.uniforms.uUvR.value.copy(r); mt.uniformsNeedUpdate = true; };
      g.boundingSphere = null; const to = /^(leafL|lbL)/.test(p.o) ? this.leafL : /^(leafR|lbR)/.test(p.o) ? this.leafR : OUTSIDE.has(p.o) ? this.out : this.hall;
      if (p.o === 'lanterns') { this.split(mesh, g, mt, r, s); continue; }
      to.add(mesh); if (p.o === 'notice') this.notice = mesh;
    }
    this.leafL.position.set(-H.meta.hinge, 0, 0); this.leafR.position.set(H.meta.hinge, 0, 0);
    H.meta.flames.forEach(([x, y, z], i) => { const v = P(x, y, z + 0.018); U.uFl.value[i].set(v.x, v.y, v.z, 0); });
    return this;
  }
  // the four lanterns share one part: two hang outside, two inside
  split(mesh, g, mt, r, s) {
    const ix = g.index.array, pos = g.attributes.position, a = [], b = []; for (let i = 0; i < ix.length; i += 3) (pos.getY(ix[i]) < 0 ? a : b).push(ix[i], ix[i + 1], ix[i + 2]);
    for (const [arr, to] of [[a, this.out], [b, this.hall]]) { const k = g.clone(); k.setIndex(arr); const m = new THREE.Mesh(k, mt); m.scale.setScalar(s); m.name = 'lantern'; m.onBeforeRender = mesh.onBeforeRender; to.add(m); }
  }
  textures() { return Promise.all(this.pend); }
  sign(name, t, w, h) { const u = this.signs[name]; if (!u || !t) return; const old = u.sign.value; u.sign.value = t; if (w) u.uTexel.value.set(1.6 / w, 1.6 / h); if (old && old !== BLACK) old.dispose(); }
}
