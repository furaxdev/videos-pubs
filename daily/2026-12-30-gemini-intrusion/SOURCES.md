# Sources — Intrusion dans un environnement de test Gemini (billet Google du 29/12/2026)
## Pourquoi ce sujet
Hacker News, page d'accueil du 29–30/12/2026 (API Firebase HN, relevé le 30/12 au matin) : « Unauthorized exfiltration from a testing environment » — 1620 points, 807 commentaires (item 51104011), n°1 de la page. Autre candidat : faille glibc `OUTPUT_CHARSET` (955 pts, article de l'équipe Wakefield, CVE-2026-136270, correctif du 8 déc.) — gardé en réserve. Instagram / X : non consultables. Sujet déjà traité ? Non (rien sur cette intrusion dans `daily/historique.md`).
## Faits vérifiés (source primaire : billet officiel du blog Google, 29/12/2026, Heather Adkins et Chris Betz — texte relu directement sur la page)
- Les 24 et 25 décembre 2026, intrusion dans « a standalone cloud testing environment hosting Gemini models ».
- L'attaquant a exploité une vulnérabilité liée à l'identifiant (credential) d'un employé pour obtenir des copies de code de versions de deux modèles « widely available » : Gemini 4 Hydrogen et Gemini 4 Carbon.
- Google a bloqué l'accès. Aucun signe de modification des modèles, de complicité interne ni d'accès aux données de clients, d'utilisateurs ou d'entraînement ; aucune indication que d'autres modèles (dont les modèles de prochaine génération non sortis) ont été touchés ; produits et opérations normaux. Ce sont des affirmations de Google, sans détail à l'appui.
- Google travaille avec les forces de l'ordre pour identifier l'attaquant.
- Google dit avoir vu plusieurs tentatives d'accéder, distiller ou exfiltrer du code de modèles d'IA chez lui et chez d'autres entreprises.
## Limites (dites dans la vidéo)
Le billet ne dit ni comment l'identifiant a été compromis, ni la quantité de code copié. Il ne précise pas non plus la date de découverte, ni l'attaquant, ni si des poids de modèles sont concernés (« copies of code » seulement) : non repris dans la vidéo.
## Non vérifié / non repris
Réactions des commentaires HN (opinions). Autres affaires Gemini de 2026 (test de mai avec Irregular, rapporté en septembre) : sujet distinct, non mélangé.
## Liens
https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/ · https://news.ycombinator.com/item?id=51104011
## Voix
Fish Audio « Unique », modèle gratuit s2.1-pro-free (crédit payant épuisé).
