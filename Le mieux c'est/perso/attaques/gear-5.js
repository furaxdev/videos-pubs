// 12. Gear 5 (One Piece) — devient tout blanc, rebondit comme un cartoon, poing géant qui aplatit la cible comme une crêpe. FAHHH.
import { g, d } from './_base.js';
const W = '#f4f4f0';
export default {
  id: 'gear-5', num: 12, nom: 'Gear 5', src: 'One Piece', duree: 3.8, dist: 8,
  att: { keys: [
    g(0),
    g(.3, { Root: [-10, 0, 0], P: [0, 1.3, 0], N: [-10, 0, 0], RS: [-140, 0, 60], LS: [-140, 0, -60], RH: [-30, 0, 20], LH: [-30, 0, -20], e: 'out' }),
    g(.55, { Root: [6, 0, 0], P: [0, -.35, 0], RS: [-60, 0, 50], LS: [-60, 0, -50], RH: [-20, 0, 14], LH: [-20, 0, -14], e: 'in' }),
    g(.8, { Root: [-10, 20, 0], P: [0, 1.5, .3], N: [-10, 0, 0], RS: [-160, 0, 40], LS: [-120, 0, -70], RH: [-40, 0, 10], LH: [10, 0, -20], e: 'out' }),
    g(1.05, { Root: [6, 20, 0], P: [0, -.35, .3], RS: [-60, 0, 50], LS: [-60, 0, -50], e: 'in' }),
    g(1.3, { Root: [-6, 44, 0], P: [0, 0, .3], N: [0, -30, 0], RS: [40, -40, 40], LS: [-60, 30, -40], RH: [-20, 0, 8], LH: [14, 0, -8], e: 'out' }),
    g(1.72, { Root: [24, -10, 0], P: [0, .2, 1.2], N: [10, 0, 0], RS: [-60, 0, 0], LS: [-20, 30, -30], RH: [-30, 0, 8], LH: [24, 0, -8], e: 'outq' }),
    g(2.0, { Root: [20, -10, 0], P: [0, .2, 1.2], RS: [-60, 0, 0], LS: [-20, 30, -30], RH: [-30, 0, 8], LH: [24, 0, -8] }),
    g(2.9, { Root: [-10, 0, 0], P: [0, 1.2, 1.2], RS: [-150, 0, 50], LS: [-150, 0, -50], RH: [-30, 0, 20], LH: [-30, 0, -20], e: 'out' }),
    g(3.15, { Root: [4, 0, 0], P: [0, -.2, 1.2], RS: [-60, 0, 50], LS: [-60, 0, -50], e: 'in' }),
    g(3.8, { P: [0, 0, 1.2] }),
  ] },
  cib: { keys: [d(0), d(.6, { N: [-10, 0, 0] }), d(1.3, { RS: [-140, 0, 40], LS: [-140, 0, -40], N: [-20, 0, 0] }), d(1.75, { RS: [-90, 0, 80], LS: [-90, 0, -80], N: [0, 0, 0], e: 'snap' }), d(3.05, { RS: [-90, 0, 80], LS: [-90, 0, -80] }), d(3.35, { e: 'back' })] },
  visage: u => u > .2 && u < 3.6 ? 'laugh' : 'neutral',
  visageC: u => u > 3.2 ? 'dizzy' : u > 1.75 ? 'dead' : u > 1.25 ? 'scared' : u > .5 ? 'confused' : 'neutral',
  init(ctx) {
    const { A } = ctx; if (!A.__couleurs) { A.__couleurs = []; A.g.traverse(o => { if (o.isMesh && o.material && o.material.color) A.__couleurs.push([o, o.material.color.getHex()]); }); }
  },
  fin({ A }) { (A.__couleurs || []).forEach(([o, c]) => o.material.color.set(c)); },
  maj(u, { A, C }) {
    const blanc = u > .22 && u < 3.65;
    A.__couleurs.forEach(([o, c]) => { const sk = o.parent === A.head && o.geometry.type !== 'PlaneGeometry'; if (o.geometry.type === 'PlaneGeometry') return; o.material.color.set(blanc && !sk ? W : c); });
    // poing géant
    let s = 1; if (u > 1.3 && u < 1.68) s = 1 + 2.4 * (u - 1.3) / .38; else if (u >= 1.68 && u < 1.95) s = 3.4; else if (u >= 1.95 && u < 2.2) s = 3.4 - 2.4 * (u - 1.95) / .25;
    A.armR.scale.setScalar(s);
    // atterrissages écrasés / étirés
    const sq = (u > .5 && u < .65) || (u > 1.0 && u < 1.15) || (u > 3.1 && u < 3.25) ? .82 : 1; A.g.scale.set(1 / Math.sqrt(sq), sq, 1 / Math.sqrt(sq));
    // la cible en crêpe
    if (u > 1.75 && u < 3.05) C.g.scale.set(1.7, .16, 1.7);
    else if (u >= 3.05 && u < 3.45) { const k = (u - 3.05) / .4, b = 1 + .35 * Math.sin(k * Math.PI * 2.5) * (1 - k); C.g.scale.set(1 / b, b, 1 / b); }
    else C.g.scale.set(1, 1, 1);
    if (u >= 3.65) { A.armR.scale.setScalar(1); A.g.scale.setScalar(1); C.g.scale.setScalar(1); }
  },
  fx: [
    { t: .55, type: 'dust', n: 10, r: 1.8, dur: .5, col: '#ffffff', p: [0, .2, 0] },
    { t: 1.05, type: 'dust', n: 10, r: 1.8, dur: .5, col: '#ffffff', p: [0, .2, .3] },
    { t: .22, type: 'aura', col: '#ffffff', n: 16, r: 1.6, h: 5, dur: 3.3, p: [0, .2, .5] },
    { t: 1.75, type: 'ring', col: '#ffffff', r: 10, from: 1, dur: .5, p: [0, .06, 8] },
    { t: 1.75, type: 'dust', n: 16, r: 6, dur: .5, col: '#ffffff', p: [0, .2, 8] },
    { t: 1.75, type: 'shake', amp: 1.8, dur: .5 },
  ],
  sons: [[.25, 'kick', -10], [.5, 'kick', -10], [.55, 'bubble', -6], [.75, 'kick', -10], [1.0, 'kick', -10], [1.05, 'bubble', -6], [1.3, 'swoosh_up', -10], [1.72, 'boom', -3], [1.74, 'slam', -4], [1.82, 'meme:fahhh', -3], [3.05, 'pop_high', -6], [3.15, 'bubble', -8]],
  cam: [{ t: 0, d: 20, az: .8, h: 5, lh: 3.4, fov: 46 }, { t: 1.3, d: 21, az: .9, h: 5.5, lh: 4, lf: 4, fov: 48 }, { t: 1.75, d: 22, az: 1.05, h: 6, lh: 2.5, lf: 6, fov: 50 }, { t: 2.1, d: 22, az: 1.25, h: 6, lh: 1, lf: 7, fov: 46 }, { t: 3.6, d: 18, az: 1.3, h: 6, lh: 2, lf: 7, fov: 48 }],
};
