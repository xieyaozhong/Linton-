// The hall is lit by light maps baked in three groups (moon + lanterns, candles, brazier),
// mixed live so the flames can flicker. Only highlights are computed on the fly.
export const VERT = /* glsl */ `
uniform vec4 uUvR;
#ifdef LM
attribute vec2 lmuv; varying vec2 vLm;
#endif
#ifdef VL
attribute vec3 v0; attribute vec3 v1; attribute vec3 v2; varying vec3 vA; varying vec3 vB; varying vec3 vC;
#endif
varying vec2 vUv; varying vec3 vW; varying vec3 vN;
void main(){
  vUv = uUvR.xy + uv * uUvR.zw;
#ifdef LM
  vLm = lmuv;
#endif
#ifdef VL
  vA = v0; vB = v1; vC = v2;
#endif
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}`;

export const COMMON = /* glsl */ `
uniform float uT;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0.0, a = 0.5; for(int i=0;i<4;i++){ s += a*vnoise(p); p = p*2.03 + 17.1; a *= 0.5; } return s; }
`;

export const FRAG = /* glsl */ `
uniform vec3 uTint; uniform float uCandle, uFire, uBase, uOut, uRough, uF0, uMetal, uPaper, uExpo;
uniform vec3 uK; uniform vec4 uFl[8]; uniform sampler2D uEnv; uniform float uEnvMix;
#ifdef TILE
uniform sampler2D map;
#endif
#ifdef LM
uniform sampler2D lm0, lm1, lm2; varying vec2 vLm;
#endif
#ifdef VL
varying vec3 vA; varying vec3 vB; varying vec3 vC;
#endif
#ifdef SCROLL
uniform sampler2D sign;
#endif
#ifdef SIGN
uniform sampler2D sign; uniform vec3 uInk; uniform vec2 uTexel; uniform float uGild;
#endif
varying vec2 vUv; varying vec3 vW; varying vec3 vN;
${COMMON}
const vec3 WARM = vec3(1.0, 0.56, 0.23);
vec3 dec(vec3 e, float k){ e *= e; return k * e / max(vec3(1.0) - e, vec3(0.004)); }
vec3 envAt(vec3 r, float lod){ vec2 p = vec2(atan(r.x, -r.z) * 0.15915494 + 0.5, 0.5 + asin(clamp(r.y, -1.0, 1.0)) * 0.31830989); return dec(textureLod(uEnv, p, lod).rgb, 1.0); }
void main(){
  vec3 N = normalize(vN); if(!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vW);
  vec3 L = vec3(0.0);
#ifdef LM
  L = dec(texture2D(lm0, vLm).rgb, uK.x);
  #ifdef OUTSIDE
  L *= uOut;
  #else
  L *= uBase;
  L += dec(texture2D(lm1, vLm).rgb, uK.y) * uCandle + dec(texture2D(lm2, vLm).rgb, uK.z) * uFire;
  #endif
#endif
#ifdef VL
  L = dec(vA, uK.x);
  #ifdef OUTSIDE
  L *= uOut;
  #else
  L *= uBase;
  L += dec(vB, uK.y) * uCandle + dec(vC, uK.z) * uFire;
  #endif
#endif
  vec3 alb = uTint;
#ifdef TILE
  alb *= texture2D(map, vUv).rgb;
#endif
#ifdef SCROLL
  { float sx = step(0.0, vW.x); vec2 q = vec2((vW.x - mix(-2.3, 2.3, sx)) / 0.50 + 0.5, (vW.y - 1.275) / 1.55);
    alb = mix(alb, vec3(0.020, 0.016, 0.014), texture2D(sign, vec2((clamp(q.x, 0.0, 1.0) + sx) * 0.5, q.y)).r * 0.90 * step(abs(vN.x), 0.5)); }
#endif
  float metal = uMetal, rough = uRough;
#ifdef SIGN
  vec4 s = texture2D(sign, vUv);
  #ifdef PHOTO
  alb = s.rgb;
  #ifdef PRINT
  float hue = max(s.r, max(s.g, s.b)) - min(s.r, min(s.g, s.b));
  L = mix(L, dot(L, vec3(0.2126, 0.7152, 0.0722)) * vec3(1.18, 1.10, 0.98), 0.86 * (1.0 - smoothstep(0.015, 0.07, hue)));
  #endif
  #else
  float m = s.r;
  alb = mix(alb, uInk, m * (uGild > 0.5 ? 1.0 : 0.93));
  if(uGild > 0.5){
    vec2 g = vec2(texture2D(sign, vUv + vec2(uTexel.x, 0.0)).g - texture2D(sign, vUv - vec2(uTexel.x, 0.0)).g,
                  texture2D(sign, vUv + vec2(0.0, uTexel.y)).g - texture2D(sign, vUv - vec2(0.0, uTexel.y)).g);
    N = normalize(N - vec3(g.x, g.y, 0.0) * 1.5);
    rough = mix(rough, 0.34, m);
  #ifdef OUTSIDE
    L *= 1.0 + m * (0.9 + 1.6 * clamp(-g.y, -0.5, 0.9));                       // gilding under the two lanterns
  #else
    metal = m * 0.80; L *= 1.0 + 1.1 * clamp(-g.y, -0.55, 0.9) * m;
  #endif
  }
  #endif
#endif
  vec3 c = alb * L * (1.0 - metal * 0.88);
#ifdef GLOSS
  vec3 f0 = mix(vec3(uF0), alb, metal);
  float nv = max(dot(N, V), 0.0), fr = pow(1.0 - nv, 5.0);
  vec3 F = f0 + (max(vec3(1.0 - rough), f0) - f0) * fr;
  vec3 R = reflect(-V, N);
  float lit = clamp(dot(L, vec3(0.6)) * 9.0, 0.15, 1.0);
  c += envAt(R, rough * 6.5) * F * uEnvMix * (0.08 + 0.92 * min(uCandle, 1.0)) * mix(lit, 1.0, metal * 0.6);
  float a = rough * rough, a2 = a * a, nv1 = max(nv, 0.05);
  for(int i = 0; i < 6; i++){
    vec3 l = uFl[i].xyz - vW; float d2 = max(dot(l, l), 0.003); l *= inversesqrt(d2);
    vec3 H = normalize(l + V); float nh = max(dot(N, H), 0.0), nl = max(dot(N, l), 0.0), vh = max(dot(V, H), 0.0);
    float q = nh * nh * (a2 - 1.0) + 1.0, D = a2 / (3.1416 * q * q), G = 0.5 / max(mix(2.0 * nl * nv1, nl + nv1, a), 0.02);
    c += WARM * (f0 + (1.0 - f0) * pow(1.0 - vh, 5.0)) * (uFl[i].w / (12.566 * d2) * nl * min(D * G, 40.0)) * mix(lit, 1.0, metal);
  }
#endif
#ifdef PAPERGLOW
  float sd = step(1.6, abs(vW.x)); vec2 gp = mix(vec2(vW.x * 0.50, (vW.y - 1.18) * 0.62), vec2((abs(vW.x) - 2.25) * 0.75, (vW.y - 1.55) * 0.85), sd);
  c += alb * vec3(1.0, 0.47, 0.155) * uPaper * (0.035 + mix(0.30, 0.42, sd) * exp(-dot(gp, gp) * 2.3)) * (0.92 + 0.08 * sin(uT * 2.1) * sin(uT * 3.3 + 1.0));
#endif
#ifdef LANTERN
  float f = pow(max(dot(N, V), 0.0), 0.55), vv = vUv.y;
  vec3 ink = texture2D(sign, vUv).rgb;
  c = ink * alb * vec3(1.0, 0.68, 0.38) * uPaper * 0.72 * mix(0.26, 1.0, f) * (0.62 + 0.55 * sin(3.1416 * clamp(vv * 0.92 + 0.02, 0.0, 1.0)));
#endif
#ifdef WAX
  c += alb * vec3(1.0, 0.50, 0.17) * uCandle * 0.55 * smoothstep(-0.13, 0.0, vUv.y);
#endif
#ifdef EMBER
  float e = fbm(vW.xz * 34.0 + uT * 0.05), g = smoothstep(0.42, 0.72, e + 0.10 * sin(uT * 1.7 + e * 20.0));
  c = alb * L * 0.35 + vec3(1.0, 0.17, 0.02) * g * (0.05 + 0.55 * min(uFire, 1.2));
#endif
  c = max(mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, 1.20), 0.0) * uExpo;
  c += (hash(gl_FragCoord.xy + fract(uT) * 61.0) - 0.5) * 0.0016;
  gl_FragColor = vec4(max(c, 0.0), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
