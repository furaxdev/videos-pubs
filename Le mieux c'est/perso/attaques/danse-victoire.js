// 60. Danse de la victoire — un seul coup, la cible tombe… et il fait sa petite danse au-dessus d'elle.
import { g, d, ko } from './_base.js';
const pas = (t, k) => d(t, { P: [0, 0, 1.2], Root: [0, k ? 20 : -20, k ? 8 : -8], N: [0, k ? -20 : 20, 0], RS: k ? [-170, 0, 30] : [-30, 0, 70], LS: k ? [-30, 0, -70] : [-170, 0, -30], RH: k ? [-30, 0, 0] : [0, 0, 0], LH: k ? [0, 0, 0] : [-30, 0, 0] });
const flo = (t, k) => d(t, { P: [0, 0, 1.2], Root: [0, 0, k ? 10 : -10], RS: [-10, k ? 40 : -40, k ? 30 : -10], LS: [-10, k ? 40 : -40, k ? 10 : -30], RH: [0, 0, k ? -8 : 8], LH: [0, 0, k ? -8 : 8] });
export default {
  id: 'danse-victoire', num: 60, nom: 'Danse de la victoire', src: 'Mème', duree: 4.4, dist: 4.4,
  att: { keys: [g(0), g(.3, { Root: [10, -22, 0], P: [0, 0, 1.2], RS: [-94, 0, 0], LS: [-30, 26, -30], e: 'outq' }), g(.8, { P: [0, 0, 1.2] }),
    ...Array.from({ length: 6 }, (_, i) => pas(1.1 + i * .22, i % 2)), ...Array.from({ length: 6 }, (_, i) => flo(2.42 + i * .2, i % 2)), d(3.8, { P: [0, 0, 1.2], RS: [-170, 0, 20], LS: [-170, 0, -20], N: [-20, 0, 0] }), d(4.4, { P: [0, 0, 1.2], RS: [-170, 0, 20], LS: [-170, 0, -20], N: [-20, 0, 0] })] },
  cib: { keys: [d(0), ...ko(.32, { recul: 2.5, haut: .8, vol: .5 })] },
  visage: u => u > 3.7 ? 'proud' : u > 1.0 ? 'laugh' : u > .2 ? 'determined' : 'neutral',
  visageC: u => u > .32 ? 'dizzy' : 'neutral',
  fx: [{ t: .32, type: 'sparks', col: '#ffffff', n: 12, r: 1.8, dur: .3, p: [0, 4, 4] }, { t: 1.0, type: 'dust', n: 10, r: 2, dur: .5, p: [0, .2, 7] }, { t: 3.8, type: 'sparks', col: '#ffd21f', n: 26, r: 3, dur: .7, p: [0, 6, 1.2] }],
  sons: [[.32, 'coup:poing_fort', -2], [1.0, 'coup:chute', -8], ...Array.from({ length: 12 }, (_, i) => [1.1 + i * .22, i % 2 ? 'clap' : 'coup:pas', -12]), [3.8, 'sparkle_up', -10]],
  cam: [{ t: 0, d: 16, az: 1.1, h: 4.6, lh: 3.4, lf: 2.2, fov: 44 }, { t: 1.1, d: 17, az: .6, h: 4.4, lh: 3, lf: 2.4, fov: 44 }, { t: 4.3, d: 15, az: .4, h: 4.4, lh: 3.4, lf: 2, fov: 42 }],
};
