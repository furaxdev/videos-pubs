// 25. Superman punch (MMA) — fausse montée de genou, puis il saute en avant, poing tendu comme Superman.
import { g, d, ko } from './_base.js';
export default {
  id: 'superman-punch', num: 25, nom: 'Superman punch', src: 'MMA', duree: 2.6, dist: 6,
  att: { keys: [g(0), g(.35, { Root: [-6, 10, 0], RH: [-80, 0, 6], LH: [6, 0, -6], RS: [-30, -20, 30], P: [0, .2, 0], e: 'out' }), g(.55, { Root: [-14, 10, 0], P: [0, .4, .5], RH: [10, 0, 6], LH: [-30, 0, -6], RS: [20, 0, 30], e: 'in' }), g(.8, { Root: [24, -20, 0], P: [0, 1.4, 2.6], N: [-14, 10, 0], RS: [-176, 0, 0], LS: [-20, 0, -40], RH: [40, 0, 6], LH: [-10, 0, -6], e: 'out' }), g(.95, { Root: [14, -20, 0], P: [0, 0, 3], N: [0, 10, 0], RS: [-96, 0, 0], LS: [-20, 26, -30], RH: [-30, 0, 6], LH: [20, 0, -6], e: 'in' }), g(1.5, { P: [0, 0, 3] }), g(2.6, { P: [0, 0, 3] })] },
  cib: { keys: [d(0), d(.35, { RS: [-30, -20, 30], LS: [-40, 0, -10], RH: [-30, 0, 0] }), d(.6, { RS: [-30, -20, 30], LS: [-40, 0, -10], RH: [0, 0, 0] }), ...ko(.82, { recul: 5, haut: 1.8, vol: .55 })] },
  visageC: u => u > 1.5 ? 'dizzy' : u > .82 ? 'pain' : u > .4 ? 'confused' : 'neutral',
  fx: [
    { t: .6, type: 'ghosts', n: 5, dur: .25 },
    { t: .82, type: 'sparks', col: '#ffffff', n: 18, r: 2.4, dur: .35, p: [0, 4.6, 5.6] },
    { t: .82, type: 'ring', col: '#ffffff', r: 3, from: .4, dur: .25, plat: false, ry: Math.PI / 2, p: [0, 4.6, 5.6] },
    { t: .82, type: 'shake', amp: .9, dur: .28 },
    { t: .95, type: 'dust', n: 8, r: 1.6, dur: .4, p: [0, .2, 3] },
    { t: 1.4, type: 'dust', n: 10, r: 2, dur: .5, p: [0, .2, 11] },
  ],
  sons: [[.35, 'coup:souffle', -14], [.6, 'coup:souffle_long', -10], [.82, 'coup:poing_fort', -3], [.83, 'coup:poing', -6], [1.42, 'coup:chute', -8]],
  cam: [{ t: 0, d: 24, az: 1.05, h: 4.4, lh: 3.6, lf: 3, fov: 44 }, { t: 2.5, d: 25.5, az: 1.05, h: 4.6, lh: 2.6, lf: 6, fov: 46 }],
};
