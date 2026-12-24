// 1. Kaméhaméha (Dragon Ball) — mains en coupe à la hanche, boule bleue qui grossit, rayon énorme.
import { g, d, ko, PI2 } from './_base.js';
const B = '#5fe0ff', B2 = '#c9f6ff';
export default {
  id: 'kamehameha', num: 1, nom: 'Kaméhaméha', src: 'Dragon Ball', duree: 3.4, dist: 8,
  att: { keys: [
    g(0),
    g(.3, { Root: [4, 52, 0], P: [0, -.35, 0], N: [0, -40, 0], RS: [28, -20, 30], LS: [-24, 0, 46], RH: [-14, 0, 10], LH: [12, 0, -10], e: 'out' }),
    g(1.4, { Root: [8, 58, 0], P: [0, -.5, 0], N: [0, -44, 0], RS: [32, -20, 30], LS: [-20, 0, 48], RH: [-18, 0, 10], LH: [14, 0, -10] }),
    g(1.62, { Root: [8, -6, 0], P: [0, -.2, .5], N: [0, 0, 0], RS: [-92, 0, -6], LS: [-92, 0, 6], RH: [-30, 0, 8], LH: [24, 0, -8], e: 'outq' }),
    g(2.8, { Root: [10, -6, 0], P: [0, -.25, .6], N: [0, 0, 0], RS: [-94, 0, -6], LS: [-94, 0, 6], RH: [-30, 0, 8], LH: [24, 0, -8] }),
    g(3.3, { P: [0, 0, .6] }),
  ] },
  cib: { keys: [d(0), d(1.0, { N: [-6, 0, 0], RS: [-40, -20, 30], LS: [-40, 20, -30] }), ...ko(1.72, { recul: 9, haut: 3, vol: .6 })] },
  visageC: u => u > 2.4 ? 'dizzy' : u > 1.7 ? 'pain' : u > 1.0 ? 'scared' : 'neutral',
  fx: [
    { t: .35, type: 'aura', col: B, n: 14, r: .9, h: 1.4, dur: 1.3, p: [.9, 2.2, -.5] },
    { t: .45, type: 'implode', col: B2, n: 26, r: 4, dur: 1.15, p: [.9, 2.3, -.4] },
    { t: .5, type: 'orb', col: B, col2: B2, r: .55, dur: .45, p: [.9, 2.3, -.4] },
    { t: .95, type: 'orb', col: B, col2: B2, r: .85, dur: .67, p: [.9, 2.3, -.4] },
    { t: 1.62, type: 'beam', col: B, len: 16, w: 1.7, dur: 1.2, p: [0, 3.9, 2], ry: PI2 },
    { t: 1.62, type: 'ring', col: B2, r: 5, from: 1, dur: .35, plat: false, ry: PI2, p: [0, 3.9, 2.4] },
    { t: 1.62, type: 'flash', col: B2, a: .35, dur: .15 },
    { t: 1.62, type: 'shake', amp: 1.2, dur: 1.1 },
    { t: 1.75, type: 'sphere', col: B, r: 5, from: 1, dur: .5, op: .5, p: [0, 3.4, 8] },
    { t: 1.75, type: 'sparks', col: B2, n: 26, r: 5, dur: .5, p: [0, 3.4, 8] },
    { t: 2.3, type: 'dust', n: 18, r: 3, dur: .7, p: [0, .2, 17] },
  ],
  sons: [[.3, 'riser', -12], [.45, 'magic', -16], [1.62, 'laser', -8], [1.64, 'boom', -6], [1.75, 'hit', -6], [2.32, 'thud', -8], [2.4, 'meme:fahhh', -3]],
  cam: [{ t: 0, d: 21.8, az: .78, h: 4.5, lh: 3, fov: 44 }, { t: 1.4, d: 17.4, az: .78, h: 3.8, lh: 3.2, lf: 2, fov: 42 }, { t: 1.62, d: 24.6, az: .78, h: 5, lh: 3, lf: 6, fov: 48 }, { t: 2.8, d: 30.4, az: 1.2, h: 6, lh: 2.5, lf: 10, fov: 50 }],
};
