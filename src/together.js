// Being here together: signing at the door, who is in the hall, who has come, and passing the hall on to others.
import { Kin, LOOKS, NAME, cleanName, newRoom, oldRoom, able, now } from './kin.js';
import { store, encode, wording, brief, full, picture, clean } from './store.js';
import { pocket } from './photo.js';
import { cn } from './content.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const el = (t, a = {}, ...k) => { const e = document.createElement(t); for (const [n, v] of Object.entries(a)) n === 'text' ? (e.textContent = v) : n.startsWith('on') ? e.addEventListener(n.slice(2), v) : v != null && e.setAttribute(n, v); e.append(...k); return e; };
const LOOK = { ji: '盤髮', zan: '束髮', chang: '長髮', lao: '白髮', tong: '孩子' }, many = (n) => (n === 2 ? '兩' : cn(n));
// a likely figure for the way someone signs, until they choose one themselves
const guess = (n) => (/[嬤婆奶爺]|阿公|外公|祖/.test(n) ? 'lao' : /丈|父/.test(n) ? 'zan' : /寶|孫|弟弟|妹妹|小朋友/.test(n) ? 'tong' : /[姑姨嬸妗嫂媽母妻]|太太|媳/.test(n) ? 'ji' : /[姊姐妹]|女兒/.test(n) ? 'chang' : /[伯叔舅爸父兄哥弟夫公]|兒子|先生|女婿/.test(n) ? 'zan' : '');
const who = (p) => p.n || '一位親友', both = (L) => (L.length < 4 ? L.map(who).join('、') : `${L.slice(0, 2).map(who).join('、')}等${many(L.length)}位`);
const clock = (t) => new Date(t * 1000).toLocaleTimeString('zh-TW', { hour: '2-digit', minute: '2-digit', hour12: false });
const when = (t) => { const d = new Date(t * 1000), a = new Date(); a.setHours(0, 0, 0, 0); const k = Math.ceil((a - d) / 864e5); return k <= 0 ? `今天 ${clock(t)}` : k === 1 ? `昨天 ${clock(t)}` : k === 2 ? `前天 ${clock(t)}` : `${d.getFullYear() === a.getFullYear() ? '' : `${d.getFullYear()}年`}${d.getMonth() + 1}月${d.getDate()}日`; };
const deeds = (p, from) => [p.i.some((t) => t >= from) && '上香', p.w.some((t) => t >= from) && '獻花', p.t >= from && '奉茶', p.p?.[0] >= from && '化紙'].filter(Boolean).join('、');

export function setupTogether(app) {
  const K = $('#kin'), S = $('#sign'), top = $('#open-kin');
  // ---- what others do is told one line at a time, never over a rite
  const lines = []; let talking = 0;
  const talk = () => { if (talking) return; while (lines.length && Date.now() - lines[0].t > 25e3) lines.shift(); if (!lines.length) return; if (app.state !== 'hall' || app.busy || app.sheet || app.where !== 'hall') { talking = setTimeout(() => { talking = 0; talk(); }, 700); return; } app.say(lines.shift().s, 3.2); talking = setTimeout(() => { talking = 0; talk(); }, 3700); };
  const tell = (s) => { lines.push({ s, t: Date.now() }); if (lines.length > 5) lines.shift(); talk(); };

  const gone = new Map(), inside = () => app.state === 'hall' || app.state === 'entering';
  const kin = (app.kin = new Kin({
    come(p, quiet) { const again = Date.now() - (gone.get(p.id) || 0) < 180e3; if (inside()) { app.people?.add(p, quiet || again); if (!quiet && !again) { tell(`${who(p)}來了。`); app.sound.rustle(0.5); } } else if (app.ready) app.people.load().catch(() => {}); show(); },
    go(p, quiet) { gone.set(p.id, Date.now()); app.people?.remove(p.id, quiet); show(); },             // leaving is not announced
    was(p) { app.people?.dressed(p); show(); },
    act(p, what, n) { app.offered(true); app.people?.bow(p.id, what === 'incense' ? 3 : 1); if (what === 'paper') app.flareUp(n); tell(`${who(p)}${{ incense: '上了一炷香', flower: '獻了一枝白菊', tea: '奉了茶', paper: `化了${cn(Math.min(n, 99))}張紙錢` }[what]}。`); },
    bowl(p) { if (!inside()) return; app.sound.bowl(0.5); app.stir = Math.max(app.stir, 0.8); app.people?.bow(p.id, 1, 0.35); },
    pages() { if (app.ready) app.offered(); show(); },
    line() { wire(); },
    // the owner has changed something: the hall in front of us changes with it
    hall(o) { if (!app.guest) return; const p = picture(o.i), h = clean({ ...full(o.h), room: app.hall.room, own: app.hall.own }), same = wording(h) === wording(app.hall); app.hall = h; if (p || app.sent) { app.photo = p; app.sent = !!p; } app.given = { hall: { ...h }, photo: app.photo }; if (app.ready) app.dress(same ? 'photo' : undefined); else app.words(); },
  }));
  app.did = (what, n) => { if (!kin.inside) return; const t = now(), m = kin.mine; kin.write({ l: t, ...{ incense: { i: [...m.i, t] }, flower: { w: [...m.w, t] }, tea: { t }, paper: { p: [t, n] } }[what] }); };
  const mine = () => ({ i: (app.got('incense') || []).map((x) => x.t / 1000), w: (app.got('flowers') || []).map((t) => t / 1000), t: (app.got('tea') || 0) / 1000 });
  const join = () => kin.join(app.hall.room, app.hall.own, mine());

  // ---- lists
  const row = (p, here) => {
    const b = here ? kin.pages().find((x) => x.id === p.id) : p, from = here ? p.j - 90 : p.l - 6 * 3600, did = b ? deeds(b, from) : '', li = el('li', {}, el('i', { class: 'look ' + (p.f || 'ji'), 'aria-hidden': 'true' }), el('b', { text: p.me ? `${p.n || '你'}${p.n ? '（你）' : ''}` : who(p) }), el('span', { text: `${here ? `${clock(p.j)} 進堂` : when(p.l)}${did ? '　' + did : ''}` }));
    if (kin.host && !p.me) { const x = el('button', { type: 'button', class: 'plain', text: '移除', 'aria-label': `移除${who(p)}`, onclick: () => { if (x.dataset.sure) return kin.hide(p.id).then(show); x.dataset.sure = 1; x.textContent = '確定移除'; setTimeout(() => { delete x.dataset.sure; x.textContent = '移除'; }, 3500); } }); li.append(x); }
    return li;
  };
  const wire = () => { const e = $('#wire'); if (e) e.textContent = !kin.room ? '' : kin.live ? '稱呼、佈置和祭拜的紀錄會先加密再傳，拿到連結的人才看得懂。信的內容不會傳出去。' : navigator.onLine === false ? '現在沒有網路，連上後就會看到親友。' : '正在連線，連上後就會看到親友。'; };
  function show() {
    const here = [...kin.here.values()].sort((a, b) => a.j - b.j), n = here.length; $('#within').textContent = n && app.state === 'gate' ? `${both(here)}在堂內` : ''; app.words?.();
    top.textContent = n === 1 && [...who(here[0])].length < 5 && here[0].n ? `${here[0].n}在堂` : n ? `${many(n)}位親友在堂` : kin.room ? '親友' : '請親友來'; top.classList.toggle('lit', n > 0); if (app.sheet !== 'kin') return;
    const me = { id: kin.id, me: true, n: kin.me.n, f: kin.me.f, j: kin.since || now() }, past = kin.room ? kin.pages().filter((p) => !p.me && !kin.here.has(p.id) && p.l) : []; $('#present').replaceChildren(...(kin.inside ? [me, ...here] : here).map((p) => row(p, true))); $('#alone').hidden = n > 0; $('#alone').textContent = kin.room ? '現在只有你。親友推門進來，就會跪在你身旁。' : '把連結傳給親友。他們推門進來，就會跪在你身旁，上的香也插在同一個香爐裡。';
    $('#book').hidden = !past.length; $('#past').replaceChildren(...past.slice(0, 60).map((p) => row(p, false))); wire();
  }

  // ---- the name relatives see, and how one looks from behind
  const names = $$('[name="me"]'), looks = $$('.looks');
  const mark = () => { for (const i of names) if (document.activeElement !== i) i.value = kin.me.n || ''; for (const b of $$('.looks button')) b.setAttribute('aria-checked', String(b.dataset.f === kin.me.f)); };
  for (const box of looks) box.replaceChildren(...LOOKS.map((f) => el('button', { type: 'button', role: 'radio', class: 'look ' + f, 'data-f': f, 'aria-label': LOOK[f], onclick: () => { kin.me.p = 1; kin.name(kin.me.n, f); mark(); show(); } })));
  for (const i of names) { i.maxLength = NAME; const take = () => { kin.name(i.value, (!kin.me.p && guess(i.value)) || kin.me.f); mark(); show(); }; i.addEventListener('input', (e) => { if (!e.isComposing) take(); }); i.addEventListener('compositionend', take); i.addEventListener('blur', mark); }
  names.find((i) => K.contains(i)).addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) e.target.blur(); });

  // ---- signing before the doors open, once
  let past = false; const go = () => { past = true; app.close(); app.enter(); };
  app.signFirst = () => { if (past || !app.guest || !kin.room || kin.me.n) return false; mark(); app.sound.start(); app.open('sign'); return true; };
  $('#signed').addEventListener('click', () => { kin.name(names.find((i) => S.contains(i)).value, kin.me.f); go(); }); $('#nosign').addEventListener('click', go); names.find((i) => S.contains(i)).addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.isComposing) $('#signed').click(); });

  // ---- passing the hall on. The link is made ready beforehand, because phones only open their share sheet right after a tap
  const note = (t) => { $('#told').textContent = t; }, pic = $('[name="withpic"]'), share = $('#share'), copy = $('#copy'); let ready = null, turn = 0;
  const prepare = async () => { const k = ++turn, h = app.hall; ready = null; let room = h.room, own = h.own; if (able() && !room) room = newRoom(); if (room && !own && !app.guest) own = (await kin.ident(room)).slice(0, 16); const url = location.origin + location.pathname + '#t=' + (await encode({ ...h, room, own })); if (k === turn) ready = { url, room, own }; return { url, room, own }; };
  // the owner's page: the layout, and the photo when relatives may see it
  const hang = async () => { if (!kin.host || app.guest) return; const o = { h: brief(app.hall), i: app.photo && pic.checked ? (await pocket(app.photo)).replace(/^data:image\/(\w+);base64,/, '$1,') : '' }, s = JSON.stringify(o); let k = 5381; for (let i = 0; i < s.length; i++) k = ((k * 33) ^ s.charCodeAt(i)) >>> 0; if (store.get('sent') === app.hall.room + k && kin.slate) return; await kin.hang(o); store.put('sent', app.hall.room + k); };
  // from the first time the link goes out, this hall listens for relatives
  const openUp = async ({ room, own }) => { if (!room) return; Object.assign(app.hall, { room, own }); if (!app.guest) { store.put('hall', app.hall); store.put('shared', true); } await join(); kin.own = own || kin.own; hang(); if (app.state === 'hall') kin.enter(); show(); };
  if (!navigator.share) { share.hidden = true; copy.className = 'main'; }
  share.addEventListener('click', () => { const send = async (r) => { openUp(r); try { await navigator.share({ title: document.title, text: app.name ? `一起到${app.name}的靈堂祭拜` : '一起來祭拜', url: r.url }); } catch { /* closed without sharing */ } }; ready ? send(ready) : prepare().then(send); });
  copy.addEventListener('click', async () => { const r = ready || (await prepare()); openUp(r); try { await navigator.clipboard.writeText(r.url); note('連結已複製，貼給親友就能進來。'); } catch { const i = $('#url'); i.hidden = false; i.value = r.url; i.focus(); i.select(); note('請長按上面這串連結來複製。'); } });
  pic.checked = store.get('showpic') === true; pic.addEventListener('change', () => { store.put('showpic', pic.checked); hang(); });
  app.relaid = () => hang();
  app.together = () => { if (app.busy || app.state !== 'hall') return; note(''); $('#url').hidden = true; pic.closest('label').hidden = !app.photo || app.guest || (!!kin.room && !kin.host); mark(); app.open('kin'); $('.scroll', K).scrollTop = 0; if (app.where !== 'hall') app.go('hall', 1.0); prepare(); show(); };
  top.addEventListener('click', () => { app.sound.start(); app.together(); }); $('#to-kin').addEventListener('click', () => app.together());

  // ---- when to listen: as a visitor, or as the owner of a hall that has been passed on
  app.meet = async () => {
    if (!able()) return; const h = app.hall, w = wording(h); if (app.guest) { if (!h.room && w) h.room = await oldRoom(w); } else if (store.get('shared') == null) { if (w && !h.room) { h.room = await oldRoom(w); store.put('hall', h); store.put('shared', true); } else store.put('shared', !!h.room); }
    if (!h.room || (!app.guest && !store.get('shared'))) return show(); await join(); if (!app.guest && !h.own) { h.own = kin.own = kin.id.slice(0, 16); store.put('hall', h); } hang(); show();
  };
  // stepping in: relatives who are already kneeling should be there when the doors open
  app.stepIn = () => { for (const p of kin.here.values()) app.people.add(p, true); };
  app.arrive = () => { kin.enter(); app.offered(); show(); setTimeout(() => { const L = [...kin.here.values()]; if (L.length) tell(`${both(L)}也在堂內。`); }, 1500); };
  // starting over on this device: relatives keep the hall they have, and the next one is not passed on unasked
  app.part = () => { kin.leave(); pic.checked = false; for (const k of ['showpic', 'sent']) store.put(k, null); store.put('shared', false); show(); };
  // the owner takes the hall back from its link: relatives go on seeing the photo they already see
  app.claimed = () => { if (kin.host && app.sent) { pic.checked = true; store.put('showpic', true); } };
  app.about = (id) => { const p = kin.here.get(id), b = kin.pages().find((x) => x.id === id); if (!p) return; const d = b ? deeds(b, p.j - 90) : ''; app.say(`${who(p)}，${clock(p.j)} 進堂${d ? `，已${d}` : ''}。`, 3.6); };
  show();
}
