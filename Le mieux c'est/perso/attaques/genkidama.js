// 2. Genkidama (Dragon Ball) — bras levés, boule géante au-dessus, lancée sur la cible.
import { g, d, ko } from './_base.js';
const B = '#7fc8ff', B2 = '#d6efff';
export default {
  id: 'genkidama', num: 2, nom: 'Genkidama', src: 'Dragon Ball', duree: 4.2, dist: 9,
  att: { keys: [
    g(0),
    g(.3, { Root: [-6, 0, 0], P: [0, .1, 0], N: [-30, 0, 0], RS: [-172, 0, 14], LS: [-172, 0, -14], RH: [-4, 0, 8], LH: [4, 0, -8], e: 'out' }),
    g(2.2, { Root: [-8, 0, 0], P: [0, .1, 0], N: [-34, 0, 0], RS: [-176, 0, 12], LS: [-176, 0, -12], RH: [-4, 0, 8], LH: [4, 0, -8] }),
    g(2.42, { Root: [-16, 0, 0], N: [-36, 0, 0], RS: [-182, 0, 10], LS: [-182, 0, -10], e: 'in' }),
    g(2.62, { Root: [20, 0, 0], P: [0, -.1, .5], N: [6, 0, 0], RS: [-70, 0, 10], LS: [-70, 0, -10], RH: [-24, 0, 8], LH: [18, 0, -8], e: 'outq' }),
    g(4.0, { P: [0, 0, .5] }),
  ] },
  cib: { keys: [d(0), d(1.4, { N: [-40, 0, 0], RS: [-60, -20, 40], LS: [-60, 20, -40] }), d(2.9, { N: [-30, 0, 0], RS: [-140, 0, 20], LS: [-140, 0, -20], P: [0, -.2, 0] }), ...ko(3.2, { recul: 7, haut: 4, vol: .7 })] },
  visageC: u => u > 3.9 ? 'dead' : u > 3.2 ? 'pain' : u > 1.4 ? 'scared' : 'neutral',
  fx: [
    { t: .4, type: 'implode', col: B2, n: 40, r: 16, dur: 1.9, p: [0, 9.5, 0] },
    { t: .55, type: 'orb', col: B, col2: B2, r: 1.0, dur: .7, p: [0, 9.5, 0] },
    { t: 1.2, type: 'orb', col: B, col2: B2, r: 2.0, dur: .7, p: [0, 9.5, 0] },
    { t: 1.85, type: 'orb', col: B, col2: B2, r: 3.0, dur: .77, p: [0, 9.5, 0] },
    { t: 1.0, type: 'shake', amp: .3, dur: 1.5 },
    { t: 2.62, type: 'orb', col: B, col2: B2, r: 3.2, dur: .6, p: [0, 9.5, 0], vers: [0, 3.5, 9] },
    { t: 3.2, type: 'flash', col: '#ffffff', a: .5, dur: .2 },
    { t: 3.2, type: 'sphere', col: B, r: 12, from: 2, dur: .7, op: .45, p: [0, 3, 9] },
    { t: 3.2, type: 'ring', col: B2, r: 14, from: 1, dur: .7, p: [0, .06, 9] },
    { t: 3.2, type: 'dalles', n: 18, r: 6, w: 2.6, dur: 1.0, p: [0, 0, 9] },
    { t: 3.2, type: 'dust', n: 30, r: 9, dur: 1.0, p: [0, .2, 9] },
    { t: 3.2, type: 'shake', amp: 2, dur: .6 },
  ],
  sons: [[.4, 'riser', -10], [.5, 'sparkle_up', -16], [1.6, 'rise_tension', -12], [2.62, 'whoosh', -8], [3.2, 'boom', -3], [3.22, 'slam', -6], [3.3, 'drop_bass', -8]],
  cam: [{ t: 0, d: 23.2, az: .78, h: 3, lh: 6, fov: 50 }, { t: 2.2, d: 26.1, az: .78, h: 4, lh: 7, fov: 54 }, { t: 2.62, d: 29, az: 1.1, h: 5, lh: 4, lf: 6, fov: 52 }, { t: 3.8, d: 34.8, az: 1.3, h: 9, lh: 2, lf: 8, fov: 52 }],
};
