#!/usr/bin/env python3
"""Rires et cris d'enfants (voix Fish) pour l'ambiance : voix/rires.wav, voix/cris.wav, voix/attaque.wav."""
import json,subprocess,wave,numpy as np,os
SR=44100;KIDS=['391e6298c484429c96e1409bfaa9256f','96c237d3298e4ca289361b01d7922f13','9eb4944d78e9400c92b060653d6cf640','a602bac499c24a2184258351d3319bdd']
def tts(txt,v,o):
    if os.path.exists(o):return
    b=json.dumps({"text":txt,"reference_id":v,"format":"wav","sample_rate":SR,"normalize":True,"latency":"normal"})
    subprocess.run(["curl","-sS","-f","-o",o,"-X","POST","https://api.fish.audio/v1/tts","-H","Content-Type: application/json","-H","Authorization: Bearer proxy-injected","-H","model: s2.1-pro-free","-d",b],check=True)
def rd(p):
    w=wave.open(p);a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
    return a if w.getnchannels()==1 else a.reshape(-1,w.getnchannels()).mean(1)
def foule(nom,txt,dl=.18):
    m=np.zeros(SR*6)
    for j,v in enumerate(KIDS):
        r=f'voix/{nom}{j}.wav';tts(txt,v,r);a=rd(r);i=int(j*dl*SR);m[i:i+len(a)]+=a[:len(m)-i]*.45
    nz=np.nonzero(np.abs(m)>.01)[0];m=m[:nz[-1]+1] if len(nz) else m
    w=wave.open(f'voix/{nom}.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(m,-1,1)*32767).astype(np.int16).tobytes());w.close()
foule('rires','[laughing] Ha ha ha ha ! Ha ha ha !')
foule('cris','[screaming] Aaaaaah ! Au secours !',.12)
foule('attaque','[shouting] Miaou ! Miaou !',.1)
