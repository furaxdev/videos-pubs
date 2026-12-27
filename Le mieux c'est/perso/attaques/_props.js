// Accessoires créés à la demande par les attaques (épée, Stand…). Toujours remis invisibles en fin d'attaque.
import * as THREE from 'three';
import { makeHero } from '../hero.js';
const S = .4;
const M = (c, o = {}) => new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: .35, metalness: .4 }, o));
// Épée dans la main droite : la lame prolonge le bras (bras tendu → lame tendue).
export function epee(P, { lame = '#cfd6de', garde = '#c8a24a', long = 4.2, nom = 'epee' } = {}) {
  const k = '__' + nom; if (P[k]) return P[k];
  const g = new THREE.Group(); g.position.set(0, -.8, 0); P.armR.add(g);
  const add = (geo, mat, y) => { const o = new THREE.Mesh(geo, mat); o.position.y = y; o.castShadow = true; g.add(o); return o; };
  add(new THREE.BoxGeometry(.24 * S, .9 * S, .24 * S), M('#24242a', { metalness: .1, roughness: .7 }), .05);
  add(new THREE.BoxGeometry(.85 * S, .16 * S, .34 * S), M(garde, { metalness: .7, roughness: .3 }), -.18 * S);
  add(new THREE.BoxGeometry(.3 * S, long * S, .07 * S), M(lame, { metalness: .8, roughness: .2 }), -.3 * S - long * S / 2);
  g.visible = false; P[k] = g; return g;
}
// Le Stand (JoJo) : un perso violet un peu plus grand, créé une fois.
export function stand(ctx) {
  if (ctx.__stand) return ctx.__stand;
  const h = makeHero({ skin: '#9a72ff', shirt: '#6b3fd0', shirtDark: '#4e2aa0', pants: '#4e2aa0', shoe: '#ffd21f', sole: '#ffd21f', hair: '#2a1a50' });
  h.g.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.transparent = true; o.material.opacity = .82; o.material.emissive = new THREE.Color('#3a1a8a'); o.material.emissiveIntensity = .35; } });
  h.g.scale.setScalar(1.22); h.g.visible = false; ctx.sc.add(h.g); ctx.__stand = h; return h;
}
// Ballon (volley) : sphère blanche à coutures bleues/jaunes, posée dans la scène (coordonnées monde en studs via ctx.local).
export function ballon(ctx) {
  if (ctx.__ballon) return ctx.__ballon;
  const g = new THREE.Group(), r = .55 * S;
  const b = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), M('#f4f2ea', { metalness: 0, roughness: .6 })); b.castShadow = true; g.add(b);
  for (const [c, rx] of [['#2f5bff', 0], ['#ffc21a', Math.PI / 2]]) { const t = new THREE.Mesh(new THREE.TorusGeometry(r * 1.005, r * .07, 6, 32), M(c, { metalness: 0, roughness: .6 })); t.rotation.x = rx; g.add(t); }
  g.visible = false; ctx.sc.add(g); ctx.__ballon = { g }; return ctx.__ballon;
}
// Trou noir dans le sol (Sparta kick) : disque sombre + bord en terre.
export function trou(ctx, r = 3.2) {
  if (ctx.__trou) return ctx.__trou;
  const g = new THREE.Group();
  const bord = new THREE.Mesh(new THREE.CircleGeometry(r * 1.12 * S, 40), new THREE.MeshStandardMaterial({ color: '#7a5a3a', roughness: 1 }));
  const fond = new THREE.Mesh(new THREE.CircleGeometry(r * S, 40), new THREE.MeshBasicMaterial({ color: '#0b0806' }));
  bord.rotation.x = fond.rotation.x = -Math.PI / 2; bord.position.y = .004; fond.position.y = .008; g.add(bord, fond);
  g.visible = false; ctx.sc.add(g); ctx.__trou = { g }; return ctx.__trou;
}

// ---------- objets tenus en main (pistolets, batte, poêle, chaise…) ----------
// tenir(P, W, nom, cote) : accroche l'objet W ({ g, pts.grip }) à la main du perso. Repère de l'objet : +z = dans le prolongement du bras, +y = devant quand le bras pend.
export function tenir(P, W, nom, cote = 'R') {
  const k = '__' + nom; if (P[k]) return P[k]; if (typeof W === 'function') W = W();
  const h = new THREE.Group(); h.position.set(0, -.68, 0); h.rotation.x = Math.PI / 2; (cote === 'R' ? P.armR : P.armL).add(h);
  const sc = W.g.scale.x; if (W.pts && W.pts.grip) W.g.position.copy(W.pts.grip).multiplyScalar(-sc);
  h.add(W.g); h.visible = false; h.W = W; P[k] = h; return h;
}
const bois = c => M(c, { metalness: 0, roughness: .7 });
export function makeBatte() {          // batte de baseball (BONK)
  const g = new THREE.Group();
  const m = new THREE.Mesh(new THREE.CylinderGeometry(.045, .022, .9, 16), bois('#c9935a')); m.rotation.x = Math.PI / 2; m.position.z = .4; m.castShadow = true; g.add(m);
  const t = new THREE.Mesh(new THREE.CylinderGeometry(.026, .026, .14, 12), M('#222', { metalness: 0, roughness: .8 })); t.rotation.x = Math.PI / 2; t.position.z = -.02; g.add(t);
  return { g, pts: { grip: new THREE.Vector3(0, 0, 0) } };
}
export function makePoele() {          // poêle : manche + plat
  const g = new THREE.Group(), noir = M('#2a2b2f', { metalness: .5, roughness: .4 });
  const man = new THREE.Mesh(new THREE.BoxGeometry(.035, .025, .3), M('#3a2a1e', { metalness: 0, roughness: .7 })); man.position.z = .1; g.add(man);
  const plat = new THREE.Mesh(new THREE.CylinderGeometry(.17, .15, .04, 28), noir); plat.position.z = .42; plat.castShadow = true; g.add(plat);
  return { g, pts: { grip: new THREE.Vector3(0, 0, 0) } };
}
export function makeChaise() {         // chaise en bois tenue par le haut du dossier, les pieds vers l'avant
  const g = new THREE.Group(), b = bois('#9a6a3a'), add = (w, h, d, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), b); o.position.set(x, y, z); o.castShadow = true; g.add(o); };
  add(.42, .04, .3, 0, 0, .05);                                  // barre du dossier (dans la main)
  add(.42, .42, .04, 0, -.02, .25); add(.42, .04, .42, 0, .2, .46);   // dossier, assise
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => add(.04, .45, .04, sx * .19, .42, .46 + sz * .18));
  return { g, pts: { grip: new THREE.Vector3(0, 0, 0) } };
}
// Objet libre dans la scène (tong lancée, pistolet jeté, fléchette, grenade…) : ctx.__<nom>.g, à placer avec ctx.local().
export function objet(ctx, nom, fab) { const k = '__' + nom; if (ctx[k]) return ctx[k]; const g = fab(); g.visible = false; ctx.sc.add(g); ctx[k] = { g }; return ctx[k]; }
export function fabTong() {
  const g = new THREE.Group(); const s = new THREE.Mesh(new THREE.BoxGeometry(.11, .025, .28), M('#ff5d8f', { metalness: 0, roughness: .6 })); s.castShadow = true; g.add(s);
  const lan = new THREE.Mesh(new THREE.TorusGeometry(.05, .01, 6, 16, Math.PI), M('#ffffff', { metalness: 0, roughness: .6 })); lan.position.set(0, .01, .03); lan.rotation.x = -Math.PI / 2; g.add(lan); return g;
}
export function fabFlechette() {
  const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, .16, 12), M('#2f5bff', { metalness: 0, roughness: .6 })); c.rotation.z = Math.PI / 2; g.add(c);
  const v = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .03, 14), M('#ff7a1a', { metalness: 0, roughness: .5 })); v.rotation.z = Math.PI / 2; v.position.x = .09; g.add(v); return g;
}
export function fabGrenade() { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(.09, 16, 12), M('#3f5a2a', { metalness: .3, roughness: .5 })); b.castShadow = true; g.add(b); return g; }
