// 41. Prise de l'ours (lutte) — il ceinture la cible, la soulève et serre… ça craque. La cible s'effondre à genoux.
import { g, d, ventre } from './_base.js';
const SERRE = { P: [0, 0, 2.2], Root: [-14, 0, 0], N: [-10, 0, 0], RS: [-80, 30, -60], LS: [-80, -30, 60], RH: [-10, 0, 8], LH: [10, 0, -8] };
export default {
  id: 'prise-ours', num: 41, nom: "Prise de l'ours", src: 'Lutte', duree: 3.0, dist: 4.4,
  att: { keys: [g(0), g(.4, { P: [0, 0, 1.8], RS: [-90, 0, 30], LS: [-90, 0, -30], e: 'out' }), g(.65, Object.assign({ e: 'outq' }, SERRE)),
    ...[0, 1, 2, 3].map(i => g(.9 + i * .25, Object.assign({}, SERRE, { Root: [i % 2 ? -20 : -10, 0, 0] }))), g(2.05, SERRE), g(2.4, { P: [0, 0, 2.2] }), g(3.0, { P: [0, 0, 2.2] })] },
  cib: { keys: [d(0), d(.5, { RS: [-40, -20, 40], LS: [-40, 20, -40] }),
    d(.65, { P: [0, 0, 0], RS: [-140, 0, 60], LS: [-140, 0, -60], e: 'outq' }),
    ...[0, 1, 2, 3].map(i => d(.9 + i * .25, { P: [0, 1.0, .2], N: [i % 2 ? -30 : 20, 0, 0], Root: [i % 2 ? -14 : -4, 0, 0], RS: [-160 + (i % 2) * 40, 0, 70], LS: [-120 - (i % 2) * 40, 0, -70], RH: [i % 2 ? -20 : 10, 0, 6], LH: [i % 2 ? 10 : -20, 0, -6] })),
    d(2.05, { P: [0, 1.0, .2], N: [30, 0, 0], RS: [-20, 0, 10], LS: [-20, 0, -10] }),
    d(2.3, { P: [0, -1.1, .1], Root: [20, 0, 0], N: [30, 0, 0], RS: [-10, 0, 10], LS: [-10, 0, -10], RH: [-90, 0, 4], LH: [-90, 0, -4], e: 'in' }), ...ventre(2.45, { avance: .6, P0: [0, -1.1, .1] })] },
  visageC: u => u > 2.0 ? 'dead' : u > .65 ? 'scream' : u > .5 ? 'surprised' : 'neutral',
  visage: u => u > .6 && u < 2.1 ? 'furious' : 'neutral',
  fx: [
    ...[0, 1, 2, 3].map(i => ({ t: .9 + i * .25, type: 'sparks', col: '#ffffff', n: 6, r: 1.2, dur: .18, p: [0, 3.6, 4.2] })),
    { t: .9, type: 'shake', amp: .3, dur: 1.1 },
    { t: 2.45, type: 'dust', n: 12, r: 2, dur: .5, p: [0, .2, 4.8] },
  ],
  sons: [[.4, 'coup:pas', -10], [.65, 'coup:poing', -6], [.9, 'coup:craque', -6], [1.15, 'coup:craque', -5], [1.4, 'coup:craque', -4], [1.65, 'coup:craque', -3], [2.3, 'coup:pas', -6], [2.55, 'coup:chute', -6], [2.62, 'meme:fahhh', -5]],
  cam: [{ t: 0, d: 19, az: 1.15, h: 4.8, lh: 3.4, lf: 2.2, fov: 44 }, { t: 2.9, d: 19, az: 1.2, h: 4.8, lh: 2, lf: 2.8, fov: 46 }],
};
