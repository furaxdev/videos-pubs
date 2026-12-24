// 17. Detroit Smash (My Hero Academia) — éclairs verts sur le bras, coup de poing, souffle énorme qui arrache le sol.
import { g, d, ko } from './_base.js';
const V = '#7dff5a', V2 = '#e2ffd6';
export default {
  id: 'detroit-smash', num: 17, nom: 'Detroit Smash', src: 'My Hero Academia', duree: 2.9, dist: 7,
  att: { keys: [
    g(0),
    g(.3, { Root: [-4, 40, 0], P: [0, -.4, -.2], N: [0, -30, 0], RS: [40, -40, 40], LS: [-50, 30, -30], RH: [-24, 0, 10], LH: [18, 0, -10], e: 'out' }),
    g(1.1, { Root: [-6, 44, 0], P: [0, -.45, -.25], N: [0, -32, 0], RS: [44, -40, 40], LS: [-52, 30, -30], RH: [-24, 0, 10], LH: [18, 0, -10] }),
    g(1.25, { Root: [16, -20, 0], P: [0, -.1, 1.2], N: [0, 8, 0], RS: [-92, 0, 0], LS: [-20, 30, -30], RH: [-36, 0, 8], LH: [30, 0, -8], e: 'outq' }),
    g(2.2, { Root: [14, -18, 0], P: [0, 0, 1.2], RS: [-88, 0, 0], LS: [-20, 30, -30], RH: [-36, 0, 8], LH: [30, 0, -8] }),
    g(2.9, { P: [0, 0, 1.2] }),
  ] },
  cib: { keys: [d(0), d(1.0, { RS: [-40, -20, 40], LS: [-40, 20, -40] }), ...ko(1.3, { recul: 15, haut: 4, vol: .85 })] },
  visageC: u => u > 2.2 ? 'dead' : u > 1.3 ? 'scream' : u > 1.0 ? 'scared' : 'neutral',
  fx: [
    { t: .3, type: 'bolts', col: V, n: 22, r: 1.8, dur: 1.0, p: [.9, 3.6, -.6] },
    { t: .3, type: 'aura', col: V, n: 18, r: 1.5, h: 5, dur: 1.0, p: [0, .2, 0] },
    { t: 1.25, type: 'flash', col: V2, a: .35, dur: .14 },
    { t: 1.25, type: 'ring', col: V2, r: 7, from: 1, dur: .5, plat: false, ry: Math.PI / 2, p: [0, 3.8, 3] },
    { t: 1.3, type: 'ring', col: V, r: 5, from: 1, dur: .45, plat: false, ry: Math.PI / 2, p: [0, 3.8, 5] },
    { t: 1.25, type: 'dust', n: 44, r: 9, dur: 1.0, p: [0, .3, 7] },
    { t: 1.25, type: 'dalles', n: 18, r: 5, w: 2.4, dur: 1.4, p: [0, 0, 7] },
    { t: 1.25, type: 'shake', amp: 2.0, dur: .55 },
    { t: 2.15, type: 'dust', n: 14, r: 2.6, dur: .6, p: [0, .2, 22] },
  ],
  sons: [[.3, 'static', -12], [.35, 'rise_tension', -12], [1.25, 'boom', -2], [1.27, 'whoosh', -6], [1.3, 'hit', -5], [2.17, 'thud', -8]],
  cam: [{ t: 0, d: 19, az: .8, h: 4.4, lh: 3.2, fov: 44 }, { t: 1.1, d: 16, az: .7, h: 4, lh: 3.4, fov: 42 }, { t: 1.25, d: 24, az: 1.05, h: 6, lf: 7, lh: 3, fov: 52 }, { t: 2.7, d: 27, az: 1.15, h: 7, lf: 12, lh: 2.6, fov: 52 }],
};
