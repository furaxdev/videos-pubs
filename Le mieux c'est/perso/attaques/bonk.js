// 54. Bonk (mème) — un coup de batte sur la tête : « BONK », la cible est enfoncée dans le sol jusqu'à la taille.
import { g, d } from './_base.js';
import { tenir, makeBatte } from './_props.js';
export default {
  id: 'bonk', num: 54, nom: 'Bonk', src: 'Mème', duree: 2.9, dist: 4.6,
  att: { keys: [g(0, { RS: [-20, 0, 20] }), g(.35, { Root: [-10, 0, 0], RS: [-200, 0, 10], N: [-10, 0, 0], e: 'out' }), g(.62, { Root: [-12, 0, 0], RS: [-205, 0, 10] }),
    g(.75, { Root: [16, 0, 0], P: [0, -.2, .4], RS: [-80, 0, 0], N: [10, 0, 0], e: 'inq' }), g(1.6, { Root: [12, 0, 0], P: [0, -.2, .4], RS: [-70, 0, 0] }), g(2.2, { P: [0, 0, .4], RS: [-20, 0, 20] }), g(2.9, { P: [0, 0, .4], RS: [-20, 0, 20] })] },
  cib: { keys: [d(0), d(.5, { N: [-24, 0, 0] }), d(.75, { e: 'snap' }), d(.8, { P: [0, -2.6, 0], N: [20, 0, 0], RS: [-120, 0, 60], LS: [-120, 0, -60], e: 'outq' }), d(2.9, { P: [0, -2.6, 0], N: [20, 0, 0], RS: [-140, 0, 60], LS: [-140, 0, -60] })] },
  visage: u => u > .3 ? 'evil' : 'neutral',
  visageC: u => u > .75 ? 'dizzy' : u > .4 ? 'surprised' : 'neutral',
  maj(u, ctx) { tenir(ctx.A, () => makeBatte(), 'batte').visible = true; const { C } = ctx; if (u > .76 && u < 1.1) { const k = (u - .76) / .34, s = 1 - .28 * Math.sin(k * Math.PI) ; C.g.scale.set(1 / Math.sqrt(s), s, 1 / Math.sqrt(s)); } },
  fx: [
    { t: .75, type: 'ring', col: '#ffffff', r: 3.6, from: .5, dur: .35, p: [0, .06, 4.6] },
    { t: .75, type: 'cracks', col: '#c9b48a', n: 8, r: 2.6, dur: 2, p: [0, 0, 4.6] },
    { t: .75, type: 'dust', n: 18, r: 2.6, dur: .6, p: [0, .2, 4.6] },
    { t: .75, type: 'shake', amp: 1.2, dur: .3 },
  ],
  sons: [[.6, 'coup:souffle_long', -10], [.75, 'meme:bonk', 0], [.77, 'coup:chute', -6]],
  cam: [{ t: 0, d: 17, az: 1.1, h: 4.8, lh: 3.6, lf: 2.2, fov: 44 }, { t: 2.8, d: 17, az: 1.15, h: 5, lh: 2.6, lf: 2.8, fov: 44 }],
};
