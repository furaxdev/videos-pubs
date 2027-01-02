# Sources — Mots de passe et clés d'API exposés : comment ça fuite (vidéo intemporelle, 22/01/2027)

## Pourquoi ce sujet
- Vidéo « intemporelle » préparée d'avance (ne dépend d'aucune actualité). Sujet d'explication : comment un secret (clé d'API, mot de passe) se retrouve exposé, et quoi faire.

## Faits vérifiés (pages lues le 02/01/2027)
- GitHub Docs, « About secret scanning » : « Secret scanning scans your entire Git history on all branches of your repository for hardcoded credentials, including API keys, passwords, tokens… » ; « Public repositories: Secret scanning runs automatically for free. » ; la détection de base porte sur les secrets des partenaires/fournisseurs (formats connus), les motifs génériques et personnalisés sont des extensions ; « When a partner secret is detected, we notify the provider… ».
- GitHub Docs, « About push protection » : « push protection blocks pushes that contain secrets before they reach your repository » ; la protection « for users » est activée par défaut et empêche de pousser des secrets vers des dépôts publics.
- GitHub Docs, « Removing sensitive data from a repository » : « If the sensitive data is a secret, such as a password, token, or credential, first revoke or rotate the secret. » ; après réécriture, les commits restent accessibles via leur SHA, dans les clones et les forks.
- GitHub Docs, « Ignoring files » : .gitignore dit à Git quels fichiers ignorer ; « If you want to ignore a file that is already checked in, you must untrack the file before you add a rule to ignore it » (`git rm --cached FILENAME`).
- OWASP, Secrets Management Cheat Sheet : secrets souvent « hardcoded within the source code in plaintext » ; les secrets doivent « Never be logged » ; « environment variables are generally accessible to all processes and may be included in logs or system dumps » ; clés exposées : « immediate revocation ».
- « Effacer dans un nouveau commit ne suffit pas » : fonctionnement de Git (l'historique garde chaque version) ; c'est précisément pour cela que le scan de GitHub porte sur « your entire Git history » et que la page de GitHub explique comment réécrire l'historique.

## Limite honnête (dite dans la vidéo)
- Le scan repère surtout des formats de clés connus : un mot de passe banal, sans format reconnaissable, peut passer inaperçu (détection générique = option en plus).

## Liens
- https://docs.github.com/en/code-security/secret-scanning/introduction/about-secret-scanning
- https://docs.github.com/en/code-security/secret-scanning/introduction/about-push-protection
- https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository
- https://docs.github.com/en/get-started/getting-started-with-git/ignoring-files
- https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html

## Visuels
- Logos GitHub et Git : simple-icons. Code, logs, terminal et clés : illustrations fictives (« cle-secrete-exemple »), aucun vrai secret.
