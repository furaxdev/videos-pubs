// 18. Souffle de la foudre (Demon Slayer) — accroupi, main sur le sabre… il disparaît dans un éclair, réapparaît derrière. La cible tombe en retard. FAHHH.
import { g, d, ko } from './_base.js';
import { epee } from './_props.js';
const J = '#ffe14a';
export default {
  id: 'souffle-foudre', num: 18, nom: 'Souffle de la foudre', src: 'Demon Slayer', duree: 2.9, dist: 12,
  att: { keys: [
    g(0),
    g(.3, { Root: [30, -20, 0], P: [0, -.8, 0], N: [-20, 20, 0], RS: [30, 0, 30], LS: [-30, 0, 40], RH: [-50, 0, 10], LH: [40, 0, -10], e: 'out' }),
    g(1.02, { Root: [32, -20, 0], P: [0, -.85, 0], N: [-22, 20, 0], RS: [32, 0, 30], LS: [-30, 0, 40], RH: [-50, 0, 10], LH: [40, 0, -10] }),
    g(1.04, { e: 'snap' }),
    g(1.1, { Root: [24, 20, 0], P: [0, -.7, 15], N: [-10, -30, 0], RS: [-90, 0, 70], LS: [-20, 0, -40], RH: [-50, 0, 10], LH: [40, 0, -10], e: 'snap' }),
    g(1.95, { Root: [24, 20, 0], P: [0, -.7, 15], N: [-10, -30, 0], RS: [-90, 0, 70], LS: [-20, 0, -40], RH: [-50, 0, 10], LH: [40, 0, -10] }),
    g(2.05, { Root: [20, 20, 0], P: [0, -.6, 15], RS: [20, 0, 30], LS: [-30, 0, 40], RH: [-50, 0, 10], LH: [40, 0, -10], e: 'outq' }),
    g(2.9, { P: [0, 0, 15] }),
  ] },
  cib: { keys: [d(0), d(1.0, { RS: [-20, -20, 20], LS: [-20, 20, -20] }), d(1.1, { e: 'snap' }), d(2.05), ...ko(2.08, { recul: 1.5, haut: .4, vol: .45 })] },
  visage: u => u > 1.1 ? 'cool' : u > .25 ? 'determined' : 'neutral',
  visageC: u => u > 2.1 ? 'dead' : u > 1.1 ? 'shocked' : 'neutral',
  maj(u, { A }) { epee(A, { lame: '#e8e8f0', garde: '#e8c000', long: 3.6, nom: 'nichirin' }).visible = u < 2.85; },
  fx: [
    { t: .3, type: 'bolts', col: J, n: 14, r: 1.6, dur: .75, p: [0, .6, 0] },
    { t: 1.04, type: 'flash', col: '#fff7a0', a: .5, dur: .14 },
    { t: 1.04, type: 'beam', col: J, len: 16, w: .5, dur: .35, p: [0, 1.6, 0], ry: Math.PI / 2 },
    { t: 1.04, type: 'bolts', col: J, n: 18, r: 2.4, dur: .4, p: [0, 1.4, 6] },
    { t: 1.04, type: 'bolts', col: J, n: 18, r: 2.4, dur: .4, p: [0, 1.4, 12] },
    { t: 1.06, type: 'dust', n: 12, r: 2, dur: .5, p: [0, .2, 0] },
    { t: 1.1, type: 'dust', n: 12, r: 2, dur: .5, p: [0, .2, 15] },
    { t: 1.1, type: 'sparks', col: J, n: 16, r: 3, dur: .4, p: [0, 3, 12] },
    { t: 1.05, type: 'shake', amp: .8, dur: .25 },
    { t: 2.53, type: 'dust', n: 12, r: 2.4, dur: .6, p: [0, .2, 10.5] },
  ],
  sons: [[.3, 'static', -14], [1.04, 'laser', -6], [1.05, 'crack', -6], [1.1, 'whoosh', -8], [2.0, 'click', -4], [2.08, 'meme:fahhh', -3], [2.55, 'thud', -8]],
  cam: [{ t: 0, d: 20, az: 1.0, h: 3.5, lf: 2, lh: 2.6, fov: 44 }, { t: 1.02, d: 18, az: 1.0, h: 3, lf: 2, lh: 2.4, fov: 42 }, { t: 1.1, d: 26, az: 1.15, h: 4.5, lf: 9, lh: 2.6, fov: 52 }, { t: 2.7, d: 24, az: 1.2, h: 4.5, lf: 12, lh: 2.6, fov: 50 }],
};
