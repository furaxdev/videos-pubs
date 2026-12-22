# short14 — « Allô Doudou » (version 2)

Dans cette ville, quand « Allô Doudou » passe, personne peut se retenir (habitants, voitures, boulanger, police, immeubles). Le maire organise le concours « Ne danse pas ! » (1 000 000 €) à 8 concurrents : Mamie Ginette, Tonton Momo, Coach Kévin, Chef Luigi, Dylan, Lucas, Lisana, Éden. Tous craquent, son à fond compris… Éden lutte (jambe qui tremble, larmes) et gagne en résistant : « J'ai pensé à mes devoirs de maths. »

- Musique : « Allo Doudou » de Niska (mp3 acheté par Furax). Le mp3, son extrait et la vidéo finale restent HORS dépôt (.gitignore) ; placer l'extrait dans `voix/allo-doudou-achete.wav` avant `mux.py`. Boucle de 4 mesures sur « Allô doudou, allô doudou… » : 146,45 s, 158,96 BPM (même phase pour l'animation, `MUS`).
- Tout bouge quand la musique joue (`sections.json`). Twerk cartoon réservé aux adultes (`twerk()`) ; Dylan, Lucas, Lisana et Éden sont des enfants/ados : danse du téléphone (`danse()`).
- Gros ronds rebondissants (`ronds()`) à l'arrière des voitures et en bas des immeubles, pas sur les persos.
- `musique.py` : instru originale de la version 1 (gardée comme musique de secours libre de droits).
- Chaîne : `build_audio.py` (+ `gen_voix.py`) → `align.py` + `fixmono.py` → `./rendu.sh` → `mux.py`.
