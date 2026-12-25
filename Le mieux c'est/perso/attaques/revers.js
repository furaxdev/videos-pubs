// 24. Revers du poing (spinning backfist) — il tourne sur lui-même et frappe avec le dos du poing.
import { g, d, cote } from './_base.js';
export default {
  id: 'revers', num: 24, nom: 'Revers du poing', src: 'Kickboxing', duree: 2.3, dist: 4.6,
  att: { keys: [g(0), g(.35, { Root: [0, -40, 0], N: [0, 30, 0] }), g(.55, { Root: [4, -200, 0], P: [0, 0, .4], N: [0, 60, 0], RS: [-80, 0, 70], LS: [-20, 0, -20], e: 'in' }), g(.7, { Root: [6, -340, 0], P: [0, 0, .7], N: [0, 10, 0], RS: [-90, 0, 90], LS: [-20, 0, -20], e: 'outq' }), g(1.2, { Root: [0, -360, 0], P: [0, 0, .7] }), g(2.3, { Root: [0, -360, 0], P: [0, 0, .7] })] },
  cib: { keys: [d(0), d(.4, { RS: [-30, -20, 30], LS: [-30, 20, -30] }), ...cote(.68, { s: 1, recul: 1.2 })] },
  visageC: u => u > 1.4 ? 'dizzy' : u > .68 ? 'pain' : u > .4 ? 'surprised' : 'neutral',
  fx: [
    { t: .5, type: 'slash', col: '#ffffff', r: 2.8, dur: .25, plat: true, a0: 0, ep: .2, op: .55, p: [0, 4, .4] },
    { t: .68, type: 'sparks', col: '#ffffff', n: 16, r: 2.2, dur: .3, p: [.6, 4.4, 4.3] },
    { t: .68, type: 'shake', amp: .8, dur: .25 },
    { t: 1.15, type: 'dust', n: 10, r: 2, dur: .5, p: [-2, .2, 3.4] },
  ],
  sons: [[.4, 'coup:souffle_long', -12], [.62, 'coup:souffle_long', -8], [.68, 'coup:claque', -4], [.69, 'coup:poing', -6], [1.15, 'coup:chute', -8]],
  cam: [{ t: 0, d: 19.5, az: 1.05, h: 4.4, lh: 3.4, fov: 44 }, { t: 2.2, d: 21, az: 1.05, h: 4.4, lh: 2.6, lf: 3, fov: 46 }],
};
