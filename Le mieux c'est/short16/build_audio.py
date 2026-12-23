#!/usr/bin/env python3
"""Voix Fish Audio (WAV 44,1 kHz lossless) → voix/voix.wav + words.js + duration.js.
FISH_MODEL=s2.1-pro-free tant que le crédit s1 est épuisé (HTTP 402)."""
import json,os,subprocess,wave,numpy as np
os.makedirs('voix',exist_ok=True);MODEL=os.environ.get('FISH_MODEL','s1');SR=44100;TEMPO=1.10;GAP=.28
VOICE=os.environ.get("FISH_VOICE","d704cf8f1216490cbfbed89955f0e938")  # « Arnold » : la plus proche de la vidéo originale (empreinte vocale)
G='#FFD21F';V='#3DDC84';R='#FF4A3D';B='#4CC3FF'
# (affiché, lu, couleur)
LINES=[[('Quand', 'Quand', 0), ('le', 'le', 0)], [('« Huss', '', '#FFD21F'), ('Huss', '', '#FFD21F'), ('Huss »', '', '#FFD21F')], [('passe,', 'passe', 0), ('personne', 'personne', 0), ('peut', 'peut', 0), ('se', 'se', 0), ('retenir.', 'retenir', '#FF4A3D')], [('Ce', 'Ce', 0), ('soir-là,', 'soir-là', 0), ("c'était", "c'était", 0), ('la', 'la', 0), ('finale.', 'finale', '#FFD21F')], [('Dernière', 'Dernière', 0), ('minute,', 'minute', 0), ('dernier', 'dernier', 0), ('penalty.', 'penalty', '#FF4A3D')], [('Et', 'Et', 0), ('le', 'le', 0), ('DJ', 'didjé', 0), ('du', 'du', 0), ('stade', 'stade', 0), ("s'est", "s'est", 0), ('trompé', 'trompé', '#FF4A3D'), ('de', 'de', 0), ('bouton.', 'bouton', '#FFD21F')], [('Le', 'Le', 0), ('gardien', 'gardien', '#FFD21F'), ('a', 'a', 0), ('craqué', 'craqué', '#FF4A3D'), ('en', 'en', 0), ('premier.', 'premier', 0)], [('Puis', 'Puis', 0), ('le', 'le', 0), ('tireur.', 'tireur', '#FFD21F'), ('Puis', 'Puis', 0), ("l'arbitre.", "l'arbitre", '#FF4A3D')], [('Soixante', 'Soixante', 0), ('mille', 'mille', '#FFD21F'), ('personnes', 'personnes', 0), ('dans', 'dans', 0), ('les', 'les', 0), ('tribunes.', 'tribunes', 0), ('En', 'En', 0), ('même', 'même', '#FF4A3D'), ('temps.', 'temps', 0)], [('Le', 'Le', 0), ('penalty', 'penalty', 0), ('est', 'est', 0), ('parti', 'parti', 0), ('sur', 'sur', 0), ('le', 'le', 0), ('parking.', 'parking', '#FF4A3D')], [('Plus', 'Plus', 0), ('personne', 'personne', 0), ("n'arrivait", "n'arrivait", 0), ('à', 'à', 0), ('tirer', 'tirer', 0), ('droit.', 'droit', '#FF4A3D')], [('Et', 'Et', 0), ('là,', 'là', 0), ('Éden,', 'Éden', '#FFD21F'), ('ramasseur', 'ramasseur', 0), ('de', 'de', 0), ('balles,', 'balles', 0), ('a', 'a', 0), ('voulu', 'voulu', 0), ('rendre', 'rendre', '#3DDC84'), ('le', 'le', 0), ('ballon.', 'ballon', 0)], [('Il', 'Il', 0), ("l'a", "l'a", 0), ('lancé…', 'lancé', '#FFD21F'), ('en', 'en', 0), ('hochant', 'hochant', 0), ('la', 'la', 0), ('tête.', 'tête', '#FF4A3D')], [('Le', 'Le', 0), ('gardien', 'gardien', 0), ('hochait', 'hochait', 0), ('aussi.', 'aussi', 0), ('Il', 'Il', 0), ("n'a", "n'a", 0), ('rien', 'rien', 0), ('vu', 'vu', 0), ('passer.', 'passer', '#FF4A3D')], [('BUT !', 'Buuut', '#3DDC84')], [('Éden', 'Éden', '#FFD21F'), ('a', 'a', 0), ('gagné', 'gagné', '#3DDC84'), ('la', 'la', 0), ('finale', 'finale', 0), ('en', 'en', 0), ('rendant', 'rendant', 0), ('le', 'le', 0), ('ballon.', 'ballon', 0)], [('Et', 'Et', 0), ('pendant', 'pendant', 0), ('la', 'la', 0), ('remise', 'remise', 0), ('du', 'du', 0), ('trophée…', 'trophée', '#FFD21F')]]
TAGS=['[calm]', '', '[mysterious]', '[calm]', '[serious]', '[sarcastic]', '[surprised]', '[sarcastic]', '[excited]', '[sarcastic]', '[serious]', '[mysterious]', '[excited]', '[sarcastic]', '[shouting] [excited]', '[proud]', '[mysterious]']
PUNCT=['', '', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', ' !', '.', '…']
PAUSE=[0.04, 0.08, 3.4, 0.9, 1.5, 0.55, 1.0, 1.1, 1.6, 1.1, 1.5, 0.5, 0.9, 0.75, 1.5, 1.0, 4.2]
VOICES=['d704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', '9f0935a47689459480b820ed3f6d782d', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938']
PITCH=[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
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
