// Lettre « Interoperable Context » (OpenAI, Microsoft, NVIDIA, Notion — 7 déc. 2026) — 38 s, voix Fish « Unique », sous-titres de narration en bas.
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = 38.4;
const X = 90, CX = 540, SAFE_K = 840 / 900;   // le contenu occupe x 120–960 après mise à l'échelle
const NARR = [
  [0, 3.7, "OpenAI, Microsoft, NVIDIA et Notion publient une lettre commune.", C.blue],
  [3.7, 7.2, "Leur idée : que ton contexte d'agent IA te suive d'un outil à l'autre.", C.blue],
  [7.2, 11.2, "Le contexte, c'est tes instructions, tes skills, tes plugins et tes documents.", C.blue],
  [11.2, 13.9, "Aujourd'hui, si tu changes d'agent, tu dois tout refaire.", C.red],
  [13.9, 17.2, "Ils promettent d'adopter et d'étendre les standards qui existent déjà.", C.green],
  [17.2, 21.4, "Ils en citent quatre : MCP, AGENTS.md, Agent Skills et Agent Plugins.", C.blue],
  [21.4, 24.6, "Les historiques de conversation et la mémoire peuvent rester privés.", C.green],
  [24.6, 27.8, "Mais la lettre ne donne ni calendrier, ni première spécification.", C.amber],
  [27.8, 31.3, "Anthropic, qui a créé MCP, ne fait pas partie des signataires.", C.amber],
  [31.3, 34.6, "Si ça aboutit, un skill écrit une fois pourrait marcher partout.", C.green],
  [34.6, 38.0, "Commente « CONTEXT », et je t'envoie la ressource en message privé.", C.blue]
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
const WIPES = [11.2, 24.6, 34.6];   // wipe du kit (panneau bleu) aux grands changements de partie ; ailleurs : fondu
function scene(t, a, b, fn) { if (t < a || t >= b) return; const hard = WIPES.some(x => Math.abs(x - b) < .01); ctx.save(); ctx.globalAlpha = hard ? 1 : 1 - ease.in(seg(t, b - .35, b)); fn(t - a, b - a); ctx.restore(); }
const STAR = new Path2D('M24 4l6 13 14 2-10 10 3 14-13-7-13 7 3-14L4 19l14-2z');
// carte : rectangle arrondi, trait encre, ombre pleine bleue
function card(ctx, lt, { x, y, w, h, delay = 0, shadow = C.blue }) { const p = ease.out(seg(lt, delay, delay + .5)); if (p <= 0) return 0; ctx.save(); ctx.globalAlpha = clamp(p * 2); ctx.translate(0, (1 - p) * 30); ctx.fillStyle = shadow; ctx.beginPath(); ctx.roundRect(x + 12, y + 12, w, h, 26); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(x, y, w, h, 26); ctx.fill(); ctx.stroke(); ctx.restore(); return p; }



function bot(ctx, cx, cy, s, col, lt, delay = 0) { const q = ease.out(seg(lt, delay, delay + .5)); if (q <= 0) return; ctx.save(); ctx.globalAlpha = clamp(q * 2); ctx.translate(cx, cy + (1 - q) * 24); ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(-s / 2, -s * .4, s, s * .8, s * .3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = C.ink; [-1, 1].forEach(d => { ctx.beginPath(); ctx.arc(d * s * .2, -s * .02, s * .07, 0, 7); ctx.fill(); }); ctx.beginPath(); ctx.moveTo(0, -s * .4); ctx.lineTo(0, -s * .62); ctx.stroke(); ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(0, -s * .66, s * .07, 0, 7); ctx.fill(); ctx.restore(); }
function bigNum(lt, to, suf, x, y, col, delay, dur, align = 'center') { const q = ease.out(seg(lt, delay, delay + dur)); if (lt < delay) return; const v = Math.round(to * q), str = String(v).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f') + (q >= 1 ? suf : ''); txt(ctx, str, x, y, 76, col, { font: 'Inter Display', weight: 800, align, ls: -.02 }); }
function mainFrame(t) {
  // 0. intro : 4 logos convergent vers une lettre (0–3,7)
  scene(t, 0, 3.7, lt => {
    [{ name: 'openai', cx: 195 }, { name: 'microsoft', cx: 405 }, { name: 'nvidia', cx: 615 }, { name: 'notion', cx: 825 }].forEach(({ name: n, cx }, i) => { logoTile(ctx, lt, { name: n, cx, cy: 600, size: 170, delay: .05 + i * .15 }); arrow(ctx, lt, { x0: cx, y0: 715, x1: CX + (cx - CX) * .12, y1: 900, bend: (i < 2 ? 1 : -1) * 28, color: C.blue, delay: .9 + i * .1, lw: 5 }); });
    if (lt > 1.5) icon2(ctx, 'file', CX, 1010, 150, C.blue, 4.5);
    pulse(ctx, lt, { cx: CX, cy: 1010, r: 100, color: C.blue, delay: 1.7, n: 2 });
    textFx(ctx, lt, { style: 'tracking', text: 'une lettre commune', x: CX, y: 1190, size: 52, color: C.ink, delay: 1.3, hold: 1.8, weight: 800, align: 'center', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'fade', text: 'Interoperable Context · 7 décembre', x: CX, y: 1260, size: 30, color: C.amber, delay: 1.8, hold: 1.4, weight: 600, align: 'center' });
  });
  // 1. ton contexte te suit d'un agent à l'autre (3,7–7,2)
  scene(t, 3.7, 7.2, lt => {
    ctx.translate(0, lt * 8);
    bot(ctx, 230, 640, 170, '#fff', lt, .1); bot(ctx, 850, 640, 170, '#fff', lt, .3);
    const q = ease.inout(seg(lt, .9, 2.1)); if (lt > .6) { ctx.save(); ctx.globalAlpha = ease.out(seg(lt, .6, 1)); const x = 345 + q * 125; card(ctx, 99, { x, y: 590, w: 240, h: 110, delay: 0 }); txt(ctx, 'contexte', x + 120, 657, 32, C.blue, { font: 'JetBrains Mono', weight: 700, align: 'center', ls: 0 }); ctx.restore(); }
    pulse(ctx, lt, { cx: 850, cy: 640, r: 100, color: C.green, delay: 2.1, n: 2 });
    textFx(ctx, lt, { style: 'blur', text: 'ton contexte te suit', x: CX, y: 960, size: 54, color: C.ink, delay: .8, hold: 2.2, weight: 800, align: 'center', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'fade', text: 'd\'un agent à l\'autre', x: CX, y: 1035, size: 32, color: C.grey, delay: 1.4, hold: 1.6, weight: 600, align: 'center' });
  });
  // 2. le contexte = 4 choses (7,2–11,2)
  scene(t, 7.2, 11.2, lt => {
    ctx.translate(0, lt * 8);
    [['file', 'instructions', 0], ['chip', 'skills', 1], ['cloud', 'plugins', 2], ['db', 'documents', 3]].forEach(([ic, lab, i]) => { const cx = 90 + (i % 2) * 460, cy = 470 + Math.floor(i / 2) * 300, d = .1 + i * .55; card(ctx, lt, { x: cx, y: cy, w: 440, h: 250, delay: d });
      if (lt > d + .3) icon2(ctx, ic, cx + 220, cy + 100, 100, C.blue, 4);
      textFx(ctx, lt, { style: ['fade', 'slideLeft', 'blur', 'slideDown'][i], text: lab, x: cx + 220, y: cy + 210, size: 32, color: C.ink, delay: d + .25, hold: 3, weight: 700, align: 'center', font: 'JetBrains Mono' }); });
    textFx(ctx, lt, { style: 'blur', text: 'ton contexte', x: CX, y: 1180, size: 54, color: C.blue, delay: 2.6, hold: 1.2, weight: 800, align: 'center', font: 'Inter Display' });
  });
  // 3. changer d'agent : tout refaire (11,2–13,9)
  scene(t, 11.2, 13.9, lt => {
    chat(ctx, lt, { x: 120, y: 470, delay: .1, w: 840, msgs: [{ text: 'Nouvel agent. Tes instructions ?', me: false }, { text: 'Encore ?!', me: true }, { text: 'Et tes skills, tes documents…', me: false }] });
    textFx(ctx, lt, { style: 'slideLeft', text: 'tout refaire', x: CX, y: 1010, size: 54, color: C.red, delay: .9, hold: 1.6, weight: 800, align: 'center', font: 'Inter Display' });
  });
  // 4. adopter et étendre les standards existants (13,9–17,2)
  scene(t, 13.9, 17.2, lt => {
    ctx.translate(0, lt * 8);
    card(ctx, lt, { x: 100, y: 520, w: 360, h: 240, delay: .1, shadow: C.grey }); textFx(ctx, lt, { style: 'fade', text: 'standards', x: 280, y: 630, size: 36, color: C.ink, delay: .35, hold: 2.6, weight: 700, align: 'center' }); textFx(ctx, lt, { style: 'fade', text: 'existants', x: 280, y: 680, size: 30, color: C.grey, delay: .45, hold: 2.5, weight: 600, align: 'center' });
    card(ctx, lt, { x: 620, y: 520, w: 360, h: 240, delay: .8, shadow: C.green }); textFx(ctx, lt, { style: 'slideDown', text: 'adoptés', x: 800, y: 620, size: 36, color: C.green, delay: 1.0, hold: 2, weight: 800, align: 'center' }); textFx(ctx, lt, { style: 'slideDown', text: 'et étendus', x: 800, y: 680, size: 36, color: C.green, delay: 1.2, hold: 1.8, weight: 800, align: 'center' });
    arrow(ctx, lt, { x0: 480, y0: 640, x1: 600, y1: 640, bend: -20, color: C.ink, delay: .5, lw: 5 });
    textFx(ctx, lt, { style: 'blur', text: 'pas de format maison', x: CX, y: 1010, size: 48, color: C.ink, delay: 1.3, hold: 1.6, weight: 800, align: 'center', font: 'Inter Display' });
  });
  // 5. quatre standards cités (17,2–21,4)
  scene(t, 17.2, 21.4, lt => {
    [['MCP', 'outils'], ['AGENTS.md', 'instructions'], ['Agent Skills', 'skills'], ['Agent Plugins', 'plugins']].forEach(([n, tag], i) => { const y = 430 + i * 160, d = .15 + i * .55; card(ctx, lt, { x: 100, y, w: 880, h: 120, delay: d, shadow: i === 0 ? C.blue : C.sky });
      textFx(ctx, lt, { style: ['letters', 'slideLeft', 'blur', 'tracking'][i], text: n, x: 150, y: y + 76, size: 40, color: C.ink, delay: d + .2, hold: 3, weight: 700, font: 'JetBrains Mono' });
      textFx(ctx, lt, { style: 'fade', text: tag, x: 940, y: y + 74, size: 28, color: C.grey, delay: d + .5, hold: 2.6, weight: 600, align: 'right' }); });
    circle(ctx, lt, { cx: CX, cy: 1160, rx: 130, ry: 58, color: C.blue, delay: 2.9 }); textFx(ctx, lt, { style: 'focus', text: '4 standards', x: CX, y: 1172, size: 44, color: C.blue, delay: 2.6, hold: 1.0, weight: 800, align: 'center', font: 'Inter Display' });
  });
  // 6. historiques et mémoire restent privés (21,4–24,6)
  scene(t, 21.4, 24.6, lt => {
    ctx.translate(0, lt * 8);
    [['historique de conversation', 0], ['mémoire', 1]].forEach(([lab, i]) => { card(ctx, lt, { x: 100, y: 480 + i * 150, w: 880, h: 110, delay: .1 + i * .35, shadow: C.green }); textFx(ctx, lt, { style: i ? 'blur' : 'slideLeft', text: lab, x: 150, y: 548 + i * 150, size: 36, color: C.ink, delay: .3 + i * .35, hold: 2.6, weight: 700 }); });
    if (lt > .9) icon2(ctx, 'lock', CX, 900, 170, C.green, 4.5);
    stamp(ctx, lt, { text: 'PEUT RESTER PRIVÉ', cx: CX, cy: 1130, color: C.green, delay: 1.5, size: 34, rot: -.05 });
  });
  // 7. ni calendrier ni spécification (24,6–27,8)
  scene(t, 24.6, 27.8, lt => {
    browser(ctx, lt, { x: 100, y: 500, w: 880, h: 400, url: 'interoperable-context.org', delay: .05, draw: (xx, yy, ww) => {
      textFx(ctx, lt, { style: 'fade', text: 'Interoperable Context', x: xx + 40, y: yy + 70, size: 38, color: C.ink, delay: .6, hold: 2.4, weight: 800, font: 'Inter Display' });
      [['calendrier', 160], ['première spécification', 260]].forEach(([l, dy], i) => { textFx(ctx, lt, { style: 'slideLeft', text: l + ' :', x: xx + 40, y: yy + dy, size: 32, color: C.ink, delay: 1.0 + i * .4, hold: 1.8, weight: 600 }); textFx(ctx, lt, { style: 'fade', text: '?', x: xx + ww - 120, y: yy + dy, size: 40, color: C.amber, delay: 1.4 + i * .4, hold: 1.4, weight: 800, font: 'JetBrains Mono' }); }); } });
    circle(ctx, lt, { cx: 872, cy: 712, rx: 46, ry: 40, color: C.amber, delay: 1.9 }); circle(ctx, lt, { cx: 872, cy: 804, rx: 46, ry: 40, color: C.amber, delay: 2.2 });
    textFx(ctx, lt, { style: 'fade', text: 'une promesse, pas encore un standard', x: CX, y: 1200, size: 34, color: C.amber, delay: 2.3, hold: .9, weight: 700, align: 'center' });
  });
  // 8. Anthropic absent des signataires (27,8–31,3)
  scene(t, 27.8, 31.3, lt => {
    [{ name: 'openai', cx: 215 }, { name: 'microsoft', cx: 405 }, { name: 'nvidia', cx: 595 }, { name: 'notion', cx: 785 }].forEach(({ name: n, cx }, i) => logoTile(ctx, lt, { name: n, cx, cy: 600, size: 140, delay: .05 + i * .1 }));
    textFx(ctx, lt, { style: 'fade', text: 'signataires', x: CX, y: 740, size: 28, color: C.grey, delay: .5, hold: 2.9, weight: 600, align: 'center' });
    logoTile(ctx, lt, { name: 'anthropic', cx: CX, cy: 1000, size: 200, delay: .9, flip: { at: 1.5, to: 'dead' } });
    textFx(ctx, lt, { style: 'blur', text: 'absent', x: CX, y: 1260, size: 42, color: C.amber, delay: 1.7, hold: 1.4, weight: 800, align: 'center', font: 'Inter Display' });
    spotlight(ctx, lt, { cx: CX, cy: 1080, rx: 200, ry: 230, delay: 2.0, alpha: .72, y0: 380, y1: 1400 });
  });
  // 9. un skill écrit une fois marche partout (31,3–34,6)
  scene(t, 31.3, 34.6, lt => {
    ctx.translate(0, Math.sin(lt * 1.3 + 1) * 7);
    card(ctx, lt, { x: 100, y: 540, w: 300, h: 220, delay: .05 }); if (lt > .3) icon2(ctx, 'chip', 250, 640, 90, C.blue, 4); textFx(ctx, lt, { style: 'fade', text: 'un skill', x: 250, y: 730, size: 30, color: C.ink, delay: .3, hold: 2.8, weight: 700, align: 'center' });
    [0, 1, 2].forEach(i => { const y = 480 + i * 140; arrow(ctx, lt, { x0: 420, y0: 650, x1: 650, y1: y + 40, bend: 0, color: C.green, delay: .7 + i * .25, lw: 5 }); bot(ctx, 770, y + 40, 100, '#fff', lt, .9 + i * .25); if (lt > 1.4 + i * .25) { ctx.fillStyle = C.green; ctx.beginPath(); ctx.arc(860, y + 20, 18, 0, 7); ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(851, y + 20); ctx.lineTo(858, y + 27); ctx.lineTo(870, y + 12); ctx.stroke(); } });
    textFx(ctx, lt, { style: 'slideDown', text: 'écrit une fois', x: CX, y: 1050, size: 46, color: C.ink, delay: 1.0, hold: 1.8, weight: 800, align: 'center', font: 'Inter Display' });
    textFx(ctx, lt, { style: 'fade', text: 'marche partout ?', x: CX, y: 1120, size: 32, color: C.green, delay: 1.9, hold: 1.2, weight: 600, align: 'center' });
  });
  // 10. appel à l'action : commenter SKILL → ressource en DM 
  if (t >= 34.6) { const k = t - 34.6, WORD = 'CONTEXT', inq = ease.out(seg(k, .1, .6)), send = seg(k, 1.3, 1.45), outq = ease.inout(seg(k, 1.5, 1.95)), cx0 = 90, cy0 = 640, W0 = 900, H0 = 200;
    if (outq < 1) { ctx.save(); ctx.globalAlpha = clamp(inq * 2) * (1 - outq); ctx.translate(0, (1 - inq) * 40 - outq * 120);
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.roundRect(cx0 + 14, cy0 + 14, W0, H0, 28); ctx.fill(); ctx.fillStyle = '#fff'; ctx.strokeStyle = C.ink; ctx.lineWidth = 4; ctx.beginPath(); ctx.roundRect(cx0, cy0, W0, H0, 28); ctx.fill(); ctx.stroke();
      ctx.fillStyle = C.blue; ctx.beginPath(); ctx.arc(cx0 + 70, cy0 + 100, 38, 0, 7); ctx.fill(); txt(ctx, 'F', cx0 + 70, cy0 + 116, 44, '#fff', { font: 'Inter Display', align: 'center', ls: 0 });
      const n = Math.floor(clamp((k - .45) * 9, 0, WORD.length)), word = WORD.slice(0, n); if (n === 0) txt(ctx, 'Ajouter un commentaire…', cx0 + 160, cy0 + 112, 30, C.grey, { weight: 500, ls: 0 });
      const ww = txt(ctx, word, cx0 + 140, cy0 + 118, 56, C.ink, { font: 'JetBrains Mono', weight: 700, ls: 0 }); if (k < 1.5 && (n < WORD.length || Math.floor(k * 2) % 2 === 0)) { ctx.fillStyle = C.blue; ctx.fillRect(cx0 + 140 + ww + 8, cy0 + 70, 4, 58); }
      const press = 1 - .06 * (send > 0 && send < 1 ? 1 : 0); ctx.save(); ctx.translate(cx0 + 790, cy0 + 100); ctx.scale(press, press); ctx.fillStyle = n >= WORD.length ? C.blue : C.sky; ctx.beginPath(); ctx.roundRect(-80, -34, 160, 68, 34); ctx.fill(); txt(ctx, 'envoyer', 0, 10, 26, '#fff', { weight: 700, align: 'center', ls: 0 }); ctx.restore();
      ctx.restore(); }
    if (k >= 1.8) { const bob = Math.sin(t * 5) * 8; ctx.save(); ctx.translate(0, bob); draw(ctx, t, { path: new Path2D('M6 12h36v24H6zM6 14l18 14 18-14'), cx: CX, cy: 800, size: 300, delay: 34.6 + 1.8, color: C.blue, len: 230 });
      const bq = ease.out(seg(k, 2.4, 2.7)); if (bq > 0) { ctx.fillStyle = C.red; ctx.beginPath(); ctx.arc(CX + 150, 690, 34 * bq, 0, 7); ctx.fill(); txt(ctx, '1', CX + 150, 702, 36 * bq, '#fff', { font: 'Inter Display', align: 'center', ls: 0 }); }
      ctx.restore(); } }
  subtitles(t);
}
function renderFrame(t) { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {}); progress(ctx, t / DURATION); }
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos([['openai', '#412991'], ['microsoft', C.ink], ['nvidia', '#76B900'], ['notion', '#000000'], ['anthropic', '#191919'], ['anthropic', C.grey]])]);
