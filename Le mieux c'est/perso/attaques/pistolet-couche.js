// 65. Pistolet couché (façon gangster) — il tire avec le pistolet à l'horizontale… rate tout, n'a plus de balles, et finit par lancer le pistolet. FAHHH.
import { g, d, ko } from './_base.js';
import { tenir, objet } from './_props.js';
import { makePistolet } from '../pistolet.js';
import { vise, tir } from './_armes.js';
const D = 8, T = [.6, .9, 1.2, 1.5];
const V = { RS: [-90, 0, -8], Root: [0, -14, 0], N: [0, 14, -10] };
export default {
  id: 'pistolet-couche', num: 65, nom: 'Pistolet couché', src: 'Mème « gangster »', duree: 3.4, dist: D,
  att: { keys: [g(0, { RS: [-20, 0, 20] }), vise(.4, Object.assign({ e: 'out' }, V)), ...T.map(t => vise(t, Object.assign({ e: 'snap' }, V, { RS: [-98, 0, -8] }))), vise(1.7, V), vise(2.1, V),
    vise(2.3, { RS: [-170, -20, 20], Root: [-10, 20, 0], e: 'out' }), vise(2.42, { RS: [-70, 0, 0], Root: [14, -20, 0], P: [0, 0, .4], e: 'outq' }), g(3.4, { P: [0, 0, .4], RS: [-20, 0, 30] })] },
  cib: { keys: [d(0), d(.5, { RS: [-40, -20, 40], LS: [-40, 20, -40] }), d(1.0, { RS: [-20, 0, 20], LS: [-20, 0, -20], N: [0, 20, 0] }), d(1.6, { RS: [-20, 0, 20], LS: [-120, 0, -20], N: [0, -10, 0] }), d(2.66), ...ko(2.68, { recul: 2, haut: .8, vol: .55 })] },
  visage: u => u > 2.0 && u < 2.3 ? 'confused' : u > .3 ? 'cool' : 'neutral',
  visageC: u => u > 2.68 ? 'dead' : u > 1.6 ? 'laugh' : u > .9 ? 'confused' : u > .5 ? 'scared' : 'neutral',
  maj(u, ctx) {
    const h = tenir(ctx.A, () => makePistolet(), 'pist-couche'); h.visible = u < 2.42; h.children[0].rotation.z = -Math.PI / 2;
    const O = objet(ctx, 'pist-vol', () => { const W = makePistolet(); return W.g; }), { S, local } = ctx; O.g.visible = u >= 2.42 && u < 3.3;
    if (O.g.visible) { const k = Math.min(1, (u - 2.42) / .26), k2 = Math.max(0, (u - 2.68) / .6); const p = u < 2.68 ? [1.2 - 1.2 * k, 5.4 - .4 * k, 2 + 6 * k] : [0, 5 - 4.7 * Math.min(1, k2) + 1.6 * Math.sin(Math.PI * Math.min(1, k2)), 8 - 2 * Math.min(1, k2)];
      const w = local(p, { x: 0, y: 0, z: 0 }); O.g.position.set(w[0] * S, w[1] * S, w[2] * S); O.g.rotation.set(u * 20, u * 6, 0); }
  },
  fx: [...T.flatMap((t, i) => tir(t, D, { dev: [[-1.5, 1.8, -2.2, 2.6][i], [1, -.6, 1.4, 2][i]], touche: false })), { t: 2.68, type: 'sparks', col: '#ffffff', n: 12, r: 1.8, dur: .3, p: [0, 4.8, 8] }, { t: 2.68, type: 'shake', amp: .7, dur: .25 }],
  sons: [...T.map(t => [t, 'coup:tir', -3]), [1.85, 'coup:clic', -4], [2.05, 'coup:clic', -4], [2.42, 'coup:souffle', -8], [2.68, 'coup:poing', -2], [2.72, 'meme:fahhh', -4], [3.2, 'coup:chute', -10]],
  cam: [{ t: 0, d: 21, az: 1.05, h: 4.6, lh: 4, lf: 2, fov: 42 }, { t: .6, d: 26, az: 1.15, h: 4.8, lh: 3.6, lf: 4, fov: 48 }, { t: 3.3, d: 26, az: 1.2, h: 5, lh: 2.6, lf: 5, fov: 48 }],
};
