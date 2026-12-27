// 51. Pichenette — une toute petite pichenette sur le front… et la cible part à l'autre bout de la carte. FAHHH.
import { g, d, ko } from './_base.js';
export default {
  id: 'pichenette', num: 51, nom: 'Pichenette', src: 'Mème', duree: 2.8, dist: 3.8,
  att: { keys: [g(0), d(.3, { N: [0, 0, 0] }), d(.6, { Root: [6, 0, 0], RS: [-118, 0, -14], N: [-4, 0, 0], e: 'out' }), d(.78, { Root: [6, 0, 0], RS: [-118, 0, -14] }), d(.84, { Root: [6, 0, 0], RS: [-124, 0, -12], e: 'snap' }), d(1.6, { Root: [6, 0, 0], RS: [-124, 0, -12] }), d(2.0), d(2.8)] },
  cib: { keys: [d(0), d(.5, { N: [-6, 0, 0] }), ...ko(.84, { recul: 22, haut: 6, vol: 1.0, tour: 720 })] },
  visage: u => u > .3 ? 'smirk' : 'neutral',
  visageC: u => u > 1.8 ? 'dead' : u > .84 ? 'scream' : u > .4 ? 'confused' : 'neutral',
  fx: [
    { t: .84, type: 'ring', col: '#ffffff', r: 3, from: .3, dur: .25, plat: false, ry: Math.PI / 2, p: [0, 4.6, 3.6] },
    { t: .84, type: 'sparks', col: '#ffffff', n: 10, r: 1.4, dur: .25, p: [0, 4.6, 3.6] },
    { t: .84, type: 'shake', amp: .9, dur: .3 },
    { t: 1.84, type: 'dust', n: 14, r: 2.6, dur: .6, p: [0, .2, 26] },
  ],
  sons: [[.82, 'coup:claque', -10], [.85, 'coup:souffle_long', -4], [1.86, 'coup:chute', -8], [1.95, 'meme:fahhh', -4]],
  cam: [{ t: 0, d: 19, az: 1.15, h: 4.6, lh: 4, lf: 2, fov: 42 }, { t: .84, d: 24, az: 1.2, h: 6, lh: 3.5, lf: 10, fov: 52 }, { t: 2.7, d: 30, az: 1.25, h: 7, lh: 2, lf: 16, fov: 54 }],
};
