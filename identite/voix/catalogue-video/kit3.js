// kit3.js — 119 éléments supplémentaires (79 icônes + 40 fonctions) (à charger après kit.js et kit2.js). Style minimal : traits fins, pas de glow, pas d'étirement.
// 79 icônes : icon3(ctx, nom, cx, cy, taille, couleur)  ·  39 composants animés : fn(ctx, t, {...}) avec t = secondes depuis le début de l'effet.
// Catalogue visuel : identite/anim/catalogue3/ ; liste détaillée : COMPOSANTS.md.

// ---------- 79 icônes (repère 48×48, tracé) ----------
const _R = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}z`, _C = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
const _P = d => new Path2D(d);
const ICONS3 = {
  home: _P('M7 22L24 8l17 14M11 20v20h10v-10h6v10h10V20'),
  search: _P(_C(21, 21, 12) + 'M30 30l11 11'),
  bell: _P('M12 34V22a12 12 0 0 1 24 0v12l3 4H9zM20 41a4 4 0 0 0 8 0'),
  mail: _P(_R(6, 11, 36, 26) + 'M6 13l18 14 18-14'),
  heart: _P('M24 41C10 31 6 24 6 17a9 9 0 0 1 18-3 9 9 0 0 1 18 3c0 7-4 14-18 24z'),
  star: _P('M24 6l5.5 12 13 1.5-9.7 9 2.7 13L24 35.5 12.5 41.5l2.7-13-9.7-9 13-1.5z'),
  bookmark: _P('M12 6h24v36L24 32 12 42z'),
  clock: _P(_C(24, 24, 18) + 'M24 12v12l8 5'),
  calendar: _P(_R(7, 10, 34, 30) + 'M7 19h34M16 6v8M32 6v8'),
  camera: _P(_R(5, 14, 38, 26) + 'M17 14l3-6h8l3 6' + _C(24, 27, 7)),
  mic: _P(_R(18, 5, 12, 22) + 'M11 22a13 13 0 0 0 26 0M24 35v8M17 43h14'),
  play: _P('M15 9l24 15-24 15z'),
  pause: _P(_R(13, 9, 8, 30) + _R(27, 9, 8, 30)),
  stop: _P(_R(11, 11, 26, 26)),
  wifi: _P('M5 19a27 27 0 0 1 38 0M11 26a18 18 0 0 1 26 0M17 33a9 9 0 0 1 14 0M24 40v.5'),
  battery: _P(_R(5, 15, 34, 18) + 'M43 21v6M10 20v8M16 20v8M22 20v8'),
  gear: _P(_C(24, 24, 6) + _C(24, 24, 14) + 'M24 6v4M24 38v4M6 24h4M38 24h4M11.3 11.3l2.8 2.8M33.9 33.9l2.8 2.8M11.3 36.7l2.8-2.8M33.9 14.1l2.8-2.8'),
  user: _P(_C(24, 15, 8) + 'M8 42a16 14 0 0 1 32 0'),
  users: _P(_C(17, 17, 6) + 'M5 38a12 10 0 0 1 24 0' + _C(33, 19, 5) + 'M31 29a10 9 0 0 1 12 9'),
  folder: _P('M5 12h13l4 5h21v22H5z'),
  trash: _P('M8 12h32M18 12V7h12v5M11 12l2 29h22l2-29M20 20v14M28 20v14'),
  download: _P('M24 6v26M13 22l11 11 11-11M8 41h32'),
  upload: _P('M24 33V7M13 17L24 6l11 11M8 41h32'),
  share: _P(_C(11, 24, 5) + _C(35, 11, 5) + _C(35, 37, 5) + 'M16 21l14-7M16 27l14 7'),
  link: _P('M20 28a8 8 0 0 0 11 0l8-8a8 8 0 0 0-11-11l-3 3M28 20a8 8 0 0 0-11 0l-8 8a8 8 0 0 0 11 11l3-3'),
  code: _P('M17 13L6 24l11 11M31 13l11 11-11 11M27 8l-6 32'),
  terminal: _P(_R(5, 8, 38, 32) + 'M12 18l7 6-7 6M24 31h10'),
  server: _P(_R(7, 8, 34, 12) + _R(7, 28, 34, 12) + 'M13 14h.5M13 34h.5M29 14h6M29 34h6'),
  network: _P(_C(24, 10, 5) + _C(10, 38, 5) + _C(38, 38, 5) + 'M21 15L13 33M27 15l8 18M15 38h18'),
  shield: _P('M24 5l15 6v11c0 10-6 17-15 21C15 39 9 32 9 22V11z'),
  shieldcheck: _P('M24 5l15 6v11c0 10-6 17-15 21C15 39 9 32 9 22V11zM16 24l6 6 11-12'),
  warning: _P('M24 6L43 40H5zM24 18v12M24 35v.5'),
  info: _P(_C(24, 24, 18) + 'M24 22v12M24 14v.5'),
  question: _P(_C(24, 24, 18) + 'M18 19a6 6 0 1 1 9 5c-2 1.5-3 2.5-3 5M24 34v.5'),
  check: _P('M8 25l10 10L40 13'),
  cross: _P('M11 11l26 26M37 11L11 37'),
  plus: _P('M24 9v30M9 24h30'),
  minus: _P('M9 24h30'),
  arrowup: _P('M24 41V9M11 21L24 8l13 13'),
  arrowdown: _P('M24 7v32M11 27l13 13 13-13'),
  arrowleft: _P('M41 24H9M21 11L8 24l13 13'),
  arrowright: _P('M7 24h32M27 11l13 13-13 13'),
  refresh: _P('M40 24a16 16 0 0 1-28 11M8 24a16 16 0 0 1 28-11M36 6v8h-8M12 42v-8h8'),
  filter: _P('M6 9h36L28 26v13l-8 4V26z'),
  menu: _P('M8 14h32M8 24h32M8 34h32'),
  grid: _P(_R(8, 8, 13, 13) + _R(27, 8, 13, 13) + _R(8, 27, 13, 13) + _R(27, 27, 13, 13)),
  list: _P('M16 14h26M16 24h26M16 34h26M7 14h.5M7 24h.5M7 34h.5'),
  chartbar: _P('M8 41V8M8 41h34M16 34V24M24 34V14M32 34V20M40 34V28'),
  chartline: _P('M8 41V8M8 41h34M13 32l9-10 7 6 11-16'),
  pie: _P(_C(24, 24, 17) + 'M24 24V7M24 24l14 10'),
  rocket: _P('M24 5c8 5 11 14 9 24H15C13 19 16 10 24 5zM15 29l-6 8 8-3M33 29l6 8-8-3' + _C(24, 19, 3)),
  bolt: _P('M27 5L10 27h12l-3 16 19-23H26z'),
  flame: _P('M24 6c2 8 11 12 11 22a11 11 0 0 1-22 0c0-5 3-7 5-11 1 3 3 4 4 5 1-6 0-10 2-16z'),
  sun: _P(_C(24, 24, 8) + 'M24 5v6M24 37v6M5 24h6M37 24h6M11 11l4 4M33 33l4 4M11 37l4-4M33 15l4-4'),
  moon: _P('M34 31A15 15 0 0 1 17 8a15 15 0 1 0 17 23z'),
  flag: _P('M10 42V6M10 8h26l-5 9 5 9H10'),
  tag: _P('M5 24L24 5h17v17L22 41z' + _C(33, 13, 2)),
  gift: _P(_R(8, 20, 32, 21) + _R(5, 13, 38, 7) + 'M24 13v28M24 13c-6-8-13-3-9 0M24 13c6-8 13-3 9 0'),
  cart: _P('M5 8h6l5 22h21l4-16H13' + _C(18, 38, 3) + _C(35, 38, 3)),
  card: _P(_R(5, 11, 38, 26) + 'M5 19h38M11 30h8'),
  wallet: _P(_R(6, 12, 36, 28) + 'M6 20h36M34 29h.5M9 12l24-6v6'),
  coin: _P(_C(24, 24, 18) + 'M29 17c-3-3-10-2-10 2 0 6 11 2 11 8 0 4-8 5-11 1M24 12v4M24 34v4'),
  pin: _P('M24 43C14 31 10 25 10 19a14 14 0 0 1 28 0c0 6-4 12-14 24z' + _C(24, 19, 5)),
  compass: _P(_C(24, 24, 18) + 'M32 16l-5 11-11 5 5-11z'),
  book: _P('M24 11C18 7 11 7 5 9v30c6-2 13-2 19 2 6-4 13-4 19-2V9c-6-2-13-2-19 2zM24 11v30'),
  pen: _P('M7 41l3-10L33 8l7 7-23 23zM29 12l7 7'),
  image: _P(_R(5, 8, 38, 32) + 'M5 33l11-11 9 9 6-6 12 12' + _C(32, 17, 3)),
  video: _P(_R(5, 12, 28, 24) + 'M33 21l10-6v18l-10-6'),
  music: _P('M17 36V11l22-5v25' + _C(12, 37, 5) + _C(34, 32, 5)),
  volume: _P('M7 18h8l10-8v28l-10-8H7zM32 17a10 10 0 0 1 0 14M37 12a17 17 0 0 1 0 24'),
  thumbup: _P(_R(6, 21, 8, 20) + 'M14 23l8-16c4 0 6 3 5 7l-2 7h14c2 0 3 2 3 4l-3 14c0 2-2 3-4 3H14'),
  thumbdown: _P(_R(6, 7, 8, 20) + 'M14 25l8 16c4 0 6-3 5-7l-2-7h14c2 0 3-2 3-4L39 9c0-2-2-3-4-3H14'),
  comment: _P('M6 8h36v26H22l-10 8v-8H6z'),
  send: _P('M42 6L6 21l13 6 5 15zM42 6L19 27'),
  power: _P('M24 6v16M13 13a16 16 0 1 0 22 0'),
  bulb: _P('M24 5a13 13 0 0 0-7 24v6h14v-6A13 13 0 0 0 24 5zM18 40h12M20 44h8'),
  eyeoff: _P('M5 24c4-8 11-12 19-12s15 4 19 12c-4 8-11 12-19 12S9 32 5 24z' + _C(24, 24, 6) + 'M8 40L40 8'),
  hourglass: _P('M12 6h24M12 42h24M14 6v8l10 10 10-10V6M14 42v-8l10-10 10 10v8'),
  layers: _P('M24 6L5 17l19 11 19-11zM5 25l19 11 19-11M5 32l19 11 19-11'),
};
const ICON3_NAMES = Object.keys(ICONS3);
function icon3(ctx, name, cx, cy, size, color = C.ink, lw = 3.4) { const p = ICONS3[name]; if (!p) return; ctx.save(); ctx.translate(cx - size / 2, cy - size / 2); ctx.scale(size / 48, size / 48); ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = ctx.lineJoin = 'round'; ctx.stroke(p); ctx.restore(); }
// icône qui apparaît (fondu + petite montée), à utiliser comme `icon2` mais animée
function iconIn(ctx, t, { name, cx, cy, size = 90, color = C.ink, delay = 0 }) { const q = ease.out(seg(t, delay, delay + .45)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 1.6); icon3(ctx, name, cx, cy + (1 - q) * 24, size, color); ctx.restore(); }

// ---------- 39 composants animés ----------
const _in = (t, d, l = .45) => ease.out(seg(t, d, d + l));
const _rr = (ctx, x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); };
// 1. badge : pastille de texte
function badge(ctx, t, { text, cx, cy, color = C.blue, delay = 0, size = 30 }) { const q = _in(t, delay); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; ctx.font = `700 ${size}px Inter`; const w = ctx.measureText(text).width + 44, h = size * 1.7; ctx.translate(cx, cy + (1 - q) * 16); ctx.fillStyle = color; _rr(ctx, -w / 2, -h / 2, w, h, h / 2); ctx.fill(); txt(ctx, text, 0, size * .36, size, '#fff', { align: 'center', ls: -.02 }); ctx.restore(); }
// 2. progressBar : barre de progression avec pourcentage
function progressBar(ctx, t, { x, y, w = 600, value = .7, color = C.blue, label, delay = 0 }) { const p = ease.out(seg(t, delay, delay + 1)) * value, a = _in(t, delay, .3); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = C.mist; _rr(ctx, x, y, w, 22, 11); ctx.fill(); ctx.fillStyle = color; if (p > .01) { _rr(ctx, x, y, Math.max(22, w * p), 22, 11); ctx.fill(); } if (label) txt(ctx, label, x, y - 16, 30, C.ink, { weight: 600 }); txt(ctx, Math.round(p * 100) + ' %', x + w, y - 16, 30, C.grey, { align: 'right', weight: 600, font: 'JetBrains Mono', ls: 0 }); ctx.restore(); }
// 3. toggle : interrupteur qui bascule à l'instant `at`
function toggle(ctx, t, { cx, cy, at = 1, from = false, delay = 0, color = C.green }) { const q = _in(t, delay, .3); if (q <= 0) return; const k = ease.inout(seg(t, at, at + .25)), on = from ? 1 - k : k; ctx.save(); ctx.globalAlpha = q; const w = 110, h = 58; ctx.fillStyle = on > .5 ? color : '#d5daee'; _rr(ctx, cx - w / 2, cy - h / 2, w, h, h / 2); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx - w / 2 + h / 2 + on * (w - h), cy, h / 2 - 6, 0, 7); ctx.fill(); ctx.restore(); }
// 4. slider : curseur qui glisse
function slider(ctx, t, { x, y, w = 600, value = .6, delay = 0, color = C.blue, label }) { const p = ease.out(seg(t, delay, delay + .9)) * value, a = _in(t, delay, .3); if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.fillStyle = C.mist; _rr(ctx, x, y - 5, w, 10, 5); ctx.fill(); ctx.fillStyle = color; _rr(ctx, x, y - 5, w * p, 10, 5); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = color; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(x + w * p, y, 17, 0, 7); ctx.fill(); ctx.stroke(); if (label) txt(ctx, label, x, y - 36, 28, C.ink, { weight: 600 }); ctx.restore(); }
// 5. tabs : onglets, l'actif change à `at`
function tabs(ctx, t, { x, y, items, active = 0, to, at = 1, delay = 0, w = 200 }) { const a = _in(t, delay, .3); if (a <= 0) return; const cur = to != null && t >= at ? to : active; ctx.save(); ctx.globalAlpha = a; items.forEach((s, i) => { const xx = x + i * (w + 10); ctx.fillStyle = i === cur ? C.blue : C.mist; _rr(ctx, xx, y, w, 64, 18); ctx.fill(); txt(ctx, s, xx + w / 2, y + 42, 28, i === cur ? '#fff' : C.grey, { align: 'center', weight: 600 }); }); ctx.restore(); }
// 6. tooltip : bulle d'info avec petite pointe
function tooltip(ctx, t, { x, y, text, delay = 0, color = C.ink, size = 28 }) { const q = _in(t, delay, .35); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; ctx.font = `600 ${size}px Inter`; const w = ctx.measureText(text).width + 40, h = size * 1.9; ctx.translate(x, y - (1 - q) * 14); ctx.fillStyle = color; _rr(ctx, -w / 2, -h - 14, w, h, 14); ctx.fill(); ctx.beginPath(); ctx.moveTo(-10, -14); ctx.lineTo(10, -14); ctx.lineTo(0, 0); ctx.fill(); txt(ctx, text, 0, -14 - h / 2 + size * .36, size, '#fff', { align: 'center', weight: 600, ls: -.02 }); ctx.restore(); }
// 7. callout : encadré avec barre de couleur à gauche
function callout(ctx, t, { x, y, w = 700, text, color = C.amber, delay = 0, size = 32, title }) { const q = _in(t, delay, .5); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; ctx.translate((1 - q) * -30, 0); const h = title ? 150 : 100; ctx.fillStyle = C.mist; _rr(ctx, x, y, w, h, 18); ctx.fill(); ctx.fillStyle = color; _rr(ctx, x, y, 12, h, 6); ctx.fill(); if (title) txt(ctx, title, x + 40, y + 52, size, color, { weight: 800 }); txt(ctx, text, x + 40, y + (title ? 106 : 62), size, C.ink, { weight: 600 }); ctx.restore(); }
// 8. bracket : accolade qui se dessine
function bracket(ctx, t, { x, y, h = 300, side = 'right', color = C.blue, delay = 0 }) { const p = ease.out(seg(t, delay, delay + .6)); if (p <= 0) return; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 6; ctx.lineCap = 'round'; const s = side === 'right' ? 1 : -1, hh = h * p; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 26 * s, y, x + 26 * s, y + 30); ctx.lineTo(x + 26 * s, y + hh / 2 - 20); ctx.quadraticCurveTo(x + 26 * s, y + hh / 2, x + 52 * s, y + hh / 2); ctx.quadraticCurveTo(x + 26 * s, y + hh / 2, x + 26 * s, y + hh / 2 + 20); ctx.lineTo(x + 26 * s, y + hh - 30); ctx.quadraticCurveTo(x + 26 * s, y + hh, x, y + hh); ctx.stroke(); ctx.restore(); }
// 9. highlightBox : rectangle qui se trace autour d'une zone
function highlightBox(ctx, t, { x, y, w, h, color = C.blue, delay = 0, lw = 5 }) { const p = ease.inout(seg(t, delay, delay + .7)); if (p <= 0) return; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'round'; const per = 2 * (w + h); ctx.setLineDash([per * p, per]); _rr(ctx, x, y, w, h, 14); ctx.stroke(); ctx.restore(); }
// 10. donut : camembert en anneau, parts = [{v,color,label}]
function donut(ctx, t, { cx, cy, r = 130, parts, delay = 0, lw = 44 }) { const p = ease.out(seg(t, delay, delay + 1)), tot = parts.reduce((s, q) => s + q.v, 0); if (p <= 0) return; ctx.save(); ctx.lineWidth = lw; let a0 = -Math.PI / 2; parts.forEach(q => { const a1 = a0 + q.v / tot * Math.PI * 2 * p; ctx.strokeStyle = q.color; ctx.beginPath(); ctx.arc(cx, cy, r, a0, Math.max(a0, a1 - .03)); ctx.stroke(); a0 = a1; }); ctx.restore(); }
// 11. sparkline : courbe qui se trace
function sparkline(ctx, t, { x, y, w = 500, h = 160, data, color = C.blue, delay = 0, dot = true }) { const p = ease.out(seg(t, delay, delay + 1)); if (p <= 0) return; const mn = Math.min(...data), mx = Math.max(...data), pt = i => [x + w * i / (data.length - 1), y + h - (data[i] - mn) / (mx - mn || 1) * h]; ctx.save(); ctx.strokeStyle = color; ctx.lineWidth = 6; ctx.lineJoin = ctx.lineCap = 'round'; ctx.beginPath(); const n = (data.length - 1) * p; let last; for (let i = 0; i <= Math.floor(n); i++) { const [px, py] = pt(i); i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); last = [px, py]; } if (n % 1 > 0 && Math.floor(n) < data.length - 1) { const [a, b] = pt(Math.floor(n)), [c, d] = pt(Math.floor(n) + 1), f = n % 1; last = [a + (c - a) * f, b + (d - b) * f]; ctx.lineTo(...last); } ctx.stroke(); if (dot && last) { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(last[0], last[1], 11, 0, 7); ctx.fill(); } ctx.restore(); }
// 12. gauge : jauge demi-cercle
function gauge(ctx, t, { cx, cy, r = 150, value = .7, color = C.blue, delay = 0, label }) { const p = ease.out(seg(t, delay, delay + 1)) * value; ctx.save(); ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.strokeStyle = C.mist; ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, 2 * Math.PI); ctx.stroke(); ctx.strokeStyle = color; ctx.beginPath(); ctx.arc(cx, cy, r, Math.PI, Math.PI + p * Math.PI); ctx.stroke(); txt(ctx, (label != null ? label : Math.round(p * 100) + ' %'), cx, cy - 6, 56, C.ink, { align: 'center', weight: 800, font: 'Inter Display' }); ctx.restore(); }
// 13. stepper : étapes numérotées 1-2-3, l'actif avance
function stepper(ctx, t, { x, y, steps, gap = 260, delay = 0, per = .7, color = C.blue }) { const act = Math.floor(Math.max(0, t - delay) / per); ctx.save(); steps.forEach((s, i) => { const q = _in(t, delay + i * .15, .35), xx = x + i * gap, on = i <= act; ctx.globalAlpha = clamp(q * 2); if (i < steps.length - 1) { ctx.strokeStyle = i < act ? color : C.mist; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(xx + 40, y); ctx.lineTo(xx + gap - 40, y); ctx.stroke(); } ctx.fillStyle = on ? color : C.mist; ctx.beginPath(); ctx.arc(xx, y, 34, 0, 7); ctx.fill(); txt(ctx, i < act ? '✓' : String(i + 1), xx, y + 12, 34, on ? '#fff' : C.grey, { align: 'center', weight: 800 }); txt(ctx, s, xx, y + 78, 24, C.ink, { align: 'center', weight: 600 }); }); ctx.restore(); }
// 14. heatGrid : grille de cases qui s'allument (intensité pseudo-aléatoire stable)
function heatGrid(ctx, t, { x, y, cols = 12, rows = 6, cell = 54, color = C.blue, delay = 0, seed = 7 }) { const rnd = i => { const v = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453; return v - Math.floor(v); }; ctx.save(); for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const i = r * cols + c, q = _in(t, delay + (c + r) * .03, .3); if (q <= 0) continue; ctx.globalAlpha = q * (.15 + .85 * rnd(i)); ctx.fillStyle = color; _rr(ctx, x + c * (cell + 6), y + r * (cell + 6), cell, cell, 10); ctx.fill(); } ctx.restore(); }
// 15. fileTree : arborescence de fichiers [{name, depth, dir}]
function fileTree(ctx, t, { x, y, items, delay = 0, gap = 50, size = 30 }) { items.forEach((it, i) => { const q = _in(t, delay + i * .12, .3); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; ctx.translate((1 - q) * -20, 0); const xx = x + (it.depth || 0) * 44, yy = y + i * gap; icon3(ctx, it.dir ? 'folder' : 'list', xx + 16, yy - 9, 28, it.dir ? C.blue : C.grey, 3); txt(ctx, it.name, xx + 44, yy, size, C.ink, { font: 'JetBrains Mono', weight: 600, ls: 0 }); ctx.restore(); }); }
// 16. stars : note en étoiles
function stars(ctx, t, { cx, cy, value = 4.5, size = 64, delay = 0, color = C.amber }) { for (let i = 0; i < 5; i++) { const q = _in(t, delay + i * .1, .3); if (q <= 0) continue; const fill = clamp(value - i); ctx.save(); ctx.globalAlpha = q; const x = cx + (i - 2) * (size + 12); icon3(ctx, 'star', x, cy, size, C.mist, 3.4); if (fill > 0) { ctx.beginPath(); ctx.rect(x - size / 2, cy - size / 2, size * fill, size); ctx.clip(); icon3(ctx, 'star', x, cy, size, color, 3.4); } ctx.restore(); } }
// 17. avatars : pastilles de profils qui se chevauchent
function avatars(ctx, t, { cx, cy, n = 5, r = 44, colors = [C.blue, C.red, C.green, C.amber, C.ink], delay = 0 }) { const gap = r * 1.35; for (let i = 0; i < n; i++) { const q = _in(t, delay + i * .1, .35); if (q <= 0) continue; const x = cx + (i - (n - 1) / 2) * gap; ctx.save(); ctx.globalAlpha = q; ctx.translate(0, (1 - q) * 20); ctx.fillStyle = colors[i % colors.length]; ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, cy, r, 0, 7); ctx.fill(); ctx.stroke(); icon3(ctx, 'user', x, cy, r * 1.1, '#fff', 3); ctx.restore(); } }
// 18. radar : balayage circulaire
function radar(ctx, t, { cx, cy, r = 200, color = C.blue, delay = 0, blips = [[.5, .3], [.7, 2.2], [.35, 4]] }) { const q = _in(t, delay, .4); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; ctx.strokeStyle = C.mist; ctx.lineWidth = 4; [1, .66, .33].forEach(k => { ctx.beginPath(); ctx.arc(cx, cy, r * k, 0, 7); ctx.stroke(); }); ctx.beginPath(); ctx.moveTo(cx - r, cy); ctx.lineTo(cx + r, cy); ctx.moveTo(cx, cy - r); ctx.lineTo(cx, cy + r); ctx.stroke(); const a = (t - delay) * 2.6; ctx.strokeStyle = color; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); ctx.stroke(); blips.forEach(([k, ang]) => { const d = ((a - ang) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2), al = clamp(1 - d / 3); ctx.globalAlpha = q * al; ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(cx + Math.cos(ang) * r * k, cy + Math.sin(ang) * r * k, 12, 0, 7); ctx.fill(); }); ctx.restore(); }
// 19. waveform : barres de son animées
function waveform(ctx, t, { x, y, w = 600, h = 120, n = 32, color = C.blue, delay = 0 }) { const q = _in(t, delay, .4); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; ctx.fillStyle = color; const bw = w / n; for (let i = 0; i < n; i++) { const v = .25 + .75 * Math.abs(Math.sin(i * .7 + t * 6) * Math.sin(i * .23 + t * 2.1)); _rr(ctx, x + i * bw + 2, y + h / 2 - h * v / 2, bw - 4, h * v, 4); ctx.fill(); } ctx.restore(); }
// 20. orbit : points qui tournent autour d'un centre
function orbit(ctx, t, { cx, cy, r = 160, n = 3, color = C.blue, delay = 0, center }) { const q = _in(t, delay, .4); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; ctx.strokeStyle = C.mist; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke(); for (let i = 0; i < n; i++) { const a = (t - delay) * 1.2 + i * Math.PI * 2 / n; ctx.fillStyle = i ? color : C.red; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, 16, 0, 7); ctx.fill(); } if (center) txt(ctx, center, cx, cy + 14, 44, C.ink, { align: 'center', weight: 800 }); ctx.restore(); }
// 21. countdown : compte à rebours chiffré
function countdown(ctx, t, { cx, cy, from = 3, size = 220, color = C.blue, delay = 0 }) { const k = t - delay; if (k < 0 || k >= from) return; const n = from - Math.floor(k), f = k % 1, q = ease.out(seg(f, 0, .3)); ctx.save(); ctx.globalAlpha = q * (1 - ease.in(seg(f, .75, 1))); txt(ctx, String(n), cx, cy + size * .35 + (1 - q) * 30, size, color, { align: 'center', weight: 800, font: 'Inter Display' }); ctx.restore(); }
// 22. calendar : page de calendrier avec jour entouré
function calendar(ctx, t, { x, y, month = 'DÉC', day = 7, w = 300, color = C.red, delay = 0 }) { const q = _in(t, delay, .5); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; ctx.translate(0, (1 - q) * 30); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; _rr(ctx, x, y, w, w * 1.05, 24); ctx.fill(); ctx.stroke(); ctx.fillStyle = color; ctx.save(); _rr(ctx, x, y, w, w * .3, 24); ctx.clip(); ctx.fillRect(x, y, w, w * .3); ctx.restore(); txt(ctx, month, x + w / 2, y + w * .21, 38, '#fff', { align: 'center', weight: 800 }); txt(ctx, String(day), x + w / 2, y + w * .84, w * .45, C.ink, { align: 'center', weight: 800, font: 'Inter Display' }); ctx.restore(); }
// 23. podium : classement [{label, value}] (le 1er au milieu)
function podium(ctx, t, { cx, y, items, delay = 0, w = 200 }) { const order = [1, 0, 2], hs = [260, 190, 140], cols = [C.amber, C.grey, '#c88a5a']; order.forEach((idx, pos) => { const it = items[idx]; if (!it) return; const q = ease.out(seg(t, delay + pos * .15, delay + pos * .15 + .6)), h = hs[idx] * q, xx = cx + (pos - 1) * (w + 12) - w / 2; ctx.save(); ctx.fillStyle = cols[idx]; _rr(ctx, xx, y - h, w, h, 14); ctx.fill(); txt(ctx, String(idx + 1), xx + w / 2, y - h + 64, 54, '#fff', { align: 'center', weight: 800, font: 'Inter Display' }); ctx.globalAlpha = q; txt(ctx, it.label, xx + w / 2, y - h - 20, 28, C.ink, { align: 'center', weight: 700 }); ctx.restore(); }); }
// 24. flow : organigramme horizontal de boîtes reliées par des flèches
function flow(ctx, t, { x, y, nodes, w = 210, h = 90, gap = 70, delay = 0, color = C.blue }) { nodes.forEach((s, i) => { const q = _in(t, delay + i * .3, .4), xx = x + i * (w + gap); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; ctx.fillStyle = i === nodes.length - 1 ? color : '#fff'; ctx.strokeStyle = i === nodes.length - 1 ? color : C.ink; ctx.lineWidth = 3.5; _rr(ctx, xx, y, w, h, 18); ctx.fill(); ctx.stroke(); txt(ctx, s, xx + w / 2, y + h / 2 + 10, 28, i === nodes.length - 1 ? '#fff' : C.ink, { align: 'center', weight: 700 }); if (i < nodes.length - 1) { const k = _in(t, delay + i * .3 + .25, .3); ctx.strokeStyle = C.grey; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(xx + w + 10, y + h / 2); ctx.lineTo(xx + w + 10 + (gap - 20) * k, y + h / 2); ctx.stroke(); } ctx.restore(); }); }
// 25. table : tableau [cols] / [rows]
function table(ctx, t, { x, y, cols, rows, colW = 220, rowH = 76, delay = 0 }) { ctx.save(); cols.forEach((c, j) => { const q = _in(t, delay + j * .08, .3); ctx.globalAlpha = q; ctx.fillStyle = C.blue; if (!j) { _rr(ctx, x, y, colW * cols.length, rowH, 16); ctx.fill(); } txt(ctx, c, x + j * colW + 24, y + rowH / 2 + 10, 28, '#fff', { weight: 700 }); }); rows.forEach((r, i) => { const q = _in(t, delay + .3 + i * .15, .35); ctx.globalAlpha = q; const yy = y + rowH * (i + 1); ctx.fillStyle = i % 2 ? '#fff' : C.mist; ctx.fillRect(x, yy, colW * cols.length, rowH); r.forEach((c, j) => txt(ctx, String(c), x + j * colW + 24, yy + rowH / 2 + 10, 28, C.ink, { weight: j ? 600 : 700 })); }); ctx.restore(); }
// 26. quote : citation avec guillemet bleu
function quote(ctx, t, { x, y, w = 760, text, author, delay = 0, size = 40 }) { const q = _in(t, delay, .5); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; ctx.translate(0, (1 - q) * 24); txt(ctx, '“', x, y + 80, 150, C.blue, { weight: 800, font: 'Inter Display' }); const words = text.split(' '); let line = '', yy = y + 90, lines = []; ctx.font = `600 ${size}px Inter`; words.forEach(wd => { const tst = line ? line + ' ' + wd : wd; if (ctx.measureText(tst).width > w - 90 && line) { lines.push(line); line = wd; } else line = tst; }); lines.push(line); lines.forEach((l, i) => txt(ctx, l, x + 90, yy + i * size * 1.3, size, C.ink, { weight: 600 })); if (author) txt(ctx, '— ' + author, x + 90, yy + lines.length * size * 1.3 + 14, 28, C.grey, { weight: 600 }); ctx.restore(); }
// 27. lowerThird : bandeau nom + sous-titre (barre bleue qui se déploie)
function lowerThird(ctx, t, { x = 120, y = 1250, text, sub, delay = 0, color = C.blue }) { const p = ease.out(seg(t, delay, delay + .5)), q = _in(t, delay + .2, .4); if (p <= 0) return; ctx.save(); ctx.fillStyle = color; _rr(ctx, x, y, 10, 100 * p, 5); ctx.fill(); ctx.globalAlpha = q; txt(ctx, text, x + 34, y + 42 + (1 - q) * 14, 42, C.ink, { weight: 800 }); if (sub) txt(ctx, sub, x + 34, y + 88 + (1 - q) * 14, 28, C.grey, { weight: 600 }); ctx.restore(); }
// 28. likeSubscribe : « like » + « abonne-toi » (cœur qui se remplit, cloche qui sonne) — pour la fin de vidéo
function likeSubscribe(ctx, t, { cx = 540, cy = 900, delay = 0 }) { const q = _in(t, delay, .5); if (q <= 0) return; const k = ease.out(seg(t, delay + .6, delay + .9)), b = ease.out(seg(t, delay + 1.3, delay + 1.6)); ctx.save(); ctx.globalAlpha = q; ctx.translate(0, (1 - q) * 30); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; _rr(ctx, cx - 340, cy - 70, 300, 140, 28); ctx.fill(); ctx.stroke(); if (k > 0) { ctx.save(); ctx.translate(cx - 270, cy); ctx.scale(1 + .25 * Math.sin(k * Math.PI), 1 + .25 * Math.sin(k * Math.PI)); ctx.translate(-(cx - 270), -cy); ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(cx - 270, cy + 26); ctx.bezierCurveTo(cx - 310, cy - 2, cx - 302, cy - 30, cx - 276, cy - 26); ctx.bezierCurveTo(cx - 270, cy - 24, cx - 270, cy - 18, cx - 270, cy - 16); ctx.bezierCurveTo(cx - 270, cy - 18, cx - 270, cy - 24, cx - 264, cy - 26); ctx.bezierCurveTo(cx - 238, cy - 30, cx - 230, cy - 2, cx - 270, cy + 26); ctx.fill(); ctx.restore(); } else icon3(ctx, 'heart', cx - 270, cy, 52, C.ink, 3.4); txt(ctx, 'Like', cx - 190, cy + 14, 40, C.ink, { weight: 800 }); ctx.fillStyle = b > .01 ? C.blue : '#fff'; ctx.strokeStyle = C.blue; _rr(ctx, cx + 10, cy - 70, 330, 140, 28); ctx.fill(); ctx.stroke(); ctx.save(); ctx.translate(cx + 74, cy - 4); ctx.rotate(Math.sin(Math.max(0, t - delay - 1.6) * 14) * .35 * (1 - ease.in(seg(t, delay + 1.6, delay + 2.2)))); icon3(ctx, 'bell', 0, 0, 52, b > .01 ? '#fff' : C.blue, 3.4); ctx.restore(); txt(ctx, 'Abonne-toi', cx + 118, cy + 14, 36, b > .01 ? '#fff' : C.blue, { weight: 800 }); ctx.restore(); }
// 29. qrBox : faux QR code (motif pseudo-aléatoire stable)
function qrBox(ctx, t, { cx, cy, size = 300, seed = 3, delay = 0 }) { const q = _in(t, delay, .5); if (q <= 0) return; const n = 21, c = size / n, x0 = cx - size / 2, y0 = cy - size / 2, rnd = i => { const v = Math.sin(i * 91.7 + seed * 17.3) * 43758.5453; return v - Math.floor(v); }; ctx.save(); ctx.globalAlpha = q; ctx.fillStyle = '#fff'; ctx.fillRect(x0 - 16, y0 - 16, size + 32, size + 32); ctx.fillStyle = C.ink; const eye = (ex, ey) => { ctx.fillRect(ex, ey, c * 7, c * 7); ctx.fillStyle = '#fff'; ctx.fillRect(ex + c, ey + c, c * 5, c * 5); ctx.fillStyle = C.ink; ctx.fillRect(ex + c * 2, ey + c * 2, c * 3, c * 3); }; eye(x0, y0); eye(x0 + c * 14, y0); eye(x0, y0 + c * 14); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { if ((i < 8 && j < 8) || (i > 12 && j < 8) || (i < 8 && j > 12)) continue; if (rnd(i * n + j) > .5) ctx.fillRect(x0 + i * c, y0 + j * c, c, c); } ctx.restore(); }
// 30. codeBlock : code coloré, lignes = [[mot, couleur], …] ou chaînes
function codeBlock(ctx, t, { x, y, w = 800, lines, delay = 0, size = 30, gap = 52 }) { const q = _in(t, delay, .4); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; ctx.fillStyle = C.deep; _rr(ctx, x, y, w, lines.length * gap + 50, 22); ctx.fill(); lines.forEach((ln, i) => { const a = _in(t, delay + .2 + i * .15, .3); ctx.globalAlpha = q * a; let xx = x + 34; (typeof ln === 'string' ? [[ln, '#e6ebff']] : ln).forEach(([s, col]) => { const wd = txt(ctx, s, xx, y + 54 + i * gap, size, col || '#e6ebff', { font: 'JetBrains Mono', weight: 600, ls: 0 }); xx += (wd != null ? wd : s.length * size * .6); }); }); ctx.restore(); }
// 31. kanban : colonnes de cartes [{title, cards:[…]}]
function kanban(ctx, t, { x, y, cols, colW = 260, delay = 0 }) { cols.forEach((c, j) => { const q = _in(t, delay + j * .2, .4); ctx.save(); ctx.globalAlpha = q; const xx = x + j * (colW + 20); ctx.fillStyle = C.mist; _rr(ctx, xx, y, colW, 120 + c.cards.length * 100, 18); ctx.fill(); txt(ctx, c.title, xx + 24, y + 54, 28, C.grey, { weight: 800 }); c.cards.forEach((s, i) => { const k = _in(t, delay + .4 + j * .2 + i * .2, .35); ctx.globalAlpha = q * k; ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 2.5; _rr(ctx, xx + 16, y + 80 + i * 100 + (1 - k) * 20, colW - 32, 80, 14); ctx.fill(); ctx.stroke(); txt(ctx, s, xx + 34, y + 130 + i * 100 + (1 - k) * 20, 26, C.ink, { weight: 600 }); }); ctx.restore(); }); }
// 32. network : graphe de nœuds reliés (le nœud 0 devient rouge à `alertAt`)
function network(ctx, t, { cx, cy, r = 190, n = 7, delay = 0, alertAt }) { const pts = [[cx, cy]]; for (let i = 0; i < n - 1; i++) { const a = i / (n - 1) * Math.PI * 2 - Math.PI / 2; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r * 1.05]); } ctx.save(); pts.forEach((p, i) => { if (!i) return; const q = _in(t, delay + i * .12, .4); ctx.globalAlpha = q; ctx.strokeStyle = C.mist; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); ctx.lineTo(pts[0][0] + (p[0] - pts[0][0]) * q, pts[0][1] + (p[1] - pts[0][1]) * q); ctx.stroke(); const nx = pts[(i % (n - 1)) + 1]; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] + (nx[0] - p[0]) * q, p[1] + (nx[1] - p[1]) * q); ctx.stroke(); }); pts.forEach((p, i) => { const q = _in(t, delay + i * .12, .4), al = alertAt != null && t >= alertAt + i * .1; ctx.globalAlpha = q; ctx.fillStyle = al ? C.red : i ? C.ink : C.blue; ctx.beginPath(); ctx.arc(p[0], p[1], i ? 22 : 34, 0, 7); ctx.fill(); }); ctx.restore(); }
// 33. shieldCheck : bouclier dont la coche se trace (state 'ok' vert / 'alert' rouge avec croix)
function shieldCheck(ctx, t, { cx, cy, size = 220, state = 'ok', delay = 0 }) { const q = _in(t, delay, .5), k = ease.out(seg(t, delay + .4, delay + .9)); if (q <= 0) return; const col = state === 'ok' ? C.green : C.red; ctx.save(); ctx.globalAlpha = q; icon3(ctx, 'shield', cx, cy, size, col, 4); ctx.strokeStyle = col; ctx.lineWidth = 8; ctx.lineCap = ctx.lineJoin = 'round'; ctx.translate(cx - size / 2, cy - size / 2); ctx.scale(size / 48, size / 48); ctx.setLineDash([60, 60]); ctx.lineDashOffset = 60 * (1 - k); ctx.lineWidth = 4.4; ctx.stroke(_P(state === 'ok' ? 'M16 24l6 6 11-12' : 'M17 17l14 14M31 17L17 31')); ctx.restore(); }
// 34. scan : ligne de balayage sur un rectangle (analyse en cours)
function scan(ctx, t, { x, y, w, h, color = C.blue, delay = 0, cycle = 1.6 }) { const q = _in(t, delay, .3); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; ctx.strokeStyle = color; ctx.lineWidth = 4; _rr(ctx, x, y, w, h, 16); ctx.stroke(); const f = ((t - delay) % cycle) / cycle, yy = y + h * (f < .5 ? f * 2 : 2 - f * 2); ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x + 8, yy); ctx.lineTo(x + w - 8, yy); ctx.stroke(); ctx.restore(); }
// 35. bigStat : gros chiffre + unité + légende
function bigStat(ctx, t, { cx, cy, value, unit = '', label, color = C.blue, delay = 0, size = 150 }) { const q = _in(t, delay, .6), n = ease.out(seg(t, delay, delay + 1)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; const v = typeof value === 'number' ? (Number.isInteger(value) ? Math.round(value * n) : (value * n).toFixed(1)) : value; txt(ctx, v + unit, cx, cy, size, color, { align: 'center', weight: 800, font: 'Inter Display' }); if (label) txt(ctx, label, cx, cy + 60, 34, C.grey, { align: 'center', weight: 600 }); ctx.restore(); }
// 36. marquee : bandeau de texte qui défile en boucle (dans une zone x 120–960)
function marquee(ctx, t, { y, text, size = 34, color = C.grey, speed = 90, delay = 0 }) { const q = _in(t, delay, .4); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; ctx.beginPath(); ctx.rect(120, y - size * 1.2, 840, size * 1.8); ctx.clip(); ctx.font = `700 ${size}px Inter`; const unit = text + '   ·   ', w = ctx.measureText(unit).width, off = ((t - delay) * speed) % w; for (let k = -1; k < Math.ceil(840 / w) + 1; k++) txt(ctx, unit, 120 + k * w - off, y, size, color, { weight: 700, ls: 0 }); ctx.restore(); }
// 37. spinner : arc qui tourne (chargement)
function spinner(ctx, t, { cx, cy, r = 50, color = C.blue, delay = 0, lw = 12 }) { const q = _in(t, delay, .3); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.strokeStyle = C.mist; ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.stroke(); const a = (t - delay) * 6; ctx.strokeStyle = color; ctx.beginPath(); ctx.arc(cx, cy, r, a, a + 1.6); ctx.stroke(); ctx.restore(); }
// 38. typingDots : trois points « en train d'écrire »
function typingDots(ctx, t, { cx, cy, delay = 0, color = C.grey }) { const q = _in(t, delay, .3); if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; ctx.fillStyle = C.mist; _rr(ctx, cx - 70, cy - 36, 140, 72, 36); ctx.fill(); ctx.fillStyle = color; for (let i = 0; i < 3; i++) { const y = cy - Math.max(0, Math.sin((t - delay) * 8 - i * .8)) * 10; ctx.beginPath(); ctx.arc(cx - 32 + i * 32, y, 9, 0, 7); ctx.fill(); } ctx.restore(); }
const KIT3 = ['icon3', 'iconIn', 'badge', 'progressBar', 'toggle', 'slider', 'tabs', 'tooltip', 'callout', 'bracket', 'highlightBox', 'donut', 'sparkline', 'gauge', 'stepper', 'heatGrid', 'fileTree', 'stars', 'avatars', 'radar', 'waveform', 'orbit', 'countdown', 'calendar', 'podium', 'flow', 'table', 'quote', 'lowerThird', 'likeSubscribe', 'qrBox', 'codeBlock', 'kanban', 'network', 'shieldCheck', 'scan', 'bigStat', 'marquee', 'spinner', 'typingDots'];
