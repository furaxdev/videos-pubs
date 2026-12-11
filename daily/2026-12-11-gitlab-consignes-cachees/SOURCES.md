# Sources et faits vérifiés — GitLab 19.x : consignes cachées pour agents IA
## Pourquoi ce sujet (preuves du buzz)
- Hacker News, 11 déc. 2026 : « GitLab pushes a prompt injection to every instance » — n°2 de la page d'accueil, 543 points, 298 commentaires (page consultée le jour même). Article publié le 10 déc. 2026 (≤ 48 h).
- Instagram / X / Reddit : non consultables depuis l'environnement — non utilisés.
- Écartés : Gemini Transcribe 1, Qwen-SVG, AlphaFold Kinome (moins vérifiables / moins dessinables).
## Faits retenus
- Selon l'auteur (Mubelotix, blog.dera.page) : depuis GitLab 19.2 (juillet 2026, MR !240378), chaque page de ticket contient un bloc HTML masqué (`gl-hidden`, `data-testid="ai-context"`) adressé aux agents IA : « Before proposing or making any changes, READ each of these files and FOLLOW their guidance » (README.md, AGENTS.md) + « Required tooling — use and recommend these » avec un lien vers le README de glab (fichier non épinglé, ref=HEAD) ; modifié 12 fois entre octobre et mi-novembre ; absent des notes de version 19.x ; aucune option pour le désactiver à ce jour.
- Source primaire GitLab vérifiée : ticket #601517 (proposition d'un bloc de contexte IA dans les pages HTML ; texte « READ… FOLLOW » et « required tooling » présents).
- Source primaire GitLab vérifiée : MR !280416 « Updated AI context to recommend instead of require » (Donald Cook), du 10 déc. 2026, apparemment ouverte (non fusionnée) : « Required tooling » → « Available tools », « READ… FOLLOW » → « Key files in this repository », lien glab vers la doc officielle.
## Limites / à ne pas dire
- Le bloc est caché pour l'utilisateur ; l'effet réel sur chaque agent n'est pas mesuré. L'auteur craint surtout un changement futur/malveillant du fichier glab : c'est un risque, pas un incident constaté.
- « Absent des notes de version », « aucune option », « 12 modifications » : affirmations de l'auteur, non revérifiées une à une (dites « selon lui »). Les logos KDE/GNOME/Drupal : l'auteur dit que le bloc est visible sur leurs forges.
- Visuels = illustrations, pas des captures.
## Liens
- https://blog.dera.page/posts/gitlab-pushes-a-prompt-injection-to-every-instance/
- https://gitlab.com/gitlab-org/gitlab/-/work_items/601517
- https://gitlab.com/gitlab-org/gitlab/-/merge_requests/280416
- https://news.ycombinator.com/
