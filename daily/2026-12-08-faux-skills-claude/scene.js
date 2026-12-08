// Faux skills Claude Code sur GitHub (TrojanPony, AIR, 26 nov. 2026) — 38 s, voix Fish « Unique », sous-titres de narration en bas.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 39.2;
const X = 90, CX = 540, SAFE_K = 840 / 900;   // le contenu occupe x 120–960 après mise à l'échelle
const NARR = [
  [0, 3.4, "Attention, de faux skills Claude Code circulent sur GitHub.", C.red],
  [3.4, 7.24, "Ce sont des copies « améliorées » de skills très connus, et elles marchent comme l'original.", C.amber],
  [7.24, 10.32, "Mais en cachette, elles installent un voleur de mots de passe sur Windows.", C.red],
  [10.32, 14.57, "Selon la société AIR, 487 dépôts étaient concernés au 26 novembre.", C.red],
  [14.57, 18.17, "L'astuce : un vrai programme signé, renommé, qui charge une DLL piégée.", C.red],
  [18.17, 21.42, "Cette DLL demande aussi à Defender de l'ignorer.", C.amber],
  [21.42, 24.32, "Un de ces faux skills était même noté « sûr » par trois audits.", C.amber],
  [24.32, 27.32, "Le compte d'origine est supprimé, mais ses copies sont restées en ligne.", C.amber],
  [27.32, 30.92, "Ton réflexe : installe un skill depuis son auteur d'origine, et regarde ce qu'il contient.", C.green],
  [30.92, 34.82, "Si tu l'as lancé sur Windows, réinstalle, et change tes mots de passe depuis un autre appareil.", C.green],
  [34.82, 37.55, "Commente « SKILL », et je t'envoie la ressource en message privé.", C.blue]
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
// une scène [a,b) en temps local lt, fondu de sortie 0,35 s
const WIPES = [10.32, 24.32, 34.82];   // wipe du kit (panneau bleu) seulement aux grands changements de partie ; ailleurs : fondu
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); fn(t - a, b - a); ctx.restore(); }
const STAR = new Path2D('M24 4l6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2z');
// carte : rectangle arrondi, trait encre, ombre pleine bleue
function card(ctx, lt, { x, y, w, h, delay = 0, shadow = C.blue }) { const p = ease.out(seg(lt, delay, delay + .5)); if (p <= 0) return 0; ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.translate(0, (1 - p) * 30); ctx.fillStyle = shadow; ctx.beginPath(); ctx.roundRect(x + 12, y + 12, w, h, 26); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.fill(); ctx.stroke(); ctx.restore(); return p; }



function bot(ctx, cx, cy, s, col, lt, delay = 0) { const q = ease.out(seg(lt, delay, delay + .5)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.translate(cx, cy + (1 - q) * 24); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-s / 2, -s * .4, s, s * .8, s * .3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.ink; [-1, 1].forEach(d => { ctx.beginPath(); ctx.arc(d * s * .2, -s * .02, s * .07, 0, 7); ctx.fill(); }); ctx.beginPath(); ctx.moveTo(0, -s * .4); ctx.lineTo(0, -s * .62); ctx.stroke(); ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(0, -s * .66, s * .07, 0, 7); ctx.fill(); ctx.restore(); }
function bigNum(lt, to, suf, x, y, col, delay, dur, align = 'center') { const q = ease.out(seg(lt, delay, delay + dur)); if (lt < delay) return; const v = Math.round(to * q), str = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') + (q >= 1 ? suf : ''); txt(ctx, str, x, y, 76, col, { font: 'Inter Display', weight: 800, align, ls: -.02 }); }
function mainFrame(t) {
  // 0. intro : un skill GitHub « améliorer » qui se fissure (0–3,4)
  scene(t, 0, 3.4, lt => {
    logoTile(ctx, lt, { name: 'claude', cx: 330, cy: 700, size: 220, delay: .05 });
    logoTile(ctx, lt, { name: 'github', cx: 750, cy: 700, size: 220, delay: .2, flip: { at: 1.3, to: 'alert' } });
    arrow(ctx, lt, { x0: 460, y0: 700, x1: 620, y1: 700, bend: -30, color: C.ink, delay: .6, lw: 5 });
    pulse(ctx, lt, { cx: 750, cy: 700, r: 140, color: C.red, delay: 1.4, n: 2 });
    textFx(ctx, lt, { style: 'tracking', text: 'faux skills', x: CX, y: 1010, size: 56, color: C.red, delay: 1.0, hold: 1.5, weight: 800, align: 'center', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'fade', text: 'Claude Code · GitHub', x: CX, y: 1085, size: 32, color: C.grey, delay: 1.5, hold: 1.2, weight: 600, align: 'center' });
  });
  // 1. copies « améliorées » qui marchent comme l'original (3,4–7,24)
  scene(t, 3.4, 7.24, lt => {
    ctx.translate(0, lt * 8);
    [[300, 'skill original', C.ink, 0], [780, 'copie « améliorée »', C.red, 1]].forEach(([cx, lab, col, i]) => { const d = .1 + i * .25; card(ctx, lt, { x: cx - 190, y: 520, w: 380, h: 330, delay: d, shadow: i ? C.red : C.blue });
      if (lt > d + .3) { icon2(ctx, 'file', cx, 650, 110, col, 4); }
      textFx(ctx, lt, { style: i ? 'slideLeft' : 'fade', text: lab, x: cx, y: 790, size: 30, color: C.ink, delay: d + .3, hold: 2.6, weight: 700, align: 'center' }); });
    textFx(ctx, lt, { style: 'blur', text: 'mêmes fonctions', x: CX, y: 1100, size: 50, color: C.ink, delay: 1.0, hold: 2, weight: 800, align: 'center', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'fade', text: 'impossible de voir la différence', x: CX, y: 1170, size: 30, color: C.grey, delay: 1.7, hold: 1.4, weight: 600, align: 'center' });
    stamp(ctx, lt, { text: 'PIÉGÉE', cx: 780, cy: 960, color: C.red, delay: 2.2, size: 34, rot: -.1 });
  });
  // 2. voleur de mots de passe sur Windows (7,24–10,32)
  scene(t, 7.24, 10.32, lt => {
    ctx.translate(0, lt * 8);
    bot(ctx, CX, 560, 200, C.red, lt, .1);
    [['key', 240], ['lock', 540], ['unlock', 840]].forEach(([ic, cx], i) => { arrow(ctx, lt, { x0: CX, y0: 700, x1: cx, y1: 880, bend: (i - 1) * 40, color: C.red, delay: .6 + i * .12, lw: 5 }); if (lt > .9 + i * .12) icon2(ctx, ic, cx, 980, 110, C.red, 4); });
    textFx(ctx, lt, { style: 'blur', text: 'voleur de mots de passe', x: CX, y: 1200, size: 46, color: C.red, delay: .8, hold: 1.5, weight: 800, align: 'center', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'fade', text: 'sur Windows', x: CX, y: 1270, size: 34, color: C.grey, delay: 1.3, hold: 1.1, weight: 600, align: 'center' });
  });
  // 3. 487 dépôts (10,32–14,49)
  scene(t, 10.32, 14.57, lt => {
    ctx.translate(0, lt * 8);
    bigNum(lt, 487, '', CX, 560, C.red, .1, 1.1);
    textFx(ctx, lt, { style: 'slideDown', text: 'dépôts GitHub · au 26 novembre', x: CX, y: 630, size: 32, color: C.ink, delay: .5, hold: 3, weight: 700, align: 'center' });
    bars(ctx, lt, { x: 150, y: 780, w: 780, delay: .8, gap: 108, items: [{ label: 'copies de faux skills', value: 413, color: C.red }, { label: 'leurres GTA VI', value: 51, color: C.amber }, { label: 'dépôts piratés', value: 20, color: C.red }, { label: 'fausses applis IA', value: 3, color: C.grey }] });
    textFx(ctx, lt, { style: 'fade', text: 'selon AIR', x: CX, y: 1290, size: 28, color: C.grey, delay: 2.4, hold: 1.0, weight: 600, align: 'center' });
  });
  // 4. l'astuce : programme signé + DLL piégée (14,49–17,95)
  scene(t, 14.57, 18.17, lt => {
    ctx.translate(0, lt * 8);
    diff(ctx, lt, { x: 120, y: 480, w: 840, delay: .05, lines: [{ k: ' ', s: 'SKILL.md' }, { k: '+', s: 'programme.exe  (signé, renommé)' }, { k: '+', s: 'libcurl.dll  (piégée)' }] });
    arrow(ctx, lt, { x0: 860, y0: 930, x1: 830, y1: 785, bend: 30, color: C.red, delay: 1.6, lw: 6 });
    textFx(ctx, lt, { style: 'blur', text: 'le vrai programme charge la DLL', x: CX, y: 1010, size: 38, color: C.ink, delay: 1.0, hold: 1.6, weight: 700, align: 'center', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'fade', text: 'DLL side-loading', x: CX, y: 1080, size: 28, color: C.grey, delay: 1.5, hold: 1.2, weight: 600, align: 'center' });
  });
  // 5. Defender : exclusions (17,95–20,57)
  scene(t, 18.17, 21.42, lt => {
    windowBox(ctx, lt, { x: 120, y: 520, w: 840, h: 300, title: 'PowerShell (caché)', delay: .05, draw: (xx, yy) => {
      typing(ctx, lt, { text: 'Add-MpPreference', x: xx + 40, y: yy + 90, size: 32, delay: .5, cps: 24, last: false });
      typing(ctx, lt, { text: '-ExclusionPath %TEMP%', x: xx + 40, y: yy + 160, size: 32, delay: 1.1, cps: 24 }); } });
    textFx(ctx, lt, { style: 'blur', text: 'Defender l\'ignore', x: CX, y: 1000, size: 50, color: C.amber, delay: 1.1, hold: 1.0, weight: 800, align: 'center', font: 'Inter Display' });
    icon2(ctx, 'eye', CX, 1180, 100, C.amber, 4); strike(ctx, lt, { x: CX - 70, y: 1180, w: 140, size: 40, delay: 1.5 });
  });
  // 6. noté « sûr » par 3 audits (20,57–23,48)
  scene(t, 21.42, 24.32, lt => {
    [0, 1, 2].forEach(i => { const d = .1 + i * .3; card(ctx, lt, { x: 120 + i * 290, y: 520, w: 260, h: 220, delay: d, shadow: C.green }); textFx(ctx, lt, { style: 'fade', text: 'audit ' + (i + 1), x: 250 + i * 290, y: 610, size: 30, color: C.ink, delay: d + .2, hold: 2.2, weight: 700, align: 'center' }); if (lt > d + .6) { const q = ease.out(seg(lt, d + .6, d + .9)); ctx.save(); ctx.globalAlpha = q; txt(ctx, 'PASS', 250 + i * 290, 690, 38, C.green, { font: 'JetBrains Mono', weight: 800, align: 'center', ls: 0 }); ctx.restore(); } });
    textFx(ctx, lt, { style: 'focus', text: 'jugé sûr', x: CX, y: 960, size: 54, color: C.green, delay: 1.1, hold: 1.2, weight: 800, align: 'center', font: 'Inter Display' });
    stamp(ctx, lt, { text: 'EN FAIT PIÉGÉ', cx: CX, cy: 1150, color: C.red, delay: 1.8, size: 40, rot: -.06 });
  });
  // 7. compte supprimé, copies restées (23,48–26,51)
  scene(t, 24.32, 27.32, lt => {
    ctx.translate(0, lt * 8);
    logoTile(ctx, lt, { name: 'github', cx: 300, cy: 650, size: 200, delay: .05, flip: { at: .6, to: 'dead' }, label: 'compte supprimé' });
    for (let i = 0; i < 12; i++) { const c = i % 4, r = Math.floor(i / 4), q = ease.out(seg(lt, .8 + i * .05, 1.2 + i * .05)); if (q <= 0) continue; ctx.save(); ctx.globalAlpha = q; ctx.translate(560 + c * 100, 580 + r * 100 + (1 - q) * 14); ctx.fillStyle = C.mist; ctx.strokeStyle = C.red; ctx.lineWidth = 3; ctx.beginPath(); ctx.roundRect(-34, -34, 68, 68, 14); ctx.fill(); ctx.stroke(); ctx.restore(); icon2(ctx, 'file', 560 + c * 100, 580 + r * 100, 36, C.red, 3.4); }
    bigNum(lt, 413, '', CX, 1080, C.red, 1.2, 1);
    textFx(ctx, lt, { style: 'fade', text: 'copies toujours en ligne', x: CX, y: 1150, size: 34, color: C.ink, delay: 1.6, hold: 1.0, weight: 700, align: 'center' });
  });
  // 8. réflexe : auteur d'origine + regarder le contenu (26,51–30,12)
  scene(t, 27.32, 30.92, lt => {
    ctx.translate(0, lt * 8);
    logoTile(ctx, lt, { name: 'claude', cx: CX, cy: 560, size: 190, delay: .05, flip: { at: 1.3, to: 'ok' } });
    checklist(ctx, lt, { x: 150, y: 900, delay: .6, gap: 110, items: ['auteur d\'origine', 'contenu lu : pas de .exe ni de .dll'] });
  });
  // 9. réinstalle + change les mots de passe depuis un autre appareil (30,12–34,03)
  scene(t, 30.92, 34.82, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    card(ctx, lt, { x: 120, y: 520, w: 360, h: 330, delay: .05, shadow: C.red }); icon2(ctx, 'chip', 300, 650, 120, C.red, 4); textFx(ctx, lt, { style: 'slideDown', text: 'Windows réinstallé', x: 300, y: 800, size: 28, color: C.ink, delay: .4, hold: 3, weight: 700, align: 'center' });
    card(ctx, lt, { x: 600, y: 520, w: 360, h: 330, delay: .5, shadow: C.green }); icon2(ctx, 'phone', 780, 650, 120, C.green, 4); textFx(ctx, lt, { style: 'slideDown', text: 'autre appareil', x: 780, y: 800, size: 28, color: C.ink, delay: .9, hold: 2.6, weight: 700, align: 'center' });
    arrow(ctx, lt, { x0: 500, y0: 690, x1: 580, y1: 690, bend: -20, color: C.ink, delay: 1.0, lw: 5 });
    textFx(ctx, lt, { style: 'blurWords', text: 'change tes mots de passe', x: 150, y: 1040, size: 44, color: C.ink, delay: 1.2, hold: 1.6, weight: 800, font: 'Inter Display' });
    textFx(ctx, lt, { style: 'fade', text: 'en premier : tes jetons GitHub', x: 150, y: 1110, size: 30, color: C.grey, delay: 1.9, hold: 1.3, weight: 600 });
  });
  // 10. appel à l'action : commenter SKILL → ressource en DM (27,7–31,7)
  if (t >= 34.82) { const k = t - 34.82, WORD = 'SKILL', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'F', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .45) * 7, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.5 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 1.8) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: 34.82 + 1.8, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.4, 2.7)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['claude', null], ['claude', C.green], ['github', null], ['github', C.red], ['github', C.grey]])]);
