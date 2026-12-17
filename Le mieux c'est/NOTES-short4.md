# short4 — « Le serveur » (resto)

Texte (dit par la voix, = sous-titres) :
« Tu savais que… Si le serveur te dit « Tout s'est bien passé ? » tu dois lui dire « Oui. » Et pas lui mettre un RKO, un retourné acrobatique dans sa mère pour l'envoyer sur le mur du resto et l'exploser au bazooka pour le propulser sur Mars à 5 350 km/h. Sinon tu te retrouves sans serveur et… sans resto. »
(« l'exposer » du texte de Furax lu comme « l'exploser », « bazzoka » → « bazooka ».)

## Voix
- Fish Audio, voix **« Arnold »** (`d704cf8f1216490cbfbed89955f0e938`) : c'est la plus proche de la voix de la vidéo originale.
  - Méthode : 121 voix françaises masculines de Fish ont dit la même phrase que l'original, puis on les a comparées par empreinte vocale (resemblyzer) à `reference/short-source.mp4`.
  - Les 4 premières places sont toutes des copies d'« Arnold », c'est donc très probablement la voix du créateur. Score : 0,844, contre 0,739 pour « Unique » (62e sur 121).
- Modèle `s2.1-pro-free` (le crédit `s1` est épuisé) ; une balise d'émotion par phrase : `[curious]`, `[excited]`, `[shouting]`, `[sarcastic]`… (non lues à voix haute, vérifié par transcription).
- Vitesse ×1,10 (atempo, sans changer la hauteur). Les pauses de « Tu savais que… » et « et… sans resto » sont gardées.
- `build_audio.py` → `align.py` (sous-titres recalés sur Whisper, mot à mot) → rendu → `mux.py`.

## Scène (index.html)
- Resto : parquet, murs plâtre et soubassement bois, fenêtres, lampes suspendues, tables à nappe à carreaux, comptoir, cadres, enseigne « LE RESTO ».
- Serveur : chemise blanche, gilet, nœud papillon, tablier, moustache, carnet.
- Combo :
  1. RKO (les deux au sol) ;
  2. retourné acrobatique (salto arrière, coup de pied) ;
  3. vol jusqu'au mur (fissure, il glisse) ;
  4. bazooka (roquette, fumée, « BOUM ! », trou dans le mur, plafond soufflé) ;
  5. plan extérieur : il sort par le toit ;
  6. espace : étoiles, Mars, compteur « 5 350 KM/H », « STRIKE ! » ;
  7. ruines, puis les murs tombent (« SANS RESTO »).
- Rendu plus léger que short3 (×1,25 au lieu de ×1,5, flou de mouvement 2 sous-images, GTAO 8) pour aller environ 2 fois plus vite.
