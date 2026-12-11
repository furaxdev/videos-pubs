#!/usr/bin/env python3
"""Vidéo catalogue du kit de bruitages : python3 build.py → data.js (noms, minutage, enveloppes, spectre par image) puis rendu + mux → kit-bruitages.mp4
Lancer `python3 ../sfx_lib.py` avant si la banque a changé."""
import sys, os, json, subprocess
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.dirname(HERE))
import sfx_lib as L
FPS = 30; SR = L.SR; segs = []; t = 0.; env_n = 56
for cat, names in L.CATS.items():
    for n in names:
        x = L.load(n); d = len(x) / SR; k = np.array_split(np.abs(x), env_n)
        segs.append({'name': n, 'cat': cat, 'start': round(t, 3), 'dur': round(d, 3), 'env': [round(float(a.max()), 2) if len(a) else 0 for a in k]}); t += d + .5
cat = L.load  # noqa
audio = np.concatenate([np.concatenate([L.load(s['name']), np.zeros(int(.5 * SR))]) for s in segs])
total = len(audio) / SR + .6; nf = int(total * FPS) + 1
bands = np.geomspace(80, 16000, 33); win = np.hanning(2048); spec = []
for f in range(nf):
    c = int(f / FPS * SR); seg = audio[max(0, c - 1024):c + 1024]
    if len(seg) < 2048: seg = np.pad(seg, (0, 2048 - len(seg)))
    m = np.abs(np.fft.rfft(seg * win)); fr = np.fft.rfftfreq(2048, 1 / SR); row = []
    for i in range(32):
        v = m[(fr >= bands[i]) & (fr < bands[i + 1])]; db = 20 * np.log10((v.max() if len(v) else 0) / 40 + 1e-6); row.append(round(float(np.clip((db + 60) / 55, 0, 1)), 2))
    spec.append(row)
open(os.path.join(HERE, 'data.js'), 'w').write('const DATA = ' + json.dumps({'segs': segs, 'spec': spec, 'total': round(total, 2)}, ensure_ascii=False, separators=(',', ':')) + ';\n')
L.write(os.path.join(HERE, 'audio.wav'), np.concatenate([audio, np.zeros(int(.6 * SR))]))
print(len(segs), 'sons,', round(total, 1), 's,', nf, 'images')
subprocess.run(['node', os.path.join(HERE, 'render.js')], check=True)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', os.path.join(HERE, 'video.mp4'), '-i', os.path.join(HERE, 'audio.wav'), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', os.path.join(HERE, 'kit-bruitages.mp4')], check=True)
os.remove(os.path.join(HERE, 'video.mp4')); print('OK kit-bruitages.mp4')
