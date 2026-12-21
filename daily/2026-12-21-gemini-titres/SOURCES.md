# Sources — Gemini : titres de chats exposés dans un flux en direct (21/12/2026)
## Pourquoi ce sujet
Récit publié le 19/12/2026 par Paul Koeck ; billet « I got a live feed of everyone's Gemini chat titles » sur Hacker News le 20/12 (619 points, 173 commentaires, relevés via l'API HN le 21/12 au matin). Repris par plusieurs sites (freenode.net, mlq.ai, ai.info, drweb.de…). Autres candidats écartés : « Goodbye, Anthropic » (billet d'opinion, 947 pts), Anthropic × pré-entraînement (CNBC, politique commerciale), licence « MIT sauf Anthropic » (protestation, non vérifiable). Instagram : non consultable.
## Faits vérifiés (source primaire = récit de l'auteur ; non confirmé par un communiqué de Google)
- Un client NON connecté (sans cookie ni jeton) pouvait s'abonner à un flux de mises à jour de Gemini (service « Punctual », abonnement « watch ») et recevoir des titres de chats d'AUTRES comptes ; l'identifiant utilisateur dans le chemin ne filtrait pas la livraison (événements marqués `is_public`). Preuve de concept en 4 requêtes (session, canal, abonnement, lecture).
- Exposé : titre du chat, identifiants de conversation et de tour, statut de la tâche, identifiant pseudonyme stable par utilisateur, horodatages. PAS exposé : prompts complets, réponses de Gemini, historique, noms/identités de comptes.
- L'auteur dit avoir seulement compté les événements, sans lire les titres des autres ni ouvrir leurs chats.
- Chronologie (selon l'auteur) : signalé 7 sept. 2026 ; accepté 10 sept. ; marqué corrigé 19 nov. (70 jours) ; retest 28 nov. (abonnement accepté mais plus d'événements) ; récompense confirmée 3 déc. : 31 337 $ (programme de récompenses de Google) ; publication 19 déc.
- Limite : l'auteur écrit que son retest n'est pas une preuve d'un contrôle d'accès (un client déconnecté qui ne voit rien ne prouve pas que l'événement n'est pas livré), et qu'il ignore le correctif interne. Nombre d'utilisateurs touchés : non communiqué. Pas de déclaration de Google consultée.
- Les titres de la vidéo (« Idée de cadeau »…) sont des exemples fictifs, indiqués comme tels à l'écran.
## Liens
https://paul.koeck.dev/writeups/gemini-chat-titles · https://news.ycombinator.com/item?id=50980867 · https://freenode.net/article/gemini-chat-titles-streamed-to-anyone-google-paid-31-337 · https://mlq.ai/news/gemini-bug-let-signed-out-users-stream-other-peoples-chat-titles-researcher-says/
## Voix
Crédits Fish Audio épuisés (402, toujours) : voix de secours Chatterbox (ref_secours_fish.wav).
