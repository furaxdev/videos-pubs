#!/usr/bin/env python3
"""Voix Fish Audio (WAV 44,1 kHz lossless) → voix/voix.wav + words.js + duration.js.
FISH_MODEL=s2.1-pro-free tant que le crédit s1 est épuisé (HTTP 402)."""
import json,os,subprocess,wave,numpy as np
os.makedirs('voix',exist_ok=True);MODEL=os.environ.get('FISH_MODEL','s1');SR=44100;TEMPO=1.16;GAP=.30
G='#FFD21F';V='#3DDC84';R='#FF4A3D';B='#4CC3FF'
# (affiché, lu, couleur)
LINES=[
 [("Si","Si",0),("Farell","Farell",G),("te","te",0),("fait","fait",0),("chier,","chier",0)],
 [("tu","tu",0),("dois","dois",0),("le","le",0),("dire","dire",0),("au","au",0),("CPE","C P E",V)],
 [("et","et",0),("pas","pas",0),("lui","lui",0),("mettre","mettre",0),("un","un",0),("uppercut,","uppercut",R),("une","une",0),("prise","prise",0),("de","de",0),("catch,","catch",R)],
 [("et","et",0),("un","un",0),("360","trois cent soixante",R),("no","no",0),("scope","scope",0),("au","au",0),("sniper","sniper",B)],
 [("pour","pour",0),("l'envoyer","l'envoyer",0),("à","à",0),("travers","travers",0),("le","le",0),("grillage.","grillage",R)],
 [("Sinon,","Sinon",0),("tu","tu",0),("vas","vas",0),("finir","finir",0),("sans","sans",0),("Farell","Farell",G),("et","et",0),("en","en",0),("retenue.","retenue",G)]]
def sh(*a):subprocess.run(a,check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
def rd(p):
    w=wave.open(p);a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768;return a
parts=[];t=0.0;words=[]
for i,L in enumerate(LINES):
    say=" ".join(x[1] for x in L)
    raw=f'voix/l{i}.wav'
    if not(os.environ.get('REUSE') and os.path.exists(raw)):
        body=json.dumps({"text":say,"reference_id":"6d3a8a05a287483ab32da9891d7f7fc9","format":"wav","sample_rate":SR,"normalize":True,"latency":"normal"})
        subprocess.run(["curl","-sS","-f","-o",raw,"-X","POST","https://api.fish.audio/v1/tts","-H","Content-Type: application/json","-H","Authorization: Bearer proxy-injected","-H","model: "+MODEL,"-d",body],check=True)
    fin=f'voix/f{i}.wav'
    sh("ffmpeg","-y","-i",raw,"-af","silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.03,areverse,atempo=%s"%TEMPO,"-ar",str(SR),"-ac","1",fin)
    a=rd(fin);d=len(a)/SR;parts.append((t,a))
    # timings par mot : répartition proportionnelle à la longueur du texte lu
    wt=[max(2,len(x[1].replace(' ',''))) for x in L];tot=sum(wt);c=t
    for x,w in zip(L,wt):
        e=c+d*w/tot;words.append([x[0],round(c,2),round(e,2),x[2] or None]);c=e
    t+=d+GAP
D=round(t-GAP+1.0,2);mix=np.zeros(int(D*SR)+SR)
for s,a in parts:mix[int(s*SR):int(s*SR)+len(a)]+=a
mix=mix[:int(D*SR)];w=wave.open('voix/voix.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(mix,-1,1)*32767).astype(np.int16).tobytes());w.close()
open('words.js','w').write('window.WORDS='+json.dumps(words,ensure_ascii=False)+';window.DURATION='+str(D)+';')
print('durée',D,'mots',len(words));print([ (w[0],w[1]) for w in words])
