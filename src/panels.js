// Two sheets of paper: a letter to burn, and the page where the hall is laid out.
import { DEFAULT, RELATIONS, PLAQUES, COUPLETS, NOTICES, tabletFor, gateFor, isLao, cn } from './content.js';
import { store, encode, clean } from './store.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (t, a = {}, ...k) => { const e = document.createElement(t); for (const [n, v] of Object.entries(a)) n === 'text' ? (e.textContent = v) : n.startsWith('on') ? e.addEventListener(n.slice(2), v) : v != null && e.setAttribute(n, v); e.append(...k); return e; };

function shrink(img, w, h, q, crop) {
  const c = document.createElement('canvas'), g = c.getContext('2d'); let W = img.width, H = img.height, x = 0, y = 0, k = Math.min(1, w / W, h / H);
  if (crop) { const r = Math.min(W / w, H / h); x = (W - w * r) / 2; y = Math.max(0, (H - h * r) * 0.32); W = w * r; H = h * r; c.width = w; c.height = h; } else { c.width = Math.round(W * k); c.height = Math.round(H * k); }
  g.imageSmoothingQuality = 'high'; g.drawImage(img, x, y, W, H, 0, 0, c.width, c.height); const web = c.toDataURL('image/webp', q); return web.startsWith('data:image/webp') ? web : c.toDataURL('image/jpeg', q);
}
const loadImg = (src) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

export function setupPanels(app) {
  // ---- letter
  const L = $('#letter'), ta = $('#words'), send = $('#send');
  const sync = () => { send.disabled = !ta.value.trim(); }; ta.addEventListener('input', sync); sync();
  send.addEventListener('click', () => { const t = ta.value.trim(); if (!t) return; app.sound.start(); app.close(); ta.value = ''; sync(); app.burn(t); });
  for (const b of $$('[data-close]')) b.addEventListener('click', () => app.close());

  // ---- layout
  const A = $('#arrange'), f = (n) => $(`[name="${n}"]`, A), later = {};
  const soon = (k, fn, ms = 260) => { clearTimeout(later[k]); later[k] = setTimeout(fn, ms); };
  let auto = true;
  const keep = () => { if (!app.guest) store.put('hall', app.hall); };
  const paint = (...parts) => { keep(); for (const p of parts) soon(p, () => app.dress(p).then(() => app.words())); };
  const chips = (box, list, label, pick) => { box.replaceChildren(...list.map((v, i) => el('button', { type: 'button', class: 'chip', 'data-v': String(v?.id ?? i), text: label(v), onclick: () => pick(v, i) }))); };
  const mark = (box, v) => { for (const b of $$('.chip', box)) b.setAttribute('aria-pressed', String(b.dataset.v === String(v))); };
  const rel = $('#rel'), pq = $('#plaques'), cp = $('#couplets'), nt = $('#notices');

  const count = () => { const n = [...app.hall.tablet].length, ok = isLao(app.hall.tablet); $('#count').textContent = `依習俗，牌位字數要落在「老」字（七、十二、十七）。現在${cn(n)}字${ok ? '，剛好。' : '。'}`; };
  const show = () => {
    const h = app.hall; for (const k of ['xing', 'ming', 'tablet', 'born', 'died', 'gate', 'plaque', 'up', 'down']) if (document.activeElement !== f(k)) f(k).value = h[k];
    mark(rel, h.rel); mark(pq, PLAQUES.indexOf(h.plaque)); mark(cp, COUPLETS.findIndex((c) => c[0] === h.up && c[1] === h.down)); mark(nt, NOTICES.indexOf(h.notice)); count();
    $('#guest').hidden = !app.guest; $('#nopic').hidden = !app.photo; $('#pic').textContent = app.photo ? '換一張照片' : '選一張照片'; f('mono').checked = app.photo?.mono ?? true; f('mono').closest('label').hidden = !app.photo; f('withpic').closest('label').hidden = !app.photo;
  };
  const compose = () => { const h = app.hall; h.tablet = tabletFor(h.rel, h.xing, h.ming); h.gate = gateFor(h.rel, h.xing, h.ming); h.lantern = h.rel === 'zuxian' && h.xing ? h.xing : '奠'; };
  chips(rel, RELATIONS, (r) => r.name, (r) => { const h = app.hall; h.rel = r.id; h.plaque = r.plaque; [h.up, h.down] = COUPLETS[r.couplet]; h.notice = r.notice; auto = true; compose(); show(); paint('tablet', 'plaque', 'couplet', 'notice', 'lantern'); });
  chips(pq, PLAQUES, (p) => p, (p) => { app.hall.plaque = p; show(); paint('plaque'); });
  chips(cp, COUPLETS, (c) => c[0] + '　' + c[1], (c) => { [app.hall.up, app.hall.down] = c; show(); paint('couplet'); });
  chips(nt, NOTICES, (n) => n || '不貼', (n) => { app.hall.notice = n; show(); paint('notice'); });
  const typed = { xing: ['tablet', 'plaque', 'lantern'], ming: ['tablet', 'plaque'], tablet: ['tablet'], born: ['tablet'], died: ['tablet'], gate: ['plaque'], plaque: ['plaque'], up: ['couplet'], down: ['couplet'] };
  for (const [k, parts] of Object.entries(typed)) f(k).addEventListener('input', (e) => { if (e.isComposing) return; take(k, parts); });
  for (const k of Object.keys(typed)) f(k).addEventListener('compositionend', () => take(k, typed[k]));
  const take = (k, parts) => { const v = clean({ ...app.hall, [k]: f(k).value })[k]; app.hall[k] = v; if (k === 'tablet') auto = false; if ((k === 'xing' || k === 'ming') && auto) compose(); show(); paint(...parts); };

  // photo: stays on this device
  const file = $('#file'); $('#pic').addEventListener('click', () => file.click());
  file.addEventListener('change', async () => { const x = file.files[0]; file.value = ''; if (!x) return; const url = URL.createObjectURL(x); try { const img = await loadImg(url); app.photo = { src: shrink(img, 900, 1200, 0.86), mono: f('mono').checked }; if (!app.guest && !store.put('photo', app.photo)) note('照片太大，這次看得到，但下次打開不會留著。'); show(); paint('photo'); } catch { note('這張照片打不開，換一張試試。'); } finally { URL.revokeObjectURL(url); } });
  $('#nopic').addEventListener('click', () => { app.photo = null; if (!app.guest) store.put('photo', null); show(); paint('photo'); });
  f('mono').addEventListener('change', () => { if (app.photo) { app.photo.mono = f('mono').checked; if (!app.guest) store.put('photo', app.photo); paint('photo'); } });

  const note = (t) => { const n = $('#told'); n.textContent = t; };
  const link = async () => { let pic = null; if (app.photo && f('withpic').checked) { const i = await loadImg(app.photo.src); let p = shrink(i, 150, 200, 0.5, true); if (app.photo.mono) { const c = document.createElement('canvas'), g = c.getContext('2d'), m = await loadImg(p); c.width = 150; c.height = 200; g.drawImage(m, 0, 0); const d = g.getImageData(0, 0, 150, 200), a = d.data; for (let j = 0; j < a.length; j += 4) a[j] = a[j + 1] = a[j + 2] = a[j] * 0.3 + a[j + 1] * 0.59 + a[j + 2] * 0.11; g.putImageData(d, 0, 0); const w = c.toDataURL('image/webp', 0.45); p = w.startsWith('data:image/webp') ? w : c.toDataURL('image/jpeg', 0.45); } pic = p; } return location.origin + location.pathname + '#t=' + (await encode(app.hall, pic)); };
  $('#copy').addEventListener('click', async () => { const u = await link(); try { await navigator.clipboard.writeText(u); note(`連結已複製，${u.length > 2000 ? `因為附了照片，有${u.length}個字，` : ''}貼給親友就能進來。`); } catch { const i = $('#url'); i.hidden = false; i.value = u; i.focus(); i.select(); note('請長按上面這串連結來複製。'); } });
  const sh = $('#share'); if (!navigator.share) sh.hidden = true; sh.addEventListener('click', async () => { const u = await link(); try { await navigator.share({ title: document.title, url: u }); } catch { /* closed without sharing */ } });
  $('#reset').addEventListener('click', () => { app.hall = { ...DEFAULT }; app.photo = null; auto = true; keep(); if (!app.guest) store.put('photo', null); show(); note(''); paint('plaque', 'couplet', 'tablet', 'lantern', 'notice', 'photo'); });
  $('#mine').addEventListener('click', () => { for (const k of ['incense', 'flowers', 'tea']) store.put(k, app.got(k)); app.guest = false; app.at = ''; store.put('hall', app.hall); store.put('photo', app.photo); history.replaceState(null, '', location.pathname + location.search); show(); note('已存成你的靈堂，之後打開網站就是這一座。'); });
  $('#open-arrange').addEventListener('click', () => { app.sound.start(); if (app.busy || app.state !== 'hall') return; note(''); auto = app.hall.tablet === tabletFor(app.hall.rel, app.hall.xing, app.hall.ming) || app.hall.tablet === DEFAULT.tablet; show(); app.open('arrange'); });
}
