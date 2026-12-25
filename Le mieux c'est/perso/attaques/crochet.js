// 22. Crochet (boxe) — coup circulaire du bras droit plié à 90°, la tête de la cible part sur le côté.
import { g, d, cote } from './_base.js';
export default {
  id: 'crochet', num: 22, nom: 'Crochet', src: 'Boxe', duree: 2.3, dist: 4.4,
  att: { keys: [g(0), g(.35, { Root: [4, 34, 0], N: [0, -24, 0], RS: [-80, -60, 60] }), g(.62, { Root: [8, -40, 0], P: [0, 0, .4], N: [0, 20, 0], RS: [-90, 60, 30], LS: [-30, 26, -30], RH: [-20, 0, 6], LH: [16, 0, -6], e: 'outq' }), g(1.2, { P: [0, 0, .4] }), g(2.3, { P: [0, 0, .4] })] },
  cib: { keys: [d(0), d(.4, { RS: [-30, -20, 30], LS: [-30, 20, -30] }), d(.62, { e: 'snap' }), ...cote(.64, { s: -1, recul: 1 })] },
  visageC: u => u > 1.4 ? 'dizzy' : u > .64 ? 'pain' : 'neutral',
  fx: [
    { t: .58, type: 'slash', col: '#ffffff', r: 2.6, dur: .2, plat: true, a0: 1.2, ep: .18, op: .6, p: [0, 4, 1.8] },
    { t: .64, type: 'sparks', col: '#ffffff', n: 14, r: 2, dur: .3, p: [-.6, 4.4, 4.2] },
    { t: .64, type: 'shake', amp: .7, dur: .25 },
    { t: 1.1, type: 'dust', n: 10, r: 2, dur: .5, p: [2, .2, 3.4] },
  ],
  sons: [[.55, 'coup:souffle', -10], [.64, 'coup:poing_fort', -4], [.65, 'coup:poing', -6], [1.1, 'coup:chute', -8]],
  cam: [{ t: 0, d: 19.5, az: 1.05, h: 4.4, lh: 3.4, fov: 44 }, { t: 2.2, d: 19.5, az: 1.05, h: 4.4, lh: 2.6, lf: 3, fov: 46 }],
};
