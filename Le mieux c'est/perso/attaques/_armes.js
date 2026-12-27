// Outils communs aux attaques au pistolet : visée, traçantes, impacts.
import { g } from './_base.js';
export const VISE = { Root: [0, -10, 0], N: [0, 10, 0], RS: [-90, 0, -8], LS: [-30, 24, -28] };          // bras droit tendu vers la cible
export const VISE2 = { Root: [0, 0, 0], N: [0, 0, 0], RS: [-90, 0, -8], LS: [-90, 0, 8] };               // deux bras tendus
export const MZ = [1.1, 4.05, 2.9], MZL = [-1.1, 4.05, 2.9];                                             // bout du canon (studs, repère attaquant)
export const vise = (t, o = {}) => g(t, Object.assign({}, VISE, o));
export const recul = (t, o = {}) => [vise(t, Object.assign({ e: 'snap' }, o)), vise(t + .05, Object.assign({ RS: [-108, 0, -8], N: [-6, 10, 0], e: 'outq' }, o)), vise(t + .2, o)];
// traçante + éclair de bouche + impact
export function tir(t, dist, { mz = MZ, col = '#ffe9a0', w = .14, dev = [0, 0], touche = true, impact = [0, 3.6] } = {}) {
  const len = dist - mz[2], ry = Math.PI / 2 + Math.atan2(-(dev[0] - mz[0]) * 0 + -dev[0], len);
  const fx = [
    { t, type: 'flash', col: '#fff3c0', a: .12, dur: .05 },
    { t, type: 'sparks', col: '#ffd26a', n: 6, r: .8, dur: .12, p: mz },
    { t, type: 'beam', col, len: len + (touche ? 0 : 14), w, dur: .09, p: [mz[0], mz[1] + dev[1] * .3, mz[2]], ry },
  ];
  if (touche) fx.push({ t: t + .02, type: 'sparks', col: '#ffffff', n: 8, r: 1.4, dur: .2, p: [impact[0], impact[1], dist] });
  return fx;
}
