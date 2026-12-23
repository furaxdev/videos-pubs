# short17 — « Ela Peida Funk » : le feu rouge

Dans cette ville, quand un funk passe, personne peut se retenir. Le feu venait de passer au vert, mais Éden avait les fenêtres ouvertes. Le livreur lâche sa pizza, l'agent de la circulation arrête de diriger, le marteau-piqueur du chantier était déjà sur le tempo, même le chien et les pigeons. Trois kilomètres de bouchon, zéro klaxon. Le maire vient régler ça lui-même : il tient quatre secondes. Depuis, le feu est resté vert et la ville a mis une enceinte à chaque carrefour.

- **Headbop complet** : `perso/headbop.js` (nouveau, réutilisable). `bopPose(b, k, fig)` donne la pose des bras et des jambes (5 figures qui tournent toutes les deux mesures : bras bas qui balancent, un bras levé en alternance, les deux bras en l'air, coudes qui pompent, bras qui pointe), `bop(P, b, k)` ajoute la tête qui pique, les épaules et le buste, `bopObj(o, b, k)` fait la même chose à un objet (le feu, la tête du chien, les pigeons).
- Décor : carrefour en T (avenue vers la caméra + rue transversale), feu tricolore qui s'allume vraiment en vert, chantier avec marteau-piqueur, 14 voitures en file, enceintes de la ville, chien et pigeons.
- **Les caméras sont du côté des z négatifs** (sur la rue transversale) : les persos regardent la caméra avec `ry ≈ Math.PI`, pas 0.
- Musique : « ELA PEIDA FUNK » (TikTok @dj.llz 7641707668406570261), 129,2 BPM, boucle de 8 temps à partir de 4,029 s. Deux sections : le drop du début, puis à partir des fenêtres ouvertes jusqu'à la fin. Hors dépôt : `voix/ela-funk.wav` et `ela-funk.mp4`.
- Voix : Arnold pour toute la narration. « DJ » n'apparaît pas ici ; « au vert » se dit « venait de passer au vert » (sinon Fish donne « ouvert »).
- Chaîne : `build_audio.py` (+ `gen_voix.py`) → `align.py` + `fixmono.py` → `./rendu.sh` → `mux.py`.
