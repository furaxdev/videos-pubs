// Allstate : « attaqué par des outils d'IA » (communiqué du 15 déc. 2026) — voix Fish « Unique », sous-titres de narration en bas.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 40.96;
const X = 90, CX = 540, SAFE_K = 840 / 900;   // le contenu occupe x 120–960 après mise à l'échelle
const NARR = [
  [0, 4.26, "Allstate dit, le 15 décembre, être attaqué presque en continu par des outils d'intelligence artificielle.", C.red],
  [4.26, 8.43, "Pour se défendre, il a coupé ses systèmes par vagues, dont certains qui servent le service client.", C.amber],
  [8.43, 12.67, "La panne visible a commencé le 23 novembre, juste avant Thanksgiving, selon TechCrunch.", C.amber],
  [12.67, 16.28, "Le patron, Tom Wilson, a dit que l'arrêt était volontaire, pas une erreur, selon Tech Times.", C.blue],
  [16.28, 21.21, "Allstate a annulé des frais de retard, rétabli des contrats expirés, et promet de réparer les pertes.", C.green],
  [21.21, 24.53, "Ce qu'il ne dit pas : quelle attaque exactement, ni si des données ont été consultées.", C.amber],
  [24.53, 29.14, "Limite : c'est la version de l'entreprise, et pour d'autres pannes, des responsables américains parlent de mises à niveau.", C.amber],
  [29.14, 32.11, "Commente « ASSUREUR », et je t'envoie la ressource en message privé.", C.blue],
  [32.11, 36.3, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [36.3, 40.76, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue]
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
const WIPES = [NARR[2][0], NARR[5][0], NARR[7][0]];   // wipe du kit aux grands changements de partie ; ailleurs : fondu
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);
const STAR = new Path2D('M24 4l6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2z');
// carte : rectangle arrondi, trait encre, ombre pleine bleue
function card(ctx, lt, { x, y, w, h, delay = 0, shadow = C.blue }) { const p = ease.out(seg(lt, delay, delay + .5)); if (p <= 0) return 0; ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.translate(0, (1 - p) * 30); ctx.fillStyle = shadow; ctx.beginPath(); ctx.roundRect(x + 12, y + 12, w, h, 26); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.fill(); ctx.stroke(); ctx.restore(); return p; }



function bot(ctx, cx, cy, s, col, lt, delay = 0) { const q = ease.out(seg(lt, delay, delay + .5)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.translate(cx, cy + (1 - q) * 24); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-s / 2, -s * .4, s, s * .8, s * .3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.ink; [-1, 1].forEach(d => { ctx.beginPath(); ctx.arc(d * s * .2, -s * .02, s * .07, 0, 7); ctx.fill(); }); ctx.beginPath(); ctx.moveTo(0, -s * .4); ctx.lineTo(0, -s * .62); ctx.stroke(); ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(0, -s * .66, s * .07, 0, 7); ctx.fill(); ctx.restore(); }
function bigNum(lt, to, suf, x, y, col, delay, dur, align = 'center') { const q = ease.out(seg(lt, delay, delay + dur)); if (lt < delay) return; const v = Math.round(to * q), str = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') + (q >= 1 ? suf : ''); txt(ctx, str, x, y, 76, col, { font: 'Inter Display', weight: 800, align, ls: -.02 }); }

// pastille d'initiale pour une marque sans logo dans la bibliothèque (Allstate)
function initialTile(ctx, lt, { cx, cy, size = 150, letter = 'A', label, delay = 0, col = C.blue }) { const q = ease.out(seg(lt, delay, delay + .5)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.translate(0, (1 - q) * 24); ctx.fillStyle = C.mist; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx - size / 2, cy - size / 2, size, size, size * .22); ctx.fill(); ctx.stroke(); txt(ctx, letter, cx, cy + size * .17, size * .52, col, { font: 'Inter Display', weight: 800, align: 'center', ls: 0 }); if (label) txt(ctx, label, cx, cy + size / 2 + 40, 28, C.grey, { weight: 700, align: 'center', ls: 0 }); ctx.restore(); }
// page web du communiqué : titre, date, lignes grisées, une ligne clé surlignée
function pageContent(lt) { return (xx, yy, ww, hh) => { txt(ctx, 'Protecting Allstate\'s Customers', xx + 30, yy + 70, 38, C.ink, { font: 'Inter Display', weight: 800, ls: -.02 }); txt(ctx, '12/15/2026', xx + 30, yy + 116, 26, C.amber, { font: 'JetBrains Mono', weight: 700, ls: 0 });
  [[170, .85], [214, .7], [258, .9], [302, .6]].forEach(([dy, wf], i) => { const q = ease.out(seg(lt, .6 + i * .15, 1.0 + i * .15)); ctx.fillStyle = i === 1 ? C.red : C.mist; ctx.globalAlpha = clamp(q * 2); ctx.beginPath(); ctx.roundRect(xx + 30, yy + dy, (ww - 60) * wf * q, 22, 11); ctx.fill(); ctx.globalAlpha = 1; });
  txt(ctx, 'Allstate', xx + 30, yy + 380, 24, C.grey, { weight: 700, ls: 0 }); }; }
function mainFrame(t) {
  // 0. intro : le communiqué en ligne, la phrase clé surlignée, des agents hostiles (0–6,3)
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    browser(ctx, lt, { x: 120, y: 470, w: 840, h: 440, url: 'allstate.com/serviceupdate', delay: .1, draw: pageContent(lt) });
    highlightBox(ctx, lt, { x: 160, y: 729, w: 760, h: 44, color: C.red, delay: 2.4 });
    bot(ctx, 260, 1060, 130, '#ffd5d9', lt, 3.0); bot(ctx, 540, 1060, 130, '#ffd5d9', lt, 3.15); bot(ctx, 820, 1060, 130, '#ffd5d9', lt, 3.3);
    arrow(ctx, lt, { x0: 540, y0: 980, x1: 540, y1: 935, bend: 0, color: C.red, delay: 3.8 });
    badge(ctx, lt, { text: 'communiqué du 15 décembre', cx: CX, cy: 372, color: C.amber, delay: .2, size: 28 });
  });
  // 1. systèmes coupés par vagues, dont le service client (6,3–11,1)
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    network(ctx, lt, { cx: CX, cy: 640, r: 190, n: 7, delay: .2, alertAt: 1.2 });
    toggle(ctx, lt, { cx: 330, cy: 1010, at: 2.6, from: true, delay: 1.8, color: C.red });
    txt(ctx, 'service client', 400, 1022, 34, C.ink, { weight: 700, ls: 0 });
    textFx(ctx, lt, { style: 'slideDown', text: 'arrêts par vagues', x: CX, y: 1150, size: 46, color: C.amber, delay: 3.2, hold: 1.0, weight: 800, align: 'center', font: 'Inter Display' });
  });
  // 2. 23 novembre, avant Thanksgiving (TechCrunch) (11,1–15,6)
  sc(t, 2, lt => {
    ctx.translate(0, lt * 6);
    calendar(ctx, lt, { x: 120, y: 460, month: 'NOV', day: 23, w: 300, color: C.red, delay: .1 });
    logoTile(ctx, lt, { name: 'techcrunch', cx: 770, cy: 590, size: 150, delay: .7, label: 'TechCrunch' });
    callout(ctx, lt, { x: 120, y: 880, w: 840, title: 'Allstate', text: 'Site et appli hors service', color: C.red, delay: 1.5, size: 34 });
    badge(ctx, lt, { text: 'avant Thanksgiving', cx: CX, cy: 1160, color: C.amber, delay: 2.6, size: 28 });
  });
  // 3. le PDG : arrêt volontaire (15,6–20,3)
  sc(t, 3, lt => {
    ctx.translate(0, lt * 6);
    callout(ctx, lt, { x: 120, y: 450, w: 840, title: 'Tom Wilson, PDG', text: 'L\'arrêt était volontaire.', color: C.blue, delay: .2, size: 36 });
    iconIn(ctx, lt, { name: 'power', cx: CX, cy: 840, size: 150, color: C.blue, delay: 1.2 });
    stamp(ctx, lt, { text: 'PAS UNE ERREUR', cx: CX, cy: 1060, color: C.green, delay: 2.2, size: 44 });
    textFx(ctx, lt, { style: 'fade', text: 'selon Tech Times', x: CX, y: 1200, size: 30, color: C.grey, delay: 3.0, hold: 1.3, weight: 700, align: 'center' });
  });
  // 4. frais annulés, contrats rétablis, pertes réparées (20,3–25,2)
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    textFx(ctx, lt, { style: 'tracking', text: 'ce qu\'Allstate dit avoir fait', x: CX, y: 440, size: 34, color: C.grey, delay: .1, hold: 4.4, weight: 700, align: 'center' });
    checklist(ctx, lt, { x: 150, y: 520, items: ['Frais de retard annulés', 'Contrats expirés rétablis', 'Pertes remboursées (promesse)'], delay: .3, gap: 130 });
    shieldCheck(ctx, lt, { cx: CX, cy: 1010, size: 210, state: 'ok', delay: 2.6 });
  });
  // 5. ce qu'il ne dit pas (25,2–29,6)
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'question', cx: 330, cy: 560, size: 120, color: C.amber, delay: .2 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'quelle attaque ?', x: 430, y: 580, size: 44, color: C.ink, delay: .3, hold: 3.0, weight: 800, font: 'Inter Display' });
    iconIn(ctx, lt, { name: 'eyeoff', cx: 330, cy: 790, size: 120, color: C.amber, delay: 1.2 });
    textFx(ctx, lt, { style: 'blur', text: 'données consultées ?', x: 430, y: 810, size: 44, color: C.ink, delay: 1.3, hold: 2.0, weight: 800, font: 'Inter Display' });
    stamp(ctx, lt, { text: 'NON PRÉCISÉ', cx: CX, cy: 1040, color: C.amber, delay: 2.4, size: 46 });
  });
  // 6. limite : version de l'entreprise vs mises à niveau (29,6–35,4)
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    tabs(ctx, lt, { x: 120, y: 460, items: ['Allstate', 'Autres pannes'], active: 0, to: 1, at: 2.8, delay: .1, w: 380 });
    textFx(ctx, lt, { style: 'fade', text: 'attaques d\'IA', x: CX, y: 720, size: 60, color: C.red, delay: .6, hold: 1.4, weight: 800, align: 'center', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'wipe', text: 'mises à niveau', x: CX, y: 720, size: 60, color: C.blue, delay: 3.0, hold: 2.2, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'aucune confirmation indépendante', cx: CX, cy: 880, color: C.amber, delay: 1.6, size: 28 });
    badge(ctx, lt, { text: 'selon des responsables US', cx: CX, cy: 940, color: C.grey, delay: 3.4, size: 28 });
    logoTile(ctx, lt, { name: 'microsoft', cx: 330, cy: 1070, size: 110, delay: 3.8, label: 'Outlook, Teams' });
    logoTile(ctx, lt, { name: 'apple', cx: 750, cy: 1070, size: 110, delay: 3.95, label: 'Apple Pay' });
  });
  // 7. appel à l'action
  if (t >= NARR[7][0] && t < NARR[7][1]) { const k = t - NARR[7][0], WORD = 'ASSUREUR', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'F', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .45) * 9, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.5 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 1.8) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: NARR[7][0] + 1.8, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.4, 2.7)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  // 10. fin : « Moi, c'est FuraxDev… » puis like / abonne-toi (kit3)
  { const f = ease.in(seg(t, NARR[8][0] - .3, NARR[8][0])); if (f > 0 && f < 1 || (t >= NARR[8][0] - .3 && t < NARR[8][0])) { ctx.fillStyle = `rgba(255,255,255,${f})`; ctx.fillRect(0, 0, 1080, 1920); } }
  sc(t, 8, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    textFx(ctx, lt, { style: 'blur', text: 'FuraxDev', x: CX, y: 820, size: 130, color: C.blue, delay: .1, hold: 2.4, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 930, color: C.ink, delay: .6 });
    waveform(ctx, lt, { x: 240, y: 1050, w: 600, h: 110, color: C.blue, delay: .9 });
    iconIn(ctx, lt, { name: 'bolt', cx: CX, cy: 640, size: 110, color: C.amber, delay: .2 });
  });
  sc(t, 9, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 820, delay: .1 });
    avatars(ctx, lt, { cx: CX, cy: 1100, n: 5, delay: 1.0 });
    textFx(ctx, lt, { style: 'fade', text: 'laisse la place aux autres', x: CX, y: 1260, size: 34, color: C.grey, delay: 2.0, hold: 1.2, weight: 600, align: 'center' });
  });
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['techcrunch', null], ['microsoft', null], ['apple', null]])]);
