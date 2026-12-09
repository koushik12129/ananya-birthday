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
const MUSIC_TRACKS = ['music/01.mpeg', 'music/02.mpeg?v=20261209', 'music/03.mpeg'];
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
const music = $('#background-audio'), musicButton = $('#music-toggle');
const PINKS = ['#f7c6d4', '#efb0c5', '#e3d3f6', '#fff0f3'];
const LEAF_COLORS = ['#a8c99a', '#7fae80', '#b6c98a', '#d2bd78'];
const CONFETTI_COLORS = ['#e0b96a', '#c98b9f', '#8e6bb8', '#f4a6c0', '#fff0c9'];
const cakeCanvas = $('#cake-cut-canvas'), cakeCtx = cakeCanvas.getContext('2d');
let cur = 'opening', T, stageTimer, t0 = 0, popped = 0, li = 0;
let musicIndex = 0, musicStarted = false, musicMuted = false;
let cakeCutPoints = [], cakePointerId = null, cakeCutInsideLength = 0, cakeCutDone = false, cakeCutResetTimer;

function go(target) {
  const id = ['birthday', 'cake', 'room', 'opening'].includes(target) ? target : String(target).startsWith('s') ? String(target) : 's' + target;
  cur = id;
  clearTimeout(stageTimer);
  document.querySelectorAll('.stage').forEach(s => s.classList.toggle('on', s.id === id));
  clearInterval(T);
  ({ s2: tree, cake, s3: balloons, s4: gallery, s5: letter, s6: finale, s7: space }[id] || (() => {}))();
  if (id === 'room') document.querySelectorAll('.pt,.leaf,.confetti').forEach(p => p.remove());
  else if (id !== 's7') T = setInterval(spawn, 650);
  if (id === 'birthday') stageTimer = setTimeout(() => go('s2'), 3600);
  if (id === 'cake') {
    stageTimer = setTimeout(() => {
      if (cur === 'cake') {
        $('#cake').classList.add('ready');
        cakeCanvas.setAttribute('aria-disabled', 'false');
      }
    }, 4200);
  }
}
document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => go(b.dataset.go));

/* ---------- opening sequence ---------- */
let sequenceBusy = false;
function updateMusicButton() {
  const label = musicMuted ? 'Unmute music' : 'Mute music';
  musicButton.setAttribute('aria-label', label);
  musicButton.setAttribute('aria-pressed', String(musicStarted && !musicMuted));
}
function handleMusicPlaybackError(error) {
  console.error('Background music could not be played.', error);
  musicStarted = false;
  musicMuted = true;
  music.muted = true;
  updateMusicButton();
}
async function playCurrentMusic() {
  try {
    await music.play();
  } catch (error) {
    if (error.name === 'AbortError') return;
    handleMusicPlaybackError(error);
  }
}
function startMusic() {
  musicStarted = true;
  musicMuted = false;
  music.loop = false;
  music.muted = false;
  musicIndex = 0;
  music.src = MUSIC_TRACKS[musicIndex];
  updateMusicButton();
  playCurrentMusic();
}
function playFunnyMusic() {
  musicStarted = true;
  musicMuted = false;
  music.loop = true;
  music.muted = false;
  music.src = 'funny/01.mpeg';
  updateMusicButton();
  playCurrentMusic();
}
function stopFunnyMusic() {
  musicStarted = false;
  musicMuted = false;
  music.pause();
  music.currentTime = 0;
  music.loop = false;
  music.muted = false;
  updateMusicButton();
}
music.addEventListener('ended', () => {
  if (!musicStarted) return;
  musicIndex = (musicIndex + 1) % MUSIC_TRACKS.length;
  music.src = MUSIC_TRACKS[musicIndex];
  music.muted = musicMuted;
  playCurrentMusic();
});
musicButton.addEventListener('click', () => {
  musicMuted = !musicMuted;
  music.muted = musicMuted;
  if (!musicMuted) {
    musicStarted = true;
    if (!music.src) music.src = MUSIC_TRACKS[musicIndex];
    playCurrentMusic();
  }
  updateMusicButton();
});
$('#envelope-open').addEventListener('click', () => {
  if (sequenceBusy) return;
  sequenceBusy = true;
  $('#heart-transition').classList.add('play');
  setTimeout(() => go('room'), 900);
  setTimeout(() => {
    $('#heart-transition').classList.remove('play');
    sequenceBusy = false;
  }, 1550);
});
$('#lights-on').addEventListener('click', () => {
  if (sequenceBusy) return;
  sequenceBusy = true;
  const button = $('#lights-on');
  button.disabled = true;
  $('#light-flash').classList.add('lit');
  setTimeout(() => go('s1'), 650);
  setTimeout(() => {
    $('#light-flash').classList.remove('lit');
    button.disabled = false;
    sequenceBusy = false;
  }, 1400);
});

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
function fallingDecor() {
  const roll = R(), kind = roll < .4 ? 'pt' : roll < .7 ? 'leaf' : 'confetti';
  const size = kind === 'confetti' ? 5 + R() * 7 : 9 + R() * 9;
  const colors = kind === 'pt' ? PINKS : kind === 'leaf' ? LEAF_COLORS : CONFETTI_COLORS;
  const p = document.createElement('i');
  p.className = kind + (kind === 'confetti' && R() < .3 ? ' round' : '');
  p.style.cssText = `left:${R() * Math.max(1, innerWidth - size)}px;--mid-dx:${R() * 100 - 50}px;--dx:${R() * 180 - 90}px;--mid-turn:${R() * 360 - 180}deg;--turn:${R() * 900 - 450}deg;--fall-duration:${8 + R() * 8}s;width:${size}px;height:${kind === 'confetti' ? size * (.6 + R() * 1.2) : size}px;background:${colors[R() * colors.length | 0]}`;
  document.body.appendChild(p);
  p.onanimationend = () => p.remove();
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
  fallingDecor();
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
  cakeCanvas.setAttribute('aria-disabled', 'true');
  $('#cake-cut-prompt').textContent = 'Cut the cake';
  cakeCutPoints = [];
  cakePointerId = null;
  cakeCutInsideLength = 0;
  cakeCutDone = false;
  clearTimeout(cakeCutResetTimer);
  resizeCakeCanvas();
  drawCakeCut();
}

function resizeCakeCanvas() {
  const rect = cakeCanvas.getBoundingClientRect(), scale = Math.max(1, window.devicePixelRatio || 1);
  cakeCanvas.width = Math.round(rect.width * scale);
  cakeCanvas.height = Math.round(rect.height * scale);
  cakeCtx.setTransform(scale, 0, 0, scale, 0, 0);
}

function cakePoint(event) {
  const rect = cakeCanvas.getBoundingClientRect();
  return {
    x: Math.max(0, Math.min(320, (event.clientX - rect.left) * 320 / rect.width)),
    y: Math.max(0, Math.min(270, (event.clientY - rect.top) * 270 / rect.height))
  };
}

function drawCakeCut() {
  const rect = cakeCanvas.getBoundingClientRect();
  cakeCtx.clearRect(0, 0, rect.width, rect.height);
  if (cakeCutPoints.length < 2) return;
  cakeCtx.save();
  cakeCtx.beginPath();
  cakeCutPoints.forEach((point, index) => {
    const x = point.x * rect.width / 320, y = point.y * rect.height / 270;
    if (index === 0) cakeCtx.moveTo(x, y);
    else cakeCtx.lineTo(x, y);
  });
  cakeCtx.lineCap = 'round';
  cakeCtx.lineJoin = 'round';
  cakeCtx.strokeStyle = '#fff8ee';
  cakeCtx.lineWidth = 5;
  cakeCtx.shadowColor = '#d9647f';
  cakeCtx.shadowBlur = 14;
  cakeCtx.stroke();
  cakeCtx.restore();
}

function addCakeCutPoint(point) {
  const previous = cakeCutPoints[cakeCutPoints.length - 1];
  if (previous) cakeCutInsideLength += cakeSegmentInsideLength(previous, point);
  cakeCutPoints.push(point);
  drawCakeCut();
}

function cakeSegmentInsideLength(start, end) {
  const dx = end.x - start.x, dy = end.y - start.y;
  let enter = 0, leave = 1;
  const clips = [[-dx, start.x - 62], [dx, 258 - start.x], [-dy, start.y - 117], [dy, 218 - start.y]];
  for (const [direction, distance] of clips) {
    if (direction === 0) {
      if (distance < 0) return 0;
      continue;
    }
    const ratio = distance / direction;
    if (direction < 0) enter = Math.max(enter, ratio);
    else leave = Math.min(leave, ratio);
    if (enter > leave) return 0;
  }
  return Math.hypot(dx, dy) * (leave - enter);
}

function cakeEdge(point) {
  const edges = [
    { name: 'left', distance: Math.abs(point.x - 52) },
    { name: 'right', distance: Math.abs(point.x - 268) },
    { name: 'top', distance: Math.abs(point.y - 107) },
    { name: 'bottom', distance: Math.abs(point.y - 228) }
  ];
  edges.sort((a, b) => a.distance - b.distance);
  const edge = edges[0];
  if (edge.distance > 30) return null;
  if ((edge.name === 'left' || edge.name === 'right') && (point.y < 77 || point.y > 258)) return null;
  if ((edge.name === 'top' || edge.name === 'bottom') && (point.x < 22 || point.x > 298)) return null;
  return edge.name;
}

function completeCakeCut() {
  if (cakeCutPoints.length < 2) return false;
  const startEdge = cakeEdge(cakeCutPoints[0]);
  const endEdge = cakeEdge(cakeCutPoints[cakeCutPoints.length - 1]);
  return startEdge !== null && endEdge !== null && startEdge !== endEdge && cakeCutInsideLength >= 70;
}

cakeCanvas.addEventListener('pointerdown', event => {
  if (cur !== 'cake' || !$('#cake').classList.contains('ready') || cakeCutDone) return;
  clearTimeout(cakeCutResetTimer);
  cakePointerId = event.pointerId;
  cakeCutPoints = [];
  cakeCutInsideLength = 0;
  cakeCanvas.setPointerCapture(event.pointerId);
  addCakeCutPoint(cakePoint(event));
});
cakeCanvas.addEventListener('pointermove', event => {
  if (event.pointerId === cakePointerId) addCakeCutPoint(cakePoint(event));
});
cakeCanvas.addEventListener('pointerup', event => {
  if (event.pointerId !== cakePointerId) return;
  addCakeCutPoint(cakePoint(event));
  cakePointerId = null;
  if (completeCakeCut()) {
    cakeCutDone = true;
    $('#cake-cut-prompt').textContent = 'Beautifully done!';
    const rect = cakeCanvas.getBoundingClientRect(), middle = cakeCutPoints[cakeCutPoints.length >> 1];
    burst(rect.left + middle.x * rect.width / 320, rect.top + middle.y * rect.height / 270,
      ['#fff', '#f7c6d4', '#e0b96a', '#d9647f'], 20, 90);
    setTimeout(() => go('s3'), 550);
    return;
  }
  cakeCutResetTimer = setTimeout(() => {
    cakeCutPoints = [];
    cakeCutInsideLength = 0;
    drawCakeCut();
  }, 450);
});
cakeCanvas.addEventListener('pointercancel', event => {
  if (event.pointerId !== cakePointerId) return;
  cakePointerId = null;
  cakeCutPoints = [];
  cakeCutInsideLength = 0;
  drawCakeCut();
});
window.addEventListener('resize', () => {
  if (cur !== 'cake') return;
  resizeCakeCanvas();
  drawCakeCut();
});

/* ---------- STEP 3: balloons ---------- */
const BC = [['#f9c9d8', '#f3a6bf'], ['#e3d3f6', '#c5a8ea'], ['#fde4d3', '#f6c3a6'], ['#d6e8f7', '#a9cdec'], ['#f7d6e0', '#e8a2b8'], ['#e9defa', '#cdb5f0'], ['#fff0c9', '#f0d083']];
function balloons() {
  const box = $('#bl'); if (box.children.length) return;
  COMPLIMENTS.forEach((t, i) => {
    const b = document.createElement('div'), c = BC[i % 7];
    b.className = 'bl';
    b.style.cssText = `left:${(i % 4) * 24 + 3 + R() * 6}%;top:${(i / 4 | 0) * 24 + R() * 4}%;--grid-column:${i % 5 + 1};--grid-row:${(i / 5 | 0) + 1};--c1:${c[0]};--c2:${c[1]};--d:${(4 + R() * 3).toFixed(1)}s;animation-delay:-${(R() * 5).toFixed(1)}s`;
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

/* ---------- PIN verification ---------- */
(function () {
  const gate = $('#pin-gate');
  const site = $('#site-content');
  const form = $('#pin-form');
  const input = $('#pin-input');
  const error = $('#pin-error');
  if (!gate || !site || !form || !input || !error) return;

  input.addEventListener('input', () => {
    input.value = input.value.replace(/\D/g, '').slice(0, 4);
    error.hidden = true;
    input.removeAttribute('aria-invalid');
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    if (input.value !== '7224') {
      error.hidden = false;
      input.setAttribute('aria-invalid', 'true');
      input.value = '';
      input.focus();
      return;
    }

    error.hidden = true;
    input.removeAttribute('aria-invalid');
    gate.hidden = true;
    site.hidden = false;
    site.inert = false;
    $('#landing-yes').focus();
  });
})();

/* ---------- initial choice landing ---------- */
(function () {
  const flow = $('#landing-flow');
  const start = $('#landing-start');
  const angry = $('#landing-angry');
  const yes = $('#landing-yes');
  const no = $('#landing-no');
  const back = $('#landing-back');
  if (!flow || !start || !angry || !yes || !no || !back) return;

  document.body.classList.add('landing-active');

  function showLandingScreen(screen) {
    [start, angry].forEach(item => {
      const active = item === screen;
      if (!active) item.querySelectorAll('button').forEach(button => button.blur());
      item.classList.toggle('landing-active', active);
      item.inert = !active;
      item.setAttribute('aria-hidden', String(!active));
    });
  }

  no.addEventListener('click', () => {
    back.focus();
    showLandingScreen(angry);
    playFunnyMusic();
  });

  back.addEventListener('click', () => {
    stopFunnyMusic();
    no.focus();
    showLandingScreen(start);
  });

  yes.addEventListener('click', () => {
    document.body.classList.remove('landing-active');
    flow.hidden = true;
    startMusic();
    go('opening');
  });
})();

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
let spaceSceneIndex = 0;
function showSpaceScene(index) {
  const scenes = document.querySelectorAll('[data-space-scene]');
  const activeScene = scenes[index];
  if (!activeScene) return;
  spaceSceneIndex = index;
  activeScene.classList.add('is-active');
  activeScene.inert = false;
  activeScene.setAttribute('aria-hidden', 'false');
  const nextControl = activeScene.querySelector('button');
  if (nextControl) nextControl.focus({ preventScroll: true });
  scenes.forEach(scene => {
    if (scene === activeScene) return;
    scene.classList.remove('is-active');
    scene.inert = true;
    scene.setAttribute('aria-hidden', 'true');
  });
}
function space() {
  showSpaceScene(0);
}
const planetControl = $('.space-planet-button');
let planetPointerId = null, planetStartX = 0, planetStartY = 0, planetLastX = 0, planetLastY = 0;
let planetYaw = 0, planetDragged = false;
planetControl.addEventListener('pointerdown', event => {
  if (event.pointerType === 'mouse' && event.button !== 0) return;
  planetPointerId = event.pointerId;
  planetStartX = planetLastX = event.clientX;
  planetStartY = planetLastY = event.clientY;
  planetControl.setPointerCapture(event.pointerId);
  planetControl.classList.add('is-dragging');
});
planetControl.addEventListener('pointermove', event => {
  if (event.pointerId !== planetPointerId) return;
  const deltaX = event.clientX - planetLastX, deltaY = event.clientY - planetLastY;
  planetLastX = event.clientX;
  planetLastY = event.clientY;
  if (Math.hypot(event.clientX - planetStartX, event.clientY - planetStartY) < 5) return;
  planetDragged = true;
  planetYaw += (deltaX + deltaY) * .9;
  planetControl.style.setProperty('--planet-yaw', planetYaw + 'deg');
});
planetControl.addEventListener('pointerup', event => {
  if (event.pointerId !== planetPointerId) return;
  planetPointerId = null;
  planetControl.classList.remove('is-dragging');
  if (planetDragged) setTimeout(() => { planetDragged = false; }, 0);
});
planetControl.addEventListener('pointercancel', event => {
  if (event.pointerId !== planetPointerId) return;
  planetPointerId = null;
  planetDragged = false;
  planetControl.classList.remove('is-dragging');
});
planetControl.addEventListener('click', event => {
  if (!planetDragged) return;
  planetDragged = false;
  event.preventDefault();
  event.stopImmediatePropagation();
});
document.querySelectorAll('[data-space-next]').forEach(button => {
  button.addEventListener('click', () => showSpaceScene(spaceSceneIndex + 1));
});
document.querySelectorAll('[data-space-finish]').forEach(button => {
  button.addEventListener('click', () => {
    go('s6');
    $('#s6 .btn').focus({ preventScroll: true });
  });
});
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

if (cur !== 'room') T = setInterval(spawn, 650);
