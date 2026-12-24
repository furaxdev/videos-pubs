// 6. Rasengan (Naruto) — boule bleue qui tourbillonne dans la paume, enfoncée dans le ventre.
import { g, d, ko } from './_base.js';
const B = '#4aa8ff', B2 = '#bfe6ff';
export default {
  id: 'rasengan', num: 6, nom: 'Rasengan', src: 'Naruto', duree: 2.9, dist: 7,
  att: { keys: [
    g(0),
    g(.3, { Root: [6, 10, 0], P: [0, -.3, 0], N: [6, 0, 0], RS: [-70, 0, 10], LS: [-62, 0, 34], e: 'out' }),
    g(1.2, { Root: [8, 10, 0], P: [0, -.35, 0], N: [8, 0, 0], RS: [-72, 0, 10], LS: [-64, 0, 34] }),
    g(1.32, { Root: [24, 0, 0], P: [0, -.2, 1.6], N: [-10, 0, 0], RS: [-70, 0, 0], LS: [30, 0, -30], RH: [-50, 0, 0], LH: [40, 0, 0], e: 'in' }),
    g(1.55, { Root: [18, 0, 0], P: [0, -.1, 4.6], N: [0, 0, 0], RS: [-86, 0, -4], LS: [24, 0, -24], RH: [-40, 0, 8], LH: [30, 0, -8], e: 'outq' }),
    g(2.2, { Root: [10, 0, 0], P: [0, 0, 4.6], RS: [-80, 0, 0], LS: [20, 0, -24] }),
    g(2.9, { P: [0, 0, 4.6] }),
  ] },
  cib: { keys: [d(0), d(1.2, { RS: [-30, -20, 30], LS: [-30, 20, -30] }), ...ko(1.58, { recul: 8, haut: 2, vol: .7, tour: 720 })] },
  visageC: u => u > 2.4 ? 'dizzy' : u > 1.55 ? 'pain' : u > 1.2 ? 'shocked' : 'neutral',
  fx: [
    { t: .35, type: 'orb', col: B, col2: B2, r: .75, dur: .97, p: [.5, 3.1, 1.9] },
    { t: .4, type: 'rubans', col: B2, n: 5, r: 1.1, h: .4, vit: 7, dur: .9, p: [.5, 2.8, 1.9] },
    { t: 1.32, type: 'orb', col: B, col2: B2, r: .8, dur: .26, p: [.5, 3.3, 3.4], vers: [.3, 3.3, 6.6] },
    { t: 1.32, type: 'ghosts', n: 5, dur: .24 },
    { t: 1.58, type: 'sphere', col: B, r: 4.5, from: .6, dur: .45, op: .5, p: [0, 3.2, 7] },
    { t: 1.58, type: 'rubans', col: B2, n: 8, r: 3, h: 1.5, vit: 8, dur: .5, p: [0, 2.6, 7] },
    { t: 1.58, type: 'sparks', col: B2, n: 22, r: 4, dur: .4, p: [0, 3.2, 7] },
    { t: 1.58, type: 'shake', amp: 1.2, dur: .35 },
    { t: 2.3, type: 'dust', n: 14, r: 2.6, dur: .6, p: [0, .2, 15] },
  ],
  sons: [[.35, 'magic', -14], [.4, 'static', -24], [1.32, 'whoosh', -8], [1.56, 'boom', -5], [1.58, 'hit', -6], [2.3, 'thud', -8]],
  cam: [{ t: 0, d: 17.4, az: .78, h: 4, lh: 3.2, fov: 44 }, { t: 1.2, d: 14.5, az: .78, h: 3.6, lh: 3.2, lf: 2, fov: 42 }, { t: 1.55, d: 20.3, az: .78, h: 4.5, lh: 3, lf: 6, fov: 46 }, { t: 2.7, d: 26.1, az: 1.2, h: 5, lh: 2.5, lf: 10, fov: 48 }],
};
