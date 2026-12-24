// 19. ORA ORA ORA (JoJo) — le Stand violet apparaît derrière lui et envoie une rafale de poings. Vrai son « ORA ORA ORA ».
import { g, d, ko } from './_base.js';
import { stand } from './_props.js';
export default {
  id: 'ora-ora', num: 19, nom: 'ORA ORA ORA', src: 'JoJo', duree: 3.8, dist: 5,
  att: { keys: [
    g(0),
    g(.3, { Root: [-4, 20, 0], N: [0, -16, 0], RS: [-92, 0, 0], LS: [-10, 0, -10], RH: [-4, 0, 4], LH: [4, 0, -4], e: 'out' }),
    g(3.4, { Root: [-4, 20, 0], N: [0, -16, 0], RS: [-92, 0, 0], LS: [-10, 0, -10], RH: [-4, 0, 4], LH: [4, 0, -4] }),
    g(3.8),
  ] },
  cib: { keys: [d(0), d(.8, { RS: [-40, -20, 40], LS: [-40, 20, -40] }), d(2.65, { RS: [-40, -20, 40], LS: [-40, 20, -40] }), ...ko(2.72, { recul: 12, haut: 3, vol: .75 })] },
  visage: u => u > .25 && u < 3.5 ? 'cool' : 'neutral',
  visageC: u => u > 3.5 ? 'dead' : u > 1.0 ? 'pain' : u > .8 ? 'scared' : 'neutral',
  maj(u, ctx) {
    const H = stand(ctx), { applique, S, C } = ctx, vis = u > .55 && u < 3.3; H.g.visible = vis;
    if (vis) {
      const sortie = Math.min(1, (u - .55) / .3), rafale = u > 1.0 && u < 2.62, fin = u >= 2.62 && u < 2.9, ph = Math.floor(u / .055) % 2;
      const x = rafale || fin ? 2.2 : .3 - .8 * (1 - sortie), y = .8;
      const pose = rafale ? { Root: [14, 0, 0], P: [0, 0, 0], N: [0, 0, 0], RS: ph ? [-95, 0, 4] : [-40, -20, 30], LS: ph ? [-40, 20, -30] : [-95, 0, -4], RH: [-10, 0, 6], LH: [8, 0, -6] }
        : fin ? { Root: [20, -20, 0], P: [0, 0, 0], N: [0, 0, 0], RS: [-95, 0, 0], LS: [-20, 30, -30], RH: [-20, 0, 6], LH: [14, 0, -6] }
        : { Root: [0, 0, 0], P: [0, 0, 0], N: [0, 0, 0], RS: [-40, -20, 30], LS: [-40, 20, -30], RH: [0, 0, 4], LH: [0, 0, -4] };
      applique(H, pose, { x: x * S, y: y * S, z: -.4 * S, ry: Math.PI / 2 }); H.setFace(rafale ? 'furious' : 'angry', rafale ? 1 : 0);
    }
    if (u > 1.0 && u < 2.65) { const k = Math.sin(u * 120) * .07; C.spin.rotation.z += k; C.spin.rotation.x -= Math.abs(k) * 2; C.head.rotation.x -= Math.abs(k) * 4; }
  },
  fx: [
    { t: .55, type: 'aura', col: '#b38cff', n: 18, r: 1.8, h: 6, dur: 2.8, p: [-.4, .2, .3] },
    ...Array.from({ length: 13 }, (_, i) => ({ t: 1.05 + i * .12, type: 'sparks', col: '#ffffff', n: 7, r: 1.8, dur: .18, p: [(i % 3 - 1) * .6, 3 + (i % 2) * .8, 4.8] })),
    { t: 1.0, type: 'shake', amp: .5, dur: 1.65 },
    { t: 2.72, type: 'ring', col: '#b38cff', r: 6, from: .6, dur: .3, plat: false, ry: Math.PI / 2, p: [0, 3.6, 5] },
    { t: 2.72, type: 'sparks', col: '#ffffff', n: 22, r: 4, dur: .4, p: [0, 3.6, 5] },
    { t: 2.72, type: 'shake', amp: 1.5, dur: .35 },
    { t: 3.45, type: 'dust', n: 14, r: 2.6, dur: .6, p: [0, .2, 17] },
  ],
  sons: [[.55, 'magic', -12], [1.0, 'meme:ora', -2], ...Array.from({ length: 13 }, (_, i) => [1.05 + i * .12, i % 2 ? 'kick' : 'hit', -16]), [2.72, 'boom', -3], [2.74, 'slam', -6], [3.47, 'thud', -8]],
  cam: [{ t: 0, d: 18, az: .75, h: 4.6, lh: 3.6, fov: 44 }, { t: .9, d: 16, az: .85, h: 4.6, lh: 3.8, lf: 2.5, fov: 42 }, { t: 2.6, d: 17, az: 1.0, h: 4.6, lf: 3, lh: 3.6, fov: 42 }, { t: 2.72, d: 22, az: 1.1, h: 5.5, lf: 7, lh: 3, fov: 50 }, { t: 3.6, d: 24, az: 1.15, h: 5.5, lf: 9, lh: 2.6, fov: 50 }],
};
