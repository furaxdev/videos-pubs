# Sources — Porte dérobée dans anacron (paquet Debian), signalée par Google (25/12/2026)
## Pourquoi ce sujet
Hacker News, relevé via l'API le 25/12/2026 au matin : « Backdoor in upstream anacron since Dec 2025 » — 452 points, publié environ 10 h avant (n°5 de la page d'accueil), lien vers l'alerte oss-security. Autres candidats vus : Nvidia « frontier model company » (1158 pts, source secondaire vectorwire.ai, non vérifiée), ZeroTier incident (65 pts), chaîne AirDrop 0-click (236 pts, non traité), Meta lunettes Pays-Bas (non tech/IA). Instagram / X : non consultables. Sujet déjà couvert ? Non (aucune vidéo sur anacron/Debian dans `daily/historique.md`).
## Faits vérifiés (source primaire : alerte oss-security, Google Security, 23/12/2026 23:59 -0800)
- « During an audit of Debian packages, we discovered a backdoor in anacron affecting versions 2.3-46 through 2.3-53. »
- La porte dérobée permet d'exécuter en root « a 4KB payload matching a specific sha256 hash » ; la charge précise est inconnue (« presumably a stager »). Empreinte : d7f2db3b224f3a5fe4365534d3c64bbf893f5329beabd698d3c65fb93964d01d.
- Ajoutée par le commit 2ae4c00 du dépôt Debian d'anacron, pour corriger le bug Debian #1120956 (« anacron: Add support for checking scripts », signalé le 18/11/2025, vérifié sur bugs.debian.org). Le correctif ajoute une vérification d'empreintes de fichiers mais « hides a backdoor in the new code » (readtab.c, main.c).
- Déclenchement : un fichier /tmp/anacron-XXXXXXX de 4 Ko dont l'empreinte correspond ; son contenu devient une « mailer command » exécutée en root. L'empreinte est cachée dans un tableau de messages d'erreur ; une modification de main.c cache la tâche piégée des messages de log.
- Test de Google : en remplaçant l'empreinte par la leur, la commande `id > /tmp/backdoor` s'exécute et donne `uid=0(root) gid=0(root)`.
- Transmis à security@debian.org le 23/12/2026.
- Listes de paquets Debian (packages.debian.org, relevé le 25/12) : stable (trixie) = 2.3-43 ; testing (forky) et unstable (sid) = 2.3-53.1. Donc la stable est antérieure aux versions touchées. (Je ne sais pas si 2.3-53.1 corrige quoi que ce soit : non affirmé dans la vidéo.)
## Limites / non vérifié
- Aucune réponse officielle de Debian ni d'avis de sécurité trouvés au moment du relevé.
- Commentaires HN (non repris dans la vidéo) évoquent Ubuntu 26.10 et Kali comme ayant embarqué le paquet : non vérifié ici. L'identité de l'auteur du commit est inconnue ; aucune accusation, on ne le nomme pas.
- Le nombre de fichiers du correctif (11) vient d'un commentaire HN, non vérifié : non repris.
## Liens
https://www.openwall.com/lists/oss-security/2026/12/24/12 · https://news.ycombinator.com/item?id=51041924 · https://bugs.debian.org/cgi-bin/bugreport.cgi?bug=1120956 · https://packages.debian.org/search?suite=all&searchon=names&keywords=anacron
## Voix
Crédits Fish Audio épuisés (402) : voix de secours Chatterbox (ref_secours_fish.wav).
