# short12 — « Le frère »

« Tu savais que… Si Lucas, ton frère de 14 ans, te fait chier alors que t'es dans ta chambre en train de faire un 1v1 MM2 contre Éden, qui est chez lui, tu dois appeler ta mère ou lui dire d'arrêter. Et pas lui foutre un tél dans son crâne, un headshot avec le Ginger Scope de MM2, puis lui mettre un RKO, le balancer dans le mur et l'atomiser sa race au bazooka pour le faire atterrir sur Mars avec les Martiens choqués. Et pendant qu'il parle avec les Martiens, tu lui prends sa moto-cross en faisant le « Huss Huss Huss ». Car sinon tu te retrouves sans frère et… avec ton pote chokbar. »

- Persos : Lisana (12 ans, blonde, pyjama de Noël, ×0,9), Lucas (14 ans, cheveux bruns en bataille, pyjama vert avec un cerf, ×1,12), Éden (Furax : peau claire, cheveux noirs, pull bleu « Meow :3 », casque) en caméra sur l'écran.
- Voix : narration « Arnold » ; Lucas « Hé, Lisana ! T'es nulle ! » (voix « Jeune Voix ADO ») ; Martiens « Bip ? Bop ?! » (voix d'enfant aiguë) ; « Huss Huss Huss » original (@larpniverse).
- Écran du PC : vraie partie MM2 en 3D rendue dans une texture (map style Hotel 2, caméra 3e personne, chrono, barre d'objets), d'après ~360 captures des maps (wiki) et ~230 images de gameplay (TikTok). Plein écran vertical sur « 1v1 MM2 contre Éden ».
- Gingerscope : sniper en pain d'épice (glaçage, bonbons, poignée sucre d'orge, menthe sur la lunette), traînée rouge et blanche.
- Transitions entre les attaques : Lucas se relève après le headshot, Lisana se relève d'un bond après le RKO, attrape Lucas par la jambe avant le mur, sort le bazooka de son dos.
- Chaîne : `build_audio.py` → `align.py` + `fixmono.py` → `node render.js` → `python3 mux.py` → `le-frere.mp4`.
