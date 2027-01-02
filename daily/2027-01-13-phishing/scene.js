// Phishing : 3 signes qui ne trompent pas (vidéo intemporelle) — voix Fish gratuite.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 62.48;
const X = 90, CX = 540, SAFE_K = 840 / 900;
// NARR-BEGIN
const NARR = [
  [0.0, 3.46, "Un message te dit que ton compte va être bloqué ? Attends deux secondes.", C.red],
  [3.46, 6.06, "Voici trois signes de phishing qui ne trompent pas.", C.blue],
  [6.06, 9.35, "Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.", C.blue],
  [9.35, 13.63, "Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.", C.blue],
  [13.63, 15.68, "Signe numéro un : l'urgence.", C.amber],
  [15.68, 21.34, "« Dans les 24 heures », « immédiatement », sinon ton compte saute : tout est fait pour que tu agisses sans réfléchir.", C.red],
  [21.34, 25.4, "Signe numéro deux : on te demande un mot de passe, un code ou ta carte bancaire.", C.amber],
  [25.4, 30.83, "Selon la CNIL, aucun organisme n'a le droit de te demander ton code de carte, tes codes d'accès ou tes mots de passe.", C.green],
  [30.83, 35.23, "Et la FTC le rappelle : une vraie entreprise ne t'envoie pas de lien pour mettre à jour ton paiement.", C.green],
  [35.23, 37.96, "Signe numéro trois : le lien ne mène pas au vrai site.", C.amber],
  [37.96, 43.25, "Sur ordinateur, laisse la souris sur le lien pour voir la vraie adresse, comme ce faux site des impôts avec deux v.", C.blue],
  [43.25, 47.7, "Et ne te fie pas à l'expéditeur : selon la CNIL, une adresse d'envoi peut facilement être usurpée.", C.red],
  [47.7, 52.36, "Limite : les fautes d'orthographe ne sont plus un bon indice, et les arnaques sont de plus en plus convaincantes.", C.amber],
  [52.36, 56.08, "Dans le doute, ne clique pas : va toi-même sur le site ou l'appli officielle.", C.green],
  [56.08, 59.34, "Et si tu as tapé ton mot de passe, change-le partout où tu l'utilises.", C.green],
  [59.34, 62.48, "Commente « ARNAQUE », et je t'envoie la ressource en message privé.", C.blue]
];
// NARR-END
const TIM = (typeof TIMING !== 'undefined' && TIMING.length) ? TIMING : null;
function subtitles(t) {
  const ni = NARR.findIndex(([a, b]) => t >= a && t < b); if (ni < 0) return; const [a, b, s, hc] = NARR[ni], ws = s.split(' '), tot = ws.reduce((q, w) => q + w.length + 1, 0), t0 = TIM ? TIM[ni][0] : a + .1, t1 = TIM ? TIM[ni][1] : b - .35; let acc = 0; const times = ws.map(w => { const st = t0 + (t1 - t0) * acc / tot; acc += w.length + 1; return st; });
  const fadeIn = ease.out(seg(t, a, a + .2)), fadeOut = 1 - ease.in(seg(t, b - .15, b)); ctx.save(); ctx.globalAlpha = fadeIn * fadeOut; ctx.translate(0, (1 - fadeIn) * 14);
  ctx.font = '700 46px Inter'; ctx.letterSpacing = '-1px'; const sp = ctx.measureText(' ').width; let lines = [[]], lw = 0;
  ws.forEach((w, i) => { const wd = ctx.measureText(w).width; if (lw + wd > 900 && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push([w, i, wd]); lw += wd + sp; });
  lines.forEach((ln, li) => { let x = X; ln.forEach(([w, i, wd]) => { const cur = t >= times[i] && (i === ws.length - 1 || t < times[i + 1]); ctx.fillStyle = t < times[i] ? '#c5cde8' : cur ? hc : C.ink; ctx.textAlign = 'left'; ctx.fillText(w, x, 1560 - Math.max(0, lines.length - 3) * 62 + li * 62); x += wd + sp; }); });
  ctx.letterSpacing = '0px'; ctx.restore();
}
const WIPES = [NARR[6][0], NARR[9][0], NARR[15][0]];
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = (hard ? 1 : 1 - ease.in(seg(t, b - .35, b))) * (WIPES.some(x => Math.abs(x - a) < .01) ? 1 : ease.out(seg(t, a, a + .25))); ctx.translate(0, 240); fn(t - a, b - a); ctx.restore(); }
const sc = (t, i, fn) => scene(t, NARR[i][0], NARR[i][1], fn);
function pop2(ctx, t, { name, cx, cy, size, color, delay }) { const q = ease.out(seg(t, delay, delay + .45)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 1.6); icon2(ctx, name, cx, cy + (1 - q) * 24, size, color); ctx.restore(); }
function card(x, y, w, h, col = C.ink, sh = C.blue) { ctx.fillStyle = sh; ctx.beginPath(); ctx.roundRect(x + 14, y + 14, w, h, 26); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = col; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.fill(); ctx.stroke(); }
const fade = (lt, a, d = .4) => ease.out(seg(lt, a, a + d));

function mail(x, y, w, from, subj, q, fromCol = C.ink) { if (q <= 0) return; ctx.save(); ctx.globalAlpha = q; ctx.translate(0, (1 - q) * 30); card(x, y, w, 250); icon3(ctx, 'mail', x + 70, y + 70, 60, C.blue, 4); txt(ctx, 'De : ' + from, x + 130, y + 82, 30, fromCol, { weight: 700, font: 'JetBrains Mono', ls: 0 }); txt(ctx, subj, x + 50, y + 170, 36, C.ink, { weight: 800 }); ctx.restore(); }
function bigNum(lt, n, label, col = C.amber) { textFx(ctx, lt, { style: 'focus', text: String(n), x: 300, y: 760, size: 240, color: col, delay: .05, hold: 2.2, weight: 800, align: 'center', font: 'Inter Display' }); textFx(ctx, lt, { style: 'slideLeft', text: label, x: 470, y: 700, size: 58, color: C.ink, delay: .35, hold: 1.9, weight: 800 }); }
function mainFrame(t) {
  // 0. accroche : un SMS menaçant arrive
  sc(t, 0, lt => {
    ctx.translate(0, lt * 6);
    chat(ctx, lt, { x: 150, y: 420, w: 780, delay: .05, msgs: [{ text: 'Compte bloqué dans 24 h !' }, { text: 'Clique ici : lien (fictif)' }] });
    iconIn(ctx, lt, { name: 'warning', cx: CX, cy: 860, size: 130, color: C.red, delay: 1.6 });
    pulse(ctx, lt, { cx: CX, cy: 860, r: 90, color: C.red, delay: 1.8 });
  });
  // 1. trois signes
  sc(t, 1, lt => {
    ctx.translate(0, lt * 6);
    stepper(ctx, lt, { x: 230, y: 640, steps: ['urgence', 'demande', 'lien'], gap: 310, delay: .05, per: .6 });
    textFx(ctx, lt, { style: 'blurWords', text: '3 signes qui ne trompent pas', x: 200, y: 880, size: 44, color: C.ink, delay: .5, hold: 1.4, weight: 800 });
  });
  // 2. FuraxDev
  sc(t, 2, lt => {
    ctx.translate(0, Math.sin(lt * 1.3) * 7);
    textFx(ctx, lt, { style: 'letters', text: 'FuraxDev', x: 285, y: 800, size: 124, color: C.blue, delay: .1, hold: 2.2, weight: 800, font: 'Inter Display' });
    badge(ctx, lt, { text: 'IA, tous les jours', cx: CX, cy: 920, color: C.ink, delay: .7 });
    iconIn(ctx, lt, { name: 'comment', cx: CX, cy: 600, size: 100, color: C.blue, delay: .3 });
  });
  // 3. like + abonne-toi
  sc(t, 3, lt => {
    ctx.translate(0, Math.sin(lt * 1.3) * 7);
    likeSubscribe(ctx, lt, { cx: CX, cy: 800, delay: .1 });
    textFx(ctx, lt, { style: 'fade', text: 'sinon, laisse la place aux autres', x: CX, y: 1010, size: 34, color: C.grey, delay: 2.0, hold: 1.8, weight: 600, align: 'center' });
  });
  // 4. signe 1 : l'urgence
  sc(t, 4, lt => {
    ctx.translate(0, lt * 6);
    bigNum(lt, 1, 'l\u2019urgence');
    iconIn(ctx, lt, { name: 'hourglass', cx: 560, cy: 860, size: 110, color: C.red, delay: .6 });
  });
  // 5. « dans les 24 heures », « immédiatement »
  sc(t, 5, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'clock', cx: 280, cy: 630, size: 190, color: C.red, delay: .1 });
    badge(ctx, lt, { text: '« dans les 24 heures »', cx: 660, cy: 520, color: C.red, delay: .4, size: 32 });
    badge(ctx, lt, { text: '« immédiatement »', cx: 660, cy: 630, color: C.red, delay: 1.1, size: 32 });
    badge(ctx, lt, { text: '« ton compte sera fermé »', cx: 660, cy: 740, color: C.red, delay: 1.8, size: 32 });
    textFx(ctx, lt, { style: 'slideDown', text: 'agir sans réfléchir', x: CX, y: 960, size: 50, color: C.ink, delay: 3.2, hold: 1.6, weight: 800, align: 'center' });
  });
  // 6. signe 2 : une demande sensible
  sc(t, 6, lt => {
    ctx.translate(0, lt * 6);
    bigNum(lt, 2, 'la demande');
    [['pen', 'mot de passe'], ['key', 'code'], ['card', 'carte bancaire']].forEach(([ic, s], i) => { (ic === 'key' ? pop2 : iconIn)(ctx, lt, { name: ic, cx: 500 + i * 180, cy: 850, size: 90, color: C.red, delay: .9 + i * .3 }); textFx(ctx, lt, { style: 'fade', text: s, x: 500 + i * 180, y: 950, size: 26, color: C.grey, delay: 1.1 + i * .3, hold: 2, weight: 700, align: 'center' }); });
  });
  // 7. CNIL : aucun organisme n'a le droit
  sc(t, 7, lt => {
    ctx.translate(0, lt * 6);
    badge(ctx, lt, { text: 'selon la CNIL', cx: CX, cy: 450, color: C.ink, delay: .05, size: 32 });
    ['ton code de carte', 'tes codes d\u2019accès', 'tes mots de passe'].forEach((s, i) => { iconIn(ctx, lt, { name: 'cross', cx: 230, cy: 585 + i * 110, size: 70, color: C.red, delay: .5 + i * .5 }); textFx(ctx, lt, { style: 'blurWords', text: s, x: 300, y: 600 + i * 110, size: 44, color: C.ink, delay: .6 + i * .5, hold: 4.2 - i * .5, weight: 700 }); });
    bracket(ctx, lt, { x: 830, y: 540, h: 310, side: 'right', color: C.green, delay: 2.2 });
    textFx(ctx, lt, { style: 'fade', text: 'aucun organisme ne peut les demander', x: CX, y: 1000, size: 34, color: C.green, delay: 2.6, hold: 2.2, weight: 700, align: 'center' });
  });
  // 8. FTC : pas de lien pour mettre à jour le paiement
  sc(t, 8, lt => {
    ctx.translate(0, lt * 6);
    chat(ctx, lt, { x: 150, y: 450, w: 780, delay: .05, msgs: [{ text: 'Paiement refusé. Mets à jour :' }, { text: 'lien (fictif)' }] });
    circle(ctx, lt, { cx: 280, cy: 598, rx: 150, ry: 60, color: C.red, delay: 1.5 });
    shieldCheck(ctx, lt, { cx: 300, cy: 900, size: 140, state: 'ok', delay: 2.0 });
    textFx(ctx, lt, { style: 'slideLeft', text: 'une vraie entreprise : jamais', x: 400, y: 915, size: 36, color: C.green, delay: 2.3, hold: 1.8, weight: 800 });
  });
  // 9. signe 3 : le lien
  sc(t, 9, lt => {
    ctx.translate(0, lt * 6);
    bigNum(lt, 3, 'le lien');
    iconIn(ctx, lt, { name: 'link', cx: 560, cy: 860, size: 110, color: C.red, delay: .6 });
  });
  // 10. survoler le lien : impots.gouvv.fr
  sc(t, 10, lt => {
    ctx.translate(0, lt * 6);
    browser(ctx, lt, { x: 150, y: 420, w: 780, h: 380, url: 'messagerie', delay: .05, draw: (xx, yy, ww, hh) => { txt(ctx, 'Remboursement d\u2019impôt', xx + 50, yy + 80, 38, C.ink, { weight: 800 }); txt(ctx, 'exemple fictif', xx + 50, yy + 125, 26, C.grey, { weight: 600 }); ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(xx + 50, yy + 180, 330, 80, 40); ctx.fill(); txt(ctx, 'Voir le dossier', xx + 215, yy + 232, 30, '#fff', { weight: 700, align: 'center', ls: 0 }); } });
    mouse(ctx, lt, { from: [800, 1000], to: [380, 700], delay: .8 });
    tooltip(ctx, lt, { x: 560, y: 940, text: 'https://impots.gouvv.fr/dossier', delay: 1.8, color: C.red, size: 30 });
  });
  // 11. l'expéditeur peut être usurpé
  sc(t, 11, lt => {
    ctx.translate(0, lt * 6);
    mail(150, 430, 780, 'service@ta-banque.fr', 'Vérifie ton compte', fade(lt, .05, .5));
    scan(ctx, lt, { x: 180, y: 476, w: 730, h: 70, color: C.red, delay: .8 });
    textFx(ctx, lt, { style: 'wipe', text: 'adresse facilement usurpée', x: 180, y: 860, size: 46, color: C.red, delay: 1.6, hold: 2, weight: 800 });
  });
  // 12. limite : plus de fautes, arnaques convaincantes
  sc(t, 12, lt => {
    ctx.translate(0, lt * 6);
    textFx(ctx, lt, { style: 'fade', text: 'fautes d\u2019orthographe', x: 200, y: 560, size: 56, color: C.grey, delay: .05, hold: 4.2, weight: 800 });
    strike(ctx, lt, { x: 200, y: 560, w: 560, size: 56, delay: .9 });
    iconIn(ctx, lt, { name: 'warning', cx: 260, cy: 800, size: 110, color: C.amber, delay: 1.6 });
    textFx(ctx, lt, { style: 'blurWords', text: 'arnaques plus convaincantes', x: 340, y: 815, size: 40, color: C.ink, delay: 2.0, hold: 2.6, weight: 800 });
    badge(ctx, lt, { text: 'plus un bon indice', cx: CX, cy: 990, color: C.amber, delay: 2.8, size: 32 });
  });
  // 13. dans le doute : va toi-même sur le site officiel
  sc(t, 13, lt => {
    ctx.translate(0, lt * 6);
    iconIn(ctx, lt, { name: 'link', cx: 250, cy: 620, size: 110, color: C.grey, delay: .05 });
    iconIn(ctx, lt, { name: 'cross', cx: 330, cy: 700, size: 60, color: C.red, delay: .4 });
    arrow(ctx, lt, { x0: 380, y0: 620, x1: 660, y1: 620, bend: -70, color: C.green, delay: .8 });
    pop2(ctx, lt, { name: 'phone', cx: 780, cy: 620, size: 160, color: C.green, delay: 1.2 });
    textFx(ctx, lt, { style: 'slideDown', text: 'site ou appli officielle', x: CX, y: 900, size: 46, color: C.green, delay: 1.6, hold: 1.6, weight: 800, align: 'center' });
  });
  // 14. mot de passe tapé : change-le partout
  sc(t, 14, lt => {
    ctx.translate(0, lt * 6);
    flow(ctx, lt, { x: 150, y: 560, nodes: ['mot de passe tapé', 'changé partout'], w: 330, h: 110, gap: 120, delay: .05, color: C.green });
    iconIn(ctx, lt, { name: 'refresh', cx: CX, cy: 860, size: 120, color: C.green, delay: .9 });
  });
  // 15. appel à l'action
  if (t >= NARR[15][0] && t < NARR[15][1]) { const k = t - NARR[15][0], WORD = 'ARNAQUE', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'C', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .45) * 9, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.5 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 1.8) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: NARR[15][0] + 1.8, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.4, 2.7)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), Promise.resolve()]);
