// Catalogue vidéo du kit de bruitages : nom du son, catégorie, forme d'onde (lecture), barres de spectre en direct, liste à venir.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = DATA.total, FPS = 30;
const CATCOL = { 'Interface': C.blue, 'Transitions': C.green, 'Notifications et réussite': C.amber, 'Clavier et souris': C.ink, 'Impacts': C.red, 'Techno et mesure': '#7a5cff' };
const CATICON = { 'Interface': 'grid', 'Transitions': 'arrowright', 'Notifications et réussite': 'bell', 'Clavier et souris': 'terminal', 'Impacts': 'bolt', 'Techno et mesure': 'server' };
const X0 = 120, X1 = 960, W = X1 - X0;
function segAt(t) { let i = 0; for (let k = 0; k < DATA.segs.length; k++) if (t >= DATA.segs[k].start) i = k; return i; }
function renderFrame(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920);
  const i = segAt(t), s = DATA.segs[i], lt = t - s.start, col = CATCOL[s.cat], q = ease.out(seg(lt, 0, .3)), playing = lt < s.dur + .05;
  // en-tête
  txt(ctx, 'KIT DE BRUITAGES', X0, 250, 30, C.grey, { weight: 800, ls: .08 * 30 / 30 * 0 + .06 });
  txt(ctx, String(i + 1).padStart(2, '0') + ' / ' + DATA.segs.length, X1, 250, 30, C.grey, { align: 'right', weight: 700, font: 'JetBrains Mono', ls: 0 });
  // catégorie
  ctx.save(); ctx.globalAlpha = q; ctx.font = '700 26px Inter'; const bwid = ctx.measureText(s.cat.toUpperCase()).width + 44; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(X0, 392, bwid, 52, 26); ctx.fill(); txt(ctx, s.cat.toUpperCase(), X0 + 22, 428, 26, '#fff', { weight: 700, ls: .01 }); ctx.restore();
  // icône + nom du son
  ctx.save(); ctx.globalAlpha = q; ctx.translate(0, (1 - q) * 30);
  icon3(ctx, CATICON[s.cat], 540, 640, 150, col, 3.2);
  txt(ctx, s.name.replace(/_/g, ' '), 540, 860, s.name.length > 12 ? 84 : 110, C.ink, { align: 'center', weight: 800, font: 'Inter Display' });
  txt(ctx, "SFX = [[t, '" + s.name + "', -20]]", 540, 920, 28, C.grey, { align: 'center', weight: 600, font: 'JetBrains Mono', ls: 0 });
  ctx.restore();
  // forme d'onde : barres de l'enveloppe, la partie déjà jouée en couleur
  const n = s.env.length, bw = W / n, prog = clamp(lt / s.dur);
  for (let k = 0; k < n; k++) { const h = 14 + s.env[k] * 190, x = X0 + k * bw, on = (k + .5) / n <= prog && playing; ctx.fillStyle = on ? col : '#dfe5f7'; ctx.beginPath(); ctx.roundRect(x + 2, 1100 - h / 2, bw - 4, h, 4); ctx.fill(); }
  // barre de lecture + durée
  ctx.fillStyle = C.mist; ctx.beginPath(); ctx.roundRect(X0, 1250, W, 12, 6); ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(X0, 1250, Math.max(12, W * (playing ? prog : 1)), 12, 6); ctx.fill();
  txt(ctx, Math.min(lt, s.dur).toFixed(2) + ' s', X0, 1310, 26, C.grey, { weight: 700, font: 'JetBrains Mono', ls: 0 }); txt(ctx, s.dur.toFixed(2) + ' s', X1, 1310, 26, C.grey, { align: 'right', weight: 700, font: 'JetBrains Mono', ls: 0 });
  // spectre en direct (32 barres)
  const fr = DATA.spec[Math.min(DATA.spec.length - 1, Math.round(t * FPS))], bw2 = W / 32;
  for (let k = 0; k < 32; k++) { const h = 8 + fr[k] * 230; ctx.fillStyle = fr[k] > .02 ? col : '#dfe5f7'; ctx.beginPath(); ctx.roundRect(X0 + k * bw2 + 3, 1560 - h, bw2 - 6, h, 5); ctx.fill(); }
  txt(ctx, 'spectre', X0, 1610, 24, C.grey, { weight: 600 });
  // à venir
  const nx = DATA.segs.slice(i + 1, i + 4).map(z => z.name.replace(/_/g, ' ')).join('   ›   '); if (nx) txt(ctx, nx, 540, 1740, 28, C.grey, { align: 'center', weight: 600 });
  // progression globale
  ctx.fillStyle = C.blue; ctx.fillRect(0, 0, 1080 * clamp(t / DURATION), 8);
}
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"')]);
