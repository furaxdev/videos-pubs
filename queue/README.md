# File d'attente de vidéos (20) — créées, NON publiées
Branche `claude/file-attente` (pas fusionnée dans la branche par défaut : aucune ressource en ligne, aucun post Metricool). Dossier par vidéo : `<slug>.mp4` (voix + bruitages, outro FuraxDev), `miniature.jpg` (fond bleu foncé), `ressource.json`, `publication.txt`, `spec.json` (narration), `beats.js` (scènes), `scene.js`/`narration.json` (générés).
Régénérer : `identite/queue/run.sh queue/NN-slug` (voix → rendu → QA → mux + bruitages → miniature → variété). Variante : `NOB=--no-brands` si le sujet n'a pas de logo ; `FISH_MODEL=s2.1-pro-free` si le crédit Fish est épuisé (modèle de secours, voix un peu différente de « Unique » : à refaire avec le modèle `s1` quand le crédit est rechargé, en supprimant `voix/*.mp3`).
Pour publier une vidéo : copier son dossier dans `daily/AAAA-MM-JJ-slug/`, renseigner `date` dans `ressource.json`, `python3 site/build.py && node site/qa.js`, fusionner, puis post Metricool (voir CLAUDE.md).
| # | Dossier | Sujet | Mot |
|---|---|---|---|
| 01 | 01-agent-boucle | Comment fonctionne un agent IA | BOUCLE |
| 02 | 02-prompt-injection | Prompt injection | INJECTION |
| 03 | 03-hallucination | Pourquoi une IA hallucine | HALLU |
| 04 | 04-sandbox | Sandbox | SANDBOX |
| 05 | 05-open-source | Équivalents gratuits open source | OPEN |
| 06 | 06-cles-exposees | Clés / mots de passe exposés | SECRET |
| 07 | 07-passkeys | Passkeys | PASSKEY |
| 08 | 08-vpn | VPN | TUNNEL |
| 09 | 09-raspberry-pi | 3 projets Raspberry Pi | FRAMBOISE |
| 10 | 10-terminal | 5 commandes terminal | COMMANDE |
| 11 | 11-git-annuler | Git : annuler une erreur | ANNULER |
| 12 | 12-docker | Docker / conteneur | CONTENEUR |
| 13 | 13-quantique | Récolter maintenant, déchiffrer plus tard | QUBIT |
| 14 | 14-phishing | Phishing : 3 signes | HAMECON |
| 15 | 15-ollama | IA locale avec Ollama | LOCAL |
| 16 | 16-rag | RAG | DOCUMENTS |
| 17 | 17-mcp | MCP | PRISE |
| 18 | 18-ver-morris | Ver Morris 1988 | VER |
| 19 | 19-2fa | 2FA : SMS, appli ou clé | DOUBLE |
| 20 | 20-cve | CVE | FAILLE |

## Publication (13/12) — 20 posts Metricool programmés (Instagram Reel + TikTok + YouTube Short, couverture = miniature)
Heures Europe/Paris : 01 → 13/12 20:30 ; puis 2 par jour à 09:30 et 18:30 du 14/12 au 22/12 (02…19) ; 20 → 23/12 09:30.
Vidéos 19 et 20 : voix du modèle gratuit Fish (à refaire en `s1` quand le crédit est rechargé).
