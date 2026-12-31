// Fire, smoke, embers, burning paper and the things visitors bring.
import * as THREE from 'three';
import { COMMON } from './shaders.js';
import { U, P } from './world.js';

const OUT = '\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n';
const quad = (w = 1, h = 1, y0 = 0, nx = 1, ny = 1) => { const g = new THREE.PlaneGeometry(w, h, nx, ny); g.translate(0, h / 2 + y0, 0); return g; };
const FLAMES = 'uniform vec4 uFl[8];';

// ---- candle flames and their halos
export const DIM = { value: 1 };
export function flames(meta, scale) {
  const g = new THREE.InstancedBufferGeometry(), q = quad(2, 1); g.index = q.index; g.attributes.position = q.attributes.position; g.instanceCount = meta.flames.length;
  g.setAttribute('aI', new THREE.InstancedBufferAttribute(new Float32Array(meta.flames.map((_, i) => i)), 1)); g.setAttribute('aS', new THREE.InstancedBufferAttribute(new Float32Array(meta.flames.map((f) => (f[3] > 0.9 ? 1 : 0.66))), 1));
  const mk = (halo) => new THREE.ShaderMaterial({ uniforms: { uFl: U.uFl, uT: U.uT, uP: { value: scale }, uDim: DIM }, transparent: true, depthWrite: false, depthTest: !halo, blending: THREE.AdditiveBlending,
    vertexShader: `${FLAMES} attribute float aI, aS; varying vec2 p; varying float on, sd; uniform float uP, uT;
    void main(){ vec4 f = uFl[int(aI + 0.5)]; on = clamp(f.w / (uP * aS), 0.0, 1.4); sd = aI * 7.31; p = position.xy; vec3 c = f.xyz, d = cameraPosition - c; vec3 r = normalize(vec3(d.z, 0.0, -d.x));
    ${halo ? `vec3 u = normalize(cross(d, r)); vec3 w = c + normalize(d) * 0.05 + (r * position.x + u * (position.y * 2.0 - 1.0)) * 0.36 * aS * (0.6 + 0.4 * on);`
    : `float grow = smoothstep(0.0, 0.5, on); vec3 w = c + vec3(0.0, -0.017 * aS, 0.0) + r * position.x * 0.021 * aS * (0.5 + 0.5 * grow) + vec3(0.0, position.y * 0.074 * aS * (0.25 + 0.75 * grow) * (0.94 + 0.10 * sin(uT * 9.0 + sd) * sin(uT * 5.3 + sd * 2.0)), 0.0);`}
    gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); if(on < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,
    fragmentShader: halo ? `varying vec2 p; varying float on, sd; uniform float uDim; void main(){ float r = length(vec2(p.x, p.y * 2.0 - 1.0)); float a = exp(-r * r * 7.0) * 0.050 + exp(-r * r * 60.0) * 0.16; a *= smoothstep(1.0, 0.55, r); gl_FragColor = vec4(vec3(1.0, 0.50, 0.18) * a * on * uDim, 1.0);${OUT}}`
    : `varying vec2 p; varying float on, sd; ${COMMON} void main(){ float y = p.y; float sway = (vnoise(vec2(uT * 1.6 + sd, y * 1.4 - uT * 2.0)) - 0.5) * 0.75 + 0.12 * sin(uT * 2.3 + sd); float x = p.x - sway * y * y;
      float w = 0.62 * pow(clamp(y * 1.9 + 0.05, 0.0, 1.0), 0.55) * pow(clamp(1.0 - y, 0.0, 1.0), 0.72); float d = abs(x) / max(w, 0.001);
      float a = smoothstep(1.0, 0.45, d) * smoothstep(0.0, 0.05, y); float core = smoothstep(0.85, 0.0, d) * smoothstep(0.02, 0.32, y);
      vec3 c = mix(vec3(1.0, 0.30, 0.045), vec3(1.0, 0.80, 0.42), core) * (0.9 + 3.6 * core); c = mix(c, vec3(0.10, 0.20, 0.85), smoothstep(0.24, 0.03, y) * 0.75 * smoothstep(0.1, 0.8, d));
      c *= 1.0 - 0.55 * smoothstep(0.30, 0.10, y) * smoothstep(0.5, 0.0, d); gl_FragColor = vec4(c * a * min(on * 1.6, 1.15), 1.0);${OUT}}` });
  const a = new THREE.Mesh(g, mk(false)), b = new THREE.Mesh(g, mk(true)); a.frustumCulled = b.frustumCulled = false; a.renderOrder = 6; b.renderOrder = 7; return [a, b];
}

// ---- lantern halos
export function lampGlow(pos, r, col, k) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { uC: { value: new THREE.Color().setRGB(...col, THREE.LinearSRGBColorSpace) }, uA: { value: k } }, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
    vertexShader: `varying vec2 p; void main(){ p = position.xy; vec4 c = viewMatrix * modelMatrix * vec4(0.0, 0.0, 0.0, 1.0); c.xy += position.xy * ${r.toFixed(3)}; gl_Position = projectionMatrix * c; }`,
    fragmentShader: `varying vec2 p; uniform vec3 uC; uniform float uA; void main(){ float r = length(p); gl_FragColor = vec4(uC * uA * exp(-r * r * 4.2) * smoothstep(1.0, 0.5, r), 1.0);${OUT}}` }));
  m.position.copy(pos); m.frustumCulled = false; m.renderOrder = 8; return m;
}

// ---- incense smoke and steam: a ribbon that starts straight and slowly loses its nerve
export function smoke(w, h, streams = 3, dens = 1) {
  const m = new THREE.Mesh(quad(w, h), new THREE.ShaderMaterial({ uniforms: { uT: U.uT, uA: { value: 0 }, uH: { value: h }, uW: { value: w }, uSd: { value: Math.random() * 50 }, uStir: { value: 0 }, uD: { value: dens } }, transparent: true, depthWrite: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: `varying vec2 q; uniform float uH, uW; void main(){ q = position.xy; vec3 c = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz, d = cameraPosition - c; vec3 r = normalize(vec3(d.z, 0.0, -d.x)); gl_Position = projectionMatrix * viewMatrix * vec4(c + r * position.x + vec3(0.0, position.y, 0.0), 1.0); }`,
    fragmentShader: `varying vec2 q; uniform float uA, uH, uSd, uStir, uD, uW; ${COMMON}
    float ribbon(float x, float y, float s){ float k = y / uH, t = uT * 0.42; float lam = smoothstep(0.10, 0.60, k);
      float cx = 0.155 * uH * k * lam * (sin(k * 9.0 - t * 3.1 + s) + 0.55 * sin(k * 17.0 - t * 5.2 + s * 2.3)) + 0.22 * uH * k * (vnoise(vec2(k * 2.6 - t * 0.9, s * 3.7 + uSd)) - 0.5) + uStir * 0.05 * uH * sin(k * 24.0 - uT * 9.0) * k;
      float wd = uH * (0.0014 + 0.026 * pow(k, 1.25) * (0.55 + 0.9 * vnoise(vec2(k * 4.0 - t * 1.6, s + uSd)))); float d = (x - cx) / wd; float a = exp(-d * d) * (0.45 + 0.75 * exp(-(abs(d) - 0.9) * (abs(d) - 0.9) * 5.0) * lam);
      return a * smoothstep(1.0, 0.30, k) * smoothstep(0.0, 0.015, k) * (0.45 + 0.75 * vnoise(vec2(k * 6.0 - t * 2.6, s * 5.0 + uSd))) / (1.0 + k * 5.5); }
    void main(){ float a = 0.0; ${Array.from({ length: streams }, (_, i) => `a += ribbon(q.x - ${((i - (streams - 1) / 2) * 0.011).toFixed(4)}, q.y, uSd + ${(i * 2.1).toFixed(2)});`).join('')}
      a = clamp(a * uA * uD * 1.05, 0.0, 0.85) * smoothstep(0.5, 0.36, abs(q.x) / uW); vec3 c = mix(vec3(0.62, 0.42, 0.25), vec3(0.20, 0.19, 0.20), smoothstep(0.0, 0.6, q.y / uH)) * a * 0.62; gl_FragColor = vec4(c, a * 0.55);${OUT}}` }));
  m.frustumCulled = false; m.renderOrder = 9; return m;
}

// ---- fire in the brazier
export function fire(pos) {
  const g = new THREE.Group(); g.position.copy(pos);
  for (let i = 0; i < 3; i++) {
    const m = new THREE.Mesh(quad(0.56, 0.80), new THREE.ShaderMaterial({ uniforms: { uT: U.uT, uFire: U.uFire, uS: { value: i * 11.3 }, uO: { value: new THREE.Vector3((i - 1) * 0.055, -0.03, (i % 2) * 0.05) } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `varying vec2 q; uniform vec3 uO; uniform float uFire; void main(){ q = vec2(position.x / 0.28, position.y / 0.80); vec3 c = (modelMatrix * vec4(uO, 1.0)).xyz, d = cameraPosition - c; vec3 r = normalize(vec3(d.z, 0.0, -d.x)); gl_Position = projectionMatrix * viewMatrix * vec4(c + r * position.x * (0.62 + 0.4 * min(uFire, 1.2)) + vec3(0.0, position.y * (0.28 + 0.75 * min(uFire, 1.3)), 0.0), 1.0); }`,
      fragmentShader: `varying vec2 q; uniform float uFire, uS; ${COMMON} void main(){ vec2 p = vec2(q.x * 1.25, q.y); float t = uT * 1.25; float n = fbm(vec2(p.x * 2.1 + uS, p.y * 2.3 - t * 1.75)); float n2 = fbm(vec2(p.x * 4.4 - uS, p.y * 4.0 - t * 2.9));
        p.x += (n - 0.47) * 1.0 * p.y; float w = (1.0 - p.y) * 0.86 + 0.06; float body = 1.0 - abs(p.x) / max(w, 0.02); float v = body * 0.95 + (n * 0.8 + n2 * 0.45 - 0.72) * (0.55 + p.y * 1.3) - p.y * 0.42; v *= smoothstep(0.0, 0.10, q.y + 0.03);
        float a = smoothstep(0.08, 0.62, v); vec3 c = mix(vec3(0.62, 0.055, 0.006), vec3(1.0, 0.30, 0.035), smoothstep(0.08, 0.55, v)); c = mix(c, vec3(1.0, 0.62, 0.20), smoothstep(0.55, 1.15, v)); float holes = 0.55 + 0.75 * smoothstep(0.28, 0.62, fbm(vec2(p.x * 5.0 + uS * 1.7, p.y * 3.0 - t * 2.2))); c *= holes * (0.62 + 0.38 * smoothstep(0.0, 0.28, p.y)); gl_FragColor = vec4(c * a * 0.78 * clamp(uFire * 1.5, 0.0, 1.2), 1.0);${OUT}}` }));
    m.frustumCulled = false; m.renderOrder = 10; g.add(m);
  } return g;
}

// ---- sparks (a ring of particles, all motion in the vertex shader)
export class Sparks {
  constructor(n = 420) {
    const g = new THREE.BufferGeometry(); this.n = n; this.k = 0; this.a = new Float32Array(n * 3); this.v = new Float32Array(n * 4); this.b = new Float32Array(n * 2).fill(-99);
    g.setAttribute('position', new THREE.BufferAttribute(this.a, 3)); g.setAttribute('aV', new THREE.BufferAttribute(this.v, 4)); g.setAttribute('aB', new THREE.BufferAttribute(this.b, 2)); this.g = g;
    this.mesh = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: { uT: U.uT, uPx: { value: 800 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec4 aV; attribute vec2 aB; uniform float uT, uPx; varying float k; void main(){ float t = uT - aB.x; k = t / aB.y; vec3 p = position + aV.xyz * t * (1.0 - 0.28 * k); p.x += sin(t * 3.1 + aV.w * 9.0) * 0.045 * t; p.z += cos(t * 2.6 + aV.w * 5.0) * 0.035 * t; vec4 m = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * m; gl_PointSize = uPx * 0.0052 * (0.5 + aV.w) * (1.0 - 0.5 * k) / -m.z; if(k < 0.0 || k > 1.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,
      fragmentShader: `varying float k; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.0, r); vec3 c = mix(vec3(1.0, 0.72, 0.30), vec3(0.9, 0.12, 0.015), smoothstep(0.0, 0.65, k)); gl_FragColor = vec4(c * a * a * 3.0 * (1.0 - k), 1.0);${OUT}}` }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 11;
  }
  add(p, spread, up, life) { const i = this.k = (this.k + 1) % this.n, R = () => Math.random() - 0.5; this.a.set([p.x + R() * spread, p.y + R() * spread * 0.4, p.z + R() * spread], i * 3); this.v.set([R() * 0.16, up * (0.55 + Math.random() * 0.9), R() * 0.16, Math.random()], i * 4); this.b.set([U.uT.value, life * (0.6 + Math.random() * 0.8)], i * 2); for (const n of ['position', 'aV', 'aB']) this.g.attributes[n].needsUpdate = true; }
}

// ---- drifting dust in the candlelight
export function dust(n = 70) {
  const g = new THREE.BufferGeometry(), a = new Float32Array(n * 3), s = new Float32Array(n); for (let i = 0; i < n; i++) { a.set([(Math.random() - 0.5) * 2.6, 0.7 + Math.random() * 2, -(2.0 + Math.random() * 3.2)], i * 3); s[i] = Math.random(); }
  g.setAttribute('position', new THREE.BufferAttribute(a, 3)); g.setAttribute('aS', new THREE.BufferAttribute(s, 1));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: { uT: U.uT, uCandle: U.uCandle, uPx: { value: 800 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float aS; uniform float uT, uPx; varying float a; void main(){ vec3 p = position; float t = uT * 0.05; p.x += sin(t * 2.0 + aS * 40.0) * 0.16; p.y += sin(t * 1.3 + aS * 70.0) * 0.20; p.z += cos(t * 1.7 + aS * 23.0) * 0.16; vec4 m = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * m; gl_PointSize = max(1.2, uPx * 0.0030 * (0.5 + aS) / -m.z); a = (0.35 + 0.65 * sin(uT * 0.7 + aS * 90.0)) * smoothstep(0.7, 1.7, -m.z); }`,
    fragmentShader: `varying float a; uniform float uCandle; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vec3(1.0, 0.66, 0.36) * smoothstep(1.0, 0.1, r) * max(a, 0.0) * 0.075 * uCandle, 1.0);${OUT}}` })); m.frustumCulled = false; m.renderOrder = 5; return m;
}

// ---- small things lit directly by the eight flames and the brazier
export const FIREPOS = { value: new THREE.Vector3() };
export function lit(col, { emissive = 0, map = null, side = THREE.FrontSide, gloss = 0, ao = false, amb = 1 } = {}) {
  const def = {}; if (map) def.MAP = 1; if (ao) def.AO = 1;
  return new THREE.ShaderMaterial({ defines: def, side, uniforms: { uFl: U.uFl, uFire: U.uFire, uExpo: U.uExpo, uFP: FIREPOS, uC: { value: new THREE.Color().setRGB(...col, THREE.LinearSRGBColorSpace) }, uE: { value: emissive }, uG: { value: gloss }, uAmb: { value: amb }, map: { value: map } },
    vertexShader: `varying vec3 vW, vN; varying vec2 vUv;
    #ifdef AO
    attribute float aO; varying float vO;
    #endif
    void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = mat3(modelMatrix) * normal; vUv = uv;
    #ifdef AO
    vO = aO;
    #endif
    gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `${FLAMES} uniform vec3 uC, uFP; uniform float uE, uFire, uExpo, uG, uAmb; varying vec3 vW, vN; varying vec2 vUv;
    #ifdef MAP
    uniform sampler2D map;
    #endif
    #ifdef AO
    varying float vO;
    #endif
    void main(){ vec3 N = normalize(vN); if(!gl_FrontFacing) N = -N; vec3 V = normalize(cameraPosition - vW), L = vec3(0.010, 0.0085, 0.008) * uAmb, S = vec3(0.0); const vec3 W = vec3(1.0, 0.56, 0.23);
      for(int i = 0; i < 6; i++){ vec3 l = uFl[i].xyz - vW; float d2 = max(dot(l, l), 0.006); l /= sqrt(d2); L += W * uFl[i].w / (39.5 * d2) * (max(dot(N, l) * 0.75 + 0.25, 0.0)); if(uG > 0.0) S += W * uFl[i].w / d2 * pow(max(dot(N, normalize(l + V)), 0.0), 60.0) * uG; }
      vec3 l = uFP - vW; float d2 = max(dot(l, l), 0.02); L += vec3(1.0, 0.42, 0.13) * uFire * 9.0 / (39.5 * d2) * max(dot(N, l / sqrt(d2)) * 0.7 + 0.3, 0.0);
      vec3 a = uC;
      #ifdef MAP
      a *= texture2D(map, vUv).rgb;
      #endif
      #ifdef AO
      L *= vO;
      #endif
      vec3 c = a * L + S + uC * uE; c = max(mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, 1.20), 0.0); gl_FragColor = vec4(c * uExpo, 1.0);${OUT}}` });
}

// ---- incense
const STICK = 0.30, GRIP = 0.085;
export class Joss {
  constructor(offsets, streams = offsets.length) {
    this.g = new THREE.Group(); this.sticks = []; this.rod = new THREE.CylinderGeometry(0.00155, 0.00155, 1, 7); this.rod.translate(0, 0.5, 0); this.core = new THREE.CylinderGeometry(0.0009, 0.0009, 1, 6); this.core.translate(0, 0.5, 0);
    this.mRod = lit([0.34, 0.21, 0.10], { amb: 2 }); this.mCore = lit([0.42, 0.05, 0.04], { amb: 2 }); this.offs = offsets;
    for (const [x, z, tx, tz] of offsets) { const s = new THREE.Group(), a = new THREE.Mesh(this.core, this.mCore), b = new THREE.Mesh(this.rod, this.mRod), t = this.tip(); a.scale.y = GRIP + 0.004; b.position.y = GRIP; s.add(a, b, t); s.position.set(x, 0, z); s.rotation.set(tz, 0, tx); s.userData = { b, t, a }; this.g.add(s); this.sticks.push(s); }
    this.smoke = smoke(0.72, 1.45, streams, streams > 1 ? 1 : 1.5); this.g.add(this.smoke); this.set(1, 0);
  }
  tip() { return lampGlowTip(); }
  // left: how much of the stick remains (1 = new), glow: ember brightness
  set(left, glow) {
    const L = Math.max(0.0, left) * (STICK - GRIP); for (const s of this.sticks) { const { b, t } = s.userData; b.visible = L > 0.002; b.scale.y = Math.max(L, 0.001); t.position.y = GRIP + L; t.material.uniforms.uA.value = glow; }
    const c = this.sticks[(this.sticks.length - 1) >> 1]; this.smoke.position.set(c.position.x, 0, c.position.z).add(new THREE.Vector3(0, GRIP + L, 0).applyEuler(c.rotation)); this.glow = glow; this.left = left;
  }
}
function lampGlowTip() {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { uA: { value: 0 }, uT: U.uT, uS: { value: Math.random() * 9 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `varying vec2 p; void main(){ p = position.xy; vec4 c = viewMatrix * modelMatrix * vec4(0.0, 0.0, 0.0, 1.0); c.xyz += normalize(-c.xyz) * 0.004; c.xy += position.xy * 0.0085; gl_Position = projectionMatrix * c; }`,
    fragmentShader: `varying vec2 p; uniform float uA, uT, uS; void main(){ float r = length(p); float a = exp(-r * r * 26.0) * 4.2 + exp(-r * r * 4.0) * 0.32 * smoothstep(1.0, 0.6, r); gl_FragColor = vec4(vec3(1.0, 0.19, 0.03) * a * uA * (0.82 + 0.18 * sin(uT * 1.9 + uS)), 1.0);${OUT}}` })); m.renderOrder = 8; m.frustumCulled = false; return m;
}
export { STICK, GRIP };

// ---- white chrysanthemum with its stem, laid on the altar
export function flowerGeometry(seed = 1) {
  let s = seed * 9301 + 49297; const R = () => ((s = (s * 9301 + 49297) % 233280) / 233280); const pos = [], ao = [], ix = [], col = [];
  const petals = [[19, 1.0, 1.42], [17, 0.88, 1.12], [15, 0.74, 0.84], [12, 0.58, 0.55], [8, 0.42, 0.28]], r = 0.050;
  const strip = (f, nu, nv, k) => { const b = pos.length / 3; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { pos.push(...f(i / nu, j / nv)); ao.push(k(i / nu, j / nv)); } for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = b + j * (nu + 1) + i; ix.push(a, a + 1, a + nu + 2, a, a + nu + 2, a + nu + 1); } };
  petals.forEach(([n, L, t0], li) => { for (let i = 0; i < n; i++) { const a = (2 * Math.PI * (i + 0.5 * li + 0.25 * R())) / n, ca = Math.cos(a), sa = Math.sin(a), t = t0 + (R() - 0.5) * 0.18, l = r * L * (0.92 + R() * 0.14), w = r * 0.125 * (1.05 - 0.1 * li);
    strip((u, v) => { const th = t - 0.62 * v * v, rr = l * v * Math.sin(th) + 0.02 * r, zz = l * v * Math.cos(th) * 0.92 + 0.04 * r * li, ww = (u - 0.5) * 2 * w * Math.pow(Math.sin(Math.PI * Math.min(1, 0.1 + 0.82 * v)), 0.7), k = 0.9 * w * (2 * u - 1) ** 2; return [ca * rr - sa * ww, zz + k, sa * rr + ca * ww]; }, 2, 3, (u, v) => 0.28 + 0.72 * v); } });
  const head = ix.length; const tube = (pts, rad) => { const b = pos.length / 3, n = 5; pts.forEach((p, k) => { const q = pts[Math.min(k + 1, pts.length - 1)], o = pts[Math.max(k - 1, 0)], d = new THREE.Vector3(q[0] - o[0], q[1] - o[1], q[2] - o[2]).normalize(), x = new THREE.Vector3(0, 0, 1).cross(d).normalize(), y = d.clone().cross(x); for (let i = 0; i < n; i++) { const a = (i / n) * 2 * Math.PI; pos.push(p[0] + (x.x * Math.cos(a) + y.x * Math.sin(a)) * rad, p[1] + (x.y * Math.cos(a) + y.y * Math.sin(a)) * rad, p[2] + (x.z * Math.cos(a) + y.z * Math.sin(a)) * rad); ao.push(0.8); } }); for (let k = 0; k < pts.length - 1; k++) for (let i = 0; i < n; i++) { const a = b + k * n + i, c = b + k * n + ((i + 1) % n); ix.push(a, a + n, c, c, a + n, c + n); } };
  tube([[0, 0, 0], [0.002, -0.05, 0.002], [0.007, -0.11, 0.0], [0.004, -0.19, -0.004]], 0.0026);
  for (const [y, sx, l] of [[-0.075, 1, 0.062], [-0.115, -1, 0.056]]) strip((u, v) => { const w = (u - 0.5) * l * 0.5 * Math.pow(Math.sin(Math.PI * Math.pow(v, 0.8)), 0.8) * (1 + 0.22 * Math.sin(v * 22)); return [0.004 + sx * l * v * 0.8, y + l * v * 0.55 - 0.02 * v * v + w * 0.8, w * 0.75 + 0.012 * v]; }, 2, 6, () => 0.85);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('aO', new THREE.Float32BufferAttribute(ao, 1)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(ao.length * 2), 2)); g.setIndex(ix); g.computeVertexNormals(); g.addGroup(0, head, 0); g.addGroup(head, ix.length - head, 1); return g;
}

// ---- paper that burns: letter and joss sheets
export function burningPaper(w, h, nx, ny) {
  const u = { ...{ uFl: U.uFl, uFire: U.uFire, uT: U.uT, uExpo: U.uExpo, uFP: FIREPOS }, map: { value: null }, uB: { value: -0.2 }, uS: { value: Math.random() * 40 }, uLift: { value: 0 }, uBend: { value: 0 }, uAsp: { value: h / w } };
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h, nx, ny), new THREE.ShaderMaterial({ uniforms: u, side: THREE.DoubleSide,
    vertexShader: `uniform float uB, uS, uLift, uBend, uAsp; varying vec2 vUv; varying vec3 vW, vN; varying float vF; ${COMMON}
      float field(vec2 p){ return p.y * 0.92 + (fbm(vec2(p.x * 3.0, p.y * 3.0 * uAsp) + uS) - 0.47) * 0.30 + abs(p.x - 0.5) * -0.10; }
      vec3 shape(vec2 p, vec3 q){ float f = field(p) - uB; float c = exp(-max(f, 0.0) * 9.0) * step(-0.05, uB); q.z += c * 0.055 * (0.6 + 0.8 * vnoise(p * 7.0 + uS)) + uBend * (p.y - 0.5) * (p.y - 0.5) * 0.5 + 0.006 * sin(p.y * 7.0 + uT * 1.3 + uS) + uLift * 0.03 * sin(p.x * 5.0 + uT * 3.0); q.y += c * 0.020; return q; }
      void main(){ vUv = uv; vec3 p = shape(uv, position); float e = 0.02; vec3 a = shape(uv + vec2(e, 0.0), position + vec3(e * ${w.toFixed(4)}, 0.0, 0.0)) - p, b = shape(uv + vec2(0.0, e), position + vec3(0.0, e * ${h.toFixed(4)}, 0.0)) - p; vN = mat3(modelMatrix) * cross(a, b); vec4 wp = modelMatrix * vec4(p, 1.0); vW = wp.xyz; vF = 0.0; gl_Position = projectionMatrix * viewMatrix * wp; }`,
    fragmentShader: `uniform sampler2D map; ${FLAMES} uniform vec3 uFP; uniform float uB, uS, uFire, uExpo, uAsp; varying vec2 vUv; varying vec3 vW, vN; varying float vF; ${COMMON}
      float field(vec2 p){ return p.y * 0.92 + (fbm(vec2(p.x * 3.0, p.y * 3.0 * uAsp) + uS) - 0.47) * 0.30 + abs(p.x - 0.5) * -0.10; }
      void main(){ float f = field(vUv) - uB + (fbm(vUv * vec2(26.0, 26.0 * uAsp) + uS) - 0.47) * 0.045; if(f < 0.0) discard; vec3 N = normalize(vN); if(!gl_FrontFacing) N = -N; vec3 L = vec3(0.105, 0.080, 0.055); const vec3 W = vec3(1.0, 0.56, 0.23);
        for(int i = 0; i < 6; i++){ vec3 l = uFl[i].xyz - vW; float d2 = max(dot(l, l), 0.01); l /= sqrt(d2); L += W * uFl[i].w / (39.5 * d2) * (0.35 + 0.65 * max(dot(N, l), 0.0)); }
        vec3 l = uFP + vec3(0.0, 0.22, 0.0) - vW; float d2 = max(dot(l, l), 0.05); L += vec3(1.0, 0.50, 0.20) * min(uFire * 9.0 / (39.5 * d2) * (0.45 + 0.55 * abs(dot(N, l / sqrt(d2)))), 0.34);
        float on = step(-0.12, uB); vec3 a = texture2D(map, vUv).rgb; float ch = smoothstep(0.16, 0.02, f) * on; a = mix(a, a * vec3(0.42, 0.25, 0.13), smoothstep(0.26, 0.10, f) * on); a = mix(a, vec3(0.012, 0.009, 0.008), ch);
        vec3 c = a * L; float e = smoothstep(0.030, 0.0, f) * on; c += vec3(1.0, 0.30, 0.05) * e * (2.2 + 1.6 * vnoise(vUv * 60.0 + uT * 3.0)) + vec3(1.0, 0.16, 0.02) * smoothstep(0.09, 0.0, f) * on * 0.30; gl_FragColor = vec4(c * uExpo, 1.0);${OUT}}` }));
  m.frustumCulled = false; m.userData.u = u; return m;
}
export const burnField = (() => {                    // same field on this side, so the words leave when the fire reaches them
  const fr = (x) => x - Math.floor(x), hash = (x, y) => { let a = fr(x * 123.34), b = fr(y * 456.21); const d = a * (a + 45.32) + b * (b + 45.32); a += d; b += d; return fr(a * b); };
  const vn = (x, y) => { const i = Math.floor(x), j = Math.floor(y); let f = x - i, g = y - j; f = f * f * (3 - 2 * f); g = g * g * (3 - 2 * g); const m = (a, b, t) => a + (b - a) * t; return m(m(hash(i, j), hash(i + 1, j), f), m(hash(i, j + 1), hash(i + 1, j + 1), f), g); };
  return (u, v, s, asp) => { let x = u * 3 + s, y = v * 3 * asp + s, a = 0.5, f = 0; for (let i = 0; i < 4; i++) { f += a * vn(x, y); x = x * 2.03 + 17.1; y = y * 2.03 + 17.1; a *= 0.5; } return v * 0.92 + (f - 0.47) * 0.30 - Math.abs(u - 0.5) * 0.10; };
})();

// ---- the words themselves, rising as sparks
export class Words {
  constructor(n = 180) {
    const g = new THREE.InstancedBufferGeometry(), q = new THREE.PlaneGeometry(1, 1); g.index = q.index; g.attributes.position = q.attributes.position; g.attributes.uv = q.attributes.uv; this.n = n; this.k = 0; g.instanceCount = n;
    this.o = new Float32Array(n * 3); this.r = new Float32Array(n * 4); this.b = new Float32Array(n * 2).fill(-99);
    for (const [k, a, s] of [['aO', this.o, 3], ['aR', this.r, 4], ['aB', this.b, 2]]) g.setAttribute(k, new THREE.InstancedBufferAttribute(a, s)); this.g = g; this.u = { uT: U.uT, map: { value: null }, uSz: { value: 0.02 } };
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: this.u, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec3 aO; attribute vec4 aR; attribute vec2 aB; uniform float uT, uSz; varying vec2 q; varying float k; void main(){ float t = uT - aB.x; k = t / 5.2; float s = aB.y; vec3 p = aO; float e = 1.0 - exp(-t * 0.9); p.y += 0.10 * t + 0.045 * t * t; p.x += sin(t * 1.15 + s * 20.0) * 0.11 * e + (s - 0.5) * 0.22 * e * t * 0.35; p.z += cos(t * 0.9 + s * 31.0) * 0.08 * e;
        float r = sin(t * 0.8 + s * 12.0) * 0.45 * e; vec2 c = position.xy * uSz * (1.0 + 0.55 * k); c = mat2(cos(r), sin(r), -sin(r), cos(r)) * c; vec4 m = viewMatrix * vec4(p, 1.0); m.xy += c; gl_Position = projectionMatrix * m; q = aR.xy + uv * aR.zw; if(k < 0.0 || k > 1.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,
      fragmentShader: `uniform sampler2D map; varying vec2 q; varying float k; ${COMMON} void main(){ float a = texture2D(map, q).r; float d = fbm(q * 90.0); a *= smoothstep(k * 1.25 - 0.35, k * 1.25 - 0.10, d + 0.12); vec3 c = mix(vec3(1.0, 0.66, 0.26), vec3(1.0, 0.20, 0.03), smoothstep(0.05, 0.75, k)); gl_FragColor = vec4(c * a * 1.9 * smoothstep(0.0, 0.05, k) * (1.0 - k * 0.7), 1.0);${OUT}}` }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = 12;
  }
  add(p, rect) { const i = this.k = (this.k + 1) % this.n; this.o.set([p.x, p.y, p.z], i * 3); this.r.set(rect, i * 4); this.b.set([U.uT.value, Math.random()], i * 2); for (const n of ['aO', 'aR', 'aB']) this.g.attributes[n].needsUpdate = true; }
}
