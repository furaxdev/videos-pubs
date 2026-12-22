# short11 — « Meow »

« Dans cette ville, à chaque fois que tu dis « Meow », tout le monde autour de toi se transforme en chat pendant une minute. Moi, c'est Timéo… » (histoire complète dans `build_audio.py`).

- Décor : la ville réutilisable (`perso/ville.js`) — le parc central, la cour de l'école, la route derrière le parc ; la maison de Dylan est un décor à part (hors de la ville).
- Persos : Timéo (perso bleu), Dylan la brute (chemise rouge, ×1,18), 14 passants/élèves ; chacun a son chat (`perso/chat.js`). Chat noir : `encre` claire pour la bouche et les moustaches. Chat de Dylan : collier rouge pour le distinguer de Timéo.
- Nouveau perso réutilisable : `perso/souris.js` (souris géante, ×17).
- Transformation : nuage (`makePoussiere`) + « pop » (échelle qui rebondit). Onde de choc (anneau) sur les cris.
- Habillage : bulles « Meow ! » au-dessus des têtes, étiquette TIMÉO, minuteur 0:59, compteur MEOW ×247, boutons like / abonne-toi à la fin.
- Voix (Fish, s2.1-pro-free) : Timéo = « voix enfant » (narration), Dylan = « voix 2 tom » (ses « Meow » et « Oh, regardez, un noir ! »), « AU REVOIR » = 5 voix d’enfants. Rires, cris et « Miaou ! » de la foule : `sfx_voix.py`.
- Chaîne : `build_audio.py` → `align.py` (+ fusion des guillemets/ponctuation dans les mots) → `node render.js` → `python3 mux.py` → `meow.mp4`.
