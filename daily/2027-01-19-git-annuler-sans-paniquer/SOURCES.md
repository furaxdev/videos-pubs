# Sources — Git : annuler une erreur sans paniquer (vidéo intemporelle, date de ressource 19/01/2027)

## Pourquoi ce sujet
- Vidéo intemporelle fabriquée d'avance. La vidéo de la file `queue/11-git-annuler` (déjà publiée) couvrait restore, commit --amend, revert, reset --hard, reflog : ici, un autre angle (status, restore --staged, reset --soft, stash, clean -n).

## Faits vérifiés (documentation officielle, lue le 02/01/2027)
- git-config, advice.statusHints : « Show directions on how to proceed from the current state in the output of git-status ». https://git-scm.com/docs/git-config — sortie « (use "git restore --staged <file>..." to unstage) » montrée dans Pro Git, Undoing Things.
- git-restore : « Specifying --staged will only restore the index. » https://git-scm.com/docs/git-restore
- git-reset : --soft « Leave your working tree files and the index unchanged » ; exemple « Undo a commit and redo » : git reset --soft HEAD^. https://git-scm.com/docs/git-reset (HEAD~1 = HEAD^ = premier parent : https://git-scm.com/docs/gitrevisions)
- git-stash : « record the current state of the working directory and the index, but want to go back to a clean working directory » ; pop « Remove a single stashed state from the stash list and apply it ». https://git-scm.com/docs/git-stash
- git-clean : -n « Don't actually remove anything, just show what would be done » ; refuse de supprimer sans -f (clean.requireForce, vrai par défaut) ; supprime les fichiers non suivis. https://git-scm.com/docs/git-clean

## Limites honnêtes
- Pro Git, Stashing and Cleaning : « If you change your mind, there is often no retrieving the content of those files. » https://git-scm.com/book/en/v2/Git-Tools-Stashing-and-Cleaning
- Pro Git, Undoing Things : « Only amend commits that are still local and have not been pushed somewhere. » / « Amending previously pushed commits and force pushing the branch will cause problems for your collaborators. » https://git-scm.com/book/en/v2/Git-Basics-Undoing-Things — la citation à l'écran est une traduction de la première phrase.

## Illustrations
- Fichiers (notes.txt, app.js, brouillon.tmp…), commits et sorties de terminal : exemples fictifs. Logos Git et GitHub : simple-icons.
