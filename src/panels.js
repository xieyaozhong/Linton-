// Two sheets of paper: a letter to burn, and the page where the hall is laid out.
import { DEFAULT, RELATIONS, PLAQUES, COUPLETS, NOTICES, tabletFor, gateFor, splitName, units, isLao, cn } from './content.js';
import { store, clean, wording } from './store.js';
import { load, develop, place } from './photo.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (t, a = {}, ...k) => { const e = document.createElement(t); for (const [n, v] of Object.entries(a)) n === 'text' ? (e.textContent = v) : n.startsWith('on') ? e.addEventListener(n.slice(2), v) : v != null && e.setAttribute(n, v); e.append(...k); return e; };

export function setupPanels(app) {
  // ---- letter
  const L = $('#letter'), ta = $('#words'), send = $('#send');
  const sync = () => { send.disabled = !ta.value.trim(); }; ta.addEventListener('input', sync); sync();
  send.addEventListener('click', () => { const t = ta.value.trim(); if (!t) return; app.sound.start(); app.close(); ta.value = ''; sync(); app.burn(t); });
  for (const b of $$('[data-close]')) b.addEventListener('click', () => app.close());

  // ---- layout
  const A = $('#arrange'), f = (n) => $(`[name="${n}"]`, A), later = {};
  const soon = (k, fn, ms = 260) => { clearTimeout(later[k]); later[k] = setTimeout(fn, ms); };
  const keep = () => { if (!app.guest) store.put('hall', app.hall); };
  const paint = (...parts) => { keep(); for (const p of parts) soon(p, () => app.dress(p).then(() => app.words())); };
  const chips = (box, list, label, pick) => { box.replaceChildren(...list.map((v, i) => el('button', { type: 'button', class: 'chip', 'data-v': String(v?.id ?? i), text: label(v), onclick: () => pick(v, i) }))); };
  const mark = (box, v) => { for (const b of $$('.chip', box)) b.setAttribute('aria-pressed', String(b.dataset.v === String(v))); };
  const rel = $('#rel'), pq = $('#plaques'), cp = $('#couplets'), nt = $('#notices'), who = f('who'), tell = (t) => { $('#picnote').textContent = t; };
  const NOTE = '選好的照片會自動轉成黑白照，存在這支裝置裡。請親友來時，再選要不要讓他們看到。', MOVE = '已轉成黑白照。拖曳照片對準臉，滑桿可以放大。';

  const count = () => { const n = units(app.hall.tablet).length; $('#count').textContent = `依習俗，牌位字數要落在「老」字（七、十二、十七）。現在${cn(n)}字${isLao(app.hall.tablet) ? '，剛好。' : '。'}`; };
  const show = () => {
    const h = app.hall, pic = !!app.photo; for (const k of ['tablet', 'born', 'died', 'gate', 'plaque', 'up', 'down']) if (document.activeElement !== f(k)) f(k).value = h[k]; if (document.activeElement !== who) who.value = h.xing + h.ming;
    mark(rel, h.rel); mark(pq, PLAQUES.indexOf(h.plaque)); mark(cp, COUPLETS.findIndex((c) => c[0] === h.up && c[1] === h.down)); mark(nt, NOTICES.indexOf(h.notice)); count();
    $('#guest').hidden = !app.guest; $('#nopic').hidden = !pic; $('#pic').textContent = pic ? '換一張照片' : '選一張照片'; $('#zoom').hidden = !pic; f('zoom').value = String(app.photo?.z || 1); $('#shot').classList.toggle('has', pic);
  };

  // the name: one field, split into surname and given name; signs that were still automatic follow along
  const rename = (name, r = app.hall.rel, force = false) => {
    const h = app.hall, autoT = force || h.tablet === tabletFor(h.rel, h.xing, h.ming), autoG = force || h.gate === gateFor(h.rel, h.xing, h.ming); h.rel = r; const [x, m] = splitName(name, r), c = clean({ ...h, xing: x, ming: m }); h.xing = c.xing; h.ming = c.ming;
    if (autoT) h.tablet = clean({ ...h, tablet: tabletFor(r, h.xing, h.ming) }).tablet; if (autoG) h.gate = clean({ ...h, gate: gateFor(r, h.xing, h.ming) }).gate; h.lantern = r === 'zuxian' && h.xing ? h.xing : '奠';
  };
  const takeName = () => { rename(who.value); show(); paint('name', 'tablet', 'plaque', 'lantern'); };
  who.addEventListener('input', (e) => { if (!e.isComposing) takeName(); }); who.addEventListener('compositionend', takeName); who.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) who.blur(); });
  chips(rel, RELATIONS, (r) => r.name, (r) => { const h = app.hall; rename(h.xing + h.ming, r.id, true); h.plaque = r.plaque; [h.up, h.down] = COUPLETS[r.couplet]; h.notice = r.notice; show(); paint('name', 'tablet', 'plaque', 'couplet', 'notice', 'lantern'); });
  chips(pq, PLAQUES, (p) => p, (p) => { app.hall.plaque = p; show(); paint('plaque'); });
  chips(cp, COUPLETS, (c) => c[0] + '　' + c[1], (c) => { [app.hall.up, app.hall.down] = c; show(); paint('couplet'); });
  chips(nt, NOTICES, (n) => n || '不貼', (n) => { app.hall.notice = n; show(); paint('notice'); });
  const typed = { tablet: ['tablet'], born: ['tablet', 'name'], died: ['tablet', 'name'], gate: ['plaque'], plaque: ['plaque'], up: ['couplet'], down: ['couplet'] };
  const take = (k, parts) => { app.hall[k] = clean({ ...app.hall, [k]: f(k).value })[k]; show(); paint(...parts); };
  for (const [k, parts] of Object.entries(typed)) { f(k).addEventListener('input', (e) => { if (!e.isComposing) take(k, parts); }); f(k).addEventListener('compositionend', () => take(k, parts)); }

  // ---- the photo: developed here, kept here
  const file = $('#file'), shot = $('#shot'), pen = shot.getContext('2d'); let img = null, imgSrc = null;
  const save = () => { if (!app.guest && !store.put('photo', app.photo)) tell('照片放上去了，但這支裝置的空間不夠，下次打開不會留著。'); };
  const preview = async () => {
    const src = app.photo?.src; if (src !== imgSrc) { imgSrc = src; try { img = src ? await load(src) : null; } catch { img = null; } if (src !== app.photo?.src) return; }
    const W = shot.width, H = shot.height; pen.imageSmoothingQuality = 'high'; if (!img) { pen.fillStyle = '#e4d8bc'; pen.fillRect(0, 0, W, H); pen.fillStyle = 'rgba(60,44,30,.20)'; pen.beginPath(); pen.ellipse(W / 2, H * 0.40, W * 0.185, H * 0.165, 0, 0, 7); pen.fill(); pen.beginPath(); pen.ellipse(W / 2, H * 0.99, W * 0.40, H * 0.36, 0, Math.PI, 0); pen.fill(); return; }
    const s = place(img, app.photo); pen.drawImage(img, s.x, s.y, s.w, s.h, 0, 0, W, H);
  };
  const live = () => { preview(); soon('photo', () => app.dress('photo'), 70); soon('keep', save, 400); };
  const move = (x, y, z) => { const p = app.photo; if (!p || !img) return; const s0 = place(img, p); p.x = (s0.x + s0.w / 2) / img.width; p.y = (s0.y + s0.h / 2) / img.height; if (z) p.z = Math.min(5, Math.max(1, z)); p.x -= x / img.width; p.y -= y / img.height; const s = place(img, p); p.x = (s.x + s.w / 2) / img.width; p.y = (s.y + s.h / 2) / img.height; f('zoom').value = String(p.z || 1); live(); };
  $('#pic').addEventListener('click', () => file.click());
  file.addEventListener('change', async () => {
    const x = file.files[0]; file.value = ''; if (!x) return; tell('正在轉成黑白照。'); A.setAttribute('aria-busy', 'true');
    try { app.photo = await develop(x); save(); show(); await preview(); await app.dress('photo'); app.words(); tell(MOVE); fresh = true; } catch { tell('這張照片打不開，請換成 JPG 或 PNG 再試。'); } finally { A.removeAttribute('aria-busy'); }
  });
  $('#nopic').addEventListener('click', () => { app.photo = null; if (!app.guest) store.put('photo', null); show(); tell(NOTE); preview(); paint('photo'); });
  f('zoom').addEventListener('input', () => move(0, 0, Number(f('zoom').value)));
  const pts = new Map(); let gap = 0; const css = () => { const s = place(img, app.photo); return s.w / shot.getBoundingClientRect().width; };
  shot.addEventListener('pointerdown', (e) => { shot.setPointerCapture(e.pointerId); pts.set(e.pointerId, e); gap = 0; });
  shot.addEventListener('pointermove', (e) => { const o = pts.get(e.pointerId); if (!o || !app.photo || !img) return; const dx = e.clientX - o.clientX, dy = e.clientY - o.clientY; pts.set(e.pointerId, e); if (pts.size > 1) { const [a, b] = [...pts.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY), k = css(); move((dx / pts.size) * k, (dy / pts.size) * k, gap ? (app.photo.z || 1) * (d / gap) : 0); gap = d; } else { const k = css(); move(dx * k, dy * k); } });
  const off = (e) => { pts.delete(e.pointerId); gap = 0; }; shot.addEventListener('click', () => { if (!app.photo) file.click(); }); shot.addEventListener('pointerup', off); shot.addEventListener('pointercancel', off);
  shot.addEventListener('wheel', (e) => { if (!app.photo) return; e.preventDefault(); move(0, 0, (app.photo.z || 1) * Math.exp(-e.deltaY * 0.0015)); }, { passive: false });
  shot.addEventListener('keydown', (e) => { const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (!app.photo) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); file.click(); } return; } if (k && img) { e.preventDefault(); const u = css() * 8; move(k[0] * u, k[1] * u); } });

  // starting over takes two taps when something would be lost; a visitor simply gets the hall back as it was shared
  const R = $('#reset'), rn = $('#resetnote'); let sure = 0; const calm = () => { clearTimeout(sure); sure = 0; R.textContent = '恢復原樣'; rn.textContent = ''; };
  R.addEventListener('click', () => {
    if (app.guest) { app.hall = { ...app.given.hall, room: app.hall.room, own: app.hall.own }; app.photo = app.given.photo; } else {
      if (!sure && (wording(app.hall) || app.photo)) { R.textContent = '確定恢復原樣'; rn.textContent = store.get('shared') ? '這支裝置會換回空的靈堂。親友看到的不變，打開你傳給他們的連結就能回來。' : '名字、照片和題字都會清掉。'; sure = setTimeout(calm, 8000); rn.scrollIntoView({ block: 'nearest' }); return; }
      calm(); app.hall = { ...DEFAULT }; app.photo = null; app.part(); store.put('photo', null);
    }
    keep(); show(); tell(NOTE); preview(); paint('plaque', 'couplet', 'tablet', 'lantern', 'notice', 'photo', 'name');
  });
  $('#mine').addEventListener('click', () => { for (const k of ['incense', 'flowers', 'tea']) store.put(k, app.got(k)); app.claimed(); app.guest = false; app.at = ''; store.put('hall', app.hall); store.put('photo', app.photo); history.replaceState(null, '', location.pathname + location.search); store.put('shared', !!app.hall.room); show(); tell('已存成你的靈堂，之後打開網站就是這一座。'); });

  // ---- opening: from the frame it looks at the portrait, from 佈置 at the whole altar
  let fresh = false, before = '';
  app.arrange = (at) => { if (app.busy || app.state !== 'hall') return; tell(app.photo ? MOVE : NOTE); show(); preview(); before = app.name; fresh = false; $('.scroll', A).scrollTop = 0; app.open('arrange'); app.aim(at); };
  $('#open-arrange').addEventListener('click', () => { app.sound.start(); app.arrange('face'); });
  for (const t of ['focusin', 'pointerdown']) A.addEventListener(t, (e) => { const s = e.target.closest?.('fieldset'); if (s) app.aim(s.id === 'portrait' ? 'face' : 'lay'); });
  app.onclose = (n) => { if (n === 'arrange') { calm(); app.relaid(); } if (n !== 'arrange' || !(fresh || (app.name && app.name !== before))) return; app.stir = 0.7; app.sound.bowl(0.6); };
}
