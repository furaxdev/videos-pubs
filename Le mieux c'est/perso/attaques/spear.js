// 39. Spear (catch / football US) — il fonce tête baissée, l'épaule dans le ventre, et les deux s'écrasent au sol.
import { g, d } from './_base.js';
export default {
  id: 'spear', num: 39, nom: 'Spear', src: 'Catch', duree: 2.8, dist: 9,
  att: { keys: [g(0), g(.3, { Root: [40, 0, 0], P: [0, -.8, .4], N: [-30, 0, 0], RS: [20, 0, 30], LS: [20, 0, -30], RH: [-50, 0, 4], LH: [30, 0, -4], e: 'out' }),
    g(.5, { Root: [50, 0, 0], P: [0, -1.0, 3], N: [-40, 0, 0], RS: [40, 0, 30], LS: [-40, 0, -30], RH: [30, 0, 4], LH: [-50, 0, -4] }),
    g(.7, { Root: [55, 0, 0], P: [0, -1.0, 6.4], N: [-40, 0, 0], RS: [-60, 0, -20], LS: [-60, 0, 20], RH: [-50, 0, 4], LH: [30, 0, -4] }),
    g(1.05, { Root: [86, 0, 0], P: [0, -1.4, 9.6], N: [-30, 0, 0], RS: [-80, 0, -20], LS: [-80, 0, 20], RH: [10, 0, 4], LH: [10, 0, -4], e: 'in' }), g(1.18, { Root: [82, 0, 0], P: [0, -1.25, 9.7], e: 'out' }), g(2.8, { Root: [86, 0, 0], P: [0, -1.4, 9.8], N: [-30, 0, 0], RS: [-80, 0, -20], LS: [-80, 0, 20], RH: [10, 0, 4], LH: [10, 0, -4] })] },
  cib: { keys: [d(0), d(.5, { RS: [-40, -20, 40], LS: [-40, 20, -40], N: [-10, 0, 0] }), d(.72, { e: 'snap' }),
    d(.85, { Root: [-30, 0, 0], P: [0, 1.2, -1.4], N: [40, 0, 0], RS: [-80, 0, 60], LS: [-80, 0, -60], RH: [-60, 0, 0], LH: [-40, 0, 0], e: 'outq' }),
    d(1.05, { Root: [-86, 0, 0], P: [0, -1.9, -2.8], N: [30, 0, 0], RS: [-170, 0, 40], LS: [-170, 0, -40], RH: [-30, 0, 8], LH: [-20, 0, -8], e: 'in' }), d(1.18, { Root: [-80, 0, 0], P: [0, -1.7, -2.9], e: 'out' }), d(2.8, { Root: [-86, 0, 0], P: [0, -2.0, -3], N: [20, 0, 0], RS: [-170, 0, 30], LS: [-170, 0, -30], RH: [-10, 0, 8], LH: [-10, 0, -8] })] },
  visageC: u => u > 1.05 ? 'dead' : u > .5 ? 'scared' : 'neutral',
  visage: u => u > .1 ? 'furious' : 'neutral',
  fx: [
    { t: .3, type: 'ghosts', n: 6, dur: .5 },
    { t: .5, type: 'dust', n: 10, r: 1.6, dur: .4, p: [0, .2, 3] },
    { t: .72, type: 'sparks', col: '#ffffff', n: 14, r: 2, dur: .3, p: [0, 2.4, 8] },
    { t: .72, type: 'shake', amp: 1, dur: .3 },
    { t: 1.05, type: 'dust', n: 24, r: 3.6, dur: .7, p: [0, .2, 10.5] },
    { t: 1.05, type: 'shake', amp: 1.4, dur: .35 },
  ],
  sons: [[.3, 'coup:pas', -10], [.45, 'coup:pas', -9], [.6, 'coup:pas', -8], [.72, 'coup:pied', -2], [.73, 'coup:poing_fort', -4], [1.05, 'coup:slam', 0], [1.17, 'coup:chute', -10]],
  cam: [{ t: 0, d: 22, az: 1.1, h: 4.6, lh: 2.6, lf: 4.5, fov: 46 }, { t: 2.7, d: 22, az: 1.2, h: 5, lh: 1.4, lf: 9, fov: 48 }],
};
