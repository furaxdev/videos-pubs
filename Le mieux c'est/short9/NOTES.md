# short9 — « Le livreur »

« Tu savais que… Si le livreur te dit « Bon appétit ! » tu dois juste lui dire « Merci. » Et pas sortir le pistolet pour lui en mettre une dans sa grand-mère, le fusil à pompe dans sa tante, la minigun dans tout son arbre généalogique, puis lui voler sa trottinette en faisant le « Huss Huss Huss » avec plus mille d'aura. Sinon tu te retrouves sans livreur, sans pizza, et… avec une étoile sur l'appli. »

- Nouvelles armes réutilisables : `perso/pistolet.js`, `perso/pompe.js`, `perso/minigun.js`.
- Gags : le livreur esquive façon Matrix et c'est sa grand-mère qui prend (perruque + dentier qui s'envolent) ; la tante finit tête la première dans la haie (chapeau qui s'envole) ; l'arbre généalogique est un vrai arbre avec les portraits de la famille, déchiqueté par la minigun ; il part sur la trottinette, pizza sur la tête, lunettes noires ; fin : l'appli de livraison, « Ton livreur t'a noté ★☆☆☆☆ — Client toxique ».
- Réf TikTok : les vrais « Huss Huss Huss » du TikTok original de @larpniverse (13/11/2026) insérés dans la voix (`voix/huss-original-src.wav`, 2,22 → 2,96 s), « +1000 d'aura ».
- Chaîne : `build_audio.py` (voix « Arnold » + extrait original) → recalage Whisper → `node render.js` → `python3 mux.py` → `le-livreur.mp4`.
