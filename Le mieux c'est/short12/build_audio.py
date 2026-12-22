#!/usr/bin/env python3
"""Voix Fish Audio (WAV 44,1 kHz lossless) → voix/voix.wav + words.js + duration.js.
FISH_MODEL=s2.1-pro-free tant que le crédit s1 est épuisé (HTTP 402)."""
import json,os,subprocess,wave,numpy as np
os.makedirs('voix',exist_ok=True);MODEL=os.environ.get('FISH_MODEL','s1');SR=44100;TEMPO=1.10;GAP=.28
VOICE=os.environ.get("FISH_VOICE","d704cf8f1216490cbfbed89955f0e938")  # « Arnold » : la plus proche de la vidéo originale (empreinte vocale)
G='#FFD21F';V='#3DDC84';R='#FF4A3D';B='#4CC3FF'
# (affiché, lu, couleur)
LINES=[[('Tu', 'Tu', 0), ('savais', 'savais', 0), ('que…', 'que', 0)], [('Si', 'Si', 0), ('Lucas,', 'Lucas', '#FFD21F'), ('ton', 'ton', 0), ('frère', 'frère', '#FFD21F'), ('de', 'de', 0), ('14', 'quatorze', 0), ('ans,', 'ans', 0), ('te', 'te', 0), ('fait', 'fait', 0), ('chier', 'chier', 0)], [('« Hé,', 'Hé', '#FF9F43'), ('Lisana !', 'Lisana !', '#FF9F43'), ("T'es", "T'es", '#FF9F43'), ('nulle ! »', 'nulle', '#FF9F43')], [('alors', 'alors', 0), ('que', 'que', 0), ("t'es", "t'es", 0), ('dans', 'dans', 0), ('ta', 'ta', 0), ('chambre', 'chambre', 0), ('en', 'en', 0), ('train', 'train', 0), ('de', 'de', 0), ('faire', 'faire', 0), ('un', 'un', 0), ('1v1', 'un contre un', '#4CC3FF'), ('MM2', 'M M deux', '#4CC3FF'), ('contre', 'contre', 0), ('Éden,', 'Éden', '#4CC3FF')], [('qui', 'qui', 0), ('est', 'est', 0), ('chez', 'chez', 0), ('lui,', 'lui', 0)], [('tu', 'tu', 0), ('dois', 'dois', 0), ('appeler', 'appeler', '#3DDC84'), ('ta', 'ta', 0), ('mère', 'mère', '#3DDC84'), ('ou', 'ou', 0), ('lui', 'lui', 0), ('dire', 'dire', 0), ("d'arrêter.", "d'arrêter", '#3DDC84')], [('Et', 'Et', 0), ('pas', 'pas', 0), ('lui', 'lui', 0), ('foutre', 'foutre', 0), ('un', 'un', 0), ('tél', 'tél', '#FF4A3D'), ('dans', 'dans', 0), ('son', 'son', 0), ('crâne,', 'crâne', 0)], [('un', 'un', 0), ('headshot', 'headshot', '#FF4A3D'), ('avec', 'avec', 0), ('le', 'le', 0), ('Ginger', 'Ginger', '#FF4A3D'), ('Scope', 'Scope', '#FF4A3D'), ('de', 'de', 0), ('MM2,', 'M M deux', 0)], [('puis', 'puis', 0), ('lui', 'lui', 0), ('mettre', 'mettre', 0), ('un', 'un', 0), ('RKO,', 'R K O', '#FF4A3D')], [('le', 'le', 0), ('balancer', 'balancer', '#FF4A3D'), ('dans', 'dans', 0), ('le', 'le', 0), ('mur', 'mur', 0)], [('et', 'et', 0), ("l'atomiser", "l'atomiser", '#FF4A3D'), ('sa', 'sa', 0), ('race', 'race', 0), ('au', 'au', 0), ('bazooka', 'bazooka', '#FF4A3D')], [('pour', 'pour', 0), ('le', 'le', 0), ('faire', 'faire', 0), ('atterrir', 'atterrir', 0), ('sur', 'sur', 0), ('Mars', 'Mars', '#4CC3FF'), ('avec', 'avec', 0), ('les', 'les', 0), ('Martiens', 'Martiens', '#3DDC84'), ('choqués.', 'choqués', '#3DDC84')], [('« Bip ?', 'Bip ?', '#3DDC84'), ('Bop ?! »', 'Bop', '#3DDC84')], [('Et', 'Et', 0), ('pendant', 'pendant', 0), ("qu'il", "qu'il", 0), ('parle', 'parle', 0), ('avec', 'avec', 0), ('les', 'les', 0), ('Martiens,', 'Martiens', '#3DDC84')], [('tu', 'tu', 0), ('lui', 'lui', 0), ('prends', 'prends', 0), ('sa', 'sa', 0), ('moto-cross', 'moto-cross', '#FF4A3D'), ('en', 'en', 0), ('faisant', 'faisant', 0), ('le', 'le', 0)], [('« Huss', '', '#FFD21F'), ('Huss', '', '#FFD21F'), ('Huss »', '', '#FFD21F')], [('Car', 'Car', 0), ('sinon', 'sinon', 0), ('tu', 'tu', 0), ('te', 'te', 0), ('retrouves', 'retrouves', 0), ('sans', 'sans', 0), ('frère', 'frère', '#FFD21F'), ('et…', 'et', 0)], [('avec', 'avec', 0), ('ton', 'ton', 0), ('pote', 'pote', '#FFD21F'), ('chokbar.', 'chokbar', '#FFD21F')]]
TAGS=['[curious]', '[annoyed]', '[mocking] [teasing]', '[calm]', '[calm]', '[calm]', '[excited] [shouting]', '[shouting]', '[shouting] [excited]', '[shouting]', '[shouting] [excited]', '[excited]', '[surprised] [shocked]', '[calm]', '[excited]', '', '[sarcastic]', '[sarcastic] [laughing]']
PUNCT=['…', '', '!', ',', ',', '.', ',', ',', ',', '', '', '.', ' ?!', ',', '', '', '…', '.']
PAUSE=[0.4, 0.15, 0.25, 0.05, 0.25, 0.4, 0.1, 0.1, 0.1, 0.06, 0.06, 0.12, 0.35, 0.1, 0.06, 0.3, 0.5, 0]
VOICES=['d704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', '4ec55aff25364d1f93998ea26505c2af', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', '9eb4944d78e9400c92b060653d6cf640', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938']
PITCH=[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.35, 1, 1, 1, 1, 1]
HUSS=15
def sh(*a):subprocess.run(a,check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
def rd(p):
    w=wave.open(p);a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768;return a
parts=[];t=0.0;words=[]
for i,L in enumerate(LINES):
    say=TAGS[i]+" "+" ".join(x[1] for x in L)+PUNCT[i]
    raw=f'voix/l{i}.wav'
    if i==HUSS:                                  # les vrais « Huss Huss Huss » du TikTok original (@larpniverse)
        sh("ffmpeg","-y","-ss","2.22","-t","0.74","-i","voix/huss-original-src.wav","-af","afade=t=in:d=0.02,afade=t=out:st=0.68:d=0.06","-ar",str(SR),"-ac","1",f'voix/f{i}.wav')
        a=rd(f'voix/f{i}.wav'); a=a/max(1e-6,np.abs(a).max())*.85; d=len(a)/SR; parts.append((t,a))
        for x,o in zip(L,(0.05,0.28,0.47)): words.append([x[0],round(t+o,2),round(t+o+.2,2),x[2] or None])
        t+=d+PAUSE[i]; continue
    if not(os.environ.get('REUSE') and os.path.exists(raw)):
        body=json.dumps({"text":say,"reference_id":VOICES[i],"format":"wav","sample_rate":SR,"normalize":True,"latency":"normal"})
        subprocess.run(["curl","-sS","-f","-o",raw,"-X","POST","https://api.fish.audio/v1/tts","-H","Content-Type: application/json","-H","Authorization: Bearer proxy-injected","-H","model: "+MODEL,"-d",body],check=True)
    fin=f'voix/f{i}.wav'
    sh("ffmpeg","-y","-i",raw,"-af","silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.03,areverse,atempo=%s"%TEMPO+("" if PITCH[i]==1 else ",asetrate=%d,aresample=%d,atempo=%.4f"%(SR*PITCH[i],SR,1/PITCH[i])),"-ar",str(SR),"-ac","1",fin)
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
