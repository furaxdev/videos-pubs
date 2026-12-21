# short10 — « Le chat »

« Tu savais que… Si ton chat s'allonge sur toi, tu dois le caresser. Et pas le prendre, lui faire un 360°, le bombarder de croquettes puis le lancer dans le ciel pour faire un retourné acrobatique de CR7. Sinon tu te retrouves sans chat et… sans animal de compagnie. »

- Nouveau perso réutilisable : `perso/chat.js` (chat Roblox, 8 visages, poses assis/couché, queue animée), aperçu `perso/chat-apercu.png`.
- Au jardin : transat, le chat qui dort sur le torse → caresse (cœurs) → 360° à bout de bras (façon Roi Lion) → minigun chargée en croquettes (le chat finit enseveli, puis ressort ravi) → lancer + retourné acrobatique (repris de `perso/retourne.html`) → le chat devient une étoile dans le ciel, célébration de CR7 → le perso cherche son chat, panier vide → le chat repart avec son baluchon et ses lunettes noires.
- Chaîne : `build_audio.py` (voix « Arnold ») → recalage Whisper → `node render.js` → `python3 mux.py` → `le-chat.mp4`.
