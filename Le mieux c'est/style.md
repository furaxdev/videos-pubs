# Style visuel et de montage (observé sur le short de référence)

Format : 1080×1920, 30 i/s, ≈ 16,8 s, H.264 + AAC 44,1 kHz.

## Univers
- Animation 3D style Roblox / « blocs » : personnages à tête carrée, joues roses, grands yeux, expressions très marquées (sourire, regard énervé, visage neutre).
- Décor unique : supermarché (sol carrelé blanc, néons plafond, bande rouge murale, rayons de boîtes de conserve colorées, panneau rouge « CAISSE 3 »).
- Deux personnages : la caissière (cheveux châtains en chignon, polo rouge) et le client (pull bleu, peau brune, coupe plate).
- Éclairage chaud, flou de mouvement fort pendant les actions (motion blur), caméra qui zoome/tremble, plans serrés sur les visages.

## Habillage « jeu vidéo / quiz » (signature)
- Bandeau arrondi en haut de l'écran, contour blanc fin, ombre portée :
  - noir : question/dialogue (« VOUS VOULEZ UN SAC AVEC CECI ? » + petite ligne grise « SUPERMARCHÉ · CAISSE 3 »),
  - vert : bonne réponse (« OUI S'IL VOUS PLAÎT » + « RÉPONSE RECOMMANDÉE », icône coche),
  - orange : « ❶ MAUVAISE RÉPONSE » + « COMBO EN CHARGEMENT… »,
  - rouge : actions de combo (« UPPERCUT », « PRISE DE CATCH », « 360 NO SCOPE ») avec sous-ligne « COMBO ×1/×2/×3 », et « SANS CAISSIÈRE »,
  - second bandeau vert sous le premier : « RAYON CONSERVES · TRAVERSÉ ×3 ».
- Textes en capitales grasses, titre gros + sous-titre minuscule en dessous.
- Panneau « CAISSE 3 » rouge en ouverture.
- Effets d'impact : éclat jaune/orange (uppercut), cercle blanc (prise), viseur de sniper à cercles rouges et blancs (360 no scope), texte « STRIKE ! » en orange avec étoiles.
- Teinte rouge plein cadre sur la « mauvaise réponse ».

## Sous-titres
- Un mot (ou un petit groupe) à la fois, centré, tiers bas de l'écran (≈ y 1100 sur 1920), police grasse blanche avec contour noir épais.
- Mot-clé coloré : jaune (« caissière »), vert (« oui s'il vous plaît »), rouge (« uppercut, », « catch », « conserve. »), bleu clair (« sniper »).
- Le sous-titre suit exactement la voix, mot par mot.

## Rythme et montage
- Coupe ou changement de plan toutes les ≈ 1,5–2 s (CapCut), zoom/dolly rapides, flous directionnels, une transition floue (6,7–7,3 s).
- Structure en 3 temps : (1) situation, (2) bonne réponse, (3) escalade absurde en combo, (4) chute ironique plan fixe.
- Son : voix forte et continue ; pas de musique audible marquée ; effets sonores d'impact en soutien (à confirmer à l'écoute).

## Reproduction (plan)
- Pas de moteur 3D dans ce dépôt : deux options à valider avec Furax — (A) rendu 3D réel (Three.js dans Playwright) avec personnages blocs ; (B) animation 2D/pseudo-3D en canvas façon kit FuraxDev.
- Les bandeaux et sous-titres se refont fidèlement en canvas (couleurs et libellés ci-dessus).
- Voix : synthèse Fish Audio, ton rapide et aigu (voir `voix.md`).
