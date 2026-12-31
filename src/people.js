// The relatives who are here: kneeling figures in hemp, seen from behind, lit by the same bake as the hall.
import * as THREE from 'three';
import { COMMON } from './shaders.js';
import { U, P, inflate } from './world.js';

const MAT = 0.106, WARMTH = [[0.40, 0.315, 0.205], [0.46, 0.37, 0.25], [0.74, 0.69, 0.58], [0.50, 0.27, 0.165], [0.030, 0.023, 0.019], [0.26, 0.25, 0.24], [0.47, 0.36, 0.21], [0.11, 0.045, 0.02], [0.45, 0.33, 0.17]];
const VERT = /* glsl */ `
attribute float aT; attribute vec3 v0, v1, v2; uniform float uS, uBow, uB, uBase, uCandle, uFire; uniform vec3 uPal[9], uK, uGain; varying vec3 vL, vA, vN, vW, vR; varying float vT, vUp;
vec3 dec(vec3 e, float k){ e *= e; return k * e / max(vec3(1.0) - e, vec3(0.004)); }
void main(){
  vec3 p = position * uS, n = normal; vR = p; vT = aT; vA = uPal[int(aT + 0.5)]; vUp = n.z;
  // the back folds from the hips upwards
  float w = smoothstep(0.15, 0.44, p.z), a = uBow * w, c = cos(a), s = sin(a); vec2 q = vec2(p.y + 0.05, p.z - 0.21); p.y = q.x * c + q.y * s - 0.05; p.z = -q.x * s + q.y * c + 0.21; n.yz = vec2(n.y * c + n.z * s, -n.y * s + n.z * c);
  p.xy *= 1.0 + uB * smoothstep(0.30, 0.46, p.z) * smoothstep(0.66, 0.54, p.z); p.z += uB * 0.22 * w;
  vL = dec(v0, uK.x) * uBase * uGain.x + dec(v1, uK.y) * uCandle * uGain.y * (1.0 - 0.25 * a) + dec(v2, uK.z) * uFire * uGain.z;
  vec4 m = modelMatrix * vec4(p, 1.0); vW = m.xyz; vN = mat3(modelMatrix) * n; gl_Position = projectionMatrix * viewMatrix * m;
}`;
const FRAG = /* glsl */ `
uniform float uShow, uExpo; uniform vec4 uFl[8]; uniform sampler2D map; uniform vec3 uDye; varying vec3 vL, vA, vN, vW, vR; varying float vT, vUp; ${COMMON}
void main(){
  if (uShow < 0.995 && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) > uShow) discard;
  vec3 N = normalize(vN), V = normalize(cameraPosition - vW), alb = vA, L = vL; float hemp = 1.0 - step(1.5, vT), cloth = 1.0 - step(2.5, vT), hair = step(3.5, vT) * (1.0 - step(5.5, vT)), straw = step(7.5, vT);
  vec2 q = abs(vUp) > 0.72 ? vR.xy : vec2(vR.x + vR.y * 0.45, vR.z);
  if (cloth > 0.5) { vec3 t = texture2D(map, q * 2.38).rgb; t /= vec3(0.807, 0.743, 0.615); alb *= hemp > 0.5 ? t * t : t; }
  if (hemp > 0.5) { float k = smoothstep(1.4, 0.5, fwidth(q.x * 240.0)); alb *= uDye * (1.0 + k * (0.30 * (vnoise(vec2(q.x * 240.0, q.y * 13.0)) - 0.5) + 0.26 * (vnoise(vec2(q.x * 11.0, q.y * 240.0)) - 0.5)) + 0.20 * (vnoise(q * 9.0 + uDye.xy * 40.0) - 0.5)); }
  if (straw > 0.5) { float r = length(vR.xy), th = atan(vR.y, vR.x); alb *= 0.62 + 0.55 * abs(sin(r * 95.0 + th)) * (0.7 + 0.5 * vnoise(vec2(th * 26.0, r * 60.0))); }
  vec3 c = alb * L * 1.22; float lit = clamp(dot(L, vec3(0.6)) * 9.0, 0.10, 1.0);
  if (hair > 0.5 || abs(vT - 3.0) < 0.5) { float sh = hair > 0.5 ? 26.0 : 14.0, k = hair > 0.5 ? 0.020 : 0.004; for (int i = 0; i < 6; i++) { vec3 l = uFl[i].xyz - vW; float d2 = max(dot(l, l), 0.01); vec3 H = normalize(l * inversesqrt(d2) + V); c += vec3(1.0, 0.56, 0.23) * uFl[i].w / d2 * pow(max(dot(N, H), 0.0), sh) * k * lit; } }
  c = max(mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, 1.20), 0.0) * uExpo; c += (hash(gl_FragCoord.xy + fract(uT) * 61.0) - 0.5) * 0.0016;
  gl_FragColor = vec4(max(c, 0.0), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const mix = (id, k) => { let h = 2166136261 ^ k; for (let i = 0; i < 24; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619); return ((h >>> 0) % 1000) / 1000; };
export class People {
  constructor(app) { this.app = app; this.g = new THREE.Group(); app.inside.add(this.g); this.all = new Map(); this.seats = Array(8).fill(null); this.geo = {}; this.box = document.querySelector('#names'); }
  get count() { return this.all.size; }
  // fetched only when somebody else is here
  load() {
    return (this.loading ||= (async () => {
      const buf = await inflate(await (await fetch(this.app.w.base + 'kin.bin')).arrayBuffer()), n = new DataView(buf).getUint32(0, true); this.h = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n))); this.buf = buf; this.at = 4 + n;
      const g = document.createElement('canvas'); g.width = g.height = 64; const c = g.getContext('2d'), r = c.createRadialGradient(32, 32, 6, 32, 32, 32); r.addColorStop(0, 'rgba(0,0,0,.85)'); r.addColorStop(0.55, 'rgba(0,0,0,.55)'); r.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = r; c.fillRect(0, 0, 64, 64); this.pool = new THREE.CanvasTexture(g);
      const m = this.body('zan', 0), k = new THREE.Group(); k.add(m, this.shadow()); k.position.set(0, -20, 0); this.g.add(k); try { await this.app.r.compileAsync(k, this.app.cam, this.app.scene); } catch { /* it will compile when first drawn */ } this.g.remove(k); this.spare = k;
    })().catch((e) => { this.loading = null; throw e; }));
  }
  // robe, belt and mat are shared; the head, hair and band belong to each look
  shape(look, side) {
    const key = look + side; if (this.geo[key]) return this.geo[key]; const A = this.h.parts.base, B = this.h.parts[look] || this.h.parts.ji, n = A.n + B.n, pos = new Int16Array(n * 4), nor = new Int8Array(n * 4), l = [0, 1, 2].map(() => new Uint8Array(n * 4)), ix = new Uint16Array(A.i + B.i);
    for (const [p, v, i] of [[A, 0, 0], [B, A.n, A.i]]) { pos.set(new Int16Array(this.buf, this.at + p.pos, p.n * 4), v * 4); nor.set(new Int8Array(this.buf, this.at + p.nor, p.n * 4), v * 4); p.l[side].forEach((o, k) => l[k].set(new Uint8Array(this.buf, this.at + o, p.n * 4), v * 4)); const s = new Uint16Array(this.buf, this.at + p.ix, p.i); for (let k = 0; k < p.i; k++) ix[i + k] = s[k] + v; }
    const g = new THREE.BufferGeometry(), ib = new THREE.InterleavedBuffer(pos, 4); g.setAttribute('position', new THREE.InterleavedBufferAttribute(ib, 3, 0, false)); g.setAttribute('aT', new THREE.InterleavedBufferAttribute(ib, 1, 3, false)); g.setAttribute('normal', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(nor, 4), 3, 0, true)); l.forEach((a, k) => g.setAttribute('v' + k, new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(a, 4), 3, 0, true)));
    g.setIndex(new THREE.BufferAttribute(ix, 1)); g.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0.1, 0.4), 0.95); return (this.geo[key] = g);
  }
  body(look, seat) {
    const s = this.h.slots[seat], u = { uT: U.uT, uBase: U.uBase, uCandle: U.uCandle, uFire: U.uFire, uK: U.uK, uFl: U.uFl, uExpo: U.uExpo, map: { value: this.app.w.tile('cloth') }, uS: { value: 1 / this.h.S }, uBow: { value: 0 }, uB: { value: 0 }, uShow: { value: 0 }, uPal: { value: (this.pal ||= WARMTH.map((c) => new THREE.Vector3(...c))) }, uGain: { value: new THREE.Vector3(...this.h.gain[seat]) }, uDye: { value: new THREE.Vector3(1, 1, 1) } };
    return new THREE.Mesh(this.shape(look, s[0] > 0 ? 0 : 1), new THREE.ShaderMaterial({ uniforms: u, vertexShader: VERT, fragmentShader: FRAG }));
  }
  shadow() { const m = new THREE.Mesh((this.flat ||= new THREE.PlaneGeometry(1, 1)), new THREE.MeshBasicMaterial({ color: 0, map: this.pool, transparent: true, depthWrite: false, toneMapped: false, opacity: 0 })); m.scale.set(1.02, 1.30, 1); m.position.set(0, -0.10, 0.004 - MAT); m.renderOrder = 1; return m; }

  async add(p, quiet) {
    if (this.all.has(p.id)) return this.dressed(p); const seat = this.seats.indexOf(null); if (seat < 0) return; const f = { id: p.id, n: p.n, f: p.f, seat, show: 0, phase: mix(p.id, 3) * 20, gone: false }; this.seats[seat] = p.id; this.all.set(p.id, f); this.app.gather(); await this.load(); if (f.gone) return; this.make(f); this.tag(f);
    await this.app.tween(quiet ? 0.9 : 1.8, (k) => this.veil(f, k)); if (!quiet && !f.gone) this.bow(p.id, 1, 0.95);
  }
  make(f) {
    const [x, y, a] = this.h.slots[f.seat], m = this.body(f.f, f.seat), s = (f.f === 'tong' ? 0.76 : f.f === 'lao' ? 0.95 : 1) * (0.975 + 0.05 * mix(f.id, 1)), g = new THREE.Group(), d = mix(f.id, 2); g.add(m, this.shadow()); g.position.copy(P(x, y, MAT)); g.rotation.set(-Math.PI / 2, 0, ((a + (d - 0.5) * 9) * Math.PI) / 180); g.scale.set(s, s, s); if (s < 0.9) g.position.y = MAT * s; m.material.uniforms.uDye.value.set(0.90 + 0.20 * d, 0.89 + 0.20 * d, 0.84 + 0.26 * d);
    if (f.g) this.drop(f); f.g = g; f.m = m; f.s = s; this.g.add(g); this.veil(f, f.show); g.updateMatrixWorld(true);
  }
  veil(f, k) { f.show = k; if (!f.m) return; f.m.material.uniforms.uShow.value = k; f.g.children[1].material.opacity = 0.8 * k; if (f.e) f.e.style.opacity = k; }
  drop(f) { this.g.remove(f.g); f.m.material.dispose(); f.g.children[1].material.dispose(); f.g = f.m = null; }
  dressed(p) { const f = this.all.get(p.id); if (!f) return; if (f.f !== p.f) { f.f = p.f; if (f.g) this.make(f); } if (f.n !== p.n) { f.n = p.n; this.tag(f); } }
  tag(f) { f.e ||= this.box.appendChild(document.createElement('span')); f.e.textContent = f.n || '親友'; f.e.style.opacity = f.show; f.w = 0; }
  async remove(id, now) {
    const f = this.all.get(id); if (!f) return; f.gone = true; this.all.delete(id); if (f.g && !now) { await this.fold(f, 1, 0.55); await this.app.tween(1.5, (k) => this.veil(f, 1 - k)); } this.seats[f.seat] = null; if (f.g) this.drop(f); f.e?.remove(); this.app.gather();
  }
  bow(id, times = 1, deep = 0.75) { const f = this.all.get(id); if (f?.g) return this.fold(f, times, deep); }
  async fold(f, times, deep) { if (f.busy) return; f.busy = true; for (let i = 0; i < times && f.m; i++) await this.app.tween(deep > 0.9 ? 3.0 : 1.9, (k) => { if (f.m) f.m.material.uniforms.uBow.value = deep * Math.sin(Math.PI * k) ** 1.35; }, (x) => x); f.busy = false; }
  // ---- every frame: breathing, and names above the heads
  step(t) { for (const f of this.all.values()) if (f.m) { f.m.material.uniforms.uB.value = 0.011 * Math.sin(t * 1.35 + f.phase); if (!f.busy) f.m.material.uniforms.uBow.value = 0.018 + 0.014 * Math.sin(t * 0.37 + f.phase * 2); } }
  pin(cam) {
    const v = (this.v ||= new THREE.Vector3()), W = innerWidth, H = innerHeight; for (const f of this.all.values()) { if (!f.g || !f.e) continue; v.set(0, 0.05, 0.985); f.g.localToWorld(v); v.project(cam); f.w ||= f.e.offsetWidth; const x = ((v.x + 1) / 2) * W, on = v.z < 1 && x > -20 && x < W + 20, X = Math.min(W - f.w / 2 - 6, Math.max(f.w / 2 + 6, x)); f.e.style.visibility = on ? '' : 'hidden'; if (on) f.e.style.transform = `translate(-50%,-100%) translate(${X.toFixed(1)}px,${(((1 - v.y) / 2) * H).toFixed(1)}px)`; }
  }
  // which figure is under the finger
  hit(ray) { const s = new THREE.Sphere(), at = new THREE.Vector3(); let best = null, D = 9; for (const f of this.all.values()) { if (!f.g) continue; for (const [z, r] of [[0.80, 0.14], [0.45, 0.22]]) { s.center.set(0, 0, z); f.g.localToWorld(s.center); s.radius = r * f.s; if (ray.intersectSphere(s, at)) { const d = at.distanceTo(ray.origin); if (d < D) { D = d; best = f.id; } } } } return best; }
}
