// Visages façon Roblox — « Le mieux c'est ». 40 expressions, dessinées sur un canvas 512 × 512 (repère 256 × 256 à ×2).
//   P.setFace('nom', bouche 0–1)   (hero.js / serveur.js)      VISAGES = liste { id, nom } pour les planches
// Yeux rouges lumineux (redeyes, redeyes_dark) : le visage devient émissif (hero.js) → les yeux brillent même dans le noir.
// Les 6 d'origine (neutral, happy, angry, surprised, pain, dizzy) sont inchangées ; `open` (0–1) ouvre la bouche quand c'est prévu.
export const VISAGES = [
  ['neutral', 'Neutre'], ['happy', 'Content'], ['grin', 'Grand sourire'], ['laugh', 'Mort de rire'], ['proud', 'Fier'], ['relieved', 'Soulagé'],
  ['wink', "Clin d'œil"], ['love', 'Amoureux'], ['star', 'Émerveillé'], ['money', 'Billets'], ['cool', 'Trop cool'], ['smirk', 'Sourire en coin'],
  ['tongue', 'Langue tirée'], ['kiss', 'Bisou'], ['blush', 'Timide'], ['nervous', 'Gêné'], ['surprised', 'Surpris'], ['shocked', 'Choqué'],
  ['scared', 'Terrifié'], ['angry', 'Énervé'], ['furious', 'Furieux'], ['scream', 'Hurle'], ['evil', 'Diabolique'], ['determined', 'Déterminé'],
  ['sad', 'Triste'], ['cry', 'Pleure'], ['sob', 'Fond en larmes'], ['pain', 'Aïe'], ['dizzy', 'Sonné'], ['dead', 'K.O.'],
  ['sick', 'Malade'], ['disgusted', 'Dégoûté'], ['suspicious', 'Méfiant'], ['skeptical', 'Pas convaincu'], ['bored', 'Blasé'], ['sleepy', 'Endormi'],
  ['thinking', 'Pensif'], ['confused', 'Perdu'], ['crazy', 'Fou'], ['innocent', 'Innocent'],
  ['redeyes', 'Yeux rouges'], ['redeyes_dark', 'Yeux rouges (ombre)'],
].map(([id, nom]) => ({ id, nom }));

const INK = '#15110e', BROW = '#2b1d14', MOUTH = '#3b0d10', TONGUE = '#e06b75', TEETH = '#f7f4ec', TEAR = '#5ab8ff';

// les deux reflets rouges (yeux lumineux) ; a = opacité. Dessinés aussi seuls dans drawGlow → carte émissive (seuls les yeux brillent)
function flares(X, a = 1) {
  [[96, 110], [160, 110]].forEach(([x, y]) => {
    let g = X.createRadialGradient(x, y, 0, x, y, 66); g.addColorStop(0, `rgba(255,40,30,${.9 * a})`); g.addColorStop(.3, `rgba(220,0,0,${.5 * a})`); g.addColorStop(1, 'rgba(160,0,0,0)'); X.fillStyle = g; X.beginPath(); X.arc(x, y, 66, 0, 7); X.fill();
    g = X.createLinearGradient(x - 90, 0, x + 90, 0); g.addColorStop(0, 'rgba(255,30,20,0)'); g.addColorStop(.5, `rgba(255,130,110,${a})`); g.addColorStop(1, 'rgba(255,30,20,0)'); X.fillStyle = g; X.beginPath(); X.ellipse(x, y, 90, 4, 0, 0, 7); X.fill();
    X.fillStyle = `rgba(255,90,80,${.6 * a})`; X.beginPath(); X.ellipse(x, y, 3.5, 20, 0, 0, 7); X.fill();
    g = X.createRadialGradient(x, y, 0, x, y, 17); g.addColorStop(0, '#ffffff'); g.addColorStop(.35, '#ffd9d2'); g.addColorStop(1, 'rgba(255,40,30,0)'); X.fillStyle = g; X.beginPath(); X.arc(x, y, 17, 0, 7); X.fill(); });
}
export function drawGlow(ctx, e) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, 512, 512); ctx.setTransform(2, 0, 0, 2, 0, 0);
  if (e.startsWith('redeyes')) flares(ctx, 1);
}
// teinte de toute la tête (couleur, force) pour les expressions qui changent la couleur du visage : appliquée sur la tête entière par hero.js
export const TEINTES = { furious: ['#e01818', .8], sick: ['#50b43c', .5], redeyes_dark: ['#060203', .95] };
export function drawFace(ctx, e, open = 0, o = {}) {
  const W = 512; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, W); ctx.setTransform(2, 0, 0, 2, 0, 0);
  const X = ctx, L = 96, Rr = 160, EY = 110;
  const path = (w, c = INK) => { X.strokeStyle = c; X.lineWidth = w; X.lineCap = 'round'; X.lineJoin = 'round'; };
  const eye = (x, y, sx = 1, sy = 1, shine = true) => { X.fillStyle = INK; X.beginPath(); X.ellipse(x, y, 13 * sx, 19 * sy, 0, 0, 7); X.fill(); if (shine) { X.fillStyle = '#fff'; X.beginPath(); X.ellipse(x + 4 * sx, y - 7 * sy, 4.5 * Math.min(1, sx), 6 * Math.min(1, sy), 0, 0, 7); X.fill(); } };
  const eyeLid = (x, y, f, dx = 0) => { X.save(); X.beginPath(); X.rect(x - 20, y - 19 + 38 * f, 40, 60); X.clip(); eye(x + dx, y, 1, 1, f < .45); X.restore(); path(6); X.beginPath(); X.moveTo(x - 16, y - 19 + 38 * f); X.lineTo(x + 16, y - 19 + 38 * f); X.stroke(); };
  const brow = (x, y, a, w = 7) => { path(w, BROW); X.beginPath(); X.moveTo(x - 17, y + a); X.lineTo(x + 17, y - a); X.stroke(); };
  const arcEye = (x, y, up = true, w = 7) => { path(w); X.beginPath(); up ? X.arc(x, y + 6, 13, 1.1 * Math.PI, 1.9 * Math.PI) : X.arc(x, y - 6, 13, .1 * Math.PI, .9 * Math.PI); X.stroke(); };   // ^ (rieur) / ‿ (paupière fermée)
  const smile = (r = 34, y = 150, w = 7, a0 = .22, a1 = .78) => { path(w); X.beginPath(); X.arc(128, y, r, a0 * Math.PI, a1 * Math.PI); X.stroke(); };
  const frown = (y = 196, r = 26) => { path(7); X.beginPath(); X.arc(128, y, r, 1.2 * Math.PI, 1.8 * Math.PI); X.stroke(); };
  const flat = (y = 172, w = 30, dx = 0) => { path(7); X.beginPath(); X.moveTo(128 - w + dx, y); X.lineTo(128 + w + dx, y); X.stroke(); };
  const mouthO = (o, y = 172, x = 128) => { X.fillStyle = MOUTH; X.beginPath(); X.ellipse(x, y, 20 + 8 * o, 6 + 20 * o, 0, 0, 7); X.fill(); X.fillStyle = TEETH; X.fillRect(x - 16, y - 6 - 18 * o, 32, 5 + 4 * o); X.fillStyle = TONGUE; X.beginPath(); X.ellipse(x, y + 8 + 10 * o, 11, 3 + 6 * o, 0, 0, 7); X.fill(); };
  const bigOpen = (y = 150, r = 34, a0 = .05, a1 = .95) => { X.fillStyle = MOUTH; X.beginPath(); X.arc(128, y, r, a0 * Math.PI, a1 * Math.PI); X.closePath(); X.fill(); X.fillStyle = TEETH; X.fillRect(128 - r * .7, y + 2, r * 1.4, 7); X.fillStyle = TONGUE; X.beginPath(); X.ellipse(128, y + r * .72, r * .42, r * .2, 0, 0, 7); X.fill(); };
  const teethBar = (y = 170, w = 36, h = 18, curve = 0) => { X.fillStyle = TEETH; X.strokeStyle = INK; X.lineWidth = 5; X.beginPath(); X.moveTo(128 - w, y - curve); X.quadraticCurveTo(128, y + curve, 128 + w, y - curve); X.lineTo(128 + w, y + h - curve); X.quadraticCurveTo(128, y + h + curve * 1.4, 128 - w, y + h - curve); X.closePath(); X.fill(); X.stroke();
    X.lineWidth = 3; X.beginPath(); X.moveTo(128 - w, y + h / 2); X.lineTo(128 + w, y + h / 2); for (let i = -2; i <= 2; i++) { X.moveTo(128 + i * w / 3, y - 2); X.lineTo(128 + i * w / 3, y + h + 2); } X.stroke(); };
  const wavy = (y = 174, w = 30, amp = 5, n = 4) => { path(6); X.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40; X.lineTo(128 - w + 2 * w * u, y + Math.sin(u * Math.PI * n) * amp); } X.stroke(); };
  const tongueOut = (x = 128, y = 172, a = 0) => { X.save(); X.translate(x, y); X.rotate(a); X.fillStyle = TONGUE; X.strokeStyle = '#b8434f'; X.lineWidth = 3; X.beginPath(); X.moveTo(-13, 0); X.lineTo(-13, 16); X.arc(0, 16, 13, Math.PI, 0, true); X.lineTo(13, 0); X.closePath(); X.fill(); X.stroke(); X.beginPath(); X.moveTo(0, 4); X.lineTo(0, 18); X.stroke(); X.restore(); };
  const drop = (x, y, s = 1, c = TEAR) => { X.fillStyle = c; X.beginPath(); X.moveTo(x, y - 14 * s); X.bezierCurveTo(x + 10 * s, y - 2 * s, x + 9 * s, y + 9 * s, x, y + 9 * s); X.bezierCurveTo(x - 9 * s, y + 9 * s, x - 10 * s, y - 2 * s, x, y - 14 * s); X.fill(); X.fillStyle = 'rgba(255,255,255,.7)'; X.beginPath(); X.ellipse(x - 3 * s, y + 1 * s, 2.2 * s, 3.5 * s, 0, 0, 7); X.fill(); };
  const stream = (x, y0, y1, w = 9) => { X.fillStyle = TEAR; X.globalAlpha = .9; X.beginPath(); X.roundRect(x - w / 2, y0, w, y1 - y0, w / 2); X.fill(); X.globalAlpha = 1; };
  const heart = (x, y, s = 1) => { X.fillStyle = '#ff3b5c'; X.beginPath(); X.moveTo(x, y + 14 * s); X.bezierCurveTo(x - 26 * s, y - 4 * s, x - 12 * s, y - 22 * s, x, y - 9 * s); X.bezierCurveTo(x + 12 * s, y - 22 * s, x + 26 * s, y - 4 * s, x, y + 14 * s); X.fill(); X.fillStyle = 'rgba(255,255,255,.7)'; X.beginPath(); X.ellipse(x - 8 * s, y - 8 * s, 3 * s, 4 * s, -.5, 0, 7); X.fill(); };
  const star = (x, y, r = 17, c = '#ffd23f') => { X.fillStyle = c; X.strokeStyle = '#c98a00'; X.lineWidth = 3; X.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? r * .45 : r; X.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } X.closePath(); X.fill(); X.stroke(); };
  const txt = (s, x, y, size, c = INK, rot = 0) => { X.save(); X.translate(x, y); X.rotate(rot); X.fillStyle = c; X.font = `900 ${size}px Arial Black, Arial, sans-serif`; X.textAlign = 'center'; X.textBaseline = 'middle'; X.fillText(s, 0, 0); X.restore(); };
  const xEye = (x, y, s = 13) => { path(8); X.beginPath(); X.moveTo(x - s, y - s * .8); X.lineTo(x + s, y + s * .8); X.moveTo(x + s, y - s * .8); X.lineTo(x - s, y + s * .8); X.stroke(); };
  const spiral = (x, y) => { path(5); X.beginPath(); for (let a = 0; a < 13; a += .2) X.lineTo(x + Math.cos(a) * a * 1.3, y + Math.sin(a) * a * 1.3); X.stroke(); };
  const cheeks = (a = .22, big = 1) => { X.fillStyle = `rgba(235,120,110,${a})`; [[66, 150], [190, 150]].forEach(([x, y]) => { X.beginPath(); X.ellipse(x, y, 20 * big, 12 * big, 0, 0, 7); X.fill(); }); };
  const tint = (c) => { if (o.teteTeinte) return; X.save(); X.filter = 'blur(7px)'; X.fillStyle = c; X.beginPath(); X.roundRect(20, 20, 216, 216, 62); X.fill(); X.restore(); };
  const vein = (x, y) => { path(5, '#d0202e'); [[1, 1], [-1, 1], [1, -1], [-1, -1]].forEach(([a, b]) => { X.beginPath(); X.moveTo(x + a * 3, y + b * 3); X.quadraticCurveTo(x + a * 12, y + b * 3, x + a * 12, y + b * 12); X.stroke(); }); };

  const normalCheeks = !['sick', 'furious', 'blush', 'dead', 'scared', 'redeyes', 'redeyes_dark'].includes(e); if (normalCheeks) cheeks();

  switch (e) {
    case 'angry': eye(L, 112, 1, .85); eye(Rr, 112, 1, .85); brow(L, 86, -9, 9); brow(Rr, 86, 9, 9); if (open > .05) mouthO(open * .8, 176); else frown(); break;
    case 'happy': eye(L, 108); eye(Rr, 108); if (open > .05) bigOpen(150, 32, .1, .9); else smile(); break;
    case 'surprised': eye(L, 104, 1.15, 1.2); eye(Rr, 104, 1.15, 1.2); brow(L, 70, -2, 6); brow(Rr, 70, 2, 6); mouthO(.8, 176); break;
    case 'pain': xEye(L, 110); xEye(Rr, 110); mouthO(.5, 176); break;
    case 'dizzy': spiral(L, 110); spiral(Rr, 110); mouthO(.25, 178); break;
    case 'grin': eye(L, 106); eye(Rr, 106); brow(L, 78, 3, 6); brow(Rr, 78, -3, 6); X.fillStyle = TEETH; X.strokeStyle = INK; X.lineWidth = 6; X.beginPath(); X.arc(128, 140, 42, .08 * Math.PI, .92 * Math.PI); X.closePath(); X.fill(); X.stroke(); path(3); X.beginPath(); X.moveTo(90, 150); X.quadraticCurveTo(128, 162, 166, 150); X.stroke(); break;
    case 'laugh': arcEye(L, 108); arcEye(Rr, 108); bigOpen(146, 38); drop(58, 120, .8); drop(198, 120, .8); break;
    case 'proud': arcEye(L, 108); arcEye(Rr, 108); brow(L, 82, 4, 6); brow(Rr, 82, -4, 6); smile(30, 146, 7, .15, .6); break;
    case 'relieved': arcEye(L, 112, false); arcEye(Rr, 112, false); smile(26, 150, 6); drop(196, 82, .9); break;
    case 'wink': eye(L, 108); arcEye(Rr, 110); brow(L, 80, -2, 6); smile(30, 146, 7, .1, .75); tongueOut(146, 174, -.3); break;
    case 'love': heart(L, 108, 1.15); heart(Rr, 108, 1.15); cheeks(.35, 1.1); smile(28, 150, 6); break;
    case 'star': star(L, 108, 21); star(Rr, 108, 21); bigOpen(150, 26, .1, .9); break;
    case 'money': txt('$', L, 110, 48, '#12a05a'); txt('$', Rr, 110, 48, '#12a05a'); bigOpen(150, 30, .1, .9); break;
    case 'cool': X.fillStyle = '#121418'; [[L, 108], [Rr, 108]].forEach(([x, y]) => { X.beginPath(); X.roundRect(x - 27, y - 15, 54, 30, [4, 4, 14, 14]); X.fill(); }); X.fillRect(L + 22, 100, Rr - L - 44, 7); X.fillRect(60, 100, 10, 6); X.fillRect(186, 100, 10, 6);
      X.fillStyle = 'rgba(255,255,255,.35)'; [[L, 108], [Rr, 108]].forEach(([x, y]) => { X.beginPath(); X.moveTo(x - 18, y + 8); X.lineTo(x - 6, y - 10); X.lineTo(x + 2, y - 10); X.lineTo(x - 10, y + 8); X.fill(); }); smile(28, 146, 7, .1, .55); break;
    case 'smirk': eyeLid(L, 110, .25); eyeLid(Rr, 110, .25); brow(L, 84, 0, 6); brow(Rr, 74, 5, 7); path(7); X.beginPath(); X.moveTo(104, 174); X.quadraticCurveTo(140, 178, 160, 160); X.stroke(); break;
    case 'tongue': arcEye(L, 108); arcEye(Rr, 108); bigOpen(148, 28, .12, .88); tongueOut(128, 166); break;
    case 'kiss': arcEye(L, 112, false); eye(Rr, 108); path(6); X.beginPath(); X.moveTo(118, 156); X.quadraticCurveTo(140, 164, 122, 172); X.quadraticCurveTo(140, 180, 118, 188); X.stroke(); heart(176, 168, .6); break;
    case 'blush': cheeks(.5, 1.25); eye(L, 116, .85, .85); eye(Rr, 116, .85, .85); brow(L, 90, 4, 5); brow(Rr, 90, -4, 5); smile(16, 158, 5); path(3, '#c95a50'); [[58, 146], [64, 146], [70, 146], [186, 146], [192, 146], [198, 146]].forEach(([x, y]) => { X.beginPath(); X.moveTo(x, y - 5); X.lineTo(x - 3, y + 5); X.stroke(); }); break;
    case 'nervous': eye(L, 110, .95, .95); eye(Rr, 110, .95, .95); brow(L, 82, 6, 6); brow(Rr, 82, -6, 6); wavy(172, 28, 4, 5); drop(200, 86, 1.1); break;
    case 'shocked': X.fillStyle = '#fff'; X.strokeStyle = INK; X.lineWidth = 6; [[L, 104], [Rr, 104]].forEach(([x, y]) => { X.beginPath(); X.ellipse(x, y, 20, 25, 0, 0, 7); X.fill(); X.stroke(); X.fillStyle = INK; X.beginPath(); X.arc(x, y, 5, 0, 7); X.fill(); X.fillStyle = '#fff'; });
      brow(L, 66, -3, 6); brow(Rr, 66, 3, 6); X.fillStyle = MOUTH; X.beginPath(); X.ellipse(128, 186, 22, 32, 0, 0, 7); X.fill(); X.fillStyle = TONGUE; X.beginPath(); X.ellipse(128, 206, 12, 7, 0, 0, 7); X.fill(); break;
    case 'scared': cheeks(.08); X.fillStyle = '#fff'; X.strokeStyle = INK; X.lineWidth = 5; [[L, 106], [Rr, 106]].forEach(([x, y]) => { X.beginPath(); X.ellipse(x, y, 17, 22, 0, 0, 7); X.fill(); X.stroke(); X.fillStyle = INK; X.beginPath(); X.arc(x, y + 3, 4, 0, 7); X.fill(); X.fillStyle = '#fff'; });
      brow(L, 74, 7, 6); brow(Rr, 74, -7, 6); X.fillStyle = MOUTH; X.beginPath(); X.roundRect(100, 162, 56, 26, 10); X.fill(); X.fillStyle = TEETH; X.fillRect(104, 164, 48, 7); X.fillRect(104, 179, 48, 7); drop(58, 84, 1); drop(200, 90, .8); break;
    case 'furious': tint('rgba(230,40,40,.28)'); eye(L, 114, 1, .7); eye(Rr, 114, 1, .7); brow(L, 90, -13, 11); brow(Rr, 90, 13, 11); teethBar(166, 34, 18, -4); vein(196, 60); break;
    case 'scream': eye(L, 110, .9, .8); eye(Rr, 110, .9, .8); brow(L, 86, -11, 9); brow(Rr, 86, 11, 9); X.fillStyle = MOUTH; X.beginPath(); X.ellipse(128, 182, 30, 34, 0, 0, 7); X.fill(); X.fillStyle = TEETH; X.fillRect(106, 150, 44, 8); X.fillStyle = TONGUE; X.beginPath(); X.ellipse(128, 202, 16, 9, 0, 0, 7); X.fill(); break;
    case 'evil': eyeLid(L, 112, .35); eyeLid(Rr, 112, .35); brow(L, 88, -12, 9); brow(Rr, 88, 12, 9); X.fillStyle = TEETH; X.strokeStyle = INK; X.lineWidth = 6; X.beginPath(); X.moveTo(84, 150); X.quadraticCurveTo(128, 196, 172, 150); X.quadraticCurveTo(128, 168, 84, 150); X.fill(); X.stroke();
      path(3); for (let i = -2; i <= 2; i++) { X.beginPath(); X.moveTo(128 + i * 14, 160 + Math.abs(i) * -3); X.lineTo(128 + i * 14, 172 - Math.abs(i) * 5); X.stroke(); } break;
    case 'determined': eye(L, 112, 1, .8); eye(Rr, 112, 1, .8); brow(L, 88, -7, 10); brow(Rr, 88, 7, 10); path(7); X.beginPath(); X.moveTo(104, 172); X.quadraticCurveTo(128, 166, 156, 168); X.stroke(); break;
    case 'sad': eye(L, 114, .95, .9); eye(Rr, 114, .95, .9); brow(L, 86, 7, 6); brow(Rr, 86, -7, 6); frown(200, 24); break;
    case 'cry': eye(L, 112, .95, .9); eye(Rr, 112, .95, .9); brow(L, 82, 8, 6); brow(Rr, 82, -8, 6); stream(L - 4, 128, 214); stream(Rr + 4, 128, 214); wavy(180, 24, 5, 4); break;
    case 'sob': arcEye(L, 112, false); arcEye(Rr, 112, false); brow(L, 84, 9, 7); brow(Rr, 84, -9, 7); stream(L - 8, 118, 240, 13); stream(Rr + 8, 118, 240, 13); X.fillStyle = MOUTH; X.beginPath(); X.ellipse(128, 182, 26, 20, 0, Math.PI, 0); X.lineTo(154, 190); X.lineTo(102, 190); X.fill(); break;
    case 'dead': xEye(L, 108, 15); xEye(Rr, 108, 15); flat(166, 26); tongueOut(140, 168, .25); break;
    case 'sick': tint('rgba(80,180,60,.35)'); eyeLid(L, 112, .4); eyeLid(Rr, 112, .4); brow(L, 86, 6, 6); brow(Rr, 86, -6, 6); wavy(172, 30, 6, 3); drop(204, 82, .9, '#9ee07a'); break;
    case 'disgusted': eyeLid(L, 112, .5); X.save(); X.beginPath(); X.rect(140, 90, 40, 40); X.clip(); eye(Rr, 116, 1, .6, false); X.restore(); brow(L, 86, -6, 7); brow(Rr, 92, 5, 7);
      path(7); X.beginPath(); X.moveTo(98, 176); X.lineTo(112, 168); X.lineTo(128, 176); X.lineTo(144, 168); X.lineTo(158, 176); X.stroke(); tongueOut(146, 178, .2); break;
    case 'suspicious': eyeLid(L, 112, .5, 6); eyeLid(Rr, 112, .5, 6); brow(L, 90, -3, 7); brow(Rr, 90, 3, 7); flat(172, 18, 10); break;
    case 'skeptical': eye(L, 114, 1, .75); eye(Rr, 108); brow(L, 92, 0, 7); brow(Rr, 70, -6, 7); path(7); X.beginPath(); X.moveTo(108, 172); X.lineTo(150, 166); X.stroke(); break;
    case 'bored': eyeLid(L, 112, .55); eyeLid(Rr, 112, .55); flat(172, 22); break;
    case 'sleepy': arcEye(L, 112, false); arcEye(Rr, 112, false); mouthO(.15, 176); txt('Z', 186, 84, 36, '#4a6fd8', .2); txt('z', 212, 62, 24, '#4a6fd8', .2); drop(150, 188, .5, '#9fd4ff'); break;
    case 'thinking': eye(L + 3, 102, .9, .9); eye(Rr + 3, 102, .9, .9); brow(L, 76, -2, 6); brow(Rr, 72, -5, 6); path(7); X.beginPath(); X.moveTo(118, 174); X.quadraticCurveTo(140, 168, 156, 176); X.stroke(); break;
    case 'confused': eye(L, 112, .9, .9); eye(Rr, 108, 1.05, 1.05); brow(L, 88, -5, 6); brow(Rr, 76, 6, 6); wavy(174, 22, 5, 2); txt('?', 204, 82, 44, '#2f5bff', .15); break;
    case 'crazy': eye(L, 108, 1.35, 1.3); eye(Rr, 114, .6, .6); brow(L, 70, 4, 6); brow(Rr, 90, 8, 6); bigOpen(148, 30, .05, .8); tongueOut(108, 168, .35); break;
    case 'redeyes': case 'redeyes_dark': {
      if (e === 'redeyes_dark') { if (!o.teteTeinte) { X.fillStyle = 'rgba(6,2,3,.94)'; X.beginPath(); X.roundRect(8, 8, 240, 240, 58); X.fill(); } }
      else { brow(L, 84, -12, 9); brow(Rr, 84, 12, 9); path(6); X.beginPath(); X.moveTo(104, 172); X.quadraticCurveTo(128, 184, 152, 168); X.stroke(); }
      flares(X, 1); break; }
    case 'innocent': eye(L + 4, 100, .9, .9); eye(Rr + 4, 100, .9, .9); brow(L, 74, 3, 6); brow(Rr, 74, -3, 6); X.fillStyle = MOUTH; X.beginPath(); X.ellipse(140, 172, 8, 9, 0, 0, 7); X.fill();   // sifflote
      X.fillStyle = '#2f5bff'; X.beginPath(); X.ellipse(186, 168, 7, 5.5, -.4, 0, 7); X.fill(); X.fillRect(191, 140, 4, 28); X.beginPath(); X.moveTo(191, 140); X.quadraticCurveTo(206, 146, 204, 158); X.lineTo(200, 157); X.quadraticCurveTo(200, 149, 191, 147); X.fill(); break;
    default: eye(L, 110); eye(Rr, 110); smile(28, 148, 6);      // neutre = petit sourire Roblox
  }
}
