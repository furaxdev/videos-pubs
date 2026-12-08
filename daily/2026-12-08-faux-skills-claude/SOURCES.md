# Sources et faits vérifiés — Faux skills Claude Code sur GitHub (campagne TrojanPony, AIR)
## Pourquoi ce sujet (preuves du buzz)
- Rapport primaire AIR (26 nov. 2026), repris du 30 nov. au 5 déc. par Hackread (30/11), Wccftech (1/12), Notebookcheck, Digital Trends, Dark Reading, Daily Security Review, AI Weekly (édition du 5 déc.) : « de faux skills Claude Code installent un voleur de mots de passe Windows ».
- Hacker News / X / Reddit / Instagram : non consultables depuis l'environnement — non utilisés (rien d'inventé).
- Écartés : Sculta (Blender en Rust, déjà proche d'une vidéo récente), baisse des quotas Siri iOS 27.3 (rumeur de bêta).
## Faits retenus (AIR + Hackread, recoupés avec Wccftech)
- Campagne « TrojanPony » : de faux skills « améliorés » (copies de skills connus) fonctionnent comme l'original mais embarquent un cheval de Troie Windows, MopsStealer.
- 487 dépôts publics au 26 nov. : 413 forks de skills conservés après la suppression du compte d'origine, 51 leurres « GTA VI », 20 dépôts de développeurs piratés, 3 fausses applis IA.
- Mécanisme : un exécutable renommé qui est en réalité l'updater signé de Notepad++ (GUP.exe) charge une libcurl.dll malveillante (DLL side-loading) ; la DLL ajoute des exclusions Microsoft Defender (Add-MpPreference -ExclusionPath) puis dépose le voleur (RuntimeBroker.exe).
- Un faux skill restait listé sur skills.sh avec trois audits « PASS » au 26 nov. (AIR).
- Reco AIR : n'installer un skill que depuis son auteur d'origine, en lire le contenu ; si exécuté sur Windows : réinstaller la machine et changer les identifiants depuis un autre appareil, jetons GitHub en premier.
## Limites / à ne pas dire
- Chiffres = décompte d'AIR au 26 nov. ; lecture via résumeur (page AIR) + Hackread, à recouper avant diffusion. Ne vise que Windows.
- Non repris : « 199 000 étoiles », nom exact des skills copiés (variable selon les sources).
## Illustratif
- Intro, cartes « skill original / copie », bot rouge, noms de fichiers du diff (programme.exe = updater renommé, illustration), grille de copies : illustrations. Voix Fish « Unique ».
## Liens
- https://www.air.security/blog-posts/trojanpony
- https://hackread.com/trojanpony-mopsstealer-fake-ai-coding-skills-github/
- https://wccftech.com/fake-claude-code-plugins-are-stealing-passwords-from-windows-pcs-with-nearly-500-github-repositories-infected-and-even-security-scanners-fooled/
