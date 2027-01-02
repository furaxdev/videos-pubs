# Sources — Terminal : 5 commandes qu'on sous-estime (vidéo intemporelle, date de ressource 18/01/2027)

## Pourquoi ce sujet
- Vidéo « intemporelle » fabriquée d'avance (pas d'actualité). La vidéo de la file `queue/10-terminal` (déjà publiée) montrait Ctrl+R, !!, cd -, grep -r, tail -f : ici, 5 AUTRES commandes.

## Faits vérifiés (pages de manuel man7.org, lues le 02/01/2027)
- watch(1) : « execute a program periodically, showing output fullscreen » ; « By default, command is run every 2 seconds » ; « -n, --interval seconds — Specify update interval ». https://man7.org/linux/man-pages/man1/watch.1.html
- du(1) : « -s, --summarize — display only a total for each argument » ; « -h, --human-readable — print sizes in human readable format (e.g., 1K 234M 2G) ». https://man7.org/linux/man-pages/man1/du.1.html
- mkdir(1) : « -p, --parents — no error if existing, make parent directories as needed ». https://man7.org/linux/man-pages/man1/mkdir.1.html
- less(1) : « Less does not have to read the entire input file before starting » ; « /pattern — Search forward in the file for the N-th line containing the pattern » ; « n — Repeat previous search » ; « q … Exits less » ; F « similar to the "tail -f" command ». https://man7.org/linux/man-pages/man1/less.1.html
- tee(1) : « read from standard input and write to standard output and files » ; « -a, --append — append to the given FILEs, do not overwrite ». https://man7.org/linux/man-pages/man1/tee.1.html

## Limite honnête
- Ce sont les versions GNU/Linux (coreutils, procps, less) ; sur macOS (outils BSD), certaines options peuvent différer → « man <commande> ».

## Illustrations
- Tailles de dossiers (videos/, photos/…), contenu du journal et sortie de watch : exemples fictifs (mention « exemple fictif » à l'écran pour du).
- Logos Linux et Apple : simple-icons (identite/assets/logos).
