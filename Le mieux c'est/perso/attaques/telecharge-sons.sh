#!/bin/bash
# Télécharge les vrais sons des mèmes listés dans sons.json vers sons/ (hors dépôt).
cd "$(dirname "$0")"; mkdir -p sons
python3 -c "import json;[print(k,v) for k,v in json.load(open('sons.json')).items() if k!='_']" | while read k u; do [ -f "sons/$k.mp3" ] || curl -sS -m 40 -A "Mozilla/5.0" "$u" -o "sons/$k.mp3" && echo "$k ok"; done
