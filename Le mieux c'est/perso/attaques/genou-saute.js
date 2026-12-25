// 32. Coup de genou sauté (flying knee) — deux pas, saut, le genou arrive en plein visage.
import { g, d, ko } from './_base.js';
export default {
  id: 'genou-saute', num: 32, nom: 'Coup de genou sauté', src: 'Muay-thaï', duree: 2.6, dist: 6.5,
  att: { keys: [g(0), g(.3, { P: [0, 0, .8], RH: [-30, 0, 4], LH: [20, 0, -4] }), g(.48, { P: [0, 0, 1.8], RH: [20, 0, 4], LH: [-40, 0, -4] }), g(.7, { Root: [-10, 0, 0], P: [0, 2.2, 3.4], N: [10, 0, 0], RS: [-120, 0, -20], LS: [-120, 0, 20], RH: [-120, 0, 4], LH: [40, 0, -4], e: 'out' }), g(.85, { Root: [10, 0, 0], P: [0, .4, 4.2], RH: [-60, 0, 4], LH: [10, 0, -4], RS: [-40, -20, 30], LS: [-40, 20, -30], e: 'in' }), g(1.0, { P: [0, 0, 4.2] }), g(2.6, { P: [0, 0, 4.2] })] },
  cib: { keys: [d(0), d(.45, { RS: [-30, -20, 30], LS: [-30, 20, -30] }), ...ko(.72, { recul: 5, haut: 2.2, vol: .6 })] },
  visageC: u => u > 1.5 ? 'dizzy' : u > .72 ? 'pain' : u > .45 ? 'shocked' : 'neutral',
  fx: [
    { t: .5, type: 'dust', n: 8, r: 1.4, dur: .4, p: [0, .2, 1.8] },
    { t: .72, type: 'sparks', col: '#ffffff', n: 18, r: 2.4, dur: .35, p: [0, 4.8, 5.8] },
    { t: .72, type: 'ring', col: '#ffffff', r: 3, from: .4, dur: .25, plat: false, ry: Math.PI / 2, p: [0, 4.8, 5.8] },
    { t: .72, type: 'shake', amp: 1, dur: .3 },
    { t: .88, type: 'dust', n: 8, r: 1.4, dur: .4, p: [0, .2, 4.2] },
    { t: 1.35, type: 'dust', n: 12, r: 2.2, dur: .5, p: [0, .2, 11.5] },
  ],
  sons: [[.3, 'coup:pas', -10], [.48, 'coup:pas', -8], [.55, 'coup:souffle', -10], [.72, 'coup:poing_fort', -2], [.73, 'coup:craque', -8], [.88, 'coup:pas', -8], [1.37, 'coup:chute', -6]],
  cam: [{ t: 0, d: 22, az: 1.1, h: 4.6, lh: 3, fov: 44 }, { t: 2.5, d: 23, az: 1.15, h: 5, lh: 2.4, lf: 5, fov: 46 }],
};
