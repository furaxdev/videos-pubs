// 9. Shinra Tensei (Naruto) — calme, une main levée… onde de répulsion qui balaie tout.
import { g, d, ko } from './_base.js';
const P = '#c9a8ff', P2 = '#f0e8ff';
export default {
  id: 'shinra-tensei', num: 9, nom: 'Shinra Tensei', src: 'Naruto', duree: 3.0, dist: 6,
  att: { keys: [
    g(0),
    g(.35, { Root: [-2, 0, 0], N: [-4, 0, 0], RS: [-108, 0, 10], LS: [-10, 0, -10], RH: [0, 0, 4], LH: [0, 0, -4], e: 'out' }),
    g(1.2, { Root: [-2, 0, 0], N: [-4, 0, 0], RS: [-110, 0, 10], LS: [-10, 0, -10], RH: [0, 0, 4], LH: [0, 0, -4] }),
    g(1.3, { Root: [-6, 0, 0], N: [-6, 0, 0], RS: [-116, 0, 6], LS: [-10, 0, -10], RH: [0, 0, 4], LH: [0, 0, -4], e: 'outq' }),
    g(2.4, { Root: [-4, 0, 0], RS: [-100, 0, 10], LS: [-10, 0, -10], RH: [0, 0, 4], LH: [0, 0, -4] }),
    g(3.0),
  ] },
  cib: { keys: [d(0), d(.8, { RS: [-40, -20, 40], LS: [-40, 20, -40], N: [-6, 0, 0] }), ...ko(1.33, { recul: 16, haut: 4, vol: .85 })] },
  visage: u => u > .3 && u < 1.6 ? 'cool' : 'neutral',
  visageC: u => u > 2.2 ? 'dead' : u > 1.33 ? 'scream' : u > .8 ? 'scared' : 'neutral',
  sombre: u => u > 1.0 && u < 1.9 ? Math.min((u - 1.0) / .2, (1.9 - u) / .4, 1) * .7 : 0,
  fx: [
    { t: .35, type: 'aura', col: P, n: 14, r: 1.4, h: 5, dur: 1.0, p: [0, .2, 0] },
    { t: 1.3, type: 'flash', col: '#ffffff', a: .45, dur: .15 },
    { t: 1.3, type: 'sphere', col: P2, r: 14, from: 1, dur: .6, op: .35, p: [0, 3, 0] },
    { t: 1.3, type: 'ring', col: P, r: 18, from: 1, dur: .7, p: [0, .06, 0] },
    { t: 1.33, type: 'ring', col: P2, r: 13, from: 1, dur: .6, p: [0, .06, 0] },
    { t: 1.3, type: 'dalles', n: 20, r: 7, w: 2.6, dur: 1.5, p: [0, 0, 0] },
    { t: 1.3, type: 'dust', n: 40, r: 12, dur: 1.0, p: [0, .2, 0] },
    { t: 1.3, type: 'shake', amp: 2, dur: .6 },
    { t: 2.18, type: 'dust', n: 14, r: 2.6, dur: .6, p: [0, .2, 22] },
  ],
  sons: [[.35, 'magic', -16], [1.25, 'zoom_in', -12], [1.3, 'boom', -3], [1.32, 'drop_bass', -6], [1.35, 'whoosh', -6], [2.2, 'thud', -10]],
  cam: [{ t: 0, d: 17.4, az: .78, h: 4, lh: 3.4, fov: 44 }, { t: 1.2, d: 14.5, az: .78, h: 3.8, lh: 3.8, fov: 40 }, { t: 1.3, d: 29, az: .78, h: 7, lh: 2.5, lf: 6, fov: 54 }, { t: 2.8, d: 37.7, az: 1.2, h: 9, lh: 2, lf: 11, fov: 54 }],
};
