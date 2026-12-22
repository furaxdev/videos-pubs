# short13 — « La pizza de la mama »

« Tu savais que… Si tu dis « La pizza de la mama ! » devant Lisana, elle va vouloir te dégommer. Donc tu dois lui dire « Pardon !! Je ne voulais pas t'insulter !! ». Et pas lui lancer de la sauce tomate, puis te faire tabasser pour ensuite te prendre un RKO, et surtout : ne casse jamais des spaghettis devant elle. Car sinon elle va te prendre par les pieds, te faire tourner à 350 km/h puis te foutre par terre et te mettre un Spas 12 dans ta daronne pour t'envoyer sur Jupiter. Car sinon tu te retrouves plus sur terre… et avec des Jupitériens qui essayent de te parler. »

- Persos : Éden (Furax, pull « Meow :3 ») prend tout, Lisana dégomme. « dans ta daronne » = expression → le tir vise Éden.
- Voix : Arnold (narration), voix italienne (« La pizza de la mama ! »), voix d'ado émue (« Pardon !! »), Jupitérien « Glorbo glorbo ? » (ajout).
- Nouveaux modules : `perso/famille.js` (Lisana, Lucas, Éden), `perso/spas12.js`.
- Yeux rouges (`redeyes_dark`) quand la lumière saute, compteur de vitesse 0 → 350 km/h, vrai flou de mouvement (sous-images moyennées, `nSub`), nuage de bagarre.
- Chaîne : `build_audio.py` → `align.py` + `fixmono.py` → `./rendu.sh` (4 morceaux en parallèle) → `python3 mux.py` → `la-pizza.mp4`.
