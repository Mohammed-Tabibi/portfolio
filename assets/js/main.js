'use strict';
{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const still = matchMedia('(prefers-reduced-motion: reduce)');

/* ── Champ de cubes isométriques ── */
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const ramp = rows => rows.map(r => r.split(' ').map(rgb));
const NIGHT = ramp(['#1C4430 #0D2818 #0A1B12', '#0A5F2A #04471C #04330F', '#058C42 #04471C #04330F', '#16DB65 #058C42 #04471C']);
const LIGHT = ramp(['#0D2818 #0A1B12 #020202', '#04471C #0D2818 #0A1B12', '#0A5F2A #04471C #04330F', '#058C42 #04471C #04330F']);
const shades = r => Array.from({ length: 49 }, (_, n) => {
  const v = n / 48 * (r.length - 1), i = Math.min(r.length - 2, v | 0), f = v - i;
  return r[i].map((c, k) => `rgb(${c.map((x, j) => Math.round(x + (r[i + 1][k][j] - x) * f))})`);
});
const night = shades(NIGHT), light = shades(LIGHT);
const hash = (a, b) => { const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); };

function fit(cv) {
  const d = Math.min(devicePixelRatio || 1, 2), w = cv.clientWidth, h = cv.clientHeight;
  cv.width = w * d; cv.height = h * d;
  const c = cv.getContext('2d'); c.setTransform(d, 0, 0, d, 0, 0);
  return { c, w, h };
}
function cube(c, x, y, a, depth, col) {
  const b = a / 2, face = (f, p) => { c.fillStyle = c.strokeStyle = f; c.beginPath(); c.moveTo(p[0], p[1]); for (let i = 2; i < 8; i += 2) c.lineTo(p[i], p[i + 1]); c.closePath(); c.fill(); c.stroke(); };
  c.lineWidth = .6;
  face(col[1], [x - a, y, x, y + b, x, y + b + depth, x - a, y + depth]);
  face(col[2], [x + a, y, x, y + b, x, y + b + depth, x + a, y + depth]);
  face(col[0], [x, y - b, x + a, y, x, y + b, x - a, y]);
}

/* Un champ écoute la souris de sa section : les cubes se soulèvent, un clic envoie une onde. */
function field(host, draw) {
  const st = { px: -1e4, py: -1e4, k: 0, rip: [], t: 0 };
  let on = false, raf = 0, want = 0;
  const at = e => { const r = host.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  host.addEventListener('pointermove', e => { [st.px, st.py] = at(e); want = 1; });
  host.addEventListener('pointerleave', () => { want = 0; });
  host.addEventListener('pointerdown', e => { const [x, y] = at(e); st.rip.push({ x, y, t: st.t }); });
  const frame = ms => {
    st.t = ms / 1000; st.k += (want - st.k) * .08; st.rip = st.rip.filter(r => st.t - r.t < 2.4);
    draw(st); raf = on && !still.matches ? requestAnimationFrame(frame) : 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  new IntersectionObserver(es => { on = es[0].isIntersecting; if (on) kick(); }).observe(host);
  still.addEventListener('change', kick);
  return () => { draw(st); kick(); };
}
function lift(st, x, y, i, j) {
  let v = .5 + .5 * Math.sin(x * .0075 + st.t * .7 + j * .35) * Math.cos(j * .5 - st.t * .4);
  v = v * .55 + hash(i, j) * .3;
  const d = (x - st.px) ** 2 + ((y - st.py) * 1.6) ** 2;
  v += st.k * .75 * Math.exp(-d / 16000);
  for (const r of st.rip) {
    const a = st.t - r.t, q = Math.hypot(x - r.x, (y - r.y) * 1.6) - a * 420;
    v += .8 * Math.exp(-q * q / 2600) * (1 - a / 2.4);
  }
  return Math.min(1, v);
}

/* Accueil : le portrait est posé entre deux rangées de cubes */
const hero = $('.hero'), me = $('#me');
let B, F, g;
const drawHero = st => {
  if (!g) return;
  const { a, cx, y0, pw, ph } = g, b = a / 2;
  B.c.clearRect(0, 0, B.w, B.h); F.c.clearRect(0, 0, F.w, F.h);
  const cell = (c, j, back) => {
    for (let i = -1; i * a * 2 < B.w + a * 2; i++) {
      const x = i * a * 2 + (j & 1 ? a : 0), y = y0 + j * b;
      let v = lift(st, x, y, i, j), up;
      if (back) {
        const e = 1 - Math.abs(x - cx) / (pw * (x < cx ? .8 : .95));
        if (e <= 0) continue;
        up = ph * .74 * Math.pow(e, .7) * (.45 + .55 * hash(i + 9, j)) + v * a * 1.1;
        v = Math.min(1, v * .75 + .22);
      } else up = v * a * Math.min(1.9, .95 + j * .2);
      cube(c, x, y - up, a, up + a * 2.5, night[Math.round(v * 48)]);
    }
  };
  for (let j = -7; j < 0; j++) cell(B.c, j, true);
  for (let j = 0; y0 + j * b - a * 2 < B.h; j++) cell(F.c, j, false);
};
const goHero = field(hero, drawHero);
function sizeHero() {
  B = fit($('#back')); F = fit($('#front'));
  const small = innerWidth <= 900, a = small ? 21 : Math.max(26, Math.min(40, B.w / 40));
  const top = small ? $('.intro').offsetHeight + 62 : Math.max(76, B.h * .13);
  const ph = small ? Math.min(B.w * 1.02, 470) : Math.min((B.h - top) * .93, B.w * .5), pw = ph * .75;
  const cx = small ? B.w / 2 : Math.min(B.w * .755, B.w - pw * .56);
  me.style.cssText = `right:auto;bottom:auto;height:auto;transform:none;width:${pw}px;left:${cx - pw / 2}px;top:${top - ph * .09}px`;
  g = { a, cx, pw, ph, y0: top - ph * .09 + ph * .87 };
  $('.intro').style.bottom = `${B.h - g.y0 + a * 1.5 + 12}px`;
  goHero();
}

/* Contact : la même matière ferme la page */
const contact = $('#contact'), end = $('#end');
let E;
const goEnd = field(contact, st => {
  if (!E) return;
  const { c, w, h } = E, a = w < 700 ? 21 : Math.min(40, w / 40), off = end.offsetTop;
  c.clearRect(0, 0, w, h);
  for (let j = 0; a * 2.2 + j * a / 2 - a * 2 < h; j++) for (let i = -1; i * a * 2 < w + a * 2; i++) {
    const x = i * a * 2 + (j & 1 ? a : 0), y = a * 2.4 + j * a / 2, v = lift(st, x, y + off, i, j);
    cube(c, x, y - v * a * 1.5, a, a * 4, light[Math.round(v * 48)]);
  }
});
const sizeEnd = () => { E = fit(end); goEnd(); };
new ResizeObserver(sizeHero).observe(hero);
new ResizeObserver(sizeEnd).observe(end);

/* ── Navigation ── */
const bar = $('.top'), menu = $('#menu');
const openMenu = v => { bar.classList.toggle('open', v); menu.setAttribute('aria-expanded', v); };
menu.onclick = () => openMenu(!bar.classList.contains('open'));
$('#nav').onclick = () => openMenu(false);
addEventListener('keydown', e => { if (e.key === 'Escape') openMenu(false); });
const onScroll = () => bar.classList.toggle('on', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

/* ── Schémas : le paquet circule quand le projet est visible ── */
const flowSeen = new IntersectionObserver(es => es.forEach(e => e.target.classList.toggle('go', e.isIntersecting)));
$$('.flow').forEach(f => flowSeen.observe(f));

/* ── Compétences par projet ── */
const racks = $('.racks');
$$('.filters button').forEach(b => b.onclick = () => {
  const f = b.dataset.f;
  $$('.filters button').forEach(x => x.setAttribute('aria-pressed', x === b));
  racks.classList.toggle('pick', !!f);
  $$('.rack li').forEach(l => l.classList.toggle('lit', !!f && l.dataset.p.split(' ').includes(f)));
});

/* ── Français / anglais ── */
let lang = 'fr';
const words = $$('[data-en]').map(el => ({ el, fr: el.textContent, en: el.dataset.en }));
function setLang(l) {
  lang = l;
  document.documentElement.lang = l;
  words.forEach(w => { w.el.textContent = w[l]; });
  document.title = l === 'fr' ? 'Mohammed Tabibi, développeur Full Stack' : 'Mohammed Tabibi, Full Stack developer';
  const b = $('#lang'); b.textContent = l === 'fr' ? 'EN' : 'FR';
  b.setAttribute('aria-label', l === 'fr' ? 'Switch to English' : 'Passer en français');
  try { localStorage.setItem('lang', l); } catch {}
}
$('#lang').onclick = () => setLang(lang === 'fr' ? 'en' : 'fr');
try { if (localStorage.getItem('lang') === 'en') setLang('en'); } catch {}

/* ── Copier l'adresse ── */
$('#copy').onclick = async () => {
  const s = $('#copy span');
  let ok = true;
  try { await navigator.clipboard.writeText('mohammedtabibi2002@gmail.com'); } catch { ok = false; }
  s.textContent = ok ? (lang === 'fr' ? 'Adresse copiée' : 'Address copied') : (lang === 'fr' ? 'Copie impossible' : 'Copy failed');
  setTimeout(() => { const w = words.find(w => w.el === s); s.textContent = w[lang]; }, 2000);
};

/* ── Démo vidéo ── */
const demo = $('#demo'), film = $('#demo video');
$('#open-demo').onclick = () => { demo.showModal(); film.play().catch(() => {}); };
$('#close-demo').onclick = () => demo.close();
demo.onclick = e => { if (e.target === demo) demo.close(); };
demo.onclose = () => film.pause();
}
