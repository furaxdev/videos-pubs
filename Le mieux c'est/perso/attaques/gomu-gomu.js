// 11. Gomu Gomu no Pistol (One Piece) — le bras s'étire en ligne droite jusqu'à la cible, puis revient d'un coup.
import { g, d, ko } from './_base.js';
const lin = (a, b, k) => a + (b - a) * Math.min(1, Math.max(0, k));
export default {
  id: 'gomu-gomu', num: 11, nom: 'Gomu Gomu no Pistol', src: 'One Piece', duree: 2.6, dist: 9,
  att: { keys: [
    g(0),
    g(.3, { Root: [-6, 30, 0], P: [0, -.2, -.3], N: [0, -20, 0], RS: [40, -30, 30], LS: [-60, 30, -30], RH: [-20, 0, 8], LH: [14, 0, -8], e: 'out' }),
    g(1.0, { Root: [-8, 34, 0], P: [0, -.25, -.35], N: [0, -22, 0], RS: [44, -30, 30], LS: [-62, 30, -30], RH: [-20, 0, 8], LH: [14, 0, -8] }),
    g(1.12, { Root: [10, -14, 0], P: [0, 0, .4], N: [0, 6, 0], RS: [-92, 0, 0], LS: [-20, 30, -30], RH: [-30, 0, 8], LH: [24, 0, -8], e: 'outq' }),
    g(1.75, { Root: [10, -14, 0], P: [0, 0, .4], N: [0, 6, 0], RS: [-92, 0, 0], LS: [-20, 30, -30], RH: [-30, 0, 8], LH: [24, 0, -8] }),
    g(2.05, { P: [0, 0, .4] }), g(2.6, { P: [0, 0, .4] }),
  ] },
  cib: { keys: [d(0), d(.8, { RS: [-30, -20, 30], LS: [-30, 20, -30] }), ...ko(1.17, { recul: 8, haut: 2.5, vol: .65 })] },
  visageC: u => u > 1.9 ? 'dizzy' : u > 1.17 ? 'pain' : u > .8 ? 'surprised' : 'neutral',
  visage: u => u > .25 && u < 2.0 ? 'grin' : 'neutral',
  maj(u, { A }) {
    let s = 1;
    if (u > 1.0 && u < 1.12) s = lin(1, 4.3, (u - 1.0) / .12);
    else if (u >= 1.12 && u < 1.55) s = 4.3 + .12 * Math.sin((u - 1.12) * 40) * Math.exp(-(u - 1.12) * 6);
    else if (u >= 1.55 && u < 1.85) { const k = (u - 1.55) / .3; s = lin(4.3, 1, k) - .25 * Math.sin(k * Math.PI); }
    A.armR.scale.set(1, Math.max(.75, s), 1);
  },
  fx: [
    { t: 1.17, type: 'ring', col: '#ffffff', r: 4.5, from: .5, dur: .3, plat: false, ry: Math.PI / 2, p: [0, 3.5, 9] },
    { t: 1.17, type: 'sparks', col: '#ffe9b0', n: 20, r: 3.6, dur: .4, p: [0, 3.5, 9] },
    { t: 1.17, type: 'shake', amp: 1.1, dur: .3 },
    { t: 1.85, type: 'dust', n: 14, r: 2.6, dur: .6, p: [0, .2, 17] },
  ],
  sons: [[.3, 'swoosh_up', -12], [1.0, 'pluck', -4], [1.12, 'whoosh', -8], [1.17, 'hit', -4], [1.19, 'slam', -8], [1.56, 'pluck', -8], [1.85, 'thud', -8]],
  cam: [{ t: 0, d: 21, az: .78, h: 5, lh: 3.2, fov: 44 }, { t: 1.12, d: 23, az: 1.1, h: 5, lf: 5, lh: 3.2, fov: 48 }, { t: 2.4, d: 24, az: 1.15, h: 5.5, lf: 8, lh: 2.6, fov: 50 }],
};
