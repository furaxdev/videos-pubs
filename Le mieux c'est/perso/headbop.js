// Headbop complet : la tête pique sur le temps, et le reste du corps suit — épaules, bras, bassin, genoux.
//   place(P, { ..., pose: bopPose(b, k) });  bop(P, b, k);        (P.y0 = P.head.position.y de départ)
// b = position en temps (beats), k = intensité 0→1, fig = figure de bras imposée (sinon elle change toute seule).
import { clamp, sm } from './studio.js';

export const hoche = b => { const p = ((b % 1) + 1) % 1; return p < .16 ? sm(p / .16) : 1 - sm((p - .16) / .62); };
export const cote = b => Math.floor(b) % 2 ? 1 : -1;            // une fois à gauche, une fois à droite
export const osc = b => Math.sin(Math.PI * b);                   // balancement sur deux temps
export const coup = b => Math.pow(1 - (((b % 1) + 1) % 1), 2.2); // le kick

// Les figures de bras, changées toutes les deux mesures :
// 0 bras bas qui balancent · 1 un bras levé en alternance · 2 les deux bras en l'air · 3 coudes serrés qui pompent · 4 le bras qui pointe devant
export const FIGS = [0, 1, 0, 2, 1, 3, 0, 4, 1, 2, 3, 1];
export function bopPose(b, k = 1, fig = -1, extra = {}) {
  const h = hoche(b) * k, g = osc(b) * k, c = cote(b), f = fig < 0 ? FIGS[Math.floor(b / 2) % FIGS.length] : fig, up = c > 0;
  let arx, alx, arz, alz;
  if (f === 1) { arx = (up ? -2.45 : -.55) * k - .18 * h; alx = (up ? -.55 : -2.45) * k - .18 * h; arz = (up ? .32 : .26) * k; alz = (up ? -.26 : -.32) * k; }
  else if (f === 2) { arx = -2.55 * k - .25 * h; alx = -2.55 * k - .25 * h; arz = .42 * k + .16 * g; alz = -.42 * k + .16 * g; }
  else if (f === 3) { arx = -1.45 * k - .6 * h; alx = -1.45 * k - .6 * h; arz = .9 * k; alz = -.9 * k; }
  else if (f === 4) { arx = (up ? -1.62 : -.5) * k; alx = (up ? -.5 : -1.62) * k; arz = .2 * k + .3 * g; alz = -.2 * k + .3 * g; }
  else { arx = -.5 * k - .4 * h; alx = -.5 * k - .4 * h; arz = .3 * k + .24 * g; alz = -.3 * k + .24 * g; }
  return Object.assign({ arx, alx, arz, alz, ll: -.2 * k - .15 * g, lr: -.2 * k + .15 * g }, extra);
}
// à appeler APRÈS place() : la tête pique, les épaules et le buste suivent
export function bop(P, b, k = 1, amp = 1) {
  const h = hoche(b) * k * amp, g = osc(b) * k, c = cote(b);
  P.head.rotation.x += .58 * h; P.head.rotation.z += .3 * c * h; P.head.position.set(.05 * c * h, (P.y0 || P.head.position.y) - .075 * h, .14 * h);
  P.spin.rotation.z += .11 * g; P.spin.rotation.x += .11 * h; P.spin.rotation.y += .16 * g;
  P.g.position.y -= .06 * k * h;
}
// même mouvement pour un objet quelconque (un panneau, une statue, un feu rouge…)
export const bopObj = (o, b, k = 1, s = 1) => { const h = hoche(b) * k; o.rotation.set(.5 * h, o.rotation.y, .28 * cote(b) * h * s); };
