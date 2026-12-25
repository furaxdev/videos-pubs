// 21. Jab + direct (boxe) — petit jab du gauche, puis direct du droit qui fait reculer.
import { g, d, encaisse, ko } from './_base.js';
const JAB = { Root: [4, 14, 0], P: [0, 0, .3], N: [0, -10, 0], RS: [-34, -24, 26], LS: [-92, 0, -2], RH: [-10, 0, 6], LH: [8, 0, -6], e: 'outq' };
const DIR = { Root: [10, -26, 0], P: [0, 0, .7], N: [0, 14, 0], RS: [-92, 0, 2], LS: [-30, 26, -30], RH: [-26, 0, 6], LH: [20, 0, -6], e: 'outq' };
export default {
  id: 'jab-direct', num: 21, nom: 'Jab + direct', src: 'Boxe', duree: 2.5, dist: 4.6,
  att: { keys: [g(0), g(.35), g(.5, JAB), g(.68, { P: [0, 0, .2] }), g(.85, DIR), g(1.3, { P: [0, 0, .5] }), g(2.5, { P: [0, 0, .5] })] },
  cib: { keys: [d(0), d(.4, { RS: [-40, -20, 40], LS: [-40, 20, -40] }), ...encaisse(.52, { cote: 0, recul: .5, dur: .3 }), ...ko(.88, { recul: 4, haut: 1.4, vol: .5, P0: [0, 0, -.5] })] },
  visageC: u => u > 1.5 ? 'dizzy' : u > .5 ? 'pain' : 'neutral',
  fx: [
    { t: .5, type: 'sparks', col: '#ffffff', n: 8, r: 1.4, dur: .18, p: [-.4, 4, 3.6] },
    { t: .85, type: 'ring', col: '#ffffff', r: 2.6, from: .4, dur: .25, plat: false, ry: Math.PI / 2, p: [0, 4, 4.2] },
    { t: .85, type: 'sparks', col: '#ffffff', n: 14, r: 2, dur: .3, p: [0, 4, 4.2] },
    { t: .85, type: 'shake', amp: .7, dur: .25 },
    { t: 1.4, type: 'dust', n: 10, r: 2, dur: .5, p: [0, .2, 9] },
  ],
  sons: [[.48, 'coup:souffle', -14], [.5, 'coup:poing', -10], [.83, 'coup:souffle', -10], [.85, 'coup:poing_fort', -4], [.86, 'coup:poing', -6], [1.42, 'coup:chute', -8]],
  cam: [{ t: 0, d: 21, az: 1.05, h: 4.4, lh: 3.2, fov: 44 }, { t: .8, d: 18, az: 1.05, h: 4.2, lh: 3.4, fov: 42 }, { t: 2.4, d: 22.5, az: 1.05, h: 4.6, lh: 2.6, lf: 4.5, fov: 46 }],
};
