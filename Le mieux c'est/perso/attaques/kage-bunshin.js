// 8. Kage Bunshin (Naruto) — signe des mains, 5 clones apparaissent et tabassent la cible dans un nuage de bagarre.
import { g, d, ko } from './_base.js';
const SPOTS = [[-1.6, 2.4], [1.8, -2.2], [-3.2, -.4], [-.6, -3.4], [.4, 3.4]];          // [avant, droite] autour de l'attaquant
const AUTOUR = [[-1.2, 1.2], [1.0, 1.4], [-1.4, -1.0], [1.2, -1.2], [0, 1.8]];          // autour de la cible
export default {
  id: 'kage-bunshin', num: 8, nom: 'Kage Bunshin', src: 'Naruto', duree: 3.8, dist: 8,
  att: { keys: [
    g(0),
    g(.3, { Root: [0, 0, 0], N: [0, 0, 0], RS: [-62, 0, -52], LS: [-62, 0, 52], RH: [-4, 0, 6], LH: [4, 0, -6], e: 'out' }),
    g(1.1, { Root: [0, 0, 0], N: [0, 0, 0], RS: [-62, 0, -52], LS: [-62, 0, 52] }),
    g(1.3, { Root: [20, 0, 0], P: [0, 2.4, 3], RS: [-120, 0, 30], LS: [-120, 0, -30], RH: [-40, 0, 0], LH: [20, 0, 0], e: 'out' }),
    g(1.6, { Root: [10, 0, 0], P: [0, 0, 6.4], RS: [-100, 0, 0], LS: [-30, 0, -20], e: 'in' }),
    g(1.75, { P: [0, 0, 6.4], RS: [-30, 0, 20], LS: [-100, 0, 0] }), g(1.9, { P: [0, 0, 6.4], RS: [-100, 0, 0], LS: [-30, 0, -20] }),
    g(2.05, { P: [0, 0, 6.4], RS: [-30, 0, 20], LS: [-100, 0, 0] }), g(2.2, { P: [0, 0, 6.4], RS: [-100, 0, 0], LS: [-30, 0, -20] }),
    g(2.35, { P: [0, 0, 6.4], RS: [-30, 0, 20], LS: [-100, 0, 0] }), g(2.5, { P: [0, 0, 6.4], RS: [-100, 0, 0], LS: [-30, 0, -20] }),
    g(2.75, { P: [0, 0, 6.4] }), g(3.8, { P: [0, 0, 6.4] }),
  ] },
  cib: { keys: [d(0), d(.7, { RS: [-40, -20, 40], LS: [-40, 20, -40] }), d(1.6, { RS: [-130, 0, 30], LS: [-130, 0, -30], N: [10, 0, 0] }), d(2.7, { RS: [-130, 0, 30], LS: [-130, 0, -30], N: [10, 0, 0] }), ...ko(2.78, { recul: 3, haut: 1.6, vol: .55 })] },
  visageC: u => u > 3.3 ? 'dead' : u > 1.6 ? 'pain' : u > .7 ? 'shocked' : 'neutral',
  init({ EXTRA }) { EXTRA.forEach(h => h.g.visible = false); },
  maj(u, { EXTRA, applique, S, lerp, sm }) {
    SPOTS.forEach(([fw, rt], i) => {
      const h = EXTRA[i]; h.g.visible = u > .62 + i * .04 && u < 2.85; if (!h.g.visible) return;
      const saut = sm((u - 1.25 - i * .03) / .35), bag = u > 1.6, ph = Math.floor((u - 1.6) / .15 + i) % 2;
      const [ax, az] = AUTOUR[i], x = lerp(fw, 8 + ax, saut), z = lerp(-rt, az, saut), y = Math.sin(Math.PI * Math.min(1, saut)) * 2.2;
      const ry = Math.atan2(8 - x, -z) ;
      const pose = bag ? { Root: [14, 0, 0], P: [0, 0, 0], N: [0, 0, 0], RS: ph ? [-100, 0, 0] : [-30, 0, 20], LS: ph ? [-30, 0, -20] : [-100, 0, 0], RH: [-10, 0, 6], LH: [8, 0, -6] }
        : saut > .01 ? { Root: [20, 0, 0], P: [0, 0, 0], N: [0, 0, 0], RS: [-120, 0, 30], LS: [-120, 0, -30], RH: [-40, 0, 0], LH: [20, 0, 0] }
        : { Root: [0, 0, 0], P: [0, 0, 0], N: [0, 0, 0], RS: [-62, 0, -52], LS: [-62, 0, 52], RH: [-4, 0, 6], LH: [4, 0, -6] };
      applique(h, pose, { x: x * S, y: y * S, z: z * S, ry: saut > .01 ? ry : Math.PI / 2 });
      h.setFace('determined', 0);
    });
  },
  fx: [
    ...SPOTS.map(([fw, rt], i) => ({ t: .62 + i * .04, type: 'dust', n: 9, r: 1.5, dur: .55, col: '#ffffff', p: [rt, 1.2, fw] })),
    { t: 1.6, type: 'dust', n: 44, r: 4, dur: 1.3, col: '#e8e2d4', p: [0, 1.6, 8] },
    ...[0, 1, 2, 3, 4, 5, 6].map(i => ({ t: 1.65 + i * .15, type: 'sparks', col: '#ffffff', n: 8, r: 2.4, dur: .2, p: [(i % 3 - 1) * .8, 3, 8] })),
    { t: 1.65, type: 'shake', amp: .6, dur: 1.1 },
    ...SPOTS.map((_, i) => ({ t: 2.85, type: 'dust', n: 8, r: 1.4, dur: .5, col: '#ffffff', p: [AUTOUR[i][1] * -1, 1.2, 8 + AUTOUR[i][0]] })),
  ],
  sons: [[.3, 'snap', -10], ...[0, 1, 2, 3, 4].map(i => [.62 + i * .04, ['pop', 'pop_high', 'pop', 'pop_low', 'pop'][i], -10]), [1.3, 'swoosh_up', -10],
    ...[0, 1, 2, 3, 4, 5, 6].map(i => [1.65 + i * .15, i % 2 ? 'kick' : 'hit', -12]), [2.85, 'pop', -8], [3.35, 'thud', -8]],
  cam: [{ t: 0, d: 18.8, az: .78, h: 4.5, lh: 3, fov: 46 }, { t: .9, d: 24.6, az: .78, h: 5.5, lh: 3, lf: 2, fov: 52 }, { t: 1.6, d: 21.8, az: 1.1, h: 5, lh: 2.5, lf: 7, fov: 48 }, { t: 3.5, d: 24.6, az: 1.2, h: 6, lh: 2, lf: 7, fov: 48 }],
};
