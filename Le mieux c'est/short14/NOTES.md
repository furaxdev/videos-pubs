# short14 — « Allô Doudou »

Dans cette ville, quand « Allô Doudou » passe, personne peut se retenir : habitants, boulanger, police, voitures et immeubles dansent. Le maire organise un concours (« Ne danse pas ! », 1 000 000 €). Lucas tient 2 s, Lisana 10 s, Éden reste immobile même avec le son à fond… parce qu'il avait son casque. Il l'enlève : il danse plus fort que tout le monde. « Et toi, tu tiens combien de temps ? »

- Déclencheur : « Allô doudou… allô doudou… » (voix), puis tout part sur le temps.
- Musique : instru originale à 160 BPM (`musique.py`, sections dans `sections.json`), même tempo que la chanson de Niska, sans en reprendre l'enregistrement. `allo-doudou-sans-musique.mp4` : version pour poser le son officiel dans TikTok (à lancer vers 4,8 s).
- Danse : les persos (Lisana 12 ans, Lucas 14 ans, Éden) font des danses rigolotes (`danse()` : téléphone, piston, vague, bras en l'air, hélice) ; ce sont les voitures et les immeubles qui remuent des fesses.
- Voix : Arnold (narration), maire et sono, Lisana, Éden.
- Chaîne : `build_audio.py` (+ `gen_voix.py`) → `align.py` + `fixmono.py` → `musique.py` → `./rendu.sh` → `mux.py`.
