#!/usr/bin/env python3
"""Voix Fish Audio (WAV 44,1 kHz lossless) → voix/voix.wav + words.js + duration.js.
FISH_MODEL=s2.1-pro-free tant que le crédit s1 est épuisé (HTTP 402)."""
import json,os,subprocess,wave,numpy as np
os.makedirs('voix',exist_ok=True);MODEL=os.environ.get('FISH_MODEL','s1');SR=44100;TEMPO=1.10;GAP=.28
VOICE=os.environ.get("FISH_VOICE","d704cf8f1216490cbfbed89955f0e938")  # « Arnold » : la plus proche de la vidéo originale (empreinte vocale)
G='#FFD21F';V='#3DDC84';R='#FF4A3D';B='#4CC3FF'
# (affiché, lu, couleur)
LINES=[[('Tu', 'Tu', 0), ('savais', 'savais', 0), ('que…', 'que', 0)], [('Si', 'Si', 0), ('tu', 'tu', 0), ('dis', 'dis', 0)], [('« La', 'La', '#3DDC84'), ('pizza', 'pizza', '#3DDC84'), ('de', 'de', '#3DDC84'), ('la', 'la', '#3DDC84'), ('mama ! »', 'mamma', '#3DDC84')], [('devant', 'devant', 0), ('Lisana,', 'Lisana', '#FFD21F')], [('elle', 'elle', 0), ('va', 'va', 0), ('vouloir', 'vouloir', 0), ('te', 'te', 0), ('dégommer.', 'dégommer', '#FF4A3D')], [('Donc', 'Donc', 0), ('tu', 'tu', 0), ('dois', 'dois', 0), ('lui', 'lui', 0), ('dire', 'dire', 0)], [('« Pardon !!', 'Pardon !', '#4CC3FF'), ('Je', 'Je', '#4CC3FF'), ('ne', 'ne', '#4CC3FF'), ('voulais', 'voulais', '#4CC3FF'), ('pas', 'pas', '#4CC3FF'), ("t'insulter !! »", "t'insulter", '#4CC3FF')], [('Et', 'Et', 0), ('pas', 'pas', 0), ('lui', 'lui', 0), ('lancer', 'lancer', 0), ('de', 'de', 0), ('la', 'la', 0), ('sauce', 'sauce', '#FF4A3D'), ('tomate,', 'tomate', '#FF4A3D')], [('puis', 'puis', 0), ('te', 'te', 0), ('faire', 'faire', 0), ('tabasser', 'tabasser', '#FF4A3D')], [('pour', 'pour', 0), ('ensuite', 'ensuite', 0), ('te', 'te', 0), ('prendre', 'prendre', 0), ('un', 'un', 0), ('RKO,', 'R K O', '#FF4A3D')], [('et', 'et', 0), ('surtout :', 'surtout', 0), ('ne', 'ne', 0), ('casse', 'casse', '#FF4A3D'), ('jamais', 'jamais', '#FF4A3D'), ('des', 'des', 0), ('spaghettis', 'spaghettis', '#FFD21F'), ('devant', 'devant', 0), ('elle.', 'elle', 0)], [('Car', 'Car', 0), ('sinon', 'sinon', 0), ('elle', 'elle', 0), ('va', 'va', 0), ('te', 'te', 0), ('prendre', 'prendre', 0), ('par', 'par', 0), ('les', 'les', 0), ('pieds,', 'pieds', '#FF4A3D')], [('te', 'te', 0), ('faire', 'faire', 0), ('tourner', 'tourner', '#FF4A3D'), ('à', 'à', 0), ('350 km/h', 'trois cent cinquante kilomètres heure', '#FF4A3D')], [('puis', 'puis', 0), ('te', 'te', 0), ('foutre', 'foutre', 0), ('par', 'par', 0), ('terre', 'terre', 0)], [('et', 'et', 0), ('te', 'te', 0), ('mettre', 'mettre', 0), ('un', 'un', 0), ('Spas 12', 'Spaz douze', '#FF4A3D'), ('dans', 'dans', 0), ('ta', 'ta', 0), ('daronne', 'daronne', '#FFD21F')], [('pour', 'pour', 0), ("t'envoyer", "t'envoyer", 0), ('sur', 'sur', 0), ('Jupiter.', 'Jupiter', '#FFD21F')], [('Car', 'Car', 0), ('sinon', 'sinon', 0), ('tu', 'tu', 0), ('te', 'te', 0), ('retrouves', 'retrouves', 0), ('plus', 'plus', 0), ('sur', 'sur', 0), ('terre…', 'terre', '#4CC3FF')], [('et', 'et', 0), ('avec', 'avec', 0), ('des', 'des', 0), ('Jupitériens', 'Jupitériens', '#FFD21F'), ('qui', 'qui', 0), ('essayent', 'essayent', 0), ('de', 'de', 0), ('te', 'te', 0), ('parler.', 'parler', 0)], [('« Glorbo', 'Glorbo', '#3DDC84'), ('glorbo ? »', 'glorbo', '#3DDC84')]]
TAGS=['[curious]', '[calm]', '[excited] [shouting]', '[serious]', '[serious]', '[calm]', '[crying] [emotional]', '[excited]', '[excited]', '[excited] [shouting]', '[serious]', '[excited]', '[shouting] [excited]', '[excited]', '[shouting] [excited]', '[shouting] [excited]', '[sarcastic]', '[sarcastic] [laughing]', '[curious]']
PUNCT=['…', ' :', '!', ',', '.', ' :', ' !', ',', '', ',', '.', ',', ',', '', '', '.', '…', '.', ' ?']
PAUSE=[0.35, 0.12, 0.3, 0.08, 0.5, 0.12, 0.4, 0.12, 0.06, 0.2, 0.45, 0.08, 0.1, 0.06, 0.06, 0.5, 0.35, 0.25, 0]
VOICES=['d704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', '0a0ad8dc722f44aebce0a149da1aa4d0', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', '4ec55aff25364d1f93998ea26505c2af', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', '9eb4944d78e9400c92b060653d6cf640']
PITCH=[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.4]
HUSS=-1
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
