// 5. Kienzan (Dragon Ball) — disque lancé… la cible l'esquive, il revient comme un boomerang. FAHHH.
import { g, d, PI2 } from './_base.js';
const J = '#ffe27a';
export default {
  id: 'kienzan', num: 5, nom: 'Kienzan', src: 'Dragon Ball', duree: 4.0, dist: 8,
  att: { keys: [
    g(0),
    g(.3, { Root: [-4, 0, 0], N: [-20, 0, 0], RS: [-176, 0, 8], LS: [-20, 20, -30], e: 'out' }),
    g(1.3, { Root: [-5, 0, 0], N: [-22, 0, 0], RS: [-178, 0, 8], LS: [-20, 20, -30] }),
    g(1.5, { Root: [10, -20, 0], P: [0, 0, .3], N: [0, 0, 0], RS: [-80, 0, -10], LS: [-26, 24, -30], e: 'outq' }),
    g(2.2, { P: [0, 0, .3], N: [0, -6, 0] }),
    g(2.6, { P: [0, 0, .3], N: [-10, 0, 0], RS: [-50, -20, 30], LS: [-50, 20, -30] }),
    g(3.4, { P: [0, 0, .3], RS: [-150, 0, 30], LS: [-150, 0, -30], Root: [-6, 0, 0] }),
    g(4.0, { P: [0, 0, .3] }),
  ] },
  cib: { keys: [
    d(0), d(1.45, { RS: [-40, -20, 40], LS: [-40, 20, -40] }),
    d(1.62, { Root: [-52, 0, 0], P: [0, -.7, .5], N: [20, 0, 0], RS: [-90, 0, 80], LS: [-90, 0, -80], RH: [-30, 0, 0], LH: [20, 0, 0], e: 'outq' }),
    d(2.0, { Root: [-50, 0, 0], P: [0, -.7, .5], N: [20, 0, 0], RS: [-90, 0, 80], LS: [-90, 0, -80], RH: [-30, 0, 0], LH: [20, 0, 0] }),
    d(2.3, { e: 'out' }), d(2.6, { RS: [-150, 0, 30], LS: [-40, 0, -20], N: [-6, 0, 0] }),
    d(3.1, { RS: [-150, 0, 30], LS: [-40, 0, -20], e: 'snap' }),
    d(3.16, { Root: [40, 0, 0], P: [0, .4, 1.2], N: [-30, 0, 0], RS: [-140, 0, 40], LS: [-140, 0, -40], RH: [30, 0, 0], LH: [10, 0, 0], e: 'outq' }),
    d(3.5, { Root: [86, 0, 0], P: [0, -2.05, 2.2], N: [-20, 0, 0], RS: [-170, 0, 30], LS: [-170, 0, -30], e: 'in' }),
    d(3.62, { Root: [80, 0, 0], P: [0, -1.9, 2.3], N: [-20, 0, 0], RS: [-170, 0, 30], LS: [-170, 0, -30], e: 'out' }),
    d(3.74, { Root: [86, 0, 0], P: [0, -2.05, 2.3], N: [-20, 0, 0], RS: [-170, 0, 30], LS: [-170, 0, -30] }),
  ] },
  visage: u => u > 2.95 && u < 3.3 ? 'grin' : u > 2.0 && u < 2.9 ? 'shocked' : u > .1 ? 'determined' : 'neutral',
  visageC: u => u > 3.5 ? 'dead' : u > 3.1 ? 'pain' : u > 2.5 ? 'laugh' : u > 2.1 ? 'relieved' : u > 1.4 ? 'scared' : 'neutral',
  fx: [
    { t: .35, type: 'slash', col: J, r: 6, dur: 1.15, plat: true, spin: 18, grow: false, ep: .5, p: [.6, 6.7, 0] },
    { t: 1.5, type: 'slash', col: J, r: 6, dur: 1.0, plat: true, spin: 18, grow: false, ep: .5, ry: PI2, vole: 24, p: [.3, 3.6, 2] },
    { t: 2.55, type: 'slash', col: J, r: 6, dur: .6, plat: true, spin: -18, grow: false, ep: .5, ry: -PI2, vole: 15, p: [0, 3.6, 25] },
    { t: 3.12, type: 'sparks', col: J, n: 22, r: 3.4, dur: .45, p: [0, 3.4, 8.5] },
    { t: 3.12, type: 'ring', col: J, r: 4, from: .6, dur: .3, plat: false, ry: PI2, p: [0, 3.4, 8.5] },
    { t: 3.12, type: 'shake', amp: 1.0, dur: .3 },
    { t: 3.5, type: 'dust', n: 14, r: 2.6, dur: .6, p: [0, .2, 5.8] },
  ],
  sons: [[.35, 'scan', -16], [1.5, 'whoosh', -8], [1.62, 'swoosh_up', -12], [2.5, 'reverse_whoosh', -10], [3.1, 'hit', -5], [3.12, 'slam', -8], [3.18, 'meme:fahhh', -3], [3.5, 'thud', -8]],
  cam: [{ t: 0, d: 20.3, az: .78, h: 4.5, lh: 3.8, fov: 46 }, { t: 1.5, d: 23.2, az: .78, h: 4, lh: 3, lf: 5, fov: 48 }, { t: 2.4, d: 26.1, az: 1.2, h: 5, lh: 3, lf: 8, fov: 50 }, { t: 3.6, d: 21.8, az: 1.1, h: 4.5, lh: 2.5, lf: 7, fov: 48 }],
};
