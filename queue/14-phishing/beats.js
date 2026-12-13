const LOGOS = ['paypal', 'google'];
const BEATS = [
  // 0 un mail piégé
  lt => { chat(ctx, lt, { x: 120, y: 430, w: 840, msgs: [{ text: 'Compte suspendu : cliquez ici.', me: false }], delay: .1 });
    logoTile(ctx, lt, { name: 'paypal', cx: 300, cy: 700, size: 120, delay: .5, label: 'faux expéditeur' });
    iconIn(ctx, lt, { name: 'link', cx: 760, cy: 700, size: 100, color: C.red, delay: 1.2 });
    stamp(ctx, lt, { text: 'PHISHING', cx: CX, cy: 1000, color: C.red, delay: 1.8, size: 52 }); },
  // 1 urgence
  lt => { countdown(ctx, lt, { cx: CX, cy: 560, from: 3, size: 220, color: C.red, delay: .2 });
    textFx(ctx, lt, { style: 'slideDown', text: 'urgence', x: CX, y: 860, size: 60, color: C.red, delay: 1.0, hold: 2.4, weight: 800, align: 'center', font: 'Inter Display' });
    badge(ctx, lt, { text: 'signe n°1', cx: CX, cy: 970, color: C.red, delay: 1.6 }); },
  // 2 adresse
  lt => { browser(ctx, lt, { x: 120, y: 430, w: 840, h: 300, url: 'paypa1-secure.example', delay: .1 });
    circle(ctx, lt, { cx: 480, cy: 462, rx: 190, ry: 38, color: C.red, delay: 1.2 });
    textFx(ctx, lt, { style: 'tracking', text: 'paypal  ≠  paypa1', x: CX, y: 880, size: 44, color: C.ink, delay: 1.8, hold: 1.8, weight: 800, align: 'center' });
    badge(ctx, lt, { text: 'signe n°2', cx: CX, cy: 990, color: C.amber, delay: 2.2 }); },
  // 3 demande
  lt => { chat(ctx, lt, { x: 120, y: 430, w: 840, msgs: [{ text: 'Envoyez-nous votre code de sécurité.', me: false }, { text: '…', me: true }], delay: .2 });
    iconIn(ctx, lt, { name: 'cross', cx: CX, cy: 860, size: 110, color: C.red, delay: 1.4 });
    badge(ctx, lt, { text: 'signe n°3', cx: CX, cy: 1000, color: C.amber, delay: 1.8 }); },
  // 4 ouvrir soi-même
  lt => { logoTile(ctx, lt, { name: 'google', cx: CX, cy: 520, size: 160, delay: .2, label: 'site officiel' });
    mouse(ctx, lt, { from: [820, 900], to: [560, 600], delay: .8, click: true, name: 'Toi', color: C.ink });
    textFx(ctx, lt, { style: 'focus', text: 'pas le lien du message', x: CX, y: 960, size: 40, color: C.green, delay: 1.8, hold: 1.8, weight: 800, align: 'center' }); },
  // 5 déjà saisi
  lt => { stepper(ctx, lt, { x: 210, y: 500, steps: ['Changer', 'Activer 2FA', 'Surveiller'], gap: 330, delay: .3, per: 1.0, color: C.green });
    toggle(ctx, lt, { cx: CX, cy: 860, at: 2.0, from: false, delay: 1.2, color: C.green }); },
  // 6 mémo
  lt => { checklist(ctx, lt, { x: 140, y: 470, items: ['Urgence ?', 'Adresse ?', 'Demande ?'], gap: 120, delay: .3 });
    shieldCheck(ctx, lt, { cx: CX, cy: 960, size: 160, state: 'ok', delay: 2.0 }); }
];
