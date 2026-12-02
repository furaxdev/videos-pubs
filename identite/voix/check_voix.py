#!/usr/bin/env python3
"""Transcrit chaque ligne finale (faster-whisper) et la compare au texte : détecte les mots mal prononcés."""
import json,sys,re,soundfile as sf,librosa
from faster_whisper import WhisperModel
d=sys.argv[1];info=json.load(open(f"{d}/timing.json"));m=WhisperModel("small",device="cpu",compute_type="int8")
n=lambda s:re.sub(r"[^a-z0-9 ]","",re.sub(r"['’-]"," ",s.lower().replace("é","e").replace("è","e").replace("ê","e").replace("à","a").replace("ç","c").replace("ô","o")))
for l in info:
    a,sr=sf.read(f"{d}/f{l['i']}.wav",dtype="float32");a=librosa.resample(a,orig_sr=sr,target_sr=16000)
    t=" ".join(s.text.strip() for s in m.transcribe(a,language="fr")[0]);ok=n(t).split()==n(l["text"]).split()
    print(("OK  " if ok else "DIFF"),l["i"],"|",l["text"],"|",t)
