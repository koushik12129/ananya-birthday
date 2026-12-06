'use strict';
/* ============ EDIT HERE: your photographs (put files in the images/ folder) ============ */
const PHOTOS = [
  { src: 'images/01.jpeg', alt: 'Memory 1' },
  { src: 'images/02.jpeg', alt: 'Memory 2' },
  { src: 'images/03.jpeg', alt: 'Memory 3' },
  { src: 'images/04.jpeg', alt: 'Memory 4' },
  { src: 'images/05.jpeg', alt: 'Memory 5' },
  { src: 'images/06.jpeg', alt: 'Memory 6' },
  { src: 'images/07.jpeg', alt: 'Memory 7' },
  { src: 'images/08.jpeg', alt: 'Memory 8' }
];
/* ======================================================================================== */
const COMPLIMENTS = [
  'You have a genuinely beautiful heart.',
  'Your kindness makes you truly special.',
  'Your intelligence and knowledge are admirable.',
  'You have a wonderful way of understanding people.',
  'You are someone who genuinely listens and cares.',
  'Your simplicity and humble nature make you special.',
  'You always know how to appreciate the little things.',
  'Your positive attitude makes every conversation better.',
  'You are thoughtful, supportive and understanding.',
  'Your opinions and suggestions always matter.',
  'You make people feel comfortable sharing their thoughts.',
  'Your appreciation and support mean more than you know.',
  'You always take the time to watch and appreciate my creative work and reels. That genuinely makes me happy.',
  'You are a wonderful friend, and I am grateful to know you.'
];
const $ = s => document.querySelector(s), R = Math.random;
const PINKS = ['#f7c6d4', '#efb0c5', '#e3d3f6', '#fff0f3'];
let cur = 's1', T, stageTimer, t0 = 0, popped = 0, li = 0;

function go(target) {
  const id = ['birthday', 'cake'].includes(target) ? target : String(target).startsWith('s') ? String(target) : 's' + target;
  cur = id;
  clearTimeout(stageTimer);
  document.querySelectorAll('.stage').forEach(s => s.classList.toggle('on', s.id === id));
  clearInterval(T);
  ({ s2: tree, cake, s3: balloons, s4: gallery, s5: letter, s6: finale }[id] || (() => {}))();
  if (['s2', 's3', 's5', 's6'].includes(id)) T = setInterval(spawn, id === 's6' ? 260 : 700);
  if (id === 'birthday') stageTimer = setTimeout(() => go('s2'), 3600);
  if (id === 'cake') {
    stageTimer = setTimeout(() => {
      if (cur === 'cake') $('#cake').classList.add('ready');
    }, 4200);
  }
}
document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));

/* ---------- shared effects ---------- */
function burst(x, y, cols, n = 14, d = 70) {
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i'), a = R() * 6.28, r = d * (.4 + R());
    s.className = 'sp'; s.style.cssText = `left:${x}px;top:${y}px;background:${cols[i % cols.length]}`;
    document.body.appendChild(s);
    s.animate([{ transform: 'scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) scale(0)`, opacity: 0 }],
      { duration: 700 + R() * 400, easing: 'ease-out' }).onfinish = () => s.remove();
  }
}
function petal() {
  const p = document.createElement('i'), z = 9 + R() * 8;
  p.className = 'pt';
  p.style.cssText = `left:${R() * 100}vw;--dx:${R() * 160 - 80}px;animation-duration:${7 + R() * 6}s;width:${z}px;height:${z}px;background:${PINKS[R() * 4 | 0]}`;
  document.body.appendChild(p); p.onanimationend = () => p.remove();
}
function heart(fromTree) {
  const h = document.createElement('i'); let x, y;
  if (fromTree) { const r = $('#tsvg').getBoundingClientRect(); x = r.left + r.width * (.25 + R() * .5); y = r.top + r.height * (.25 + R() * .3); }
  else { x = R() * innerWidth; y = innerHeight * (.6 + R() * .4); }
  h.className = 'ht'; h.textContent = '\u2665';
  h.style.cssText = `left:${x}px;top:${y}px;--hx:${R() * 80 - 40}px;font-size:${14 + R() * 16}px;color:${['#e8799b', '#c9a8f0', '#f4a6c0', '#e0b96a'][R() * 4 | 0]}`;
  document.body.appendChild(h); h.onanimationend = () => h.remove();
}
function spawn() {
  petal();
  if (cur === 's2' && Date.now() - t0 > 4000 && R() < .75) heart(true);
  if (cur === 's6') heart(false);
}

/* ---------- STEP 1: bow & arrow ---------- */
(function () {
  const svg = $('#bowsvg'), str = $('#str'), arr = $('#arrow'); let p = 0, y0 = null, done = false;
  const set = v => { p = v; str.setAttribute('d', `M30 110L110 ${110 + v}L190 110`); arr.setAttribute('transform', `translate(0 ${v})`); };
  svg.addEventListener('pointerdown', e => { if (done) return; y0 = e.clientY; svg.setPointerCapture(e.pointerId); });
  svg.addEventListener('pointermove', e => {
    if (y0 === null) return;
    set(Math.max(0, Math.min(62, (e.clientY - y0) * 220 / svg.getBoundingClientRect().width)));
  });
  const rel = () => { if (y0 === null) return; y0 = null; p < 16 ? set(0) : shoot(); };
  svg.addEventListener('pointerup', rel); svg.addEventListener('pointercancel', rel);

  function shoot() {
    done = true;
    const r = arr.getBoundingClientRect(), b = arr.getBBox(), f = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    f.setAttribute('class', 'fly'); f.setAttribute('viewBox', `${b.x} ${b.y} ${b.width} ${b.height}`);
    f.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px`; f.innerHTML = arr.innerHTML;
    document.body.appendChild(f); arr.style.visibility = 'hidden';
    const hr = $('#heart').getBoundingClientRect(), power = p;
    set(0);
    const dx = hr.left + hr.width / 2 - (r.left + r.width / 2), dy = hr.top + hr.height * .62 - r.top;
    f.animate([{ transform: 'translate(0,0)' }, { transform: `translate(${dx}px,${dy}px)` }],
      { duration: 640 - power * 3, easing: 'cubic-bezier(.4,0,1,1)', fill: 'forwards' }).onfinish = impact;
  }
  function impact() {
    const h = $('#heart'), r = h.getBoundingClientRect();
    burst(r.left + r.width / 2, r.top + r.height * .62, ['#fff', '#f7c6d4', '#e0b96a', '#d9647f'], 28, 130);
    h.classList.add('hit');
    setTimeout(() => { h.classList.add('boom'); $('#flash').style.opacity = 1; }, 650);
    setTimeout(() => { go('birthday'); $('#flash').style.opacity = 0; document.querySelector('.fly')?.remove(); }, 1700);
  }
})();

/* ---------- STEP 2: growing tree ---------- */
function tree() {
  t0 = Date.now();
  const g = $('#lv'); if (g.innerHTML) return;
  const C = ['#f7c6d4', '#e9a3b9', '#d9c9f0', '#c3a9e6', '#fbd9e2', '#b7d3ae'], F = ['#ffffff', '#f4a6c0', '#c9a8f0', '#ffd9e3']; let h = '';
  for (let i = 0; i < 80; i++) {
    const a = R() * 6.28, r = Math.sqrt(R());
    h += `<circle class="lf" cx="${200 + Math.cos(a) * r * 130 | 0}" cy="${160 + Math.sin(a) * r * 95 | 0}" r="${7 + R() * 8 | 0}" fill="${C[R() * 6 | 0]}" style="--d:${(2.6 + R() * 2.2).toFixed(2)}s"/>`;
  }
  for (let i = 0; i < 16; i++) {
    const a = R() * 6.28, r = Math.sqrt(R());
    h += `<use href="#fl" class="lf" x="${200 + Math.cos(a) * r * 125 - 14 | 0}" y="${160 + Math.sin(a) * r * 90 - 14 | 0}" width="28" height="28" style="color:${F[R() * 4 | 0]};--d:${(4.4 + R() * 1.6).toFixed(2)}s"/>`;
  }
  g.innerHTML = h;
}

function cake() {
  $('#cake').classList.remove('ready');
}

/* ---------- STEP 3: balloons ---------- */
const BC = [['#f9c9d8', '#f3a6bf'], ['#e3d3f6', '#c5a8ea'], ['#fde4d3', '#f6c3a6'], ['#d6e8f7', '#a9cdec'], ['#f7d6e0', '#e8a2b8'], ['#e9defa', '#cdb5f0'], ['#fff0c9', '#f0d083']];
function balloons() {
  const box = $('#bl'); if (box.children.length) return;
  COMPLIMENTS.forEach((t, i) => {
    const b = document.createElement('div'), c = BC[i % 7];
    b.className = 'bl';
    b.style.cssText = `left:${(i % 4) * 24 + 3 + R() * 6}%;top:${(i / 4 | 0) * 24 + R() * 4}%;--c1:${c[0]};--c2:${c[1]};--d:${(4 + R() * 3).toFixed(1)}s;animation-delay:-${(R() * 5).toFixed(1)}s`;
    b.onpointerdown = () => pop(b, t, c);
    box.appendChild(b);
  });
}
function pop(b, t, c) {
  if (b.classList.contains('pop')) return;
  b.classList.add('pop');
  const r = b.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, [c[0], c[1], '#fff', '#e0b96a'], 16, 80);
  setTimeout(() => b.remove(), 300);
  $('#msg').innerHTML = t.split(' ').map((w, i) => `<span style="animation-delay:${(i * .07).toFixed(2)}s">${w}</span>`).join(' ');
  $('#cnt').textContent = ++popped + ' / ' + COMPLIMENTS.length;
  if (popped >= 4) $('#n3').classList.add('show');
}

/* ---------- STEP 4: gallery + lightbox ---------- */
const RAT = ['3/4', '1', '4/5', '5/6', '1', '3/4', '4/5', '1'];
function gallery() {
  const g = $('#gr'); if (g.children.length) return;
  PHOTOS.forEach((p, i) => {
    const f = document.createElement('figure');
    f.style.setProperty('--r', RAT[i % 8]); f.style.setProperty('--k', i); f.dataset.n = 'Photo ' + (i + 1);
    f.innerHTML = `<img loading="lazy" decoding="async" alt="${p.alt}" src="${p.src}">`;
    f.firstChild.onerror = () => f.classList.add('ph');
    f.onclick = () => show(i);
    g.appendChild(f);
  });
}
function show(i) {
  li = (i + PHOTOS.length) % PHOTOS.length;
  const w = $('#lbw'), im = $('#lbi');
  w.classList.remove('ph'); w.dataset.n = 'Photo ' + (li + 1); im.style.opacity = 0;
  im.onload = () => im.style.opacity = 1; im.onerror = () => w.classList.add('ph');
  im.alt = PHOTOS[li].alt; im.src = PHOTOS[li].src;
  $('#lb').classList.add('on');
  $('#gallery-next').classList.add('show');
}
function navigateGallery(direction) {
  const g = $('#gr'), slides = [...g.children];
  if (!slides.length) return;
  const center = g.getBoundingClientRect().left + g.clientWidth / 2;
  const current = slides.reduce((best, slide, i) => {
    const r = slide.getBoundingClientRect();
    const distance = Math.abs(r.left + r.width / 2 - center);
    return distance < best.distance ? { index: i, distance } : best;
  }, { index: 0, distance: Infinity }).index;
  const next = (current + direction + slides.length) % slides.length;
  slides[next].scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  if (next === slides.length - 1) $('#gallery-next').classList.add('show');
}
$('#gprev').onclick = () => navigateGallery(-1);
$('#gnext').onclick = () => navigateGallery(1);
$('#lbp').onclick = () => show(li - 1); $('#lbnx').onclick = () => show(li + 1);
$('#lbx').onclick = () => $('#lb').classList.remove('on');
$('#lbl').onclick = () => { $('#lb').classList.remove('on'); setTimeout(() => go(5), 350); };
$('#gallery-next').onclick = () => go(5);
$('#gr').addEventListener('scroll', () => {
  const g = $('#gr'), slides = [...g.children];
  if (!slides.length) return;
  const center = g.getBoundingClientRect().left + g.clientWidth / 2;
  const nearest = slides.reduce((best, slide, i) => {
    const r = slide.getBoundingClientRect();
    const distance = Math.abs(r.left + r.width / 2 - center);
    return distance < best.distance ? { index: i, distance } : best;
  }, { index: 0, distance: Infinity });
  if (nearest.index === slides.length - 1) $('#gallery-next').classList.add('show');
});
let sx = null;
$('#lb').addEventListener('pointerdown', e => sx = e.clientX);
$('#lb').addEventListener('pointerup', e => { if (sx !== null && Math.abs(e.clientX - sx) > 60 && e.target.closest('.lbw')) show(li + (e.clientX < sx ? 1 : -1)); sx = null; });
addEventListener('keydown', e => {
  if (!$('#lb').classList.contains('on')) return;
  if (e.key === 'ArrowRight') show(li + 1); if (e.key === 'ArrowLeft') show(li - 1); if (e.key === 'Escape') $('#lb').classList.remove('on');
});

/* ---------- STEP 5: envelope, letter, finale ---------- */
document.querySelectorAll('#paper p').forEach((p, i) => p.style.setProperty('--i', i));
function letter() {
  const e = $('#env'), p = $('#paper');
  e.classList.remove('open', 'gone'); p.classList.remove('show');
  e.onclick = () => {
    if (e.classList.contains('open')) return;
    e.classList.add('open');
    setTimeout(() => e.classList.add('gone'), 1100);
    setTimeout(() => { p.classList.add('show'); burst(innerWidth / 2, innerHeight / 2, ['#f7c6d4', '#e0b96a', '#d9c9f0'], 20, 130); }, 1500);
  };
}
function finale() {
  const c = $('#cf'), x = c.getContext('2d'), W = c.width = innerWidth, H = c.height = innerHeight;
  const cols = ['#f7c6d4', '#d9c9f0', '#e0b96a', '#fff3d6', '#c98b9f', '#b9a0e0'];
  const P = Array.from({ length: 110 }, () => ({ x: R() * W, y: -R() * H, w: 6 + R() * 6, h: 10 + R() * 8, v: 1.2 + R() * 2.2, a: R() * 6.28, s: .04 + R() * .08, c: cols[R() * 6 | 0], d: R() * 2 - 1 }));
  (function f() {
    if (cur !== 's6') return;
    x.clearRect(0, 0, W, H);
    P.forEach(p => {
      p.y += p.v; p.x += Math.sin(p.a) * .8 + p.d * .3; p.a += p.s;
      if (p.y > H + 20) { p.y = -20; p.x = R() * W; }
      x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.scale(1, Math.cos(p.a * 1.5)); x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); x.restore();
    });
    requestAnimationFrame(f);
  })();
}
