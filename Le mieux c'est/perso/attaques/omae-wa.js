// 48. « Omae wa mou shindeiru » (Hokuto no Ken) — rafale de cent coups, il se retourne : « Tu es déjà mort. » — « NANI ?! »… et la cible éclate.
import { g, d } from './_base.js';
export default {
  id: 'omae-wa', num: 48, nom: '« Omae wa mou shindeiru »', src: 'Hokuto no Ken (mème)', duree: 4.6, dist: 4.4,
  att: { keys: [g(0), ...Array.from({ length: 12 }, (_, i) => g(.3 + i * .07, { Root: [10, i % 2 ? 20 : -20, 0], P: [0, 0, .6], RS: i % 2 ? [-40, -20, 30] : [-94, 0, 0], LS: i % 2 ? [-94, 0, 0] : [-40, 20, -30] })),
    g(1.25, { P: [0, 0, .6] }), g(1.55, { P: [0, 0, .6], Root: [0, 180, 0], N: [0, 30, 0], RS: [-8, 0, 8], LS: [-8, 0, -8] }), g(4.6, { P: [0, 0, .6], Root: [0, 180, 0], N: [0, 30, 0], RS: [-8, 0, 8], LS: [-8, 0, -8] })] },
  cib: { keys: [d(0), d(1.2, { N: [10, 0, 0], RS: [-20, 0, 20], LS: [-20, 0, -20] }), d(3.3, { N: [-10, 0, 0], RS: [-60, -20, 50], LS: [-60, 20, -50] }), d(3.9, { N: [-14, 0, 0], RS: [-150, 0, 60], LS: [-150, 0, -60] })] },
  visage: u => u > 1.5 ? 'cool' : u > .25 ? 'furious' : 'neutral',
  visageC: u => u > 3.25 ? 'shocked' : u > 1.3 ? 'confused' : u > .3 ? 'pain' : 'neutral',
  maj(u, { C }) {
    if (u > .3 && u < 1.2) { const k = Math.sin(u * 130) * .05; C.spin.rotation.z += k; C.head.rotation.x += k * 3; }
    if (u > 3.4 && u < 4.1) { const k = (u - 3.4) / .7, s = 1 + .35 * k * k; C.g.scale.set(s, 1 + .15 * k, s); C.spin.rotation.z += Math.sin(u * 90) * .03 * k; }
    C.g.visible = u < 4.1;
  },
  fx: [
    ...Array.from({ length: 12 }, (_, i) => ({ t: .3 + i * .07, type: 'sparks', col: '#ffffff', n: 6, r: 1.4, dur: .15, p: [(i % 3 - 1) * .5, 3 + (i % 2), 4] })),
    { t: .3, type: 'shake', amp: .4, dur: .9 },
    { t: 4.1, type: 'flash', col: '#ffffff', a: .55, dur: .14 },
    { t: 4.1, type: 'sphere', col: '#ffffff', r: 4, from: .5, dur: .4, op: .6, p: [0, 3, 4.4] },
    { t: 4.1, type: 'dust', n: 40, r: 3.4, dur: .5, col: '#d8d8d8', p: [0, 2, 4.4] },
    { t: 4.1, type: 'sparks', col: '#ffffff', n: 24, r: 4, dur: .45, p: [0, 3, 4.4] },
    { t: 4.1, type: 'shake', amp: 1.2, dur: .3 },
  ],
  sons: [...Array.from({ length: 12 }, (_, i) => [.3 + i * .07, i % 2 ? 'coup:poing' : 'coup:poing_fort', -12]), [1.55, 'meme:omae_seul', -1], [3.3, 'meme:nani_seul', -1], [4.1, 'boom', -4], [4.12, 'coup:craque', -6]],
  cam: [{ t: 0, d: 18, az: 1.1, h: 4.6, lh: 3.6, lf: 2.2, fov: 44 }, { t: 1.5, d: 14, az: 1.9, h: 4.6, lh: 4.2, lf: 1, fov: 40 }, { t: 3.2, d: 13, az: .5, h: 4.6, lh: 4, lf: 3.6, fov: 40 }, { t: 3.9, d: 18, az: .8, h: 4.6, lh: 3.6, lf: 3, fov: 44 }],
};
