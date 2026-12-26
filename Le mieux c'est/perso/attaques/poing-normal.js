// 50. Coup de poing normal (One Punch Man) — l'air blasé, un tout petit coup de poing… et la cible part dans le ciel en trouant les nuages.
import { g, d } from './_base.js';
export default {
  id: 'poing-normal', num: 50, nom: 'Coup de poing normal', src: 'One Punch Man (mème)', duree: 3.6, dist: 4,
  att: { keys: [d(0), d(.9, { N: [0, 0, 0] }), d(1.0, { RS: [-30, 0, 20], e: 'ease' }), d(1.12, { RS: [-84, 0, 0], Root: [0, -6, 0], e: 'out' }), d(1.6, { RS: [-84, 0, 0], Root: [0, -6, 0] }), d(1.9), d(3.6, { N: [-60, 0, 0] })] },
  cib: { keys: [d(0), d(.6, { N: [0, 0, 0] }), d(1.12, { e: 'snap' }),
    d(1.2, { Root: [-40, 0, 0], P: [0, 2, -1], N: [40, 0, 0], RS: [-170, 0, 40], LS: [-170, 0, -40], RH: [-30, 0, 6], LH: [-30, 0, -6], e: 'outq' }),
    d(2.2, { Root: [-80, 0, 0], P: [0, 60, -18], N: [40, 0, 0], RS: [-170, 0, 40], LS: [-170, 0, -40], RH: [-30, 0, 6], LH: [-30, 0, -6], e: 'lin' }), d(3.6, { Root: [-80, 0, 0], P: [0, 140, -40] })] },
  visage: u => u > 1.3 ? 'bored' : 'bored',
  visageC: u => u > 1.12 ? 'scream' : u > .5 ? 'smirk' : 'neutral',
  sombre: u => u > 1.12 && u < 1.5 ? Math.min((u - 1.12) / .04, (1.5 - u) / .3, 1) * .5 : 0,
  fx: [
    { t: 1.12, type: 'flash', col: '#ffffff', a: .4, dur: .12 },
    { t: 1.12, type: 'ring', col: '#ffffff', r: 6, from: .5, dur: .3, plat: false, ry: Math.PI / 2, p: [0, 4, 3.6] },
    { t: 1.12, type: 'dust', n: 30, r: 6, dur: .8, p: [0, .2, 4] },
    { t: 1.12, type: 'shake', amp: 1.4, dur: .4 },
    { t: 1.9, type: 'ring', col: '#ffffff', r: 9, from: 1, dur: 1.2, p: [0, 46, 16] },
    { t: 1.9, type: 'sparks', col: '#ffffff', n: 20, r: 6, dur: .6, p: [0, 46, 16] },
  ],
  sons: [[1.1, 'coup:poing', -10], [1.14, 'boom', -2], [1.15, 'coup:souffle_long', -4], [2.0, 'boom', -14]],
  cam: [{ t: 0, d: 16, az: 1.6, h: 4.6, lh: 4, lf: 1.4, fov: 40 }, { t: 1.0, d: 14, az: 1.5, h: 4.4, lh: 4, lf: 1.8, fov: 38 }, { t: 1.2, d: 22, az: 1.15, h: 2.5, lh: 12, lf: 4, fov: 56 }, { t: 3.4, d: 22, az: 1.15, h: 2.5, lh: 30, lf: 4, fov: 60 }],
};
