# Publication automatique (Metricool) — recette

Brand Metricool : `8416077`, fuseau `Europe/Paris`. Réseaux : Instagram (Reel), TikTok, YouTube (Short). Autorisé par Furax : publier automatiquement chaque vidéo du jour SI toutes les conditions sont réunies.

## Conditions (sinon NE PAS publier, prévenir Furax en une ligne)
1. QA vidéo à zéro problème (make.sh) et planche contact relue.
2. Faits vérifiés et sourcés (SOURCES.md) ; affirmation non vérifiée = formulée comme telle.
3. Ressource fusionnée dans la branche par défaut et en ligne : `curl -sI <url>/r/<slug>/video.mp4` renvoie 200 (le site sert le mp4 en URL publique).
4. `publication.txt` contient la description, « Voix générée par IA », le mot d'appel et les hashtags.

## Appel `createScheduledPost` (même réglage que le post EXOTIC du 05/12)
- `media` : `<url>/r/<slug>/video.mp4` ; `text` = description de publication.txt (Instagram/TikTok/YouTube) ; date : le jour même à 12:30 Europe/Paris (ou +10 min si déjà passé).
- providers : instagram, tiktok, youtube. `instagramData` {type REEL, showReelOnFeed true} (PAS d'étiquette IA : demande de Furax), `youtubeData` {title ≤ 100, type short, privacy public, tags, category SCIENCE_TECHNOLOGY, madeForKids false, (sans isAiGeneratedContent)}, `tiktokData` {privacyOption PUBLIC_TO_EVERYONE, title, (sans isAigc)}.
- Vérifier ensuite avec `getScheduledPosts` et le dire à Furax (heure + liens publics une fois publié).
