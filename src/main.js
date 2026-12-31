import * as THREE from 'three';
import { World, U, P, BLACK } from './world.js';
import * as FX from './fx.js';
import * as Sign from './signs.js';
import { Sound } from './sound.js';
import { store, encode, decode, clean } from './store.js';
import { DEFAULT, LIAOE, today, shichen, cn } from './content.js';
import { setupPanels } from './panels.js';
import { YUJI } from './coverage.js';
import { load, redevelop } from './photo.js';
import { setupTogether } from './together.js';
import { owns } from './kin.js';
import { People } from './people.js';

const $ = (s) => document.querySelector(s), body = document.body, base = 'assets/';
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const BURN = 45 * 60e3, WEEK = 7 * 864e5, POWER = 5;
const ease = (x) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2), soft = (x) => x * x * (3 - 2 * x), out3 = (x) => 1 - (1 - x) ** 3, lerp = (a, b, t) => a + (b - a) * t, clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));

class App {
  constructor() {
    this.sound = new Sound(); this.sound.on = store.get('mute') !== true; this.state = 'gate'; this.busy = false; this.tw = new Set(); this.on = new Float32Array(8); this.look = { yaw: 0, pitch: 0, ty: 0, tp: 0, z: 0, tz: 0 }; this.bow = 0; this.shift = 0; this.tshift = 0; this.side = 0; this.tside = 0; this.t = 0; this.stir = 0; this.sets = []; this.flowers = []; this.sheets = []; this.laid = new Set(); this.family = false;
    this.hall = clean(store.get('hall') || DEFAULT); this.photo = store.get('photo'); this.guest = false; this.at = '';
  }
  // offerings are remembered hall by hall
  got(k) { return store.get(k + this.at); }
  left(k, v) { store.put(k + this.at, v); }
  async boot() {
    Sign.setBrushCoverage(YUJI);
    const h = /[#&]t=([\w-]+)/.exec(location.hash); if (h) { const d = await decode(h[1]); if (d?.hall.room && d.hall.room === this.hall.room && (await owns(d.hall))) history.replaceState(null, '', location.pathname + location.search); else if (d) { this.hall = d.hall; this.photo = d.photo; this.given = { hall: { ...d.hall }, photo: d.photo }; this.guest = true; let k = 5381; for (const c of d.hall.room || h[1].slice(0, 400)) k = ((k * 33) ^ c.charCodeAt(0)) >>> 0; this.at = '.' + k.toString(36); } }
    if (!this.guest && this.photo && 'mono' in this.photo) try { this.photo = await redevelop(this.photo); store.put('photo', this.photo); } catch { this.photo = null; }
    this.words(); setupPanels(this); setupTogether(this); this.bind(); this.meet();
    const cv = $('#c'); let r; try { r = this.r = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' }); } catch { body.classList.add('flat'); $('#hint').textContent = '這個瀏覽器打不開立體畫面，換一個瀏覽器試試。'; return; }
    r.toneMapping = THREE.AgXToneMapping; r.toneMappingExposure = 1; r.outputColorSpace = THREE.SRGBColorSpace; r.setClearColor(0x050302, 1); U.uExpo.value = 2.4;
    this.scene = new THREE.Scene(); this.cam = new THREE.PerspectiveCamera(58, 1, 0.05, 40); this.pose = { p: new THREE.Vector3(), t: new THREE.Vector3(), f: 58 };
    this.w = new World(base, Math.min(8, r.capabilities.getMaxAnisotropy())); this.scene.add(this.w.root); this.w.hall.visible = false;
    this.resize(); addEventListener('resize', () => this.resize()); this.setPose(this.poses().gate);
    await this.w.load(); this.props(); U.uEnv.value = this.w.image('env.webp', { mip: true }); U.uEnv.value.wrapS = THREE.RepeatWrapping; U.uEnvMix.value = 1;
    await Promise.all([this.w.textures(), load(base + 'tex_paper.webp').then((i) => (this.xuan = i)).catch(() => {}), load(base + 'tex_wood_table.webp').then((i) => (this.board = i)).catch(() => {})]);
    this.told = this.hall; await this.dress(); this.restore(); this.offered(); await this.warm(); this.clock = performance.now(); r.setAnimationLoop((n) => this.frame(n)); await new Promise((k) => requestAnimationFrame(() => requestAnimationFrame(k))); body.classList.add('ready'); this.ready = true; if (this.shotSrc !== this.photo?.src || this.told !== this.hall) this.dress();
    if (this.wantIn) this.enter();
  }

  // build every shader in the background, then draw everything once, unseen,
  // so nothing stutters when the doors open or the first sheet burns
  async warm() {
    const { r, w } = this, keep = FX.burningPaper(0.1, 0.1, 1, 1); keep.userData.u.map.value = this.jossTex; keep.position.set(0, 1, -3); this.inside.add(keep); const j = this.makeSet(); j.g.position.set(0, 1, -3); const spare = (this.spare = this.hang({ map: Sign.softShadow(), w: 0.1, h: 0.1 }, 1)); this.inside.add(spare); await r.compileAsync(this.scene, this.cam);
    const was = [w.hall, this.inside, this.fires, ...this.tea.map((c) => c.d)].map((o) => [o, o.visible]); for (const [o] of was) o.visible = true; r.setViewport(0, 0, 32, 48);
    for (const n of ['gate', 'hall', 'fire']) { this.setPose(this.poses()[n]); this.cam.position.copy(this.pose.p); this.cam.lookAt(this.pose.t); this.cam.updateMatrixWorld(); r.render(this.scene, this.cam); }
    r.setViewport(0, 0, innerWidth, innerHeight); r.clear(); for (const [o, v] of was) o.visible = v; keep.visible = false; this.inside.remove(j.g, spare); this.setPose(this.poses().gate);
  }

  // ---- view
  poses() {
    const a = innerWidth / innerHeight, port = a < 1, n = clamp((0.62 - a) / 0.16), F = (f) => f + (port ? n * 3 : 0), v = (...x) => new THREE.Vector3(...x);
    return {
      gate: { p: v(0, 1.32, port ? 4.25 : 4.5), t: v(0, port ? 1.98 : 1.94, 0), f: port ? 57 : 50 },
      hall: { p: v(0, 1.5, port ? -1.0 : -1.2), t: v(0, port ? 1.60 : 1.66, -5.2), f: port ? F(61) : 54 },
      altar: { p: v(0, 1.50, port ? -2.05 : -2.35), t: v(0, 1.30, -4.6), f: port ? F(56) : 50 },
      table: { p: v(0, 1.46, port ? -2.72 : -2.85), t: v(0, 0.93, -3.98), f: port ? F(54) : 46 },
      tablet: { p: v(0, 1.42, port ? -4.20 : -4.12), t: v(0, port ? 1.42 : 1.36, -5.06), f: port ? F(50) : 44 },
      photo: { p: v(0, 1.92, port ? -2.85 : -3.55), t: v(0, port ? 2.00 : innerHeight < 560 ? 1.93 : 2.04, -5.44), f: port ? F(46) : innerHeight < 560 ? 48 : 42 },
      face: { p: v(0, 1.98, port ? -2.20 : -3.30), t: v(0, 2.08, -5.44), f: port ? 50 : 44 },
      lay: { p: v(0, 1.95, port ? 0.35 : -0.6), t: v(0, port ? 2.12 : 1.95, -5.2), f: port ? 66 : 50 },
      fire: { p: v(port ? 0.36 : 0.20, 1.34, port ? -1.02 : -1.10), t: v(port ? 0.74 : 0.60, port ? 0.86 : 0.66, -2.86), f: port ? F(56) : 50 },
    };
  }
  // with relatives kneeling in front, one stays a few steps back so that everybody fits
  pose1(n) { const p = this.poses(); if (n !== 'hall' || !this.family) return p[n]; const port = innerWidth < innerHeight, v = (...x) => new THREE.Vector3(...x); return { p: v(0, port ? 1.70 : 1.84, port ? 0.16 : 0.05), t: v(0, port ? 1.40 : 1.00, -5.2), f: port ? p.hall.f - 1 : 52 }; }
  gather() { const f = this.people.count > 0; if (f === this.family) return; this.family = f; if (this.sheet === 'kin' && this.tshift) this.tshift = f ? 0.50 : 0.36; if (this.state === 'hall' && this.where === 'hall' && !this.busy) this.go('hall', 3.4); }
  setPose(q) { this.pose.p.copy(q.p); this.pose.t.copy(q.t); this.pose.f = q.f; }
  go(name, s = 1.8, e = ease) { const a = { p: this.pose.p.clone(), t: this.pose.t.clone(), f: this.pose.f }, b = this.pose1(name); this.where = name; body.classList.toggle('near', name !== 'hall'); this.tag(); this.look.ty = this.look.tp = this.look.tz = 0; return this.tween(REDUCED ? 0.01 : s, (k) => { this.pose.p.lerpVectors(a.p, b.p, k); this.pose.t.lerpVectors(a.t, b.t, k); this.pose.f = lerp(a.f, b.f, k); }, e, 'cam'); }
  resize() { const w = innerWidth, h = innerHeight, d = Math.min(devicePixelRatio || 1, w * h > 1.6e6 ? 1.5 : 2.25); this.r.setPixelRatio(d); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.px = h * d; if (this.where || this.state === 'gate') this.setPose(this.pose1(this.where || 'gate')); }

  // ---- time
  tween(s, fn, e = soft, tag) { if (tag) for (const t of [...this.tw]) if (t.tag === tag) { this.tw.delete(t); t.ok(); } return new Promise((ok) => this.tw.add({ s: Math.max(s, 0.001), k: 0, fn, e, tag, ok })); }
  wait(s) { return this.tween(s, () => {}); }
  frame(now) {
    // candlelight alone does not need sixty frames a second
    const calm = !this.tw.size && !this.dragging && !this.busy && Math.abs(this.look.ty - this.look.yaw) + Math.abs(this.look.tp - this.look.pitch) + Math.abs(this.look.tz - this.look.z) < 0.004 && Math.abs(this.shift - this.tshift) + Math.abs(this.side - this.tside) < 0.002;
    if (calm && now - this.clock < 30) return; const dt = Math.min(0.05, (now - this.clock) / 1000); this.clock = now; this.step(dt); this.r.render(this.scene, this.cam);
  }
  step(dt) {
    this.t += dt; U.uT.value = this.t; for (const t of [...this.tw]) { t.k += dt / t.s; t.fn(t.e(Math.min(1, t.k))); if (t.k >= 1) { this.tw.delete(t); t.ok(); } }
    // flames
    const fl = this.w.meta?.flames; if (fl) { let s = 0, tot = 0; for (let i = 0; i < fl.length; i++) { const t = this.t, k = 1 + 0.055 * Math.sin(t * 7.3 + i * 2.1) * Math.sin(t * 3.1 + i) + 0.045 * Math.sin(t * 13.7 + i * 5.0) * Math.sin(t * 1.7 + i * 3) - 0.22 * this.stir * (0.5 + 0.5 * Math.sin(t * 21 + i)); const p = fl[i][3]; U.uFl.value[i].w = POWER * p * this.on[i] * k; s += p * this.on[i] * k; tot += p; } U.uCandle.value = s / tot; }
    this.stir *= Math.exp(-dt * 1.1); U.uFire.value += ((this.fire || 0) * (0.86 + 0.14 * Math.sin(this.t * 11) * Math.sin(this.t * 6.7)) - U.uFire.value) * Math.min(1, dt * 5); this.sound.fireLevel(U.uFire.value);
    this.burning(dt); this.papers(dt);
    // camera
    const L = this.look, k = 1 - Math.exp(-dt * 6); L.yaw += (L.ty - L.yaw) * k; L.pitch += (L.tp - L.pitch) * k; L.z += (L.tz - L.z) * k; if (!this.dragging && this.state === 'hall') { L.ty *= Math.exp(-dt * 0.12); L.tp *= Math.exp(-dt * 0.12); }
    const c = this.cam, q = this.pose, d = new THREE.Vector3().subVectors(q.p, q.t), sp = new THREE.Spherical().setFromVector3(d); sp.theta += L.yaw; sp.phi = clamp(sp.phi + L.pitch, 0.9, 1.95); sp.radius *= 1 - L.z; d.setFromSpherical(sp); c.position.copy(q.t).add(d);
    if (!REDUCED) { c.position.x += 0.010 * Math.sin(this.t * 0.31); c.position.y += 0.007 * Math.sin(this.t * 0.43 + 1); } c.position.y -= this.bow * 0.16; c.lookAt(q.t.x, q.t.y, q.t.z); c.rotateX(-this.bow * 0.42); c.fov = q.f; const g5 = 1 - Math.exp(-dt * 5); this.shift += (this.tshift - this.shift) * g5; this.side += (this.tside - this.side) * g5;
    if (Math.abs(this.shift) + Math.abs(this.side) > 0.001) c.setViewOffset(innerWidth, innerHeight, this.side * innerWidth, this.shift * innerHeight, innerWidth, innerHeight); else if (c.view) c.clearViewOffset(); c.updateProjectionMatrix(); c.updateMatrixWorld();
    if (this.sparks) { const pr = this.px / Math.tan((c.fov * Math.PI) / 360) * 0.5; this.sparks.mesh.material.uniforms.uPx.value = pr; this.motes.material.uniforms.uPx.value = pr; }
    if (this.family) for (const g of this.lamps) if (!g.userData.out) { const a = c.position, l = g.position, X = Math.sign(l.x) * 1.5, dx = l.x - a.x, dz = l.z - a.z, k = clamp(((X - a.x) * dx + (-2.75 - a.z) * dz) / (dx * dx + dz * dz)), h = Math.hypot(a.x + dx * k - X, a.z + dz * k + 2.75); g.material.uniforms.uA.value = g.userData.k * soft(clamp((h - 0.06) / 0.18)); }
    if (this.held) this.held.follow(); this.pin(); if (this.people?.count) { this.people.step(this.t); this.people.pin(c); }
  }

  // ---- things that are not baked
  props() {
    const m = this.w.meta, E = m.emp, S = this.scene; this.E = E; const [a, b] = FX.flames(m, POWER); this.inside = new THREE.Group(); this.inside.visible = false; S.add(this.inside); this.inside.add(a, b);
    this.lamps = m.lamps.map(([x, y, z]) => { const g = FX.lampGlow(P(x, y, z), y < 0 ? 0.62 : 0.70, [1, 0.62, 0.32], y < 0 ? 0.085 : 0.07); (y < 0 ? this.scene : this.inside).add(g); g.userData.k = y < 0 ? 0.085 : 0.07; g.userData.out = y < 0; return g; });
    const [bx, by, bz] = E.brazier; FX.FIREPOS.value.copy(P(bx, by, bz + 0.16)); this.br = P(bx, by, bz); this.fires = FX.fire(this.br); this.fires.visible = false; this.sparks = new FX.Sparks(); this.rise = new FX.Words(); this.motes = FX.dust(); this.inside.add(this.fires, this.sparks.mesh, this.rise.mesh, this.motes);
    this.petal = FX.lit([0.86, 0.85, 0.79], { side: THREE.DoubleSide, ao: true, amb: 1.6 }); this.green = FX.lit([0.10, 0.17, 0.065], { side: THREE.DoubleSide, ao: true, amb: 1.6 }); this.fgeo = [1, 2, 3].map(FX.flowerGeometry);
    this.tea = [0, 1, 2].map((i) => { const [x, y, z] = E['cup' + i], g = new THREE.Group(); g.position.copy(P(x, y, z)); const d = new THREE.Mesh(new THREE.CircleGeometry(1, 28).rotateX(-Math.PI / 2), FX.lit([0.40, 0.145, 0.010], { gloss: 0.010, amb: 2 })); d.visible = false; const s = FX.smoke(0.11, 0.24, 1, 0.42); s.position.y = 0.034; g.add(d, s); this.inside.add(g); return { d, s, level: 0 }; });
    this.hits = [['tablet', [0, 5.02, 1.31], [0.26, 0.2, 0.52]], ['photo', [0, 5.42, 2.1], [0.98, 0.1, 0.78]], ['incense', [0, 4.03, 0.99], [0.34, 0.3, 0.36]], ['bowl', [0.365, 3.875, 0.92], [0.20, 0.2, 0.18]], ['fish', [-0.365, 3.875, 0.92], [0.20, 0.22, 0.18]], ['tea', [0, 3.75, 0.88], [0.28, 0.12, 0.09]], ['flower', [-0.86, 5.05, 1.42], [0.36, 0.3, 0.76]], ['flower', [0.86, 5.05, 1.42], [0.36, 0.3, 0.76]], ['paper', [0.74, 2.86, 0.2], [0.5, 0.5, 0.45]]].map(([n, c, s]) => { const h = new THREE.Mesh(new THREE.BoxGeometry(s[0], s[2], s[1])); h.position.copy(P(...c)); h.name = n; h.updateMatrixWorld(); return h; });
    this.jossTex = FX.lit && Sign.joss(); this.gateLight(1); this.people = new People(this);
  }
  gateLight(k) { U.uPaper.value = k; for (const g of this.lamps) g.material.uniforms.uA.value = g.userData.k * k; }

  async dress(part) {
    const h = this.hall, w = this.w, all = !part, jobs = []; const set = (n, p, W, H) => jobs.push(p.then((t) => w.sign(n, t, W, H)));
    if (all || part === 'plaque') { set('plaque_out', Sign.plaque(h.gate), 1024, 296); set('plaque_in', Sign.plaque(h.plaque), 1024, 296); }
    if (all || part === 'couplet') { set('couplet_r', Sign.couplet(h.up)); set('couplet_l', Sign.couplet(h.down)); }
    if (all || part === 'tablet') set('tablet', Sign.tablet({ text: h.tablet, born: h.born, died: h.died }), 288, 752);
    if (all || part === 'lantern') set('lantern', Sign.lantern(h.lantern || '奠'));
    if (all || part === 'notice') { w.notice.visible = !!h.notice; if (h.notice) set('notice', Sign.notice(h.notice)); }
    if (all || part === 'photo') jobs.push(this.picture()); if (all || part === 'name') jobs.push(this.boards()); if (all) set('scrolls', Sign.scrolls(LIAOE));
    await Promise.all(jobs); this.words();
  }
  async picture() {
    const src = this.photo?.src; if (src !== this.shotSrc) { this.shotSrc = src; try { this.shot = src ? await load(src) : null; } catch { this.shot = null; } }
    this.w.sign('portrait', await Sign.portrait({ img: this.shot, photo: this.photo, word: '念' }, this.xuan));
  }
  get name() { return (this.hall.xing + this.hall.ming).trim(); }
  // the name hangs on the right of the portrait, the years on the left
  async boards() {
    const h = this.hall, turn = (this.turn = (this.turn || 0) + 1), n = this.name, years = [h.born && '生於' + h.born, h.died && '歿於' + h.died].filter(Boolean);
    const right = n ? await Sign.board([n], this.board) : null, left = n && years.length ? await Sign.board(years, this.board, Math.max(right.h, 0.46)) : null; if (turn !== this.turn) return;
    if (this.plates) { this.inside.remove(this.plates); this.plates.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); for (const m of [].concat(o.material)) { m.uniforms?.map?.value?.dispose?.(); m.dispose(); } } }); this.plates = null; } if (!right) return;
    this.plates = new THREE.Group(); this.plates.add(this.hang(right, 1)); if (left) this.plates.add(this.hang(left, -1)); this.inside.add(this.plates);
  }
  hang(b, s) {
    this.shade ||= Sign.softShadow(); const g = new THREE.Group(), rim = FX.lit([0.055, 0.024, 0.012], { amb: 1.5 }), y = 2.445 - b.h / 2, x = s * 0.4195, tilt = (o) => { o.rotation.x = 0.02; return o; };
    const body = tilt(new THREE.Mesh(new THREE.BoxGeometry(b.w, b.h, 0.014), rim)), front = tilt(new THREE.Mesh(new THREE.PlaneGeometry(b.w, b.h), FX.lit([1, 1, 1], { map: b.map, gloss: 0.0016, amb: 1.6 }))); body.position.copy(P(x, 5.556, y)); front.position.copy(P(x, 5.5487, y));
    const dark = new THREE.Mesh(new THREE.PlaneGeometry(b.w * 1.30, b.h * 1.10), new THREE.MeshBasicMaterial({ color: 0x000000, map: this.shade, transparent: true, depthWrite: false, toneMapped: false, opacity: 0.62 })); dark.position.copy(P(x + s * 0.010, 5.578, y + 0.012)); dark.renderOrder = 1;
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.0016, 0.0016, 0.10, 5), rim); cord.position.copy(P(x, 5.566, y + b.h / 2 + 0.05)); g.add(dark, body, front, cord); return g;
  }
  words() {
    const h = this.hall, who = this.name; document.title = who ? `${who}．${h.gate}` : '賽博靈堂'; const d = today(), s = shichen(); $('#date').textContent = d ? `${d}　${s}` : s; const w = $('#who'), f = Sign.face(who); w.textContent = who; w.style.fontFamily = f.fam; w.style.webkitTextStroke = f.fat ? '.03em' : ''; $('#gate').setAttribute('aria-label', `推開木門，走進${who || h.gate}${who ? '的靈堂' : ''}`); this.tag();
  }
  // a slip of paper under an empty frame, and at the foot of the screen when the portrait or tablet is seen up close
  tag() {
    const e = $('#slip'), none = !this.photo && !this.name, near = this.where === 'photo' || this.where === 'tablet'; this.slip = this.state !== 'hall' || this.busy || this.sheet || this.guest ? '' : near ? 'low' : none && this.where === 'hall' ? 'frame' : ''; e.textContent = none ? '放照片、寫名字' : !this.photo ? '放上照片' : !this.name ? '寫上名字' : '換照片、改名字';
    e.className = this.slip; if (this.slip !== 'frame') e.style.transform = '';
  }
  pin() { if (this.slip !== 'frame') return; const v = (this.pinv ||= new THREE.Vector3()).copy(P(0, 5.40, 1.795)).project(this.cam); $('#slip').style.transform = `translate(-50%,-50%) translate(${((v.x + 1) / 2 * innerWidth).toFixed(1)}px,${((1 - v.y) / 2 * innerHeight).toFixed(1)}px)`; }

  // ---- coming in
  async enter() {
    if (this.state !== 'gate') return; if (this.sheet) return this.close(); if (this.signFirst?.()) return; if (!this.ready) { this.wantIn = true; $('#hint').textContent = '正在點燈'; this.sound.start(); return; }
    this.state = 'entering'; body.classList.add('entering'); this.sound.start(); this.sound.night(); this.sound.knock(); const w = this.w; w.hall.visible = true; this.inside.visible = true; this.stepIn(); const v = REDUCED ? 0.35 : 1;
    await this.wait(0.75 * v); this.sound.door(3.0 * v); this.tween(3.2 * v, (k) => { w.leafL.rotation.z = 1.70 * k; w.leafR.rotation.z = -1.70 * k; }, (x) => soft(x) * 0.86 + out3(x) * 0.14);
    const lampsOut = this.lamps.filter((g) => g.userData.out); this.wait(0.9 * v).then(() => { this.sound.inside(); this.go('hall', 7.0, (x) => { const y = x < 0.5 ? 2 * x * x : 1 - (-2 * x + 2) ** 2 / 2; return y * 0.85 + soft(x) * 0.15; }).then(() => { w.out.visible = false; w.leafL.visible = w.leafR.visible = false; }); this.tween(3.4 * v, (k) => lampsOut.forEach((g) => (g.material.uniforms.uA.value = g.userData.k * (1 - k)))); });
    await this.wait(3.5 * v); for (const [i, d] of [[2, 0.55], [3, 0.55], [0, 0.5], [1, 0.5], [4, 0.45], [5, 0.0]]) { this.lightUp(i); await this.wait(d * v); }
    await this.wait(1.4 * v); this.state = 'hall'; const kb = document.activeElement === $('#gate'); body.classList.add('in'); if (kb) $('#rites button').focus({ preventScroll: true }); this.sound.bowl(0.55); if (this.sound.on) this.wait(5).then(() => this.sound.music(true)); this.hail(); this.tag(); this.arrive(); if (this.family && this.pose.p.z < 0) this.go('hall', 2.6);
  }
  lightUp(i) { this.sound.ignite(); this.tween(1.1, (k) => (this.on[i] = clamp(k * 1.25 - 0.32 * Math.sin(k * Math.PI) * (1 - k), 0, 1))); }
  hail() { const s = this.sets.filter((x) => x.left > 0.02); if (s.length) { const m = Math.ceil((Math.max(...s.map((x) => x.left)) * BURN) / 6e4); this.say(`上一炷香，還剩${cn(m)}分鐘。`); } else if (!store.get('seen')) { store.put('seen', 1); this.say('左右拖曳，可以看看四周。', 5); this.wait(7).then(() => { if (!this.busy && !this.sheet && this.where === 'hall') this.say('木魚、牌位和案上的東西，都可以點。', 5); }); } }
  hush() { clearTimeout(this.capT); $('#cap').classList.remove('show'); }
  say(t, s = 4.2) { const c = $('#cap'); clearTimeout(this.capT); c.classList.remove('show'); void c.offsetWidth; c.textContent = t; c.classList.add('show'); this.capT = setTimeout(() => c.classList.remove('show'), s * 1000); }
  async rite(fn) { if (this.busy || this.state !== 'hall') return; this.busy = true; body.classList.add('rite'); this.tag(); try { await fn(); } finally { this.busy = false; body.classList.remove('rite'); this.tag(); } }

  // ---- 上香
  place(i) { const [x, y, z] = this.E.ash, o = [[0, 0], [-0.048, 0.010], [0.048, 0.010], [-0.026, -0.034], [0.026, -0.034], [-0.024, 0.046], [0.024, 0.046]][i % 7]; return P(x + o[0], y + o[1], z - 0.012); }
  makeSet(streams = 3) { const s = new FX.Joss([[-0.0125, 0, 0.034, 0.006], [0, 0.002, 0.0, 0.016], [0.0125, 0, -0.034, 0.006]], streams); this.inside.add(s.g); return s; }
  incense() {
    return this.rite(async () => {
      const j = this.makeSet(); j.set(1, 0); const c = this.cam, tmp = new THREE.Vector3(), off = new THREE.Vector3(0, -0.60, -0.66); this.held = { follow: () => { tmp.copy(off); c.localToWorld(tmp); j.g.position.copy(tmp); j.g.quaternion.copy(c.quaternion); } };
      this.go('altar', 1.6); await this.tween(1.3, (k) => (off.y = lerp(-0.60, -0.335, k)), out3); this.sound.ignite(1.2); await this.tween(0.9, (k) => { j.set(1, k); j.smoke.material.uniforms.uA.value = k * 0.8; });
      for (const w of ['一拜', '再拜', '三拜']) { this.say(w, 1.3); await this.tween(REDUCED ? 0.4 : 1.55, (k) => (this.bow = Math.sin(Math.PI * k) ** 1.4 * (REDUCED ? 0.25 : 1)), (x) => x); } this.bow = 0;
      const slot = this.nextSlot(), to = this.place(slot), from = j.g.position.clone(), q0 = j.g.quaternion.clone(), q1 = new THREE.Quaternion(); this.held = null; const up = Math.max(0, to.y + 0.10 - from.y);
      await this.tween(1.25, (k) => { j.g.position.lerpVectors(from, to, k); j.g.position.y += Math.sin(Math.PI * Math.min(1, k * 1.05)) * (0.06 + up * 0.5); j.g.quaternion.slerpQuaternions(q0, q1, Math.min(1, k * 1.3)); }, soft); j.g.position.copy(to); j.g.quaternion.copy(q1); this.sound.plant();
      this.sets.push({ j, slot, t: Date.now(), left: 1 }); this.saveIncense(); this.did('incense'); await this.wait(0.7); this.sound.bowl(0.7); this.stir = 0.5; this.say('香已插上，約可燃四十五分鐘。'); await this.go('hall', 2.2);
    });
  }
  nextSlot(order = [0, 1, 2, 3, 4, 5, 6]) { const used = new Set(this.sets.map((s) => s.slot)); for (const i of order) if (!used.has(i)) return i; const o = this.sets.reduce((a, b) => (a.t < b.t ? a : b)); this.inside.remove(o.j.g); this.sets.splice(this.sets.indexOf(o), 1); return o.slot; }
  saveIncense() { this.left('incense', this.sets.filter((s) => !s.kin).slice(-3).map(({ t, slot }) => ({ t, slot }))); }
  burning() { if (this.held || !this.sets.length) return; const n = Date.now(); for (const s of [...this.sets]) { s.left = 1 - (n - s.t) / BURN; const a = s.left > 0.01 ? 1 : 0; s.j.set(Math.max(0, s.left), a); const u = s.j.smoke.material.uniforms; u.uA.value += (a * 0.95 - u.uA.value) * 0.03; u.uStir.value = this.stir; if (s.left < -1) { this.inside.remove(s.j.g); this.sets.splice(this.sets.indexOf(s), 1); this.saveIncense(); } } }

  // ---- 獻花
  flowerAt(i) {
    const back = i >= 8, k = back ? i - 8 : i, s = k % 2 ? 1 : -1, n = k >> 1, x = s * (back ? 0.088 + n * 0.086 : 0.046 + n * 0.086), g = this.fgeo[i % 3], m = new THREE.Mesh(g, [this.petal, this.green]); const d = new THREE.Vector3(s * (0.18 + 0.10 * n), back ? 0.52 : 0.30, 0.9).normalize();
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); m.rotateY(i * 2.4); m.userData.to = P(x, back ? 4.955 : 4.905, back ? 1.142 : 1.108); return m;
  }
  flower() {
    return this.rite(async () => {
      const n = this.flowers.length; if (n >= 14) { this.say('案前已滿是白菊。'); this.stir = 0.2; return; } this.go('altar', 1.7); const m = this.flowerAt(n), to = m.userData.to, q1 = m.quaternion.clone(), q0 = new THREE.Quaternion().setFromEuler(new THREE.Euler(0.5, 0.4, 0.15)); this.inside.add(m); this.sound.rustle(0.8);
      const from = new THREE.Vector3(); await this.tween(1.9, (k) => { from.set(0, -0.36, -0.62); this.cam.localToWorld(from); const e = soft(clamp((k - 0.18) / 0.82)); m.position.lerpVectors(from, to, e); m.position.y += Math.sin(Math.PI * e) * 0.16; m.quaternion.slerpQuaternions(q0, q1, e); m.scale.setScalar(lerp(0.2, 1, Math.min(1, k * 5))); }, (x) => x);
      m.position.copy(to); this.sound.rustle(0.5); this.flowers.push(m); const f = (this.got('flowers') || []).slice(-13); f.push(Date.now()); this.left('flowers', f); this.did('flower'); this.say(n ? `獻上第${cn(n + 1)}枝白菊。` : '獻上一枝白菊。'); await this.wait(0.9); await this.go('hall', 2.0);
    });
  }

  // ---- 奉茶
  fill(c, k) { const r = lerp(0.0155, 0.0256, k); c.d.visible = k > 0.01; c.d.position.y = lerp(0.0125, 0.0335, k); c.d.scale.setScalar(r); c.level = k; }
  teaRite() {
    return this.rite(async () => {
      await this.go('table', 1.7); const again = this.tea[0].level > 0; for (const c of this.tea) { this.sound.pour(); await this.tween(1.05, (k) => this.fill(c, again ? 1 - Math.sin(Math.PI * k) * 0.8 : k)); this.tween(1.6, (k) => (c.s.material.uniforms.uA.value = k)); }
      this.teaT = Date.now(); this.left('tea', this.teaT); this.did('tea'); this.say(again ? '換上了熱茶。' : '熱茶已斟上。'); await this.wait(1.8); await this.go('hall', 2.0);
    });
  }

  // ---- 鳴磬、木魚
  bowl() { if (this.state !== 'hall') return; this.sound.start(); this.sound.bowl(1); this.stir = 1; this.kin.bowl(); }
  fish() { if (this.state !== 'hall') return; this.sound.start(); this.sound.fish(1, 0.97 + Math.random() * 0.05); this.stir = Math.max(this.stir, 0.18); }

  // ---- 化紙
  async toFire(level) { this.fires.visible = true; this.sound.fireOn(); this.fire = 0.12; await this.go('fire', 2.1); this.sound.ignite(1.6); this.fire = level; for (let i = 0; i < 16; i++) this.sparks.add(this.br, 0.18, 0.55, 1.6); }
  async leaveFire() { this.fire = 0.0; await this.go('hall', 2.3); this.wait(1.5).then(() => { if (!this.fire) this.fires.visible = false; }); }
  drop() {
    if (this.sheets.length > 9) return; const m = FX.burningPaper(0.115, 0.155, 6, 9), u = m.userData.u; u.map.value = this.jossTex; u.uBend.value = 0.6; const c = this.cam, a = new THREE.Vector3((Math.random() - 0.5) * 0.10, -0.42, -0.75); c.localToWorld(a); const b = this.br.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.13, 0.06, (Math.random() - 0.5) * 0.10)); this.inside.add(m); this.sound.rustle(0.55);
    this.sheets.push({ m, u, a, b, t: 0, s: Math.random() * 6 }); this.count = (this.count || 0) + 1;
  }
  papers(dt) {
    for (const p of [...this.sheets]) { p.t += dt; const k = clamp(p.t / 1.25), e = soft(k); p.m.position.lerpVectors(p.a, p.b, e); p.m.position.y += Math.sin(Math.PI * k) * 0.42; p.m.position.x += Math.sin(p.t * 5 + p.s) * 0.05 * (1 - k); p.m.rotation.set(-0.9 * e + Math.sin(p.t * 6 + p.s) * 0.45 * (1 - k), Math.sin(p.t * 3.3 + p.s) * 0.9 * (1 - k * 0.6), p.s * 0.3 + p.t * 0.6 * (1 - k));
      const b = clamp((p.t - 0.95) / 1.9); p.u.uB.value = -0.2 + b * 1.45; if (b > 0 && b < 0.9) { this.flare = 1; if (Math.random() < 0.5) this.sparks.add(p.m.position, 0.10, 0.62, 1.7); } if (b >= 1) { this.inside.remove(p.m); p.m.geometry.dispose(); p.m.material.dispose(); this.sheets.splice(this.sheets.indexOf(p), 1); } }
    if (this.fire && !this.letterUp) { const live = this.sheets.filter((p) => p.t > 1).length; this.fire = lerp(this.fire, 0.48 + Math.min(0.75, live * 0.20), Math.min(1, dt * 2.2)); }
  }
  paper() { return this.rite(async () => { this.count = 0; await this.toFire(0.5); body.classList.add('feeding'); this.say('點一下，添一張。', 5); this.drop(); this.feeding = true; await new Promise((ok) => (this.stopFeeding = ok)); this.feeding = false; body.classList.remove('feeding'); await this.wait(0.5); this.say(`化了${cn(this.count)}張。`); if (this.count) this.did('paper', this.count); await this.leaveFire(); }); }

  // ---- 焚信
  burn(text) {
    return this.rite(async () => {
      const L = await Sign.letter(text), W = 0.40, H = (W * 1088) / 768, m = FX.burningPaper(W, H, 22, 32), u = m.userData.u; u.map.value = L.map; this.letterUp = true; const c = this.cam, near = new THREE.Vector3(), q0 = new THREE.Quaternion(); this.inside.add(m); m.position.set(0, -9, 0); await this.go('hall', 0.6);
      const hold = { y: -1.1 }; this.held = { follow: () => { near.set(0, hold.y, -0.92); c.localToWorld(near); m.position.copy(near); m.quaternion.copy(c.quaternion); } }; this.sound.rustle(); this.tween(0.9, (k) => (FX.DIM.value = 1 - 0.92 * k)); await this.tween(1.1, (k) => (hold.y = lerp(-1.1, 0.02, k)), out3); await this.wait(1.0); await this.toFire(0.55); await this.wait(0.3);
      this.held = null; const a = m.position.clone(), b = this.br.clone().add(new THREE.Vector3(-0.015, H * 0.5 + 0.02, 0.05)); q0.copy(m.quaternion); const e = new THREE.Euler(-0.20, Math.atan2(this.poses().fire.p.x - this.br.x, this.poses().fire.p.z - this.br.z), 0.03, 'YXZ'), q1 = new THREE.Quaternion().setFromEuler(e); this.sound.rustle(0.7); this.tween(2.0, (k) => (FX.DIM.value = 0.08 + 0.92 * k));
      await this.tween(2.0, (k) => { m.position.lerpVectors(a, b, k); m.quaternion.slerpQuaternions(q0, q1, k); }, soft);
      this.rise.u.map.value = L.glyphs; this.rise.u.uSz.value = L.size * W * 1.25; const asp = H / W, step = Math.max(1, Math.ceil(L.at.length / 170)), todo = L.at.filter((_, i) => i % step === 0).map((g) => ({ ...g, f: FX.burnField(g.u, g.v, u.uS.value, asp) })).sort((x, y) => x.f - y.f); this.sound.ignite(1.4); this.fire = 0.95; const p0 = this.pose.t.clone(), r = this.poses().fire; let i = 0; const v = new THREE.Vector3(), T = clamp(6.0 + todo.length * 0.035, 6.0, 10.5);
      this.tween(T * 0.55 + 3, (k) => { this.pose.t.y = lerp(p0.y, p0.y + (innerWidth < innerHeight ? 0.52 : 0.40), k); this.pose.p.y = lerp(r.p.y, r.p.y - 0.10, k); }, soft, 'cam');
      await this.tween(T, (k) => {
        u.uB.value = lerp(-0.16, 1.16, k); m.position.y = b.y - 0.30 * k; while (i < todo.length && todo[i].f < u.uB.value + 0.05) { const g = todo[i++]; v.set((g.u - 0.5) * W, (g.v - 0.5) * H, 0.012); m.localToWorld(v); this.rise.add(v, [g.u - L.size * 0.62, g.v - L.sizeV * 0.62, L.size * 1.24, L.sizeV * 1.24]); }
        if (Math.random() < 0.55) { v.set((Math.random() - 0.5) * W, (clamp(u.uB.value + 0.02) - 0.5) * H, 0); m.localToWorld(v); this.sparks.add(v, 0.10, 0.50, 2.0); } this.fire = 0.95 + 0.28 * Math.sin(Math.PI * k);
      }, (x) => x);
      this.inside.remove(m); m.geometry.dispose(); m.material.dispose(); L.map.dispose(); this.fire = 0.45; await this.wait(2.4); this.fire = 0.2; this.say('信已寄出。'); await this.wait(1.4); this.letterUp = false; await this.leaveFire(); L.glyphs.dispose(); this.rise.u.map.value = BLACK; this.sound.bowl(0.45);
    });
  }

  // ---- what was here before
  restore() {
    const n = Date.now(); for (const { t, slot } of (this.got('incense') || []).slice(-3)) if (n - t < BURN * 2 && t <= n) { const j = this.makeSet(); j.g.position.copy(this.place(slot)); this.sets.push({ j, slot, t, left: 1 - (n - t) / BURN }); }
    const f = (this.got('flowers') || []).filter((t) => n - t < WEEK).slice(-14); this.left('flowers', f); f.forEach((_, i) => { const m = this.flowerAt(i); m.position.copy(m.userData.to); this.inside.add(m); this.flowers.push(m); });
    const t = this.got('tea'); if (t && n - t < 864e5) { this.tea.forEach((c) => { this.fill(c, 1); c.s.material.uniforms.uA.value = clamp(1 - (n - t) / 9e5); }); }
  }

  // ---- what relatives have offered: their incense in the same burner, their flowers on the same altar
  offered(now) {
    if (!this.kin?.room || !this.E) return; const n = Date.now(); for (const p of this.kin.pages()) {
      if (p.me) continue; for (const t of p.i) { const k = p.id + 'i' + t, ms = t * 1000; if (this.laid.has(k) || n - ms > BURN) continue; this.laid.add(k); this.stand(ms, now); }
      for (const t of p.w) { const k = p.id + 'w' + t; if (this.laid.has(k) || n - t * 1000 > WEEK) continue; this.laid.add(k); if (this.flowers.length < 14) this.lay(now); }
      const T = p.t * 1000; if (T > (this.teaT || 0) && n - T < 864e5) { this.teaT = T; this.tea.forEach((c, i) => { const s = c.s.material.uniforms.uA; if (now) this.wait(1.2 + i * 0.4).then(() => this.tween(1.4, (k) => { this.fill(c, k); s.value = k; })); else { this.fill(c, 1); s.value = clamp(1 - (n - T) / 9e5); } }); }
    }
  }
  async stand(t, now) { const j = this.makeSet(1), slot = this.nextSlot([3, 4, 5, 6, 1, 2, 0]), to = this.place(slot); j.g.position.copy(to); j.set(1, 0); this.sets.push({ j, slot, t, left: 1 - (Date.now() - t) / BURN, kin: true }); if (!now) return; j.g.visible = false; await this.wait(2.2); j.g.visible = true; this.sound.plant(); this.stir = Math.max(this.stir, 0.3); await this.tween(1.0, (k) => { j.g.position.y = to.y + 0.10 * (1 - k); j.g.scale.setScalar(0.7 + 0.3 * k); }, out3); this.sound.bowl(0.28); }
  async lay(now) { const m = this.flowerAt(this.flowers.length), to = m.userData.to; m.position.copy(to); this.flowers.push(m); this.inside.add(m); if (!now) return; m.visible = false; await this.wait(1.3); m.visible = true; this.sound.rustle(0.4); await this.tween(1.1, (k) => { m.position.y = to.y + 0.12 * (1 - k); m.scale.setScalar(0.5 + 0.5 * k); }, out3); }
  // paper burned by somebody else: the brazier flares for a while
  async flareUp(n = 1) { if (this.fire) return; this.fires.visible = true; this.sound.fireOn(); this.fire = 0.5; for (let i = 0; i < Math.min(24, 6 + n); i++) this.wait(i * 0.22).then(() => { for (let k = 0; k < 3; k++) this.sparks.add(this.br, 0.16, 0.5, 1.6); }); await this.wait(Math.min(9, 4 + n * 0.3)); if (this.where === 'fire' || this.busy) return; this.fire = 0; this.wait(1.6).then(() => { if (!this.fire) this.fires.visible = false; }); }

  // ---- hands
  act(n) { ({ incense: () => this.incense(), flower: () => this.flower(), tea: () => this.teaRite(), paper: () => this.paper(), letter: () => !this.busy && this.state === 'hall' && this.open('letter'), bowl: () => this.bowl(), fish: () => this.fish(), tablet: () => this.near('tablet'), photo: () => (this.photo || this.name || this.guest ? this.near('photo') : this.edit()) })[n]?.(); }
  edit() { if (this.busy || this.state !== 'hall') return; this.sound.start(); this.arrange?.('face'); }
  near(n) { if (this.busy || this.state !== 'hall') return; this.hush(); this.go(this.where === n ? 'hall' : n, 1.6); }
  bind() {
    const cv = $('#c'); $('#gate').addEventListener('click', () => this.enter()); for (const b of document.querySelectorAll('[data-act]')) b.addEventListener('click', () => { this.sound.start(); this.act(b.dataset.act); });
    $('#slip').addEventListener('click', () => this.edit()); $('#done').addEventListener('click', () => this.stopFeeding?.()); const mute = $('#mute'), show = () => { mute.setAttribute('aria-pressed', String(!this.sound.on)); mute.setAttribute('aria-label', this.sound.on ? '關閉聲音' : '開啟聲音'); }; show(); mute.addEventListener('click', () => { this.sound.start(); this.sound.set(!this.sound.on); store.put('mute', !this.sound.on); this.sound.music(this.sound.on && this.state === 'hall'); show(); });
    const pts = new Map(); let sx, sy, moved, pinch = 0; cv.addEventListener('pointerdown', (e) => { cv.setPointerCapture(e.pointerId); pts.set(e.pointerId, e); sx = e.clientX; sy = e.clientY; moved = 0; this.dragging = true; });
    cv.addEventListener('pointermove', (e) => { const o = pts.get(e.pointerId); if (!o || this.state !== 'hall') return; const L = this.look; if (pts.size === 2) { pts.set(e.pointerId, e); const [a, b] = [...pts.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (pinch) L.tz = clamp(L.tz + ((d - pinch) / innerHeight) * 1.1, -0.12, 0.42); pinch = d; moved = 99; return; } const dx = e.clientX - o.clientX, dy = e.clientY - o.clientY; moved = Math.max(moved, Math.hypot(e.clientX - sx, e.clientY - sy)); if (!this.busy) { const k = this.where === 'hall' ? 1 : 0.6; L.ty = clamp(L.ty - (dx / innerHeight) * 0.9, -0.42 * k, 0.42 * k); L.tp = clamp(L.tp - (dy / innerHeight) * 0.55, -0.16, 0.13); } pts.set(e.pointerId, e); });
    const up = (e) => { if (!pts.delete(e.pointerId)) return; pinch = 0; this.dragging = pts.size > 0; if (e.type === 'pointerup' && moved < 9) this.tap(e.clientX, e.clientY); }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('wheel', (e) => { if (this.state === 'hall') { e.preventDefault(); this.look.tz = clamp(this.look.tz - e.deltaY * 0.0006, -0.12, 0.42); } }, { passive: false });
    document.addEventListener('visibilitychange', () => { const c = this.sound.ctx; if (c) document.hidden ? c.suspend() : c.resume(); if (!document.hidden) { this.clock = performance.now(); this.words(); } }); setInterval(() => this.words(), 6e4);
    const vv = window.visualViewport, root = document.documentElement; if (vv) { const kb = () => { const k = Math.max(0, innerHeight - vv.height - vv.offsetTop); root.style.setProperty('--kb', (k > 60 ? k : 0) + 'px'); root.style.setProperty('--vh', vv.height + 'px'); }; kb(); vv.addEventListener('resize', kb); vv.addEventListener('scroll', kb); }
    addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (this.sheet) this.close(); else if (this.feeding) this.stopFeeding(); else if (this.where && this.where !== 'hall' && !this.busy) this.go('hall', 1.4); } }); addEventListener('hashchange', () => location.reload());
  }
  tap(x, y) {
    if (this.sheet) return this.close(); if (this.feeding) return this.drop(); if (this.busy || this.state !== 'hall') return; const r = new THREE.Raycaster(); r.setFromCamera(new THREE.Vector2((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2), this.cam); const h = r.intersectObjects(this.hits, false)[0], one = this.people.hit(r.ray);
    if (this.where !== 'hall') return this.go('hall', 1.5); if (one) return this.about(one); if (h) this.act(h.object.name);
  }
  open(n) { if (this.sheet) this.close(true); this.sheet = n; body.classList.add('sheeted'); const s = $('#' + n); s.hidden = false; void s.offsetWidth; s.classList.add('up'); const wide = innerWidth >= 760; this.tshift = wide ? 0 : n === 'arrange' ? 0.325 : n === 'kin' ? (this.family ? 0.50 : 0.36) : 0.20; this.tside = wide ? 234 / innerWidth : 0; this.tag(); }
  // while the hall is being laid out, look at the part being worked on
  aim(n) { if (this.sheet !== 'arrange') return; const to = n === 'face' ? 'face' : innerWidth >= 760 ? 'hall' : 'lay'; if (this.where !== to) this.go(to, 1.0); }
  close(quiet) { const n = this.sheet; if (!n) return; this.sheet = null; const s = $('#' + n); s.classList.remove('up'); setTimeout(() => { if (this.sheet !== n) s.hidden = true; }, 420); if (!quiet) { body.classList.remove('sheeted'); this.tshift = this.tside = 0; document.activeElement?.blur?.(); if (this.where !== 'hall' && this.state === 'hall') this.go('hall', 1.2); this.tag(); this.onclose?.(n); } }
}
const app = new App(); window.linton = app; app.boot().catch((e) => { console.error(e); body.classList.add('flat'); $('#hint').textContent = '畫面沒有載入成功，請重新整理一次。'; });
