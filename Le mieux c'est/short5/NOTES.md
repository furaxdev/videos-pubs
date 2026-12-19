# short5 — « Le mannequin » (salle de boxe)

Texte (dit par la voix = sous-titres) :
« Tu savais que… Si ton coach de boxe te dit « Tape le mannequin », tu dois lui mettre une petite pichenette. Et pas lui sauter dessus depuis le plafond, lui faire une balayette, un uppercut qui lui arrache une dent… alors qu'il en avait même pas, et le finir au baril de TNT pour l'envoyer en orbite ! Sinon tu te retrouves sans mannequin, et… sans salle de boxe. »

- Voix : Fish « Arnold » (comme short4), modèle s2.1-pro-free, ×1,10 — `build_audio.py` puis recalage Whisper (bornes de lignes exactes).
- Scène : `index.html` (Three.js, modules de `../perso` : hero, mannequin, effets, mouvements). Rendu : `node render.js` → `video-muette.mp4`, puis `python3 mux.py` → `le-mannequin.mp4`.
