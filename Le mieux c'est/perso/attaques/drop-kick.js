// 33. Drop kick (catch) — il court, saute à l'horizontale, les deux pieds dans la poitrine, et retombe à plat. FAHHH.
import { g, d, ko } from './_base.js';
export default {
  id: 'drop-kick', num: 33, nom: 'Drop kick', src: 'Catch', duree: 2.8, dist: 8,
  att: { keys: [g(0), g(.25, { P: [0, 0, 1], RH: [-40, 0, 4], LH: [30, 0, -4] }), g(.45, { P: [0, 0, 2.6], RH: [30, 0, 4], LH: [-40, 0, -4] }), g(.62, { P: [0, 0, 3.8], RH: [-40, 0, 4], LH: [30, 0, -4] }),
    g(.82, { Root: [-80, 0, 0], P: [0, 2.6, 5.4], N: [30, 0, 0], RS: [-150, 0, 40], LS: [-150, 0, -40], RH: [-10, 0, 4], LH: [-10, 0, -4], e: 'out' }),
    g(1.15, { Root: [-86, 0, 0], P: [0, -1.9, 5.0], N: [20, 0, 0], RS: [-160, 0, 40], LS: [-160, 0, -40], RH: [-10, 0, 4], LH: [-10, 0, -4], e: 'in' }), g(1.26, { Root: [-82, 0, 0], P: [0, -1.75, 5.0], e: 'out' }), g(1.36, { Root: [-86, 0, 0], P: [0, -1.9, 5.0] }), g(2.8, { Root: [-86, 0, 0], P: [0, -1.9, 5.0] })] },
  cib: { keys: [d(0), d(.6, { RS: [-40, -20, 40], LS: [-40, 20, -40], N: [-10, 0, 0] }), ...ko(.84, { recul: 7, haut: 2, vol: .6 })] },
  visageC: u => u > 1.6 ? 'dead' : u > .84 ? 'pain' : u > .6 ? 'scared' : 'neutral',
  visage: u => u > 1.2 ? 'dizzy' : u > .1 ? 'determined' : 'neutral',
  fx: [
    { t: .84, type: 'sparks', col: '#ffffff', n: 18, r: 2.6, dur: .35, p: [0, 3.6, 7.2] },
    { t: .84, type: 'ring', col: '#ffffff', r: 3.2, from: .4, dur: .25, plat: false, ry: Math.PI / 2, p: [0, 3.6, 7.2] },
    { t: .84, type: 'shake', amp: 1.1, dur: .3 },
    { t: 1.16, type: 'dust', n: 12, r: 2.2, dur: .5, p: [0, .2, 5] },
    { t: 1.45, type: 'dust', n: 12, r: 2.2, dur: .5, p: [0, .2, 15] },
  ],
  sons: [[.25, 'coup:pas', -10], [.45, 'coup:pas', -9], [.62, 'coup:pas', -8], [.7, 'coup:souffle_long', -10], [.84, 'coup:pied', -1], [.85, 'coup:poing_fort', -6], [1.16, 'coup:chute', -5], [1.47, 'coup:chute', -6], [1.55, 'meme:fahhh', -4]],
  cam: [{ t: 0, d: 22, az: 1.1, h: 4.6, lh: 3, fov: 44 }, { t: 2.7, d: 24, az: 1.15, h: 5, lh: 2.4, lf: 7, fov: 46 }],
};
