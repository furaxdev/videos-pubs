// 26. Coup de coude (muay-thaï) — coude horizontal à bout portant, puis coude descendant.
import { g, d, encaisse, ventre } from './_base.js';
const C1 = { Root: [6, -36, 0], P: [0, 0, .5], N: [0, 16, 0], RS: [-90, 70, 20], LS: [-40, 26, -30], RH: [-20, 0, 6], LH: [16, 0, -6], e: 'outq' };
const C2 = { Root: [24, -10, 0], P: [0, -.3, .8], N: [10, 0, 0], RS: [-150, 0, -30], LS: [-30, 26, -30], RH: [-24, 0, 6], LH: [18, 0, -6], e: 'outq' };
export default {
  id: 'coude', num: 26, nom: 'Coup de coude', src: 'Muay-thaï', duree: 2.6, dist: 3.4,
  att: { keys: [g(0), g(.35, { Root: [0, 30, 0], RS: [-90, -40, 60] }), g(.5, C1), g(.75, { Root: [-10, 0, 0], P: [0, .3, .6], RS: [-176, 0, 10], e: 'out' }), g(.92, C2), g(1.4, { P: [0, 0, .8] }), g(2.6, { P: [0, 0, .8] })] },
  cib: { keys: [d(0), ...encaisse(.52, { cote: -1, recul: .3, dur: .3 }), d(.93, { Root: [30, 0, 0], N: [30, 0, 0], P: [0, -.5, -.3], RS: [-40, 0, 30], LS: [-40, 0, -30], e: 'outq' }), ...ventre(1.1, { P0: [0, -.3, -.3] })] },
  visageC: u => u > 1.4 ? 'dead' : u > .5 ? 'pain' : 'neutral',
  fx: [
    { t: .52, type: 'sparks', col: '#ffffff', n: 12, r: 1.6, dur: .25, p: [0, 4.4, 3] },
    { t: .52, type: 'shake', amp: .5, dur: .2 },
    { t: .93, type: 'sparks', col: '#ffffff', n: 16, r: 2, dur: .3, p: [0, 4.6, 3.2] },
    { t: .93, type: 'ring', col: '#ffffff', r: 2.4, from: .4, dur: .22, p: [0, 4.6, 3.2] },
    { t: .93, type: 'shake', amp: .9, dur: .25 },
    { t: 1.5, type: 'dust', n: 10, r: 2, dur: .5, p: [0, .2, 3.4] },
  ],
  sons: [[.48, 'coup:souffle', -12], [.52, 'coup:poing', -6], [.9, 'coup:souffle', -10], [.93, 'coup:craque', -5], [.94, 'coup:poing', -6], [1.52, 'coup:chute', -8]],
  cam: [{ t: 0, d: 18, az: 1.05, h: 4.6, lh: 3.6, fov: 42 }, { t: 2.5, d: 19.5, az: 1.05, h: 4.8, lh: 2.4, lf: 2, fov: 44 }],
};
