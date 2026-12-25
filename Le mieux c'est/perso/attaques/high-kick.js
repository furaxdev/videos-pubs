// 28. High kick (kickboxing) — coup de pied circulaire à la tête. La cible tombe comme un arbre.
import { g, d } from './_base.js';
export default {
  id: 'high-kick', num: 28, nom: 'High kick', src: 'Kickboxing', duree: 2.8, dist: 5.2,
  att: { keys: [g(0), g(.35, { Root: [0, 20, 0], RH: [-20, 0, 10] }), g(.62, { Root: [6, -30, -28], P: [0, .2, .3], N: [0, 20, 20], RS: [-40, 0, 70], LS: [-60, 26, -30], RH: [-100, 0, 70], LH: [6, 0, -4], e: 'outq' }), g(1.05, { Root: [6, -30, -26], P: [0, .2, .3], N: [0, 20, 20], RS: [-40, 0, 70], LS: [-60, 26, -30], RH: [-96, 0, 66], LH: [6, 0, -4] }), g(1.4, { P: [0, 0, .3] }), g(2.8, { P: [0, 0, .3] })] },
  cib: { keys: [d(0), d(.62, { e: 'snap' }), d(.7, { N: [10, 0, -40], Root: [0, 0, -6] , e: 'outq' }), d(1.0, { N: [10, 0, -40], Root: [0, 0, -6], RS: [-4, 0, 4], LS: [-4, 0, -4] }),
    { t: 1.6, Root: [0, 0, -86], P: [-2, -1.7, -.3], N: [0, 0, -20], RS: [-4, 0, 4], LS: [-4, 0, -4], RH: [0, 0, 0], LH: [0, 0, 0], e: 'inq' },
    { t: 1.7, Root: [0, 0, -80], P: [-2, -1.55, -.3], e: 'out' }, { t: 1.8, Root: [0, 0, -86], P: [-2, -1.7, -.3], e: 'ease' }] },
  visageC: u => u > .64 ? 'dead' : 'neutral',
  fx: [
    { t: .55, type: 'slash', col: '#ffffff', r: 3.4, dur: .22, plat: false, ry: Math.PI / 2, a0: 2.4, ep: .2, op: .55, p: [0, 4, 2] },
    { t: .64, type: 'sparks', col: '#ffffff', n: 18, r: 2.4, dur: .35, p: [-.8, 4.6, 5] },
    { t: .64, type: 'shake', amp: .9, dur: .3 },
    { t: 1.6, type: 'dust', n: 14, r: 2.6, dur: .6, p: [-1, .2, 5.2] },
    { t: 1.6, type: 'shake', amp: .5, dur: .2 },
  ],
  sons: [[.5, 'coup:souffle_long', -8], [.64, 'coup:pied', -2], [.65, 'coup:poing', -6], [1.6, 'coup:chute', -4], [1.68, 'meme:fahhh', -4]],
  cam: [{ t: 0, d: 21, az: 1.05, h: 4.4, lh: 3.4, lf: 2.6, fov: 44 }, { t: 2.7, d: 21, az: 1.05, h: 4.4, lh: 2.2, lf: 3, fov: 46 }],
};
