// 52. Za Warudo (JoJo) — « ZA WARUDO ! » : le temps s'arrête, il frappe la cible figée… « Toki wa ugoki dasu » : tous les coups arrivent d'un coup.
import { g, d, ko } from './_base.js';
const FIGE = { RS: [-60, -20, 50], LS: [-30, 20, -30], N: [-6, 0, 0], RH: [-30, 0, 0], LH: [16, 0, 0], P: [0, 0, .3] };   // la cible fait un pas, figée
export default {
  id: 'za-warudo', num: 52, nom: 'Za Warudo', src: 'JoJo (mème)', duree: 6.4, dist: 7,
  att: { keys: [g(0), g(.3, { Root: [-6, 30, 0], N: [-10, -20, 0], RS: [-150, 0, 50], LS: [-100, 0, -80], e: 'out' }), g(1.3, { Root: [-8, 30, 0], N: [-12, -20, 0], RS: [-155, 0, 50], LS: [-100, 0, -80] }),
    g(1.8, { P: [0, 0, 2.5], RH: [-30, 0, 0], LH: [20, 0, 0] }), g(2.2, { P: [0, 0, 4.6], RH: [20, 0, 0], LH: [-30, 0, 0] }),
    ...Array.from({ length: 8 }, (_, i) => g(2.4 + i * .12, { P: [0, 0, 4.6], Root: [10, i % 2 ? 20 : -20, 0], RS: i % 2 ? [-40, -20, 30] : [-94, 0, 0], LS: i % 2 ? [-94, 0, 0] : [-40, 20, -30] })),
    g(3.5, { P: [0, 0, 4.6] }), g(3.7, { P: [0, 0, 4.6], Root: [0, 180, 0], N: [0, 20, 0], RS: [-20, 0, 30], LS: [-20, 0, -30] }), g(6.4, { P: [0, 0, 4.6], Root: [0, 180, 0], N: [0, 20, 0], RS: [-20, 0, 30], LS: [-20, 0, -30] })] },
  cib: { keys: [d(0), d(1.0, FIGE), d(5.38, FIGE), ...ko(5.4, { recul: 14, haut: 4, vol: .8, tour: 360, P0: [0, 0, .3] })] },
  visage: u => u > .25 ? 'evil' : 'neutral',
  visageC: u => u > 5.4 ? 'scream' : u > .6 ? 'surprised' : 'neutral',
  sombre: u => u > 1.3 && u < 5.4 ? Math.min((u - 1.3) / .15, (5.4 - u) / .15, 1) * .62 : 0,
  maj(u, { C }) { if (u > 5.4 && u < 5.75) { const k = Math.sin(u * 140) * .06; C.spin.rotation.z += k; } },
  fx: [
    { t: 1.3, type: 'sphere', col: '#d8ffcf', r: 30, from: .5, dur: .5, op: .35, p: [0, 3, 0] },
    { t: 1.3, type: 'flash', col: '#ffffff', a: .4, dur: .12 },
    { t: 1.3, type: 'decal', col: '#c9ffd0', r: 8, dur: 4.1, op: .18, sym: 'rune', spin: .1, p: [0, 0, 3] },
    ...Array.from({ length: 8 }, (_, i) => ({ t: 2.4 + i * .12, type: 'ring', col: '#ffffff', r: 1, from: .6, dur: 3.0 - i * .12, plat: false, ry: Math.PI / 2, p: [(i % 3 - 1) * .5, 3 + (i % 2), 6.6] })),
    { t: 5.4, type: 'sparks', col: '#ffffff', n: 34, r: 4, dur: .5, p: [0, 3.6, 7.2] },
    { t: 5.4, type: 'ring', col: '#ffffff', r: 6, from: .6, dur: .35, plat: false, ry: Math.PI / 2, p: [0, 3.6, 7.2] },
    { t: 5.4, type: 'shake', amp: 1.6, dur: .45 },
  ],
  sons: [[.3, 'meme:zawarudo', -1], [1.3, 'reverse_whoosh', -10], ...Array.from({ length: 8 }, (_, i) => [2.4 + i * .12, 'coup:souffle', -16]), [3.65, 'meme:toki', -1], ...Array.from({ length: 8 }, (_, i) => [5.4 + i * .03, i % 2 ? 'coup:poing' : 'coup:poing_fort', -8]), [5.45, 'boom', -6], [6.25, 'coup:chute', -10]],
  cam: [{ t: 0, d: 15, az: 1.6, h: 4.6, lh: 4, lf: 1, fov: 40 }, { t: 1.3, d: 22, az: 1.15, h: 5.5, lh: 3, lf: 4, fov: 50 }, { t: 3.6, d: 18, az: .9, h: 5, lh: 3.6, lf: 5, fov: 44 }, { t: 5.4, d: 24, az: 1.2, h: 6, lh: 3, lf: 10, fov: 50 }, { t: 6.3, d: 26, az: 1.25, h: 6, lh: 2.4, lf: 14, fov: 50 }],
};
