// Claude trouve une candidate planète naine dans des données publiques (Anthropic, 8 déc. 2026) — voix Fish « Unique », sous-titres de narration en bas.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 37.41;
const X = 90, CX = 540, SAFE_K = 840 / 900;   // le contenu occupe x 120–960 après mise à l'échelle
const NARR = [
  [0, 2.83, "Un doctorant a demandé à Claude de chercher la Planète 9.", C.blue],
  [2.83, 5.29, "Il ne l'a pas trouvée, mais il a trouvé autre chose.", C.red],
  [5.29, 8.74, "Un objet de 700 à 900 kilomètres, environ un tiers de Pluton.", C.blue],
  [8.74, 11.91, "Claude a écrit son propre code et a cherché pendant presque cinq heures.", C.blue],
  [11.91, 15.15, "Il a testé jusqu'à 25 000 trajectoires pour chaque zone du ciel.", C.blue],
  [15.15, 17.7, "Des images de plusieurs télescopes montrent le même objet.", C.green],
  [17.7, 21.66, "Une équipe du MIT l'avait repéré de son côté, et l'orbite devient quatre fois plus précise.", C.blue],
  [21.66, 24.98, "Mais attention : c'est un candidat, pas une planète naine confirmée.", C.amber],
  [24.98, 28.65, "Sa taille dépend de sa réflectivité, estimée différemment par les deux équipes.", C.amber],
  [28.65, 31.38, "Commente « ASTRE », et je t'envoie la ressource en message privé.", C.blue],
  [31.38, 33.94, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [33.94, 37.41, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue]
];
const TIM = (typeof TIMING !== 'undefined') ? TIMING : null;
function subtitles(t) {
  const ni = NARR.findIndex(([a, b]) => t >= a && t < b); if (ni < 0) return; const [a, b, s, hc] = NARR[ni], ws = s.split(' '), tot = ws.reduce((q, w) => q + w.length + 1, 0), t0 = TIM ? TIM[ni][0] : a + .1, t1 = TIM ? TIM[ni][1] : b - .35; let acc = 0; const times = ws.map(w => { const st = t0 + (t1 - t0) * acc / tot; acc += w.length + 1; return st; });
  const fadeIn = ease.out(seg(t, a, a + .2)), fadeOut = 1 - ease.in(seg(t, b - .15, b)); ctx.save(); ctx.globalAlpha = fadeIn * fadeOut; ctx.translate(0, (1 - fadeIn) * 14);
  ctx.font = '700 46px Inter'; ctx.letterSpacing = '-1px'; const sp = ctx.measureText(' ').width; let lines = [[]], lw = 0;
  ws.forEach((w, i) => { const wd = ctx.measureText(w).width; if (lw + wd > 900 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push([w, i, wd]); lw += wd + sp; });
  lines.forEach((ln, li) => { let x = X; ln.forEach(([w, i, wd]) => { const cur = t >= times[i] && (i === ws.length - 1 || t < times[i + 1]); ctx.fillStyle = t < times[i] ? '#c5cde8' : cur ? hc : C.ink; ctx.textAlign = 'left'; ctx.fillText(w, x, 1560 + li * 62); x += wd + sp; }); });
  ctx.letterSpacing = '0px'; ctx.restore();
}
const WIPES = [8.74, 21.66, 28.65];   // wipe du kit aux grands changements de partie ; ailleurs : fondu
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const STAR = new Path2D('M24 4l6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2z');
// carte : rectangle arrondi, trait encre, ombre pleine bleue
function card(ctx, lt, { x, y, w, h, delay = 0, shadow = C.blue }) { const p = ease.out(seg(lt, delay, delay + .5)); if (p <= 0) return 0; ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.translate(0, (1 - p) * 30); ctx.fillStyle = shadow; ctx.beginPath(); ctx.roundRect(x + 12, y + 12, w, h, 26); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.fill(); ctx.stroke(); ctx.restore(); return p; }



function bot(ctx, cx, cy, s, col, lt, delay = 0) { const q = ease.out(seg(lt, delay, delay + .5)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.translate(cx, cy + (1 - q) * 24); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-s / 2, -s * .4, s, s * .8, s * .3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.ink; [-1, 1].forEach(d => { ctx.beginPath(); ctx.arc(d * s * .2, -s * .02, s * .07, 0, 7); ctx.fill(); }); ctx.beginPath(); ctx.moveTo(0, -s * .4); ctx.lineTo(0, -s * .62); ctx.stroke(); ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(0, -s * .66, s * .07, 0, 7); ctx.fill(); ctx.restore(); }
function bigNum(lt, to, suf, x, y, col, delay, dur, align = 'center') { const q = ease.out(seg(lt, delay, delay + dur)); if (lt < delay) return; const v = Math.round(to * q), str = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') + (q >= 1 ? suf : ''); txt(ctx, str, x, y, 76, col, { font: 'Inter Display', weight: 800, align, ls: -.02 }); }
// ciel : étoiles déterministes
const SKY = Array.from({ length: 46 }, (_, i) => { const r = n => { const v = Math.sin(i * 91.7 + n * 17.3) * 43758.5453; return v - Math.floor(v); }; return [r(1), r(2), 2 + r(3) * 3.5]; });
function sky(ctx, lt, { x, y, w, h, delay = 0, shadow = C.blue }) { const p = card(ctx, lt, { x, y, w, h, delay, shadow }); if (p <= 0) return; ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.translate(0, (1 - p) * 30); ctx.beginPath(); ctx.rect(x + 4, y + 4, w - 8, h - 8); ctx.clip(); ctx.fillStyle = C.sky; SKY.forEach(([a, b, r]) => { ctx.beginPath(); ctx.arc(x + 30 + a * (w - 60), y + 30 + b * (h - 60), r, 0, 7); ctx.fill(); }); ctx.restore(); }
function planet(ctx, cx, cy, r, col, lt, delay = 0, dash = false) { const q = ease.out(seg(lt, delay, delay + .5)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.translate(0, (1 - q) * 20); ctx.fillStyle = dash ? '#fff' : col; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; if (dash) ctx.setLineDash([14, 12]); ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill(); ctx.stroke(); ctx.restore(); }
function mainFrame(t) {
  // 0. un doctorant demande à Claude de chercher la Planète 9 (0–2,83)
  scene(t, 0, 2.83, lt => {
    logoTile(ctx, lt, { name: 'anthropic', cx: 250, cy: 560, size: 190, delay: .05 });
    arrow(ctx, lt, { x0: 370, y0: 560, x1: 470, y1: 560, bend: -20, color: C.ink, delay: .35, lw: 5 });
    sky(ctx, lt, { x: 490, y: 400, w: 470, h: 320, delay: .25 });
    // l'objet qui se déplace d'une image à l'autre
    const mv = ease.inout(seg(lt, .6, 2.2)); if (lt > .6) { [0, 1, 2, 3].forEach(i => { const f = i / 3; if (mv < f - .001) return; ctx.fillStyle = C.blue; ctx.globalAlpha = i === 3 ? 1 : .25; ctx.beginPath(); ctx.arc(600 + f * 260, 600 - f * 90, i === 3 ? 13 : 8, 0, 7); ctx.fill(); }); ctx.globalAlpha = 1; }
    card(ctx, lt, { x: 120, y: 840, w: 840, h: 140, delay: .5, shadow: C.grey });
    const k = Math.floor(clamp((lt - .8) * 24, 0, 22)); const s = '> trouve la Planète 9'.slice(0, k); const w = txt(ctx, s, 170, 928, 40, C.ink, { font: 'JetBrains Mono', weight: 600, ls: 0 }); if (Math.floor(lt * 3) % 2 === 0 && lt > .8) { ctx.fillStyle = C.blue; ctx.fillRect(170 + w + 8, 890, 4, 46); }
    textFx(ctx, lt, { style: 'fade', text: 'doctorant, Université de Toronto', x: CX, y: 1100, size: 30, color: C.grey, delay: 1.3, hold: 1.0, weight: 600, align: 'center' });
  });
  // 1. pas trouvée, mais autre chose (2,83–5,29)
  scene(t, 2.83, 5.29, lt => {
    planet(ctx, 290, 620, 120, '#fff', lt, .05, true); textFx(ctx, lt, { style: 'fade', text: 'Planète 9', x: 290, y: 800, size: 34, color: C.grey, delay: .3, hold: 1.8, weight: 700, align: 'center' });
    stamp(ctx, lt, { text: 'PAS TROUVÉE', cx: 290, cy: 620, color: C.red, delay: .7, size: 34, rot: -.15 });
    arrow(ctx, lt, { x0: 440, y0: 620, x1: 600, y1: 620, bend: -30, color: C.ink, delay: 1.1, lw: 5 });
    planet(ctx, 790, 620, 60, C.blue, lt, 1.3); pulse(ctx, lt, { cx: 790, cy: 620, r: 100, color: C.blue, delay: 1.6, n: 2 });
    textFx(ctx, lt, { style: 'blur', text: 'autre chose', x: 790, y: 800, size: 44, color: C.blue, delay: 1.5, hold: .5, weight: 800, align: 'center', font: 'Inter Display' });
  });
  // 2. 700–900 km, un tiers de Pluton (5,29–8,74)
  scene(t, 5.29, 8.74, lt => {
    ctx.translate(0, lt * 8);
    planet(ctx, 330, 600, 160, C.mist, lt, .1); textFx(ctx, lt, { style: 'fade', text: 'Pluton', x: 330, y: 840, size: 34, color: C.ink, delay: .4, hold: 2.5, weight: 700, align: 'center' });
    planet(ctx, 760, 600, 53, C.blue, lt, .6); textFx(ctx, lt, { style: 'fade', text: 'l\'objet', x: 760, y: 840, size: 34, color: C.blue, delay: .9, hold: 2.2, weight: 700, align: 'center' });
    textFx(ctx, lt, { style: 'blur', text: '700–900 km', x: CX, y: 1060, size: 72, color: C.ink, delay: 1.2, hold: 1.6, weight: 800, align: 'center', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'slideDown', text: '≈ ⅓ du diamètre de Pluton', x: CX, y: 1140, size: 34, color: C.grey, delay: 1.8, hold: 1.0, weight: 600, align: 'center' });
  });
  // 3. Claude écrit son propre code, presque 5 h (8,74–11,91)
  scene(t, 8.74, 11.91, lt => {
    ctx.translate(0, lt * 8);
    ring(ctx, lt, { cx: 330, cy: 640, r: 130, value: .96, color: C.blue, delay: .2, label: '< 5 h' });
    card(ctx, lt, { x: 600, y: 540, w: 360, h: 200, delay: .4 }); if (lt > .7) icon2(ctx, 'file', 780, 610, 80, C.blue, 4);
    textFx(ctx, lt, { style: 'fade', text: 'son propre code', x: 780, y: 705, size: 30, color: C.ink, delay: .8, hold: 2, weight: 700, align: 'center' });
    textFx(ctx, lt, { style: 'fade', text: 'cinq heures de recherche', x: CX, y: 1010, size: 48, color: C.ink, delay: 1.1, hold: 1.4, weight: 800, align: 'center', font: 'Inter Display' });
  });
  // 4. jusqu'à 25 000 trajectoires par zone du ciel (11,91–15,15)
  scene(t, 11.91, 15.15, lt => {
    ctx.translate(0, lt * 7);
    sky(ctx, lt, { x: 120, y: 420, w: 840, h: 360, delay: .05 });
    ctx.save(); ctx.beginPath(); ctx.rect(124, 424, 832, 352); ctx.clip(); for (let i = 0; i < 28; i++) { const p = ease.inout(seg(lt, .4 + i * .03, 1.3 + i * .03)), a = (i / 27 - .5) * 1.5; ctx.strokeStyle = i === 17 ? C.blue : C.sky; ctx.lineWidth = i === 17 ? 6 : 3; ctx.beginPath(); ctx.moveTo(190, 600); ctx.lineTo(190 + Math.cos(a) * 800 * p, 600 + Math.sin(a) * 800 * p); ctx.stroke(); } ctx.restore();
    bigNum(lt, 25000, '', CX, 960, C.blue, .7, 1.3); textFx(ctx, lt, { style: 'fade', text: 'trajectoires testées par zone du ciel', x: CX, y: 1040, size: 34, color: C.grey, delay: 1.5, hold: 1.2, weight: 600, align: 'center' });
  });
  // 5. plusieurs télescopes, même objet (15,15–17,7)
  scene(t, 15.15, 17.7, lt => {
    timeline(ctx, lt, { x: 200, y: 470, step: 140, delay: .05, events: [{ date: 'déc. 2019', label: 'TESS' }, { date: 'déc. 2019', label: 'Subaru', color: C.green }, { date: '2022–2023', label: 'TESS' }] });
    logoTile(ctx, lt, { name: 'nasa', cx: 790, cy: 590, size: 170, delay: .15 }); textFx(ctx, lt, { style: 'fade', text: 'TESS, satellite de la NASA', x: 790, y: 720, size: 26, color: C.grey, delay: .5, hold: 1.4, weight: 600, align: 'center' });
    textFx(ctx, lt, { style: 'slideLeft', text: 'le même objet', x: CX, y: 960, size: 52, color: C.green, delay: 1.2, hold: .9, weight: 800, align: 'center', font: 'Inter Display' });
  });
  // 6. MIT l'avait repéré, orbite ×4 plus précise (17,7–21,66)
  scene(t, 17.7, 21.66, lt => {
    ctx.save(); { const np = ease.out(seg(lt, .1, .55)); ctx.translate(-(1 - np) * 260, (1 - np) * 30); } notification(ctx, lt, { app: 'arXiv · MIT', logo: 'arxiv', title: 'MIT : 11 nouveaux objets', body: 'au-delà de Neptune · TESS TNO-2', delay: .1, hold: 1.5, y: 430 }); ctx.restore();
    ring(ctx, lt, { cx: 330, cy: 860, r: 110, value: 1, color: C.green, delay: 1.7, label: '×4' });
    textFx(ctx, lt, { style: 'slideLeft', text: 'orbite plus précise', x: 530, y: 850, size: 42, color: C.ink, delay: 2.0, hold: 1.4, weight: 800, font: 'Inter Display' });
    textFx(ctx, lt, { style: 'fade', text: 'données réunies', x: 530, y: 905, size: 30, color: C.grey, delay: 2.3, hold: 1.1, weight: 600 });
  });
  // 7. candidat, pas confirmé (21,66–24,98)
  scene(t, 21.66, 24.98, lt => {
    ctx.translate(0, lt * 8);
    card(ctx, lt, { x: 220, y: 480, w: 640, h: 300, delay: .1, shadow: C.amber }); planet(ctx, 540, 600, 50, C.blue, lt, .4);
    textFx(ctx, lt, { style: 'fade', text: 'TESS TNO-2', x: 540, y: 725, size: 36, color: C.ink, delay: .6, hold: 2.3, weight: 700, align: 'center', font: 'JetBrains Mono' });
    stamp(ctx, lt, { text: 'CANDIDAT', cx: 540, cy: 960, color: C.amber, delay: 1.2, size: 54, rot: -.08 });
    textFx(ctx, lt, { style: 'blur', text: 'pas confirmée', x: CX, y: 1120, size: 44, color: C.amber, delay: 1.8, hold: .9, weight: 800, align: 'center', font: 'Inter Display' });
  });
  // 8. taille = réflectivité, deux estimations (24,98–28,65)
  scene(t, 24.98, 28.65, lt => {
    [[140, 'Anthropic', '0,11', '≈ 700 km', 44, C.blue, 0], [560, 'MIT', '0,08', '≈ 910 km', 56, C.ink, .5]].forEach(([x, nm, al, km, r, col, d]) => {
      card(ctx, lt, { x, y: 460, w: 380, h: 420, delay: .1 + d, shadow: col === C.ink ? C.grey : C.blue });
      textFx(ctx, lt, { style: 'fade', text: nm, x: x + 190, y: 525, size: 32, color: C.grey, delay: .3 + d, hold: 3, weight: 700, align: 'center' });
      planet(ctx, x + 190, 650, r, col === C.ink ? C.mist : C.blue, lt, .4 + d);
      textFx(ctx, lt, { style: 'fade', text: 'réflectivité ' + al, x: x + 190, y: 765, size: 28, color: C.ink, delay: .8 + d, hold: 2.4, weight: 600, align: 'center' });
      textFx(ctx, lt, { style: 'slideDown', text: km, x: x + 190, y: 835, size: 40, color: col, delay: 1.1 + d, hold: 2, weight: 800, align: 'center', font: 'Inter Display' }); });
    circle(ctx, lt, { cx: CX, cy: 1040, rx: 250, ry: 60, color: C.amber, delay: 2.0 });
    textFx(ctx, lt, { style: 'focus', text: 'deux estimations', x: CX, y: 1052, size: 44, color: C.amber, delay: 1.8, hold: 1.0, weight: 800, align: 'center', font: 'Inter Display' });
  });
  // 9. appel à l'action
  if (t >= 28.65 && t < 31.38) { const k = t - 28.65, WORD = 'ASTRE', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'F', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .45) * 9, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.5 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 1.8) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: 28.65 + 1.8, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.4, 2.7)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  // 10. fin : « Moi, c'est FuraxDev… » puis like / abonne-toi (kit3)
  { const f = ease.in(seg(t, 31.08, 31.38)); if (f > 0 && f < 1 || (t >= 31.08 && t < 31.38)) { ctx.fillStyle = `rgba(255,255,255,${f})`; ctx.fillRect(0, 0, 1080, 1920); } }
  scene(t, 31.38, 33.94, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    textFx(ctx, lt, { style: 'blur', text: 'FuraxDev', x: CX, y: 820, size: 130, color: C.blue, delay: .1, hold: 2.4, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 930, color: C.ink, delay: .6 });
    waveform(ctx, lt, { x: 240, y: 1050, w: 600, h: 110, color: C.blue, delay: .9 });
    iconIn(ctx, lt, { name: 'bolt', cx: CX, cy: 640, size: 110, color: C.amber, delay: .2 });
  });
  scene(t, 33.94, 37.41, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 820, delay: .1 });
    avatars(ctx, lt, { cx: CX, cy: 1100, n: 5, delay: 1.0 });
    textFx(ctx, lt, { style: 'fade', text: 'laisse la place aux autres', x: CX, y: 1260, size: 34, color: C.grey, delay: 2.0, hold: 1.2, weight: 600, align: 'center' });
  });
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['anthropic', '#191919'], ['arxiv', null], ['nasa', null]])]);
