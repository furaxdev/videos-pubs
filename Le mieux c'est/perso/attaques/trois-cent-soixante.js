// 59. 360 avant de frapper (et rate) — il saute en tournant pour faire le stylé… la cible se baisse, il frappe le vide et s'écrase. FAHHH.
import { g, d } from './_base.js';
export default {
  id: 'trois-cent-soixante', num: 59, nom: '360 avant de frapper', src: 'Mème', duree: 3.0, dist: 4.6,
  att: { keys: [g(0), g(.3, { Root: [10, 0, 0], P: [0, -.6, 0], RS: [20, 0, 30], LS: [20, 0, -30], e: 'out' }), g(.55, { Root: [0, 180, 0], P: [0, 2.6, .8], RS: [-90, 0, 80], LS: [-90, 0, -80], RH: [-30, 0, 0], e: 'out' }),
    g(.8, { Root: [10, 360, 0], P: [0, 1.6, 1.6], RS: [-94, 0, 0], LS: [-30, 20, -30], e: 'in' }), g(.95, { Root: [40, 360, 0], P: [0, .6, 3.4], RS: [-100, 0, 0], N: [-20, 0, 0], e: 'in' }),
    g(1.25, { Root: [86, 360, 0], P: [0, -1.9, 6.2], N: [-20, 0, 0], RS: [-170, 0, 30], LS: [-170, 0, -30], RH: [10, 0, 0], LH: [10, 0, 0], e: 'in' }), g(1.37, { Root: [80, 360, 0], P: [0, -1.75, 6.4], e: 'out' }), g(3.0, { Root: [86, 360, 0], P: [0, -1.9, 6.5], N: [-20, 0, 0], RS: [-170, 0, 30], LS: [-170, 0, -30], RH: [10, 0, 0], LH: [10, 0, 0] })] },
  cib: { keys: [d(0), d(.5, { N: [0, 0, 0] }), d(.72, { P: [-1.8, -1.2, 0], Root: [30, 0, 20], RH: [-80, 0, 0], LH: [-80, 0, 0], RS: [-60, 0, 30], LS: [-60, 0, -30], e: 'outq' }), d(1.4, { P: [-1.8, -1.2, 0], Root: [30, 0, 20], RH: [-80, 0, 0], LH: [-80, 0, 0], RS: [-60, 0, 30], LS: [-60, 0, -30] }), d(1.8, { P: [-1.8, 0, 0], RS: [-140, 0, 30], LS: [-20, 0, -20] }), d(3.0, { P: [-1.8, 0, 0], RS: [-140, 0, 30], LS: [-20, 0, -20], Root: [0, 30, 0] })] },
  visage: u => u > 1.25 ? 'dizzy' : u > .3 ? 'cool' : 'neutral',
  visageC: u => u > 1.4 ? 'laugh' : u > .6 ? 'surprised' : 'neutral',
  fx: [{ t: .3, type: 'dust', n: 8, r: 1.4, dur: .4, p: [0, .2, 0] }, { t: .55, type: 'ghosts', n: 6, dur: .4 }, { t: .95, type: 'slash', col: '#ffffff', r: 2.6, dur: .2, plat: false, ry: Math.PI / 2, a0: 0, ep: .2, op: .5, p: [0, 3.6, 4] }, { t: 1.25, type: 'dust', n: 20, r: 3, dur: .7, p: [0, .2, 6.6] }, { t: 1.25, type: 'shake', amp: .9, dur: .3 }],
  sons: [[.3, 'coup:pas', -8], [.4, 'coup:souffle_long', -8], [.65, 'coup:souffle_long', -10], [.95, 'coup:souffle', -6], [1.25, 'coup:chute', -2], [1.33, 'meme:fahhh', -2]],
  cam: [{ t: 0, d: 18, az: 1.15, h: 4.6, lh: 3.6, lf: 2.6, fov: 44 }, { t: 2.9, d: 18, az: 1.2, h: 5, lh: 2.2, lf: 4.2, fov: 44 }],
};
