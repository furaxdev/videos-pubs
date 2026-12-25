// 31. Coup de pied marteau (axe kick) — la jambe monte tout droit au-dessus de la tête et redescend sur le crâne.
import { g, d, ventre } from './_base.js';
export default {
  id: 'pied-marteau', num: 31, nom: 'Coup de pied marteau', src: 'Taekwondo', duree: 2.6, dist: 4.4,
  att: { keys: [g(0), g(.3, { RH: [-30, 0, 20] }), g(.62, { Root: [-14, 0, 0], P: [0, .3, .3], N: [10, 0, 0], RS: [-20, -20, 50], LS: [-30, 20, -50], RH: [-175, 0, 4], LH: [8, 0, -4], e: 'out' }), g(.78, { Root: [12, 0, 0], P: [0, -.1, .6], RH: [-60, 0, 4], LH: [10, 0, -4], e: 'inq' }), g(1.2, { P: [0, 0, .6] }), g(2.6, { P: [0, 0, .6] })] },
  cib: { keys: [d(0), d(.5, { N: [-20, 0, 0], RS: [-40, -20, 40], LS: [-40, 20, -40] }), d(.78, { e: 'snap' }), d(.86, { Root: [20, 0, 0], N: [40, 0, 0], P: [0, -.8, 0], RH: [-50, 0, 0], LH: [-50, 0, 0], RS: [-20, 0, 30], LS: [-20, 0, -30], e: 'outq' }), ...ventre(1.0, { P0: [0, -.8, 0] })] },
  visageC: u => u > .78 ? 'dead' : u > .5 ? 'surprised' : 'neutral',
  fx: [
    { t: .5, type: 'slash', col: '#ffffff', r: 3.4, dur: .3, plat: false, ry: Math.PI / 2, a0: -1.6, ep: .2, op: .5, p: [0, 4, 1] },
    { t: .78, type: 'sparks', col: '#ffffff', n: 16, r: 2, dur: .3, p: [0, 5.6, 4.2] },
    { t: .78, type: 'shake', amp: 1, dur: .3 },
    { t: 1.45, type: 'dust', n: 12, r: 2.2, dur: .5, p: [0, .2, 4.6] },
  ],
  sons: [[.45, 'coup:souffle_long', -10], [.76, 'coup:souffle', -12], [.78, 'coup:pied', -2], [.79, 'coup:craque', -8], [1.42, 'coup:chute', -6]],
  cam: [{ t: 0, d: 19, az: 1.1, h: 4.6, lh: 3, fov: 44 }, { t: 2.5, d: 20, az: 1.15, h: 5, lh: 2.4, lf: 2.6, fov: 46 }],
};
