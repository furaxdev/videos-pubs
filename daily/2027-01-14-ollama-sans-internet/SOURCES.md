# Sources — Lancer une IA sans internet avec Ollama (vidéo du 14/01/2027, intemporelle)

## Pourquoi ce sujet
- Explication intemporelle (pas une actu) : faire tourner un modèle d'IA en local avec Ollama. Faits lus le 02/01/2027 dans la documentation officielle.

## Faits vérifiés
- Ollama : licence MIT (fichier LICENSE du dépôt) → « gratuit et open source ».
- Installation macOS / Linux : `curl -fsSL https://ollama.com/install.sh | sh` ; Windows : `irm https://ollama.com/install.ps1 | iex` (README).
- `ollama run gemma4` lance une discussion avec le modèle (README, référence CLI) ; `ollama pull`, `ollama rm`, `ollama ps` (CLI) ; `ollama list` (alias `ls`, code source cmd/cmd.go).
- « Ollama pulls models from the Internet » (FAQ) ; modèles stockés dans `~/.ollama/models` (macOS), `/usr/share/ollama/.ollama/models` (Linux), `C:\Users\%username%\.ollama\models` (Windows) (FAQ).
- Tailles (page ollama.com/library/gemma4/tags) : gemma4:latest 6,6–9,5 Go ; e2b 4,6–7,5 Go ; 31b 19–20 Go → « plusieurs gigaoctets ».
- « Ollama runs locally. We don't see your prompts or data when you run locally. » (FAQ) → « selon Ollama, en local, ils ne voient ni tes questions ni tes données ».
- Modèles cloud + mode local uniquement : `disable_ollama_cloud` dans `~/.ollama/server.json` ou `OLLAMA_NO_CLOUD=1` (FAQ).
- Mémoire : un modèle se charge s'il y a assez de mémoire disponible (mémoire système en CPU, VRAM en GPU) (FAQ, requêtes concurrentes) → limite honnête.

## Liens
- https://github.com/ollama/ollama (README) · https://github.com/ollama/ollama/blob/main/LICENSE
- https://docs.ollama.com/cli · https://docs.ollama.com/faq
- https://ollama.com/library/gemma4/tags

## Visuels
- Logo Ollama : simple-icons 15.0.0 (l'ancien fichier de la bibliothèque était une page d'erreur Wikimedia, remplacé). Logos Apple, Microsoft, Linux : simple-icons.
- Chat « Tu marches sans internet ? », sortie de terminal (« Bonjour ! », liste de modèles) : illustrations, pas des captures réelles.
