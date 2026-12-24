// 4. Makankosappo (Dragon Ball) — deux doigts sur le front, rayon fin en spirale qui perce.
import { g, d, ventre, PI2 } from './_base.js';
const J = '#fff06a', O = '#ff9f2a';
export default {
  id: 'makankosappo', num: 4, nom: 'Makankosappo', src: 'Dragon Ball', duree: 3.4, dist: 8,
  att: { keys: [
    g(0),
    g(.3, { Root: [-4, 0, 0], N: [-6, 0, 0], RS: [-162, 0, -56], LS: [-20, 20, -20], e: 'out' }),
    g(1.6, { Root: [-5, 0, 0], N: [-8, 0, 0], RS: [-164, 0, -56], LS: [-20, 20, -20] }),
    g(1.8, { Root: [4, -8, 0], P: [0, 0, .3], N: [0, 0, 0], RS: [-92, 0, 0], LS: [-20, 20, -24], RH: [-18, 0, 8], LH: [14, 0, -8], e: 'outq' }),
    g(2.8, { Root: [4, -8, 0], P: [0, 0, .3], RS: [-92, 0, 0], LS: [-20, 20, -24], RH: [-18, 0, 8], LH: [14, 0, -8] }),
    g(3.3, { P: [0, 0, .3] }),
  ] },
  cib: { keys: [d(0), d(1.86, { e: 'snap' }), d(1.95, { Root: [-12, 0, 0], N: [10, 0, 0], RS: [-30, -20, 40], LS: [-30, 20, -40], e: 'outq' }), d(2.4, { Root: [-10, 0, 0], N: [14, 0, 0], RS: [-24, -20, 36], LS: [-24, 20, -36] }), ...ventre(2.45)] },
  visageC: u => u > 2.6 ? 'dead' : u > 1.86 ? 'shocked' : 'neutral',
  fx: [
    { t: .35, type: 'bolts', col: J, n: 10, r: .8, dur: 1.4, p: [0, 4.9, .5] },
    { t: .35, type: 'aura', col: J, n: 10, r: .6, h: 1, dur: 1.4, p: [0, 4.6, .4] },
    { t: 1.8, type: 'beam', col: J, len: 16, w: .35, dur: .7, p: [0, 3.9, 2.2], ry: PI2 },
    ...[0, 1, 2, 3, 4, 5].map(i => ({ t: 1.8 + i * .035, type: 'ring', col: O, r: 1.6, from: 1.4, dur: .55, plat: false, ry: PI2, p: [0, 3.9, 3 + i * 1.6] })),
    { t: 1.86, type: 'sparks', col: J, n: 18, r: 3, dur: .4, p: [0, 3.4, 8] },
    { t: 1.86, type: 'shake', amp: .8, dur: .3 },
    { t: 2.9, type: 'dust', n: 14, r: 2.6, dur: .6, p: [0, .2, 7.4] },
  ],
  sons: [[.35, 'static', -20], [.4, 'rise_tension', -14], [1.8, 'laser', -8], [1.86, 'hit', -8], [2.85, 'thud', -8]],
  cam: [{ t: 0, d: 12, az: 2.2, h: 4.8, lf: 0, lh: 4.6, fov: 38 }, { t: 1.6, d: 12, az: 2.15, h: 4.8, lf: 0, lh: 4.7, fov: 36 }, { t: 1.8, d: 21.8, az: 1.05, h: 4.5, lf: 4, lh: 3.2, fov: 48 }, { t: 3.2, d: 24.6, az: 1.2, h: 5, lf: 6, lh: 2.5, fov: 48 }],
};
