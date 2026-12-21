#!/usr/bin/env python3
"""Voix Fish Audio (WAV 44,1 kHz lossless) → voix/voix.wav + words.js + duration.js.
FISH_MODEL=s2.1-pro-free tant que le crédit s1 est épuisé (HTTP 402)."""
import json,os,subprocess,wave,numpy as np
os.makedirs('voix',exist_ok=True);MODEL=os.environ.get('FISH_MODEL','s1');SR=44100;TEMPO=1.10;GAP=.28
VOICE=os.environ.get("FISH_VOICE","d704cf8f1216490cbfbed89955f0e938")  # « Arnold » : la plus proche de la vidéo originale (empreinte vocale)
G='#FFD21F';V='#3DDC84';R='#FF4A3D';B='#4CC3FF'
# (affiché, lu, couleur)
LINES=[
 [("Tu","Tu",0),("savais","savais",0),("que…","que",0)],
 [("Si","Si",0),("le","le",0),("livreur","livreur",G),("te","te",0),("dit","dit",0),("« Bon","« Bon",0),("appétit ! »","appétit ! »",0)],
 [("tu","tu",0),("dois","dois",0),("juste","juste",0),("lui","lui",0),("dire","dire",0),("« Merci. »","« Merci. »",V)],
 [("Et","Et",0),("pas","pas",0),("sortir","sortir",0),("le","le",0),("pistolet","pistolet",R),("pour","pour",0),("lui","lui",0),("en","en",0),("mettre","mettre",0),("une","une",0),("dans","dans",0),("sa","sa",0),("grand-mère,","grand-mère",B)],
 [("le","le",0),("fusil","fusil",R),("à","à",0),("pompe","pompe",R),("dans","dans",0),("sa","sa",0),("tante,","tante",B)],
 [("la","la",0),("minigun","minigun",R),("dans","dans",0),("tout","tout",0),("son","son",0),("arbre","arbre",B),("généalogique,","généalogique",B)],
 [("puis","puis",0),("lui","lui",0),("voler","voler",0),("sa","sa",0),("trottinette","trottinette",R),("en","en",0),("faisant","faisant",0),("le","le",0)],
 [("« Huss","",G),("Huss","",G),("Huss »","",G)],
 [("avec","avec",0),("plus","plus",0),("mille","mille",B),("d'aura.","d'ora",B)],
 [("Sinon","Sinon",0),("tu","tu",0),("te","te",0),("retrouves","retrouves",0),("sans","sans",0),("livreur,","livreur",G),("sans","sans",0),("pizza,","pizza",G),("et…","et",0)],
 [("avec","avec",0),("une","une",0),("étoile","étoile",G),("sur","sur",0),("l'appli.","l'appli",G)]]
TAGS=['[curious]','[excited]','[calm]','[excited] [shouting]','[shouting]','[shouting] [excited]','[excited]','','[excited] [laughing]','[sarcastic]','[sarcastic] [laughing]']
PUNCT=['…','','.',',',',',',','','','.','…','.']
PAUSE=[.4,.2,.3,.12,.1,.12,.06,.08,.45,.5,0]
def sh(*a):subprocess.run(a,check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
def rd(p):
    w=wave.open(p);a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768;return a
parts=[];t=0.0;words=[]
for i,L in enumerate(LINES):
    say=TAGS[i]+" "+" ".join(x[1] for x in L)+PUNCT[i]
    raw=f'voix/l{i}.wav'
    if i==7:                                  # les vrais « Huss Huss Huss » du TikTok original (@larpniverse)
        sh("ffmpeg","-y","-ss","2.22","-t","0.74","-i","voix/huss-original-src.wav","-af","afade=t=in:d=0.02,afade=t=out:st=0.68:d=0.06","-ar",str(SR),"-ac","1",f'voix/f{i}.wav')
        a=rd(f'voix/f{i}.wav'); a=a/max(1e-6,np.abs(a).max())*.85; d=len(a)/SR; parts.append((t,a))
        for x,o in zip(L,(0.05,0.28,0.47)): words.append([x[0],round(t+o,2),round(t+o+.2,2),x[2] or None])
        t+=d+PAUSE[i]; continue
    if not(os.environ.get('REUSE') and os.path.exists(raw)):
        body=json.dumps({"text":say,"reference_id":VOICE,"format":"wav","sample_rate":SR,"normalize":True,"latency":"normal"})
        subprocess.run(["curl","-sS","-f","-o",raw,"-X","POST","https://api.fish.audio/v1/tts","-H","Content-Type: application/json","-H","Authorization: Bearer proxy-injected","-H","model: "+MODEL,"-d",body],check=True)
    fin=f'voix/f{i}.wav'
    sh("ffmpeg","-y","-i",raw,"-af","silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.03,areverse,atempo=%s"%TEMPO,"-ar",str(SR),"-ac","1",fin)
    a=rd(fin);d=len(a)/SR;parts.append((t,a))
    # timings par mot : répartition proportionnelle à la longueur du texte lu
    wt=[max(2,len(x[1].replace(' ',''))) for x in L];tot=sum(wt);c=t
    for x,w in zip(L,wt):
        e=c+d*w/tot;words.append([x[0],round(c,2),round(e,2),x[2] or None]);c=e
    t+=d+PAUSE[i]
D=round(t+1.2,2);mix=np.zeros(int(D*SR)+SR)
for s,a in parts:mix[int(s*SR):int(s*SR)+len(a)]+=a
mix=mix[:int(D*SR)];w=wave.open('voix/voix.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(mix,-1,1)*32767).astype(np.int16).tobytes());w.close()
open('words.js','w').write('window.WORDS='+json.dumps(words,ensure_ascii=False)+';window.DURATION='+str(D)+';')
print('durée',D,'mots',len(words));print([ (w[0],w[1]) for w in words])
