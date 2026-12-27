// 56. Tong de la daronne — la tong part en tournoyant et atterrit pile sur la tête. Aucune esquive possible.
import { g, d, ko } from './_base.js';
import { objet, fabTong } from './_props.js';
export default {
  id: 'tong', num: 56, nom: 'Tong de la daronne', src: 'Mème', duree: 2.8, dist: 9,
  att: { keys: [g(0), g(.35, { Root: [-10, 30, 0], N: [0, -20, 0], RS: [-170, -20, 40], e: 'out' }), g(.65, { Root: [-12, 34, 0], RS: [-180, -20, 40] }), g(.8, { Root: [14, -20, 0], P: [0, 0, .4], RS: [-70, 0, 0], e: 'outq' }), g(2.8, { P: [0, 0, .4], Root: [0, 0, 0], RS: [-20, 0, 30], LS: [-20, 0, -30] })] },
  cib: { keys: [d(0), d(.8, { RS: [-60, -20, 50], LS: [-60, 20, -50] }), ...ko(1.25, { recul: 3, haut: 1.2, vol: .6 })] },
  visage: u => u > .3 ? 'angry' : 'neutral',
  visageC: u => u > 1.6 ? 'dead' : u > 1.25 ? 'pain' : u > .8 ? 'scared' : 'neutral',
  maj(u, ctx) {
    const T = objet(ctx, 'tong', fabTong), { S, local } = ctx; T.g.visible = u < 2.2; let p, sp = 0;
    if (u < .8) p = [1.2, 7.4, -.6]; else if (u < 1.25) { const k = (u - .8) / .45; p = [1.2 - 1.2 * k, 7.4 - 2.8 * k + 2.4 * Math.sin(Math.PI * k), -.6 + 9.6 * k]; sp = u * 26; }
    else { const k = Math.min(1, (u - 1.25) / .5); p = [0, 5 - 4.7 * k + 1.5 * Math.sin(Math.PI * k), 9 + 1.5 * k]; sp = 1.25 * 26 + k * 8; }
    const w = local(p, { x: 0, y: 0, z: 0 }); T.g.position.set(w[0] * S, w[1] * S, w[2] * S); T.g.rotation.set(sp, sp * .3, 0); T.g.scale.setScalar(2.2);
  },
  fx: [{ t: 1.25, type: 'sparks', col: '#ffffff', n: 14, r: 2, dur: .3, p: [0, 5, 9] }, { t: 1.25, type: 'shake', amp: .8, dur: .25 }, { t: 1.8, type: 'dust', n: 12, r: 2.2, dur: .5, p: [0, .2, 12] }],
  sons: [[.8, 'coup:souffle', -8], [.95, 'coup:souffle', -14], [1.1, 'coup:souffle', -14], [1.25, 'coup:claque', 0], [1.27, 'coup:poing', -8], [1.85, 'coup:chute', -8], [1.95, 'meme:fahhh', -5]],
  cam: [{ t: 0, d: 26, az: 1.2, h: 5, lh: 4, lf: 4.5, fov: 46 }, { t: 2.7, d: 25, az: 1.25, h: 5, lh: 2.6, lf: 6, fov: 46 }],
};
