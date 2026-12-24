// 3. Final Flash (Dragon Ball) — bras écartés qui crépitent, paumes jointes, rayon jaune très large.
import { g, d, ko, PI2 } from './_base.js';
const J = '#ffd84a', J2 = '#fff3b0';
export default {
  id: 'final-flash', num: 3, nom: 'Final Flash', src: 'Dragon Ball', duree: 3.4, dist: 8,
  att: { keys: [
    g(0),
    g(.3, { Root: [-8, 0, 0], P: [0, -.1, 0], N: [-10, 0, 0], RS: [-90, 0, 86], LS: [-90, 0, -86], RH: [-14, 0, 10], LH: [12, 0, -10], e: 'out' }),
    g(1.5, { Root: [-10, 0, 0], P: [0, -.15, 0], N: [-12, 0, 0], RS: [-92, 0, 88], LS: [-92, 0, -88], RH: [-14, 0, 10], LH: [12, 0, -10] }),
    g(1.72, { Root: [6, 0, 0], P: [0, -.1, .3], N: [0, 0, 0], RS: [-92, 0, -4], LS: [-92, 0, 4], RH: [-22, 0, 8], LH: [18, 0, -8], e: 'outq' }),
    g(3.0, { Root: [8, 0, 0], P: [0, -.12, .4], N: [0, 0, 0], RS: [-93, 0, -4], LS: [-93, 0, 4], RH: [-22, 0, 8], LH: [18, 0, -8] }),
    g(3.4, { P: [0, 0, .4] }),
  ] },
  cib: { keys: [d(0), d(1.0, { RS: [-30, -20, 30], LS: [-30, 20, -30] }), ...ko(1.82, { recul: 11, haut: 3, vol: .7 })] },
  visageC: u => u > 2.6 ? 'dizzy' : u > 1.8 ? 'pain' : u > .9 ? 'shocked' : 'neutral',
  fx: [
    { t: .35, type: 'bolts', col: J, n: 12, r: 1.4, dur: 1.35, p: [2.2, 4, 0] },
    { t: .35, type: 'bolts', col: J, n: 12, r: 1.4, dur: 1.35, p: [-2.2, 4, 0] },
    { t: .35, type: 'aura', col: J, n: 24, r: 1.6, h: 5, dur: 1.4, p: [0, .2, 0] },
    { t: .4, type: 'shake', amp: .25, dur: 1.3 },
    { t: 1.72, type: 'beam', col: J, len: 18, w: 3.2, dur: 1.3, p: [0, 3.9, 2], ry: PI2 },
    { t: 1.72, type: 'ring', col: J2, r: 6, from: 1, dur: .35, plat: false, ry: PI2, p: [0, 3.9, 2.4] },
    { t: 1.72, type: 'flash', col: J2, a: .5, dur: .18 },
    { t: 1.72, type: 'shake', amp: 1.5, dur: 1.2 },
    { t: 1.82, type: 'sphere', col: J, r: 6, from: 1, dur: .5, op: .5, p: [0, 3.4, 8] },
    { t: 1.82, type: 'sparks', col: J2, n: 26, r: 6, dur: .5, p: [0, 3.4, 8] },
    { t: 2.52, type: 'dust', n: 16, r: 3, dur: .7, p: [0, .2, 19] },
  ],
  sons: [[.35, 'static', -18], [.4, 'rise_tension', -10], [1.72, 'laser', -6], [1.74, 'boom', -4], [1.82, 'hit', -6], [2.55, 'thud', -8]],
  cam: [{ t: 0, d: 18.8, az: .78, h: 4.5, lh: 3.4, fov: 46 }, { t: 1.5, d: 15.9, az: .78, h: 4, lh: 3.6, fov: 44 }, { t: 1.72, d: 26.1, az: 1.1, h: 5, lf: 6, lh: 3, fov: 50 }, { t: 3.0, d: 31.9, az: 1.25, h: 6, lf: 10, lh: 2.5, fov: 50 }],
};
