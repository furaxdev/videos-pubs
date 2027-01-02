# Sources — Le MCP expliqué (vidéo du 16/01/2027, intemporelle)

## Faits vérifiés (lus le 02/01/2027)
- Anthropic, « Introducing the Model Context Protocol », 25 nov. 2024 : « Today, we're open-sourcing the Model Context Protocol (MCP), a new standard for connecting AI assistants to the systems where data lives » ; « Every new data source requires its own custom implementation » → « avant, chaque nouvelle source de données demandait son propre branchement ».
- Documentation (« What is MCP? ») : « Think of MCP like a USB-C port for AI applications ».
- Spécification (version en vigueur 2026-07-28, même vue d'ensemble que 2025-06-18) : Hosts (applications d'IA), Clients (connecteurs dans l'hôte), Servers (services qui fournissent contexte et capacités) ; JSON-RPC 2.0 ; serveurs → Resources, Prompts, Tools.
- Sécurité (spécification) : « Tools represent arbitrary code execution » ; « Hosts must obtain explicit user consent before invoking any tool » ; « descriptions of tool behavior such as annotations should be considered untrusted, unless obtained from a trusted server ».
- Simplification assumée dans la voix : « l'application d'IA est le client » (la spécification distingue l'hôte et ses clients).

## Liens
- https://www.anthropic.com/news/model-context-protocol
- https://modelcontextprotocol.io/specification/2026-07-28 · https://modelcontextprotocol.io/specification/versioning
- https://modelcontextprotocol.io/docs/getting-started/intro

## Visuels
- Logos Anthropic, GitHub, Slack, Notion (bibliothèque) ; emblème Claude : simple-icons 15.0.0 (ajouté sous le nom `claudeicon`).
- Prise USB-C, branchements « app 1/2/3 », serveurs agenda/fichiers, fenêtre « Autoriser l'outil « créer_evenement » ? » : illustrations.
