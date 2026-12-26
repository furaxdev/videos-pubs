// 43. Tacle glissé (foot) — il court, glisse au sol pieds devant et fauche les jambes : la cible décolle et retombe sur le dos.
import { g, d, ko } from './_base.js';
export default {
  id: 'tacle-glisse', num: 43, nom: 'Tacle glissé', src: 'Football', duree: 2.8, dist: 10,
  att: { keys: [g(0), g(.22, { P: [0, 0, 1.4], RH: [-40, 0, 4], LH: [30, 0, -4] }), g(.4, { P: [0, 0, 3], RH: [30, 0, 4], LH: [-40, 0, -4] }), g(.56, { P: [0, 0, 4.6], RH: [-40, 0, 4], LH: [30, 0, -4] }),
    g(.72, { Root: [-62, 0, 0], P: [0, -1.4, 6.4], N: [30, 0, 0], RS: [-20, 0, 50], LS: [-60, 0, -40], RH: [-10, 0, 4], LH: [-60, 0, -4], e: 'out' }),
    g(1.2, { Root: [-62, 0, 0], P: [0, -1.4, 10.4], N: [30, 0, 0], RS: [-20, 0, 50], LS: [-60, 0, -40], RH: [-10, 0, 4], LH: [-60, 0, -4], e: 'out' }), g(1.6, { P: [0, 0, 10.6] }), g(2.8, { P: [0, 0, 10.6] })] },
  cib: { keys: [d(0), d(.5, { RS: [-30, -20, 30], LS: [-30, 20, -30] }), d(.86, { e: 'snap' }),
    d(1.0, { Root: [-90, 0, 0], P: [0, 1.8, .4], N: [30, 0, 0], RS: [-150, 0, 60], LS: [-150, 0, -60], RH: [-30, 0, 6], LH: [-10, 0, -6], e: 'outq' }),
    d(1.22, { Root: [-150, 0, 0], P: [0, 1.4, -.4], N: [30, 0, 0], RS: [-170, 0, 60], LS: [-170, 0, -60], RH: [-30, 0, 6], LH: [-10, 0, -6] }),
    d(1.4, { Root: [-86, 0, 0], P: [0, -1.9, -1.2], N: [20, 0, 0], RS: [-170, 0, 40], LS: [-170, 0, -40], RH: [-10, 0, 8], LH: [-10, 0, -8], e: 'in' }), d(1.52, { Root: [-80, 0, 0], P: [0, -1.7, -1.3], e: 'out' }), d(2.8, { Root: [-86, 0, 0], P: [0, -2.05, -1.4], N: [20, 0, 0], RS: [-170, 0, 30], LS: [-170, 0, -30], RH: [-6, 0, 8], LH: [-6, 0, -8] })] },
  visageC: u => u > 1.4 ? 'dizzy' : u > .86 ? 'shocked' : 'neutral',
  fx: [
    { t: .72, type: 'dust', n: 30, r: 2.4, dur: .8, p: [0, .3, 7.4] },
    { t: .9, type: 'dust', n: 20, r: 2, dur: .6, p: [0, .3, 9.4] },
    { t: .86, type: 'sparks', col: '#ffffff', n: 12, r: 1.6, dur: .3, p: [0, .8, 9.6] },
    { t: .86, type: 'shake', amp: .7, dur: .25 },
    { t: 1.4, type: 'dust', n: 16, r: 2.4, dur: .6, p: [0, .2, 11.2] },
  ],
  sons: [[.22, 'coup:pas', -10], [.4, 'coup:pas', -9], [.56, 'coup:pas', -8], [.72, 'coup:souffle_long', -4], [.86, 'coup:pied', -3], [1.4, 'coup:chute', -4]],
  cam: [{ t: 0, d: 23, az: 1.15, h: 4.4, lh: 2.4, lf: 5, fov: 46 }, { t: 2.7, d: 22, az: 1.2, h: 4.6, lh: 1.6, lf: 9, fov: 46 }],
};
