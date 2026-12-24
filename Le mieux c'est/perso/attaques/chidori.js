// 7. Chidori (Naruto) — éclairs dans la main, course au ras du sol, coup qui transperce.
import { g, d, ko } from './_base.js';
const B = '#7fd6ff', W = '#e8f8ff';
export default {
  id: 'chidori', num: 7, nom: 'Chidori', src: 'Naruto', duree: 3.0, dist: 9,
  att: { keys: [
    g(0),
    g(.3, { Root: [10, -15, 0], P: [0, -.4, 0], N: [0, 15, 0], RS: [12, 0, 22], LS: [-30, 0, 42], RH: [-20, 0, 8], LH: [16, 0, -8], e: 'out' }),
    g(1.2, { Root: [12, -15, 0], P: [0, -.45, 0], N: [0, 15, 0], RS: [14, 0, 22], LS: [-30, 0, 42], RH: [-20, 0, 8], LH: [16, 0, -8] }),
    g(1.35, { Root: [30, 0, 0], P: [0, -.3, 2.4], N: [-14, 0, 0], RS: [44, 0, 30], LS: [-40, 0, -20], RH: [-50, 0, 0], LH: [40, 0, 0], e: 'in' }),
    g(1.58, { Root: [30, 0, 0], P: [0, -.3, 5], N: [-14, 0, 0], RS: [44, 0, 30], LS: [-40, 0, -20], RH: [40, 0, 0], LH: [-50, 0, 0] }),
    g(1.8, { Root: [20, 0, 0], P: [0, -.1, 7.4], N: [0, 0, 0], RS: [-92, 0, -4], LS: [30, 0, -30], RH: [-40, 0, 8], LH: [34, 0, -8], e: 'outq' }),
    g(2.4, { Root: [12, 0, 0], P: [0, 0, 7.4], RS: [-80, 0, 0], LS: [20, 0, -26] }),
    g(3.0, { P: [0, 0, 7.4] }),
  ] },
  cib: { keys: [d(0), d(1.3, { RS: [-40, -20, 40], LS: [-40, 20, -40] }), d(1.82, { e: 'snap' }), d(2.1, { Root: [-14, 0, 0], RS: [-70, 0, 60], LS: [-70, 0, -60], N: [16, 0, 0] }), ...ko(2.12, { recul: 4, haut: 1.4, vol: .5 })] },
  visageC: u => u > 2.6 ? 'dizzy' : u > 1.82 ? 'shocked' : u > 1.3 ? 'scared' : 'neutral',
  maj(u, { C }) { if (u > 1.82 && u < 2.12) { const k = Math.sin(u * 140) * .06; C.spin.rotation.z += k; C.head.rotation.y += k * 3; } },
  fx: [
    { t: .35, type: 'bolts', col: B, n: 18, r: 1.4, dur: 1.0, p: [.9, 1.8, -.4] },
    { t: .35, type: 'aura', col: W, n: 10, r: .7, h: 1, dur: 1.0, p: [.9, 1.6, -.4] },
    { t: 1.35, type: 'ghosts', n: 6, dur: .45 },
    { t: 1.35, type: 'dust', n: 14, r: 2, dur: .5, p: [0, .2, 0] },
    { t: 1.35, type: 'bolts', col: B, n: 14, r: 2, dur: .5, p: [0, 2, 3.5] },
    { t: 1.82, type: 'bolts', col: B, n: 30, r: 3, dur: .7, p: [0, 3.4, 9] },
    { t: 1.82, type: 'sphere', col: B, r: 4, from: .5, dur: .35, op: .5, p: [0, 3.4, 9] },
    { t: 1.82, type: 'flash', col: W, a: .3, dur: .12 },
    { t: 1.82, type: 'shake', amp: 1.1, dur: .35 },
    { t: 2.62, type: 'dust', n: 12, r: 2.4, dur: .6, p: [0, .2, 13] },
  ],
  sons: [[.35, 'static', -10], [.4, 'glitch', -14], [1.35, 'whoosh', -8], [1.82, 'hit', -5], [1.84, 'static', -6], [2.62, 'thud', -8]],
  cam: [{ t: 0, d: 17.4, az: .78, h: 3.5, lh: 2.8, fov: 44 }, { t: 1.3, d: 21.8, az: .78, h: 4, lh: 3, lf: 4, fov: 48 }, { t: 1.8, d: 20.3, az: 1.15, h: 4, lh: 3, lf: 8, fov: 46 }, { t: 2.9, d: 23.2, az: 1.25, h: 5, lh: 2.5, lf: 10, fov: 48 }],
};
