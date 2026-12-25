// 38. Stone Cold Stunner (catch) — coup de pied au ventre, la tête de la cible sur l'épaule, il s'assoit d'un coup : la cible rebondit et s'effondre. FAHHH.
import { g, d } from './_base.js';
export default {
  id: 'stunner', num: 38, nom: 'Stone Cold Stunner', src: 'Catch', duree: 3.0, dist: 4.4,
  att: { keys: [g(0), g(.3, { RH: [-90, 0, 4], Root: [-10, 0, 0], e: 'outq' }), g(.45, { P: [0, 0, .4] }),
    g(.75, { P: [0, 0, 1.6], Root: [0, 180, 0], N: [0, 0, 0], RS: [-150, 0, -60], LS: [-150, 0, 60], e: 'out' }), g(1.0, { P: [0, 0, 1.6], Root: [0, 180, 0], RS: [-150, 0, -60], LS: [-150, 0, 60] }),
    g(1.15, { P: [0, -2.2, 1.6], Root: [0, 180, 0], RS: [-150, 0, -60], LS: [-150, 0, 60], RH: [-90, 0, 10], LH: [-90, 0, -10], e: 'inq' }), g(2.2, { P: [0, -2.2, 1.6], Root: [-10, 180, 0], RS: [-40, 0, 30], LS: [-40, 0, -30], RH: [-90, 0, 10], LH: [-90, 0, -10] }), g(3.0, { P: [0, -2.2, 1.6], Root: [-10, 180, 0], RS: [-40, 0, 30], LS: [-40, 0, -30], RH: [-90, 0, 10], LH: [-90, 0, -10] })] },
  cib: { keys: [d(0), d(.42, { e: 'snap' }), d(.5, { Root: [50, 0, 0], P: [0, -.5, 0], N: [-20, 0, 0], RS: [-40, 0, 20], LS: [-40, 0, -20], e: 'outq' }), d(1.13, { Root: [50, 0, 0], P: [0, -.5, 0], N: [-20, 0, 0], RS: [-40, 0, 20], LS: [-40, 0, -20] }),
    d(1.17, { Root: [-30, 0, 0], P: [0, .4, -.6], N: [40, 0, 0], RS: [-160, 0, 60], LS: [-160, 0, -60], e: 'outq' }),
    d(1.4, { Root: [-20, 0, 0], P: [0, .2, -.8], N: [30, 0, 0], RS: [-140, 0, 60], LS: [-140, 0, -60] }),
    d(1.9, { Root: [-86, 0, 0], P: [0, -2.05, -1.4], N: [20, 0, 0], RS: [-170, 0, 30], LS: [-170, 0, -30], e: 'in' }), d(2.02, { Root: [-80, 0, 0], P: [0, -1.85, -1.5], e: 'out' }), d(2.14, { Root: [-86, 0, 0], P: [0, -2.05, -1.5], N: [20, 0, 0], RS: [-170, 0, 30], LS: [-170, 0, -30], e: 'ease' }), d(3.0, { Root: [-86, 0, 0], P: [0, -2.05, -1.5], N: [20, 0, 0], RS: [-170, 0, 30], LS: [-170, 0, -30] })] },
  visageC: u => u > 1.17 ? 'dizzy' : u > .42 ? 'pain' : 'neutral',
  visage: u => u > 1.2 ? 'smirk' : u > .1 ? 'determined' : 'neutral',
  fx: [
    { t: .42, type: 'sparks', col: '#ffffff', n: 12, r: 1.8, dur: .3, p: [0, 3, 3.6] },
    { t: 1.15, type: 'dust', n: 14, r: 2.4, dur: .5, p: [0, .2, 1.6] },
    { t: 1.16, type: 'sparks', col: '#ffffff', n: 14, r: 2, dur: .3, p: [0, 4.4, 2.6] },
    { t: 1.15, type: 'shake', amp: 1.1, dur: .3 },
    { t: 1.92, type: 'dust', n: 12, r: 2.2, dur: .5, p: [0, .2, 3] },
  ],
  sons: [[.38, 'coup:souffle', -12], [.42, 'coup:pied', -4], [.75, 'coup:souffle', -14], [1.15, 'coup:chute', -6], [1.16, 'coup:craque', -4], [1.2, 'meme:fahhh', -4], [1.93, 'coup:chute', -6]],
  cam: [{ t: 0, d: 19, az: 1.15, h: 4.6, lh: 3, lf: 2.2, fov: 44 }, { t: 2.9, d: 19, az: 1.2, h: 5, lh: 1.8, lf: 2.2, fov: 46 }],
};
