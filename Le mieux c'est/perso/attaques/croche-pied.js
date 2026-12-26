// 42. Croche-pied — la cible arrive en courant, il sort juste le pied… elle s'étale de tout son long et glisse. FAHHH.
import { g, d } from './_base.js';
const pas = (t, k, av) => d(t, { P: [0, 0, av], Root: [10, 0, 0], RS: [k ? 40 : -50, 0, 10], LS: [k ? -50 : 40, 0, -10], RH: [k ? -40 : 30, 0, 0], LH: [k ? 30 : -40, 0, 0] });
export default {
  id: 'croche-pied', num: 42, nom: 'Croche-pied', src: 'Cour de récré', duree: 3.0, dist: 9,
  att: { keys: [d(0, { P: [1.6, 0, 1], Root: [0, 0, 0] }), d(.6, { P: [1.6, 0, 1], N: [0, -40, 0], RS: [-10, 0, 10], LS: [-10, 0, -10] }), d(.95, { P: [1.6, 0, 1], N: [0, -60, 0], LH: [-10, 0, -45], RH: [0, 0, 4], e: 'outq' }),
    d(1.7, { P: [1.6, 0, 1], N: [0, -80, 0], LH: [-10, 0, -45] }), d(2.0, { P: [1.6, 0, 1], N: [0, -80, 0], RS: [-20, 0, 30], LS: [-150, 0, -20] }), d(3.0, { P: [1.6, 0, 1], N: [0, -80, 0], RS: [-20, 0, 30], LS: [-150, 0, -20] })] },
  cib: { keys: [pas(0, 0, 0), ...[1, 2, 3, 4, 5, 6].map(i => pas(i * .18, i % 2, i * 1.25)),
    d(1.15, { P: [0, .4, 8.2], Root: [40, 0, 0], N: [-30, 0, 0], RS: [-150, 0, 30], LS: [-150, 0, -30], RH: [40, 0, 0], LH: [10, 0, 0], e: 'outq' }),
    d(1.38, { P: [0, -2.0, 9.6], Root: [88, 0, 0], N: [-30, 0, 0], RS: [-170, 0, 30], LS: [-170, 0, -30], RH: [10, 0, 0], LH: [4, 0, 0], e: 'in' }),
    d(2.1, { P: [0, -2.05, 12.4], Root: [88, 0, 0], N: [-24, 0, 0], RS: [-170, 0, 30], LS: [-170, 0, -30], RH: [10, 0, 0], LH: [4, 0, 0], e: 'out' }), d(3.0, { P: [0, -2.05, 12.4], Root: [88, 0, 0], N: [-24, 0, 0], RS: [-170, 0, 30], LS: [-170, 0, -30], RH: [10, 0, 0], LH: [4, 0, 0] })] },
  visage: u => u > 1.4 ? 'laugh' : u > .5 ? 'smirk' : 'neutral',
  visageC: u => u > 1.4 ? 'dizzy' : u > 1.1 ? 'shocked' : 'determined',
  fx: [
    { t: 1.38, type: 'dust', n: 18, r: 2.6, dur: .7, p: [0, .2, -.6] },
    { t: 1.6, type: 'dust', n: 10, r: 1.8, dur: .5, p: [0, .2, -2] },
    { t: 1.38, type: 'shake', amp: .7, dur: .25 },
  ],
  sons: [...[1, 2, 3, 4, 5, 6].map(i => [i * .18, 'coup:pas', -12]), [1.1, 'coup:poing', -10], [1.38, 'coup:chute', -3], [1.45, 'meme:fahhh', -4], [1.5, 'coup:souffle_long', -14]],
  cam: [{ t: 0, d: 22, az: 1.3, h: 4.6, lh: 2.6, lf: 4, fov: 46 }, { t: 2.9, d: 22, az: 1.35, h: 4.6, lh: 1.6, lf: -1, fov: 46 }],
};
