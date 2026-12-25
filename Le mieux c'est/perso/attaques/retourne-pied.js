// 27. Coup de pied retourné (spinning back kick) — il pivote et envoie le talon dans le ventre.
import { g, d, ko } from './_base.js';
export default {
  id: 'retourne-pied', num: 27, nom: 'Coup de pied retourné', src: 'Taekwondo', duree: 2.6, dist: 5,
  att: { keys: [g(0), g(.35, { Root: [0, -60, 0], N: [0, 50, 0] }), g(.55, { Root: [6, -160, 0], N: [0, 150, 0], RH: [-60, 0, 0], e: 'in' }), g(.72, { Root: [30, -180, 0], P: [0, 0, .6], N: [-20, 180, 0], RS: [-40, 0, 40], LS: [-40, 0, -40], RH: [100, 0, 0], LH: [-10, 0, 0], e: 'outq' }), g(1.15, { Root: [24, -180, 0], P: [0, 0, .6], N: [-20, 180, 0], RH: [96, 0, 0], LH: [-10, 0, 0] }), g(1.5, { Root: [0, -360, 0], P: [0, 0, .6] }), g(2.6, { Root: [0, -360, 0], P: [0, 0, .6] })] },
  cib: { keys: [d(0), d(.4, { RS: [-30, -20, 30], LS: [-30, 20, -30] }), d(.72, { e: 'snap' }), d(.82, { Root: [40, 0, 0], N: [20, 0, 0], RS: [-60, 0, 30], LS: [-60, 0, -30], P: [0, -.3, -1.2], e: 'outq' }), ...ko(.9, { recul: 6, haut: 1.5, vol: .55, P0: [0, -.3, -1.2] })] },
  visageC: u => u > 1.6 ? 'dizzy' : u > .72 ? 'pain' : 'neutral',
  fx: [
    { t: .62, type: 'slash', col: '#ffffff', r: 3, dur: .25, plat: true, a0: 0, ep: .2, op: .5, p: [0, 2.5, .3] },
    { t: .72, type: 'sparks', col: '#ffffff', n: 18, r: 2.4, dur: .35, p: [0, 3, 4.4] },
    { t: .72, type: 'ring', col: '#ffffff', r: 3, from: .4, dur: .25, plat: false, ry: Math.PI / 2, p: [0, 3, 4.4] },
    { t: .72, type: 'shake', amp: 1, dur: .3 },
    { t: 1.45, type: 'dust', n: 12, r: 2.2, dur: .5, p: [0, .2, 12] },
  ],
  sons: [[.45, 'coup:souffle_long', -12], [.68, 'coup:souffle_long', -8], [.72, 'coup:pied', -3], [.73, 'coup:poing_fort', -8], [1.47, 'coup:chute', -8]],
  cam: [{ t: 0, d: 22.5, az: 1.05, h: 4.2, lh: 3.2, lf: 3, fov: 44 }, { t: 2.5, d: 25.5, az: 1.05, h: 4.6, lh: 2.4, lf: 6, fov: 46 }],
};
