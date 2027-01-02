#!/usr/bin/env python3
"""Voix d'une vidéo daily en 2 passes, fenêtres calées automatiquement.
usage : voix2.py <dossier>   (lit <dossier>/lignes.json = [{"text","say","col"}…], la 1re ligne peut avoir "emo")
1. narration.py avec des fenêtres larges → durées parlées ;
2. fenêtres = 0,1 + durée + 0,4 s (0,5 s pour la dernière) → narration.json, REUSE=1 (pas de nouvelle synthèse) ;
3. écrit timing.js et remplace le bloc NARR de scene.js (entre « // NARR-BEGIN » et « // NARR-END »)."""
import json, os, re, subprocess, sys
D = os.path.abspath(sys.argv[1]); HERE = os.path.dirname(os.path.abspath(__file__))
lines = json.load(open(f"{D}/lignes.json"))
for l in lines: l.setdefault("say", l["text"])
def wnar(win, dur):
    json.dump({"voice": "6d3a8a05a287483ab32da9891d7f7fc9", "speed": 1.22, "duration": round(dur, 2),
               "lines": [{**{k: v for k, v in l.items() if k != "col"}, "start": round(a, 2), "end": round(b, 2)} for l, (a, b) in zip(lines, win)]},
              open(f"{D}/narration.json", "w"), ensure_ascii=False, indent=1)
def run(env=None): subprocess.run(["python3", f"{HERE}/narration.py", f"{D}/narration.json", f"{D}/voix"], check=True, env=env)
if not os.environ.get("SKIP1"):
    wnar([(i * 12, i * 12 + 11.7) for i in range(len(lines))], len(lines) * 12); run()
info = json.load(open(f"{D}/voix/timing.json")); win = []; t = 0.0
for k, x in enumerate(info):
    d = x["end"] - x["start"]; a = t; b = a + 0.1 + d + (0.4 if k < len(info) - 1 else 0.5); win.append((round(a, 2), round(b, 2))); t = round(b, 2)
wnar(win, t); run(dict(os.environ, REUSE="1"))
info = json.load(open(f"{D}/voix/timing.json"))
open(f"{D}/timing.js", "w").write("const TIMING = " + json.dumps([[x["start"], x["end"]] for x in info]) + ";\n")
js = ",\n".join(f"  [{a}, {b}, {json.dumps(l['text'], ensure_ascii=False)}, C.{l.get('col', 'blue')}]" for l, (a, b) in zip(lines, win))
sp = f"{D}/scene.js"
if os.path.exists(sp):
    s = open(sp).read(); s = re.sub(r"// NARR-BEGIN.*?// NARR-END", "// NARR-BEGIN\nconst NARR = [\n" + js + "\n];\n// NARR-END", s, flags=re.S)
    s = re.sub(r"DURATION = [0-9.]+", f"DURATION = {t}", s); open(sp, "w").write(s)
for k, ((a, b), x) in enumerate(zip(win, info)): print(f"{k:2d} {a:6.2f}-{b:6.2f} parlé {x['start']:.2f}-{x['end']:.2f}  {lines[k]['text'][:60]}")
print("durée", t)
