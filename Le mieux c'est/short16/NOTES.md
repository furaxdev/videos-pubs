# short16 — « Huss Huss Huss » : la finale

Quand le Huss Huss Huss passe, personne peut se retenir. Ce soir-là c'est la finale, 1 partout, dernière minute, dernier penalty — et le DJ du stade se trompe de bouton. Le gardien craque en premier, puis le tireur, puis l'arbitre, puis 60 000 personnes. Plus personne n'arrive à tirer droit. Éden, ramasseur de balles, veut juste rendre le ballon : il le lance en hochant la tête, le gardien hoche aussi et ne voit rien passer. But. Et à la remise du trophée, la coupe s'y met aussi.

- Tout le monde **hoche la tête** (`hoche(b)` / `tete(P, b)` / `foule(b, k, lev)`), personne ne twerke.
- Stade construit dans `ST` (décalé à x = 400) : pelouse + lignes, cage avec filet ajouré, 4 gradins (`gradin()`, ~1 250 personnes en instances), projecteurs, écran géant (`ecran(score, minute, texte)`), enceintes, cabine du DJ avec pads qui clignotent sur le temps.
- Musique : « huss huss huss funk » de djfunkyehh (TikTok 7708300332509449493), boucle de 32 temps à 139,6 BPM. **Trois sections** (`MUS`) : la rue, puis le stade à partir du mauvais bouton du DJ, puis après le but. Hors dépôt : `voix/huss-funk.wav` et `huss-finale.mp4` sont ignorés. Les « Huss Huss Huss » parlés du début : extrait original de @larpniverse (comme short9 et short15).
- Voix : Arnold pour la narration, voix d'homme pour le « Buuut ! ». « DJ » est dit « didjé » (sinon Fish lit « dégi »).
- Chaîne : `build_audio.py` (+ `gen_voix.py`) → `align.py` + `fixmono.py` → `./rendu.sh` → `mux.py`.
