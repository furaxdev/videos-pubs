# short9 — « Le livreur »

« Tu savais que… Si le livreur te dit « Bon appétit ! » tu dois juste lui dire « Merci. » Et pas sortir le pistolet pour lui en mettre une dans sa grand-mère, le fusil à pompe dans sa tante, la minigun dans tout son arbre généalogique, puis lui voler sa trottinette en faisant le « Huss Huss Huss » avec plus mille d'aura. Sinon tu te retrouves sans livreur, sans pizza, et… avec une étoile sur l'appli. »

- Nouvelles armes réutilisables : `perso/pistolet.js`, `perso/pompe.js`, `perso/minigun.js`.
- Gags : « dans sa grand-mère / sa tante / tout son arbre généalogique » sont des expressions → c'est le livreur qui prend tout : pistolet (il tourne sur lui-même, ses dents s'envolent), fusil à pompe (tête la première dans la haie), minigun (il ressort de la haie et danse sous les balles, des parts de pizza s'envolent de son sac, puis il tombe) ; il part sur la trottinette, pizza sur la tête, lunettes noires ; fin : l'appli de livraison, « Ton livreur t'a noté ★☆☆☆☆ — Client toxique. M'a volé ma trottinette et m'a mis une minigun. »
- Réf TikTok : les vrais « Huss Huss Huss » du TikTok original de @larpniverse (13/11/2026) insérés dans la voix (`voix/huss-original-src.wav`, 2,22 → 2,96 s), « +1000 d'aura ».
- Chaîne : `build_audio.py` (voix « Arnold » + extrait original) → recalage Whisper → `node render.js` → `python3 mux.py` → `le-livreur.mp4`.
