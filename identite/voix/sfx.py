#!/usr/bin/env python3
"""Bruitages d'une vidéo : sfx.py <dossier-projet> <nom-mp4-sans-ext>
1. lit les temps dans scene.js (NARR, WIPES, éventuel window.SFX = [[t,'son',dB],…]) ;
2. place : whoosh à chaque wipe, pop à chaque début de phrase, frappe de clavier + clic + ding sur l'appel « Commente… », éclat sur « FuraxDev », cœur + cloche sur « Like et abonne-toi » ;
3. mixe sous la voix (sons discrets, −24 à −18 dB) → voix/mix.wav, puis remplace l'audio du mp4 (voix + bruitages).
Vérifie ensuite la sonie (cible −16 LUFS).  Sons : sfx_lib.py (synthèse numpy, sans licence)."""
import sys, os, json, subprocess, wave, re
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import sfx_lib as L
proj = os.path.abspath(sys.argv[1]); name = sys.argv[2]
cues = json.loads(subprocess.check_output(['node', os.path.join(HERE, 'cues.js'), proj]).decode())
narr, wipes, word = cues['narr'], cues['wipes'], cues['word']
for f in L.LIB:  # banque (régénérée si absente)
    if not os.path.exists(os.path.join(HERE, 'sfx', f + '.wav')): subprocess.run([sys.executable, os.path.join(HERE, 'sfx_lib.py')], check=True); break
ev = []   # (temps, son, dB)
for i, (a, b, text) in enumerate(narr):
    if any(abs(a - w) < .05 for w in wipes): continue
    if text.startswith('Commente') or text.startswith('Moi, c') or text.startswith('Like et'): continue
    ev.append((a + .05, 'pop', -22))
for w in wipes: ev.append((w - .28, 'whoosh', -17))
ci = next((i for i, n in enumerate(narr) if n[2].startswith('Commente')), None)
if ci is not None:
    k0 = narr[ci][0]
    ev.append((k0 + .08, 'pop', -22))
    for j in range(len(word)): ev.append((k0 + .45 + j / 9, 'tick', -20))
    ev.append((k0 + 1.38, 'click', -19)); ev.append((k0 + 1.55, 'swish', -22)); ev.append((k0 + 1.85, 'ding', -20))
    ev.append((k0 + 2.45, 'pop', -20))
for i, (a, b, text) in enumerate(narr):
    if text.startswith('Moi, c'): ev += [(a + .22, 'sparkle', -21), (a + .65, 'pop', -22)]
    if text.startswith('Like et'): ev += [(a + .12, 'swish', -23), (a + .82, 'heart', -17), (a + 1.45, 'bell', -19), (a + 1.1, 'pop', -24)]
ev += [tuple(x) for x in cues['extra']]
dur = narr[-1][1] + .6; SR = L.SR; out = np.zeros(int(dur * SR))
for t, s, db in ev:
    x = L.load(s) * 10 ** (db / 20); i = int(t * SR)
    if i < 0 or i >= len(out): continue
    n = min(len(x), len(out) - i); out[i:i + n] += x[:n]
out = np.clip(out, -1, 1)
wav = os.path.join(proj, 'voix', 'sfx.wav')
with wave.open(wav, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out * 32767).astype('<i2').tobytes())
mix = os.path.join(proj, 'voix', 'mix.wav'); mp4 = os.path.join(proj, name + '.mp4'); tmp = mp4 + '.tmp.mp4'
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', os.path.join(proj, 'voix', 'voix.wav'), '-i', wav, '-filter_complex', '[0:a]aresample=48000,apad[v];[1:a]aresample=48000,apad[s];[v][s]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95', '-t', f'{dur:.2f}', '-ar', '48000', mix], check=True)
subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', mp4, '-i', mix, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', '-f', 'mp4', tmp], check=True); os.replace(tmp, mp4)
r = subprocess.run(['ffmpeg', '-nostats', '-i', mp4, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
lu = re.findall(r'I:\s+(-?[\d.]+) LUFS', r); print(f'{len(ev)} bruitages · sonie finale {lu[-1] if lu else "?"} LUFS (cible −16) → {mp4}')
