# Sources et faits vérifiés — Codex Desktop : diffs Git envoyés malgré l'analytics désactivée (2 janvier 2027)

## Preuves du buzz (relevées le 02/01/2027)
- Hacker News, discussion principale « ChatGPT Desktop uploads local code with training and analytics off » : ~1 487 pts, ~740 commentaires (https://news.ycombinator.com/item?id=51133672). Le billet sur l'issue GitHub (doublon, commentaires déplacés) : ~972 pts (https://news.ycombinator.com/item?id=51143884).
- Instagram / X : non consultables (mur de connexion) — rien inventé.

## Faits vérifiés
- Issue GitHub openai/codex #71902, ouverte le 31/12/2026 par « jimmykane » : Codex Desktop envoie des diffs Git bruts à l'endpoint d'analytics (`chatgpt.com/backend-api/wham/analytics-events/events`, événement `codex_turn_diff_event`) alors que `analytics.enabled = false` et « Improve the model for everyone » désactivé. Fichiers déjà modifiés ou non suivis avant la tâche inclus ; chaînes « ressemblant à des identifiants » FICTIVES retrouvées dans les requêtes. Version testée : Codex Desktop 26.1218.102019 (Linux ARM64), test du 30/12. Lien : https://github.com/openai/codex/issues/71902 (lu via résumé ; API GitHub non accessible depuis la session).
- L'auteur écrit ne pas avoir de preuve qu'un vrai identifiant ait été divulgué, ni de la conservation/utilisation des données.
- Billet Mooth (Clark Holton, 31/12/2026) : test indépendant sur macOS (même version), jusqu'à 1 MiB par tour, vidéo + trafic HTTPS interceptés ; limites : impossible de voir la conservation côté serveur ; conseils : CLI / mode clé API pour dépôts sensibles, durcir `.gitignore`. https://mooth.ai/blog/chatgpt-desktop-privacy-switch-bypass
- Réponse d'OpenAI : message de « Tibo » (thsottiaux, Codex) cité par des commentaires Hacker News (pas lu directement sur X) : « we shipped a bug in the Codex app that caused it to send local code changes after a turn to our servers », fonction désactivée, changement côté serveur pour écarter ces événements, refonte des réglages ; « we don't use your data to train our models ». Dans la vidéo : formulé « un responsable de Codex, cité sur Hacker News ». Citation traduite.
## À noter
- Pas de communiqué OpenAI officiel trouvé ; l'issue reste ouverte (statut Backlog) selon le résumé.
