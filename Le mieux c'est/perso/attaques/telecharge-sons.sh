#!/bin/bash
# Télécharge (et découpe si besoin) les vrais sons des mèmes listés dans sons.json vers sons/ (hors dépôt).
cd "$(dirname "$0")"; mkdir -p sons
python3 - <<'PY'
import json, subprocess, os
for k, v in json.load(open('sons.json')).items():
    if k == '_' or os.path.exists(f'sons/{k}.mp3'): continue
    subprocess.run(['curl', '-sS', '-m', '40', '-A', 'Mozilla/5.0', v['url'], '-o', f'sons/{k}_src.mp3'], check=True)
    if 'debut' in v: subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'sons/{k}_src.mp3', '-ss', str(v['debut']), '-to', str(v['fin']), '-af', 'afade=t=out:st=%g:d=0.08' % (v['fin'] - v['debut'] - .08), f'sons/{k}.mp3'], check=True); os.remove(f'sons/{k}_src.mp3')
    else: os.rename(f'sons/{k}_src.mp3', f'sons/{k}.mp3')
    print(k, 'ok')
PY
