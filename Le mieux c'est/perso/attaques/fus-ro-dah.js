// 53. Fus Ro Dah (Skyrim, mème) — il se penche, prend son souffle… « FUS… RO… DAH ! » : l'onde de choc envoie la cible au loin.
import { g, d, ko } from './_base.js';
export default {
  id: 'fus-ro-dah', num: 53, nom: 'Fus Ro Dah', src: 'Mème « Skyrim »', duree: 3.8, dist: 6,
  att: { keys: [g(0), g(.3, { Root: [-14, 0, 0], N: [-20, 0, 0], RS: [-30, 0, 40], LS: [-30, 0, -40], e: 'out' }), g(1.2, { Root: [-18, 0, 0], N: [-24, 0, 0], RS: [-20, 0, 50], LS: [-20, 0, -50] }),
    g(1.32, { Root: [20, 0, 0], P: [0, -.2, .4], N: [14, 0, 0], RS: [-20, 0, 70], LS: [-20, 0, -70], e: 'outq' }), g(2.8, { Root: [18, 0, 0], P: [0, -.2, .4], N: [14, 0, 0], RS: [-20, 0, 70], LS: [-20, 0, -70] }), g(3.8, { P: [0, 0, .4] })] },
  cib: { keys: [d(0), d(.9, { RS: [-30, -20, 30], LS: [-30, 20, -30] }), ...ko(1.36, { recul: 22, haut: 5, vol: 1.0, tour: 540 })] },
  visage: u => u > 1.3 ? 'scream' : u > .25 ? 'determined' : 'neutral',
  visageC: u => u > 2.4 ? 'dead' : u > 1.36 ? 'scream' : u > .9 ? 'scared' : 'neutral',
  fx: [
    ...[0, 1, 2, 3, 4].map(i => ({ t: 1.32 + i * .06, type: 'ring', col: '#cfe8ff', r: 4 + i * 2, from: 1, dur: .55, plat: false, ry: Math.PI / 2, p: [0, 4.4, 2 + i * 3] })),
    { t: 1.32, type: 'dust', n: 40, r: 6, dur: 1.0, p: [0, .3, 5] },
    { t: 1.32, type: 'dalles', n: 10, r: 3, w: 1.8, dur: 1.0, p: [0, 0, 5] },
    { t: 1.32, type: 'shake', amp: 1.8, dur: .7 },
    { t: 2.36, type: 'dust', n: 14, r: 2.6, dur: .6, p: [0, .2, 28] },
  ],
  sons: [[.3, 'meme:fusrodah', 0], [1.34, 'coup:souffle_long', -6], [1.36, 'drop_bass', -10], [2.38, 'coup:chute', -10]],
  cam: [{ t: 0, d: 20, az: 1.5, h: 4.6, lh: 4, lf: 1.5, fov: 42 }, { t: 1.2, d: 18, az: 1.6, h: 4.6, lh: 4.2, lf: 1.5, fov: 40 }, { t: 1.32, d: 26, az: 1.15, h: 6, lh: 3, lf: 9, fov: 52 }, { t: 3.6, d: 32, az: 1.25, h: 8, lh: 2, lf: 16, fov: 54 }],
};
