#!/usr/bin/env python3
"""Voix Fish Audio (WAV 44,1 kHz lossless) → voix/voix.wav + words.js + duration.js.
FISH_MODEL=s2.1-pro-free tant que le crédit s1 est épuisé (HTTP 402)."""
import json,os,subprocess,wave,numpy as np
os.makedirs('voix',exist_ok=True);MODEL=os.environ.get('FISH_MODEL','s1');SR=44100;TEMPO=1.10;GAP=.28
VOICE=os.environ.get("FISH_VOICE","d704cf8f1216490cbfbed89955f0e938")  # « Arnold » : la plus proche de la vidéo originale (empreinte vocale)
G='#FFD21F';V='#3DDC84';R='#FF4A3D';B='#4CC3FF'
# (affiché, lu, couleur)
LINES=[[('Quand', 'Quand', 0), ('le', 'le', 0)], [('« Huss', '', '#FFD21F'), ('Huss', '', '#FFD21F'), ('Huss »', '', '#FFD21F')], [('passe,', 'passe', 0), ('personne', 'personne', 0), ('peut', 'peut', 0), ('se', 'se', 0), ('retenir.', 'retenir', '#FF4A3D')], [('À', 'À', 0), ("l'école,", "l'école", '#FFD21F'), ('le', 'le', 0), ('prof', 'prof', 0), ('a', 'a', 0), ('craqué', 'craqué', '#FF4A3D'), ('en', 'en', 0), ('premier.', 'premier', 0)], [('Puis', 'Puis', 0), ('la', 'la', 0), ('présentatrice', 'présentatrice', 0), ('du', 'du', 0), ('journal.', 'journal', '#FFD21F'), ('En', 'En', 0), ('direct.', 'direct', '#FF4A3D')], [('Et', 'Et', 0), ('le', 'le', 0), ('dentiste…', 'dentiste', '#FFD21F'), ('en', 'en', 0), ('plein', 'plein', 0), ('travail.', 'travail', '#FF4A3D')], [('En', 'En', 0), ('dix', 'dix', 0), ('minutes,', 'minutes', 0), ('huit', 'huit', 0), ('milliards', 'milliards', '#FFD21F'), ('de', 'de', 0), ('personnes', 'personnes', 0), ('bougeaient', 'bougeaient', 0), ('la', 'la', 0), ('tête…', 'tête', 0), ('en', 'en', 0), ('même', 'même', '#FF4A3D'), ('temps.', 'temps', 0)], [('Alors', 'Alors', 0), ('la', 'la', 0), ('Terre', 'Terre', '#4CC3FF'), ("s'est", "s'est", 0), ('mise', 'mise', 0), ('à', 'à', 0), ('bouger', 'bouger', 0), ('la', 'la', 0), ('tête', 'tête', 0), ('aussi.', 'aussi', '#FF4A3D')], [('Elle', 'Elle', 0), ('est', 'est', 0), ('sortie', 'sortie', 0), ('de', 'de', 0), ('son', 'son', 0), ('orbite…', 'orbite', '#FF4A3D'), ('et', 'et', 0), ('elle', 'elle', 0), ('a', 'a', 0), ('foncé', 'foncé', 0), ('sur', 'sur', 0), ('Jupiter.', 'Jupiter', '#FFD21F')], [('« Eh', 'Eh', '#3DDC84'), ('oh !', 'oh', '#3DDC84'), ('Moins', 'Moins', '#3DDC84'), ('fort,', 'fort', '#3DDC84'), ('là ! »', 'là', '#3DDC84')], [('Pour', 'Pour', 0), ('sauver', 'sauver', 0), ('le', 'le', 0), ('monde,', 'monde', 0), ('il', 'il', 0), ('fallait', 'fallait', 0), ('couper', 'couper', '#FF4A3D'), ('le', 'le', 0), ('son.', 'son', '#FF4A3D')], [('Éden', 'Éden', '#FFD21F'), ("s'est", "s'est", 0), ('dévoué.', 'dévoué', 0)], [('Mais', 'Mais', 0), ('à', 'à', 0), ('chaque', 'chaque', 0), ('huss,', 'huss', '#FFD21F'), ('il', 'il', 0), ('ratait', 'ratait', '#FF4A3D'), ('le', 'le', 0), ('bouton.', 'bouton', 0)], [('« Éden !', 'Éden', '#FF8FB1'), ('La', 'La', '#FF8FB1'), ('tête !', 'tête', '#FF8FB1'), ('Avec', 'Avec', '#FF8FB1'), ('la', 'la', '#FF8FB1'), ('tête ! »', 'tête', '#FF8FB1')], [('Silence.', 'Silence', '#4CC3FF')], [('La', 'La', 0), ('Terre', 'Terre', 0), ('était', 'était', 0), ('sauvée.', 'sauvée', '#3DDC84')], [('Par', 'Par', 0), ('contre…', 'contre', 0), ('Jupiter…', 'Jupiter', '#FFD21F')]]
TAGS=['[calm]', '', '[mysterious]', '[calm]', '[sarcastic]', '[mysterious]', '[serious]', '[surprised]', '[excited] [shouting]', '[angry] [shouting]', '[serious]', '[proud]', '[sarcastic]', '[shouting] [excited]', '[whispering]', '[relieved]', '[mysterious]']
PUNCT=['', '', '.', '.', '.', '.', '.', '.', '!', ' !', '.', '.', '.', ' !', '.', '.', '…']
PAUSE=[0.04, 0.08, 3.6, 1.0, 1.1, 1.2, 0.5, 1.7, 0.3, 0.35, 0.25, 0.3, 1.9, 1.5, 0.9, 0.45, 4.4]
VOICES=['d704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', '9eb4944d78e9400c92b060653d6cf640', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'bd39d84756eb4087b92378eea7aafaf8', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938']
PITCH=[1, 1, 1, 1, 1, 1, 1, 1, 1, 1.35, 1, 1, 1, 1, 1, 1, 1]
HUSS=1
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
