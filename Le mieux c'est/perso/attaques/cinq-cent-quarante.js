// 29. 540 kick (taekwondo / tricking) — saut en vrille, la jambe passe par-dessus et frappe en l'air.
import { g, d, ko } from './_base.js';
export default {
  id: 'cinq-cent-quarante', num: 29, nom: '540 kick', src: 'Taekwondo', duree: 2.8, dist: 5,
  att: { keys: [g(0), g(.35, { Root: [10, 40, 0], P: [0, -.5, 0], N: [0, -30, 0], RS: [20, 0, 40], LS: [20, 0, -40], RH: [-30, 0, 0], LH: [20, 0, 0], e: 'out' }),
    g(.6, { Root: [-10, 220, -20], P: [0, 2.6, .8], N: [0, -60, 0], RS: [-160, 0, 40], LS: [-160, 0, -40], RH: [-20, 0, 20], LH: [-90, 0, -20], e: 'out' }),
    g(.82, { Root: [-10, 400, -40], P: [0, 3.0, 1.4], N: [0, -40, 20], RS: [-60, 0, 80], LS: [-60, 0, -80], RH: [-110, 0, 60], LH: [-10, 0, -10], e: 'lin' }),
    g(1.1, { Root: [0, 540, 0], P: [0, 0, 1.6], RS: [-34, -22, 26], LS: [-30, 24, -28], e: 'in' }), g(1.5, { Root: [0, 540, 0], P: [0, 0, 1.6] }), g(2.8, { Root: [0, 540, 0], P: [0, 0, 1.6] })] },
  cib: { keys: [d(0), d(.5, { N: [-24, 0, 0], RS: [-40, -20, 40], LS: [-40, 20, -40] }), ...ko(.84, { recul: 5, haut: 2, vol: .6, tour: -180 })] },
  visageC: u => u > 1.6 ? 'dizzy' : u > .84 ? 'pain' : u > .5 ? 'shocked' : 'neutral',
  fx: [
    { t: .35, type: 'dust', n: 10, r: 1.6, dur: .4, p: [0, .2, 0] },
    { t: .6, type: 'ghosts', n: 6, dur: .35 },
    { t: .84, type: 'sparks', col: '#ffffff', n: 20, r: 2.6, dur: .35, p: [0, 5, 4.4] },
    { t: .84, type: 'ring', col: '#ffffff', r: 3.2, from: .4, dur: .25, plat: false, ry: Math.PI / 2, p: [0, 5, 4.4] },
    { t: .84, type: 'shake', amp: 1, dur: .3 },
    { t: 1.1, type: 'dust', n: 10, r: 1.8, dur: .45, p: [0, .2, 1.6] },
    { t: 1.44, type: 'dust', n: 12, r: 2.2, dur: .5, p: [0, .2, 10] },
  ],
  sons: [[.35, 'coup:souffle_long', -10], [.7, 'coup:souffle_long', -8], [.84, 'coup:pied', -2], [.85, 'coup:poing_fort', -8], [1.1, 'coup:chute', -12], [1.46, 'coup:chute', -8]],
  cam: [{ t: 0, d: 22.5, az: 1.05, h: 4.6, lh: 3.8, lf: 2.5, fov: 46 }, { t: 2.7, d: 24, az: 1.05, h: 4.8, lh: 2.8, lf: 5, fov: 48 }],
};
