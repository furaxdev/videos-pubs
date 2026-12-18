# Catalogue Roblox — « Le mieux c'est »

Modules Three.js réutilisables pour toutes les vidéos style Roblox. Tout est dans `Le mieux c'est/perso/`.

Pour un nouveau projet :

- faire un lien `node_modules` vers `../short4/node_modules` (Three.js r160) ;
- utiliser le même `importmap` que `tir.html` ;
- servir les fichiers en local avec un petit serveur HTTP (voir `anim.js`).

## Personnages

| Fichier | Fonction | Ce que c'est |
|---|---|---|
| `hero.js` | `makeHero(couleurs?)` | Perso principal aux proportions R6 : bras et jambes de même largeur, peau beige `#F2CFA3`, t-shirt bleu. Rig : `g` (sol), `spin` (centre du corps), `inner`, `armL/armR`, `legL/legR`, `head`. Expressions avec `setFace('neutral'|'happy'|'angry'|'surprised'|'pain'|'dizzy', bouche 0–1)`. |
| `serveur.js` | `makeServeur()` | Même corps que le perso, avec chemise blanche, gilet, nœud papillon rouge, tablier et moustache. |

## Armes

| Fichier | Fonction | Ce que c'est |
|---|---|---|
| `sniper.js` | `makeSniper(couleurs?)` | Fusil à lunette kaki, échelle 0,9. Points d'accroche dans `W.pts` : `grip` (main droite), `fore` (main gauche), `butt` (crosse), `eye` (œil derrière la lunette), `muzzle` (bout du canon). |
| `bazooka.js` | `makeBazooka(couleurs?)`, `makeRoquette()` | Lance-roquettes vert olive avec bande jaune, viseur optique à gauche et roquette chargée (l'ogive dépasse à l'avant, `W.roquette`). Points d'accroche dans `W.pts` : `grip`, `fore`, `shoulder`, `eye`, `muzzle` (sortie avant), `back` (souffle arrière). `W.bras = -1.57` : le bras droit est à l'horizontale et le tube repose sur l'épaule. |
| `balle.js` | `makeBalle()`, `makeDouille()` | Balle cuivrée (pointe vers +z) et douille en laiton. |

## Effets

| Fichier | Fonction | Ce que c'est |
|---|---|---|
| `effets-tir.js` | `makeEffetsTir(scene)` | Renvoie `flamme`, `fumee`, `douille`, `balle` (balle + traînée + ondes d'air) et `eclats`. Chaque effet se pilote avec `update(âge en s, position, direction…)`, ce qui rend le rendu déterministe. |
| `effets-tir.js` | `makeLunette(W, H)` | Vue dans la lunette : cercle noir qui s'ouvre, réticule (croix, mil-dots, point rouge), reflet et éclair du tir. À appeler après le rendu 3D (`renderer.autoClear = false`) avec `lu.render(renderer, { open, flash, sway })`. |

| `effets-explosion.js` | `makeSouffleArriere(scene)` | Souffle arrière du bazooka : flamme courte + gros nuage de poussière projeté vers l'arrière. `update(âge, sortieArrière, dirArrière)`. |
| `effets-explosion.js` | `makeRoquetteEnVol(scene, makeRoquette)` | Roquette en vol avec flamme de propulsion et longue traînée de fumée. `update(t, posAt, tDépart, tFin)`, où `posAt(t)` donne la position de la roquette. |
| `effets-explosion.js` | `makeExplosion(scene, { taille })` | Éclair, boule de feu, onde de choc au sol, colonne de fumée, lumière et trace noire au sol. `update(âge, centre)`. |

## Animations de démo (exemples à copier)

| Fichier | Contenu |
|---|---|
| `rko.html` | RKO sur le serveur. |
| `retourne.html` | Retourné acrobatique : lancer, salto arrière, le pied au contact, le serveur projeté sur un mur. |
| `bazooka-tir.html` | Tir au bazooka : il épaule, départ avec souffle arrière, caméra qui suit la roquette, explosion d'une pile de caisses (caisses et planches projetées), plan final derrière le perso. |
| `tir.html` | Tir au sniper : visée, zoom dans la lunette, tir (flamme, recul, douille), caméra qui suit la balle, impact. |

## Outils

- `node anim.js <page>` : rend `<page>.mp4` (vitesse réelle puis ralenti ×0,4) et `<page>-planche.png`.
- `node stills.js <page> t1 t2 …` : images fixes à des instants précis, pour vérifier un contact ou un cadrage. Sortie dans `/tmp/<page>-stills.png`.
- `node arme.js <arme>` : planche d'aperçu d'une arme (vues + tenue par le perso). Sortie dans `<arme>-apercu.png`.
- `node apercu.js` : planche du perso (vues + expressions).
