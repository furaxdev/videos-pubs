// 7. Critical Mass — explosions, rouge/orange.
import { clip } from '../anim.js';
const R2 = '#ff2e1e', O = '#ff9a1e', J = '#ffc12a', F = '#5a3a2a';

export const HERO = {
  id: 'critical-mass', nom: 'Critical Mass', sous: 'Explosions', col: R2, col2: O,
  skin: { skin: '#e8c0a0', shirt: '#2a2a2e', shirtDark: '#1b1b1e', pants: '#3a2420', shoe: '#ff2e1e', sole: '#8a1a10', hair: '#ff9a1e' },
  stance: clip({
    id: 'cm-stance', nom: 'Stance — Critical Mass', windup: 0, duree: 1.6, boucle: true, note: 'lourd, poings fermés, braises qui montent',
    keys: [
      { t: 0, Root: [6, 16, 0], N: [2, -14, 0], RS: [-22, -20, 32], LS: [-26, 22, -34], RH: [-10, 0, 7], LH: [8, 0, -7] },
      { t: .4, Root: [8, 16, 1], P: [0, .1, 0], RS: [-28, -20, 30], LS: [-20, 22, -36], e: 'ease' },
      { t: .8, Root: [6, 16, 0], P: [0, 0, 0], RS: [-22, -20, 32], LS: [-26, 22, -34], e: 'ease' },
      { t: 1.2, Root: [7, 16, -1], P: [0, .08, 0], RS: [-19, -20, 34], LS: [-29, 22, -32], e: 'ease' },
      { t: 1.6, Root: [6, 16, 0], P: [0, 0, 0], RS: [-22, -20, 32], LS: [-26, 22, -34], e: 'ease' },
    ],
    fx: [{ t: 0, type: 'aura', col: O, n: 14, r: 1.6, h: 5, dur: 1.6, p: [0, .2, 0] }],
  }),
  clips: [
    clip({
      id: 'cm-1', nom: 'Detonate', windup: .28, duree: .75, note: 'explosion devant soi, champignon de fumée',
      keys: [
        { t: 0, Root: [6, 16, 0], RS: [-22, -20, 32], LS: [-26, 22, -34] },
        { t: .28, Root: [-10, 34, -8], P: [0, .1, -.4], N: [-10, 24, 0], RS: [-86, -62, 54], LS: [-50, 44, -40], e: 'inq' },
        { t: .4, Root: [14, -20, 8], P: [0, 0, .9], N: [8, -14, 0], RS: [-110, 10, 6], LS: [-28, 36, -28], e: 'outq' },
        { t: .56, Root: [8, -8, 3], P: [0, 0, .8], RS: [-70, -6, 20], LS: [-24, 30, -32], e: 'out' },
        { t: .75, Root: [6, 16, 0], P: [0, 0, .7], N: [2, -14, 0], RS: [-22, -20, 32], LS: [-26, 22, -34], e: 'ease' },
      ],
      fx: [
        { t: .4, type: 'flash', col: J, a: .3, dur: .16 },
        { t: .4, type: 'sphere', col: O, r: 9, from: 1, dur: .4, op: .5, p: [0, 3.6, 6] },
        { t: .4, type: 'sphere', col: R2, r: 6, from: .6, dur: .3, op: .55, p: [0, 3.6, 6] },
        { t: .4, type: 'ring', col: J, r: 10, from: 1, dur: .45, p: [0, .06, 6] },
        { t: .4, type: 'sparks', col: J, n: 26, r: 8, dur: .5, p: [0, 3, 6] },
        { t: .44, type: 'dust', n: 26, r: 5, dur: 1.0, col: F, p: [0, 1.4, 6] },
        { t: .58, type: 'dust', n: 20, r: 3.4, dur: 1.0, col: F, p: [0, 5.4, 6] },
        { t: .4, type: 'shake', amp: 1.3, dur: .35 },
      ],
      suite: .5,
    }),
    clip({
      id: 'cm-2', nom: 'Cluster Bomb', windup: .3, duree: .7, note: 'bombe en cloche qui éclate en petites bombes',
      keys: [
        { t: 0, Root: [6, 16, 0], RS: [-22, -20, 32], LS: [-26, 22, -34] },
        { t: .3, Root: [-8, 28, -6], P: [0, .08, -.3], N: [-10, 20, 0], RS: [-158, -42, 34], LS: [-46, 40, -36], e: 'inq' },
        { t: .42, Root: [10, -12, 6], P: [0, 0, .6], N: [6, -8, 0], RS: [-96, 4, 14], LS: [-24, 32, -30], e: 'outq' },
        { t: .56, Root: [6, -4, 2], P: [0, 0, .5], RS: [-56, -10, 24], LS: [-24, 26, -32], e: 'out' },
        { t: .7, Root: [6, 16, 0], P: [0, 0, .4], N: [2, -14, 0], RS: [-22, -20, 32], LS: [-26, 22, -34], e: 'ease' },
      ],
      fx: [
        { t: .42, type: 'orb', col: R2, col2: O, r: .9, dur: .6, p: [1, 6, 1.4], vers: [0, 2.6, 12] },
        { t: 1.02, type: 'sphere', col: O, r: 6, from: .8, dur: .3, op: .5, p: [0, 2.6, 12] },
        { t: 1.02, type: 'shake', amp: .7, dur: .25 },
      ].concat([[-5, 9], [5, 10], [-3, 15], [4, 16], [0, 19]].map(([x, z], i) => ({ t: 1.06, type: 'orb', col: O, col2: J, r: .5, dur: .34, p: [0, 2.6, 12], vers: [x, .6, z] })))
        .concat([[-5, 9], [5, 10], [-3, 15], [4, 16], [0, 19]].flatMap(([x, z], i) => [
          { t: 1.42 + i * .07, type: 'sphere', col: O, r: 5, from: .5, dur: .3, op: .5, p: [x, 1.6, z] },
          { t: 1.42 + i * .07, type: 'ring', col: J, r: 5.5, from: .6, dur: .35, p: [x, .06, z] },
          { t: 1.42 + i * .07, type: 'sparks', col: J, n: 12, r: 4, dur: .32, p: [x, 1.4, z] },
          { t: 1.42 + i * .07, type: 'dust', n: 10, r: 3, dur: .6, col: F, p: [x, .4, z] },
          { t: 1.42 + i * .07, type: 'shake', amp: .5, dur: .18 },
        ])),
      suite: 1.5,
    }),
    clip({
      id: 'cm-3', nom: 'Chain Reaction', windup: .35, duree: 1.3, note: '3 explosions qui s’agrandissent',
      keys: [
        { t: 0, Root: [6, 16, 0], RS: [-22, -20, 32], LS: [-26, 22, -34] },
        { t: .35, Root: [-12, 24, 0], P: [0, .1, -.4], N: [-12, 16, 0], RS: [-130, -50, 44], LS: [-130, 50, -44], e: 'inq' },
        { t: .5, Root: [16, -8, 0], P: [0, 0, .8], N: [10, -4, 0], RS: [-80, -8, 20], LS: [-80, 8, -20], e: 'outq' },
        { t: .78, Root: [12, -6, 0], P: [0, 0, .8], RS: [-86, -6, 18], LS: [-86, 6, -18], e: 'ease' },
        { t: 1.06, Root: [16, -8, 0], P: [0, 0, .9], RS: [-78, -10, 22], LS: [-78, 10, -22], e: 'ease' },
        { t: 1.3, Root: [6, 16, 0], P: [0, 0, .8], N: [2, -14, 0], RS: [-22, -20, 32], LS: [-26, 22, -34], e: 'ease' },
      ],
      fx: [0, 1, 2].flatMap(i => {
        const t = .5 + i * .28, z = 6 + i * 5.5, r = 7 + i * 3.5;
        return [
          { t, type: 'flash', col: J, a: .16 + i * .06, dur: .14 },
          { t, type: 'sphere', col: O, r, from: 1, dur: .4, op: .5, p: [0, 2.8, z] },
          { t, type: 'ring', col: J, r: r + 1, from: 1, dur: .45, p: [0, .06, z] },
          { t, type: 'sparks', col: J, n: 16 + i * 6, r: r * .8, dur: .45, p: [0, 2.4, z] },
          { t: t + .04, type: 'dust', n: 14 + i * 6, r: r * .6, dur: .9, col: F, p: [0, 1, z] },
          { t, type: 'shake', amp: .8 + i * .4, dur: .3 },
        ];
      }),
      suite: .5,
    }),
    clip({
      id: 'cm-4', nom: 'Mass Driver', windup: .22, duree: .9, note: 'charge explosive, flammes derrière lui',
      keys: [
        { t: 0, Root: [6, 16, 0], RS: [-22, -20, 32], LS: [-26, 22, -34] },
        { t: .22, Root: [-14, 22, 0], P: [0, 0, -.8], N: [-8, 16, 0], RS: [18, -36, 30], LS: [20, 36, -30], RH: [28, 0, 8], LH: [-20, 0, -8], e: 'inq' },
        { t: .42, Root: [32, -14, -6], P: [0, .2, 6.0], N: [-18, -8, 0], RS: [36, -28, 48], LS: [40, 28, -48], RH: [-52, 0, 10], LH: [36, 0, -10], e: 'outq' },
        { t: .62, Root: [20, -8, -2], P: [0, 0, 8.6], RS: [8, -24, 42], LS: [12, 24, -42], e: 'out' },
        { t: .9, Root: [6, 16, 0], P: [0, 0, 8.8], N: [2, -14, 0], RS: [-22, -20, 32], LS: [-26, 22, -34], RH: [-10, 0, 7], LH: [8, 0, -7], e: 'ease' },
      ],
      fx: [
        { t: .22, type: 'dust', n: 20, r: 3, dur: .6, col: F, p: [0, .1, -.8] },
        { t: .24, type: 'ghosts', n: 6, dur: .32, col: R2 },
        { t: .26, type: 'aura', col: O, n: 26, r: 1.8, h: 4, dur: .5, p: [0, .6, -1.4] },
        { t: .42, type: 'ring', col: O, r: 8, from: 1, dur: .35, plat: false, p: [0, 3.6, 2.4] },
        { t: .42, type: 'sphere', col: R2, r: 5, from: .6, dur: .3, op: .45, p: [0, 3.6, 2.4] },
        { t: .42, type: 'sparks', col: J, n: 22, r: 5, dur: .4, p: [0, 3.4, 2.4] },
        { t: .42, type: 'dust', n: 24, r: 6, dur: .9, col: F, p: [0, .1, .6] },
        { t: .42, type: 'shake', amp: 1.2, dur: .35 },
      ],
    }),
  ],
  ult: clip({
    id: 'cm-ult', nom: 'ULT — Supercritical', windup: 1.6, duree: 2.4, note: 'compte à rebours lumineux, explosion de 46 studs, finisher',
    cine: { lent: [[1.46, 1.76, 3]], sombre: [0.15, 2.90], orbite: [
      { t: 0, d: 23.2, az: .55, h: 5.2, lh: 3.2, fov: 50 }, { t: 0.72, d: 19.6, az: 1.15, h: 4.4, lh: 3.2, fov: 48 },
      { t: 1.42, d: 15.9, az: 1.75, h: 3.6, lh: 3.4, fov: 45 }, { t: 1.60, d: 18.8, az: 1.9, h: 3.8, lh: 3.2, fov: 52 },
      { t: 1.98, d: 34.8, az: 2.5, h: 7, lh: 2.8, fov: 58 }, { t: 2.80, d: 43.5, az: 3.1, h: 11, lh: 2, fov: 56 }] },
    keys: [
      { t: 0, Root: [6, 16, 0], RS: [-22, -20, 32], LS: [-26, 22, -34] },
      { t: .5, Root: [16, 0, 0], P: [0, -.3, 0], N: [-14, 0, 0], RS: [-40, -56, 58], LS: [-40, 56, -58], RH: [-26, 0, 12], LH: [-26, 0, -12], e: 'ease' },
      { t: 1.0, Root: [20, 0, 0], P: [0, -.45, 0], N: [-20, 0, 0], RS: [-50, -62, 62], LS: [-50, 62, -62], e: 'ease' },
      { t: 1.35, Root: [18, 0, 0], P: [0, -.4, 0], N: [-24, 0, 0], RS: [-46, -64, 64], LS: [-46, 64, -64], e: 'ease' },
      { t: 1.6, Root: [-26, 0, 0], P: [0, 1.0, 0], N: [-48, 0, 0], RS: [-174, -22, 26], LS: [-174, 22, -26], RH: [-14, 0, 10], LH: [-14, 0, -10], e: 'outq' },
      { t: 1.9, Root: [-14, 0, 0], P: [0, .5, 0], N: [-34, 0, 0], RS: [-140, -34, 40], LS: [-140, 34, -40], e: 'out' },
      { t: 2.2, Root: [8, 16, 0], P: [0, 0, 0], N: [2, -14, 0], RS: [-26, -22, 32], LS: [-30, 24, -34], e: 'ease' },
      { t: 2.4, Root: [6, 16, 0], e: 'ease' },
    ],
    fx: [
      { t: 0.10, type: 'decal', col: R2, r: 9, dur: 1.70, op: .5, sym: 'rune', p: [0, 0, 0], spin: .5 },
      { t: 0.20, type: 'rubans', col: O, n: 10, r: 5, h: 5.5, dur: 1.60, p: [0, .4, 0] },
      { t: 1.60, type: 'dalles', n: 22, r: 7, w: 2.8, dur: 1.80, p: [0, 0, 0] },
      { t: 1.64, type: 'dust', n: 30, r: 13, dur: 2.00, col: '#b9b2a2', p: [0, .2, 0] },
      { t: .1, type: 'aura', col: O, n: 40, r: 2.4, h: 8, dur: 1.5, p: [0, .2, 0] },
      { t: .1, type: 'decal', col: R2, r: 9, dur: 1.5, op: .3, p: [0, 0, 0], spin: .9 },
      { t: .1, type: 'shake', amp: .45, dur: 1.5 },
      { t: .4, type: 'ring', col: J, r: 6, from: 6, dur: .4, p: [0, .06, 0], fade: .5 },
      { t: .8, type: 'ring', col: O, r: 8, from: 8, dur: .4, p: [0, .06, 0], fade: .5 },
      { t: 1.2, type: 'ring', col: R2, r: 10, from: 10, dur: .35, p: [0, .06, 0], fade: .5 },
      { t: .4, type: 'flash', col: J, a: .14, dur: .14 },
      { t: .8, type: 'flash', col: O, a: .18, dur: .14 },
      { t: 1.2, type: 'flash', col: R2, a: .24, dur: .14 },
      { t: 1.45, type: 'sphere', col: R2, r: 6, from: .5, dur: .2, op: .45, p: [0, 3.4, 0] },
      { t: 1.6, type: 'flash', col: '#ffffff', a: .95, dur: .36 },
      { t: 1.6, type: 'sphere', col: J, r: 28, from: 2, dur: .55, op: .6, p: [0, 3.6, 0] },
      { t: 1.62, type: 'sphere', col: O, r: 46, from: 3, dur: .8, op: .5, p: [0, 3.6, 0] },
      { t: 1.6, type: 'ring', col: J, r: 46, from: 2, dur: .9, p: [0, .06, 0] },
      { t: 1.68, type: 'ring', col: R2, r: 36, from: 1, dur: .8, p: [0, .06, 0] },
      { t: 1.6, type: 'cracks', col: '#7a1a08', n: 26, r: 19, dur: 1.2, p: [0, 0, 0] },
      { t: 1.6, type: 'sparks', col: J, n: 44, r: 18, dur: .8, p: [0, 3, 0] },
      { t: 1.64, type: 'dust', n: 44, r: 16, dur: 1.4, col: F, p: [0, .8, 0] },
      { t: 1.9, type: 'dust', n: 30, r: 7, dur: 1.2, col: F, p: [0, 7, 0] },
      { t: 1.6, type: 'shake', amp: 2.8, dur: .9 },
    ],
  }),
};
