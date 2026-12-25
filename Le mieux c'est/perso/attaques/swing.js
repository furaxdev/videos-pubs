// 23. Swing (bagarre) — grand coup de poing armé de très loin, au ralenti du « je vais te mettre une patate ». La cible tourne sur elle-même.
import { g, d, ko } from './_base.js';
export default {
  id: 'swing', num: 23, nom: 'Swing', src: 'Bagarre de rue', duree: 2.6, dist: 4.6,
  att: { keys: [g(0), g(.5, { Root: [-4, 60, 0], P: [0, -.2, -.3], N: [0, -40, 0], RS: [-40, -60, 100], LS: [-60, 20, -40], RH: [-20, 0, 8], LH: [16, 0, -8], e: 'ease' }), g(.78, { Root: [12, -50, 0], P: [0, 0, .6], N: [0, 26, 0], RS: [-96, 40, 0], LS: [-20, 30, -20], RH: [-30, 0, 6], LH: [24, 0, -6], e: 'outq' }), g(1.3, { P: [0, 0, .6] }), g(2.6, { P: [0, 0, .6] })] },
  cib: { keys: [d(0), d(.5, { RS: [-30, -20, 30], LS: [-30, 20, -30], N: [-6, 0, 0] }), ...ko(.8, { recul: 2.5, haut: 1, vol: .6, tour: 360 })] },
  visageC: u => u > 1.5 ? 'dead' : u > .8 ? 'pain' : u > .5 ? 'scared' : 'neutral',
  fx: [
    { t: .7, type: 'slash', col: '#ffffff', r: 3.2, dur: .2, plat: true, a0: 1.4, ep: .22, op: .6, p: [0, 4, 1.6] },
    { t: .8, type: 'sparks', col: '#ffffff', n: 18, r: 2.4, dur: .35, p: [-.6, 4.3, 4.3] },
    { t: .8, type: 'ring', col: '#ffffff', r: 3, from: .4, dur: .25, plat: false, ry: Math.PI / 2, p: [0, 4.3, 4.3] },
    { t: .8, type: 'shake', amp: 1, dur: .3 },
    { t: 1.4, type: 'dust', n: 12, r: 2.2, dur: .55, p: [0, .2, 7.1] },
  ],
  sons: [[.2, 'coup:souffle_long', -16], [.68, 'coup:souffle_long', -8], [.8, 'coup:poing_fort', -3], [.81, 'coup:poing', -5], [.86, 'meme:fahhh', -4], [1.42, 'coup:chute', -8]],
  cam: [{ t: 0, d: 21, az: 1.05, h: 4.4, lh: 3.2, fov: 44 }, { t: .7, d: 18, az: 1.05, h: 4.2, lh: 3.6, fov: 42 }, { t: 2.5, d: 22.5, az: 1.05, h: 4.6, lh: 2.4, lf: 4, fov: 46 }],
};
