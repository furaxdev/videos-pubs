#!/usr/bin/env python3
"""mux.py <lot> : met les sons (bruitages + vrais sons de mèmes) sur lot<N>-muet.mp4 → lot<N>.mp4.
Sons : 'coup:<nom>' = coups réalistes fabriqués (coups.py : poing, poing_fort, pied, claque, craque, chute, slam, souffle…),
'meme:<fichier>' → sons/<fichier>.mp3 (hors dépôt), sinon nom du kit identite/voix/sfx_lib.py (pour la magie des animes)."""
import sys, json, subprocess, os, numpy as np
sys.path.insert(0, '/home/user/videos-pubs/identite/voix'); import sfx_lib as L
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import coups
lot = sys.argv[1]; SR = 44100; ICI = os.path.dirname(os.path.abspath(__file__))
J = json.load(open(os.path.join(ICI, f'sons-lot{lot}.json'))); D = J['DUR']; n = int(D * SR) + SR
def meme(nom):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(ICI, 'sons', nom + '.mp3'), '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'], capture_output=True, check=True)
    a = np.frombuffer(r.stdout, np.int16).astype(np.float32) / 32768; return a / max(1e-6, np.abs(a).max())
mix = np.zeros(n)
for k, (t, nom, db) in enumerate(J['SONS']):
    x = meme(nom[5:]) if nom.startswith('meme:') else coups.gen(nom[5:], k) if nom.startswith('coup:') else L.load(nom).astype(np.float32)
    if x.ndim > 1: x = x.mean(1)
    i = int(max(0, t) * SR); x = x[:max(0, n - i)]; mix[i:i + len(x)] += x * 10 ** (db / 20)
mix = np.tanh(mix * .9)[:int(D * SR)]
w = os.path.join(ICI, f'lot{lot}.wav'); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', str(SR), '-ac', '1', '-i', '-', w], input=(mix * 32767).astype(np.int16).tobytes(), check=True)
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', os.path.join(ICI, f'lot{lot}-muet.mp4'), '-i', w, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', os.path.join(ICI, f'lot{lot}.mp4')], check=True)
os.remove(w); print('OK lot%s.mp4' % lot)
