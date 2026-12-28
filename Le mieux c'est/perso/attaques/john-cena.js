// 71. « MY NAME IS JOHN CENA ! » (mème) — « You can't see me » : il passe la main devant son visage… et disparaît.
// La cible cherche partout, puis se fait soulever et écraser au sol par quelqu'un qu'on ne voit pas.
import { g, d } from './_base.js';
const VUE = u => !(u > 2.0 && u < 4.1) || (u > 2.0 && u < 2.2 && Math.floor(u * 40) % 2 === 0);
export default {
  id: 'john-cena', num: 71, nom: 'My name is John Cena', src: 'Mème (catch)', duree: 5.0, dist: 4.2,
  att: { keys: [g(0), d(.3, { N: [0, 0, 0], RS: [-150, 0, -40], LS: [-10, 0, -10], e: 'out' }),
    ...[0, 1, 2, 3, 4].map(i => d(.5 + i * .25, { RS: [-150, i % 2 ? 20 : -20, -40 + (i % 2 ? 30 : 0)], LS: [-10, 0, -10] })),
    d(1.9, { RS: [-150, 0, -10], LS: [-10, 0, -10] }), d(2.1, { P: [0, 0, 2.2] }),
    d(2.9, { P: [0, 0, 2.2], Root: [30, 0, 0], RS: [-60, 0, 20], LS: [-60, 0, -20] }), d(3.3, { P: [0, -.4, 2.2], Root: [-4, 0, 0], RS: [-170, 0, 20], LS: [-170, 0, -20] }),
    d(3.62, { P: [0, -1.2, 2.6], Root: [26, 0, 0], RS: [-80, 0, 20], LS: [-80, 0, -20], e: 'inq' }), d(4.1, { P: [0, 0, 2.6] }), d(4.4, { P: [0, 0, 2.6], RS: [-170, 0, 20], LS: [-10, 0, -10] }), d(5.0, { P: [0, 0, 2.6], RS: [-170, 0, 20], LS: [-10, 0, -10] })] },
  cib: { keys: [d(0), d(1.0, { N: [0, 0, 0] }), d(2.2, { N: [0, 40, 0] }), d(2.5, { N: [0, -50, 0], RS: [-40, 0, 30] }), d(2.8, { N: [0, 30, 0] }),
    d(3.3, { Root: [-90, 0, 0], P: [0, 3.4, 2.0], N: [10, 0, 0], RS: [-150, 0, 60], LS: [-150, 0, -60], RH: [-30, 0, 6], LH: [-10, 0, -6], e: 'out' }),
    d(3.62, { Root: [-86, 0, 0], P: [0, -1.9, .6], N: [20, 0, 0], RS: [-170, 0, 40], LS: [-170, 0, -40], RH: [-10, 0, 8], LH: [-10, 0, -8], e: 'inq' }), d(3.74, { Root: [-80, 0, 0], P: [0, -1.7, .5], e: 'out' }),
    d(5.0, { Root: [-86, 0, 0], P: [0, -2.05, .4], N: [20, 0, 0], RS: [-170, 0, 30], LS: [-170, 0, -30], RH: [-6, 0, 8], LH: [-6, 0, -8] })] },
  visage: u => u > 4.1 ? 'proud' : u > .3 ? 'smirk' : 'neutral',
  visageC: u => u > 3.62 ? 'dead' : u > 2.9 ? 'scream' : u > 2.1 ? 'confused' : u > .4 ? 'surprised' : 'neutral',
  maj(u, { A }) { A.g.visible = VUE(u); },
  fx: [
    { t: 2.0, type: 'sparks', col: '#ffffff', n: 16, r: 1.8, dur: .35, p: [0, 3, 0] },
    { t: 2.0, type: 'dust', n: 10, r: 1.4, dur: .4, col: '#ffffff', p: [0, .2, 0] },
    { t: 3.62, type: 'dust', n: 24, r: 3.2, dur: .7, p: [0, .2, 3.6] },
    { t: 3.62, type: 'cracks', col: '#c9b48a', n: 6, r: 2.4, dur: 1.4, p: [0, 0, 3.6] },
    { t: 3.62, type: 'shake', amp: 1.4, dur: .35 },
    { t: 4.1, type: 'sparks', col: '#ffffff', n: 12, r: 1.6, dur: .3, p: [0, 3, 2.6] },
  ],
  sons: [[.3, 'meme:cena', 0], [2.0, 'coup:souffle', -10], [2.95, 'coup:souffle_long', -12], [3.62, 'coup:slam', 0], [3.75, 'coup:chute', -8]],
  cam: [{ t: 0, d: 13, az: 1.9, h: 4.6, lh: 4.4, lf: 0, fov: 38 }, { t: 1.9, d: 18, az: 1.15, h: 4.6, lh: 3.6, lf: 2.4, fov: 44 }, { t: 3.6, d: 19, az: 1.2, h: 5, lh: 2.4, lf: 3, fov: 46 }, { t: 4.9, d: 17, az: 1.15, h: 4.8, lh: 3, lf: 2.6, fov: 44 }],
};
