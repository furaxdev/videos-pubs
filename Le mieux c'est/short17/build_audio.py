#!/usr/bin/env python3
"""Voix Fish Audio (WAV 44,1 kHz lossless) → voix/voix.wav + words.js + duration.js.
FISH_MODEL=s2.1-pro-free tant que le crédit s1 est épuisé (HTTP 402)."""
import json,os,subprocess,wave,numpy as np
os.makedirs('voix',exist_ok=True);MODEL=os.environ.get('FISH_MODEL','s1');SR=44100;TEMPO=1.10;GAP=.28
VOICE=os.environ.get("FISH_VOICE","d704cf8f1216490cbfbed89955f0e938")  # « Arnold » : la plus proche de la vidéo originale (empreinte vocale)
G='#FFD21F';V='#3DDC84';R='#FF4A3D';B='#4CC3FF'
# (affiché, lu, couleur)
LINES=[[('Dans', 'Dans', 0), ('cette', 'cette', 0), ('ville,', 'ville', 0), ('quand', 'quand', 0), ('un', 'un', 0), ('funk', 'funk', '#FFD21F'), ('passe,', 'passe', 0)], [('personne', 'personne', 0), ('peut', 'peut', 0), ('se', 'se', 0), ('retenir.', 'retenir', '#FF4A3D')], [('Ce', 'Ce', 0), ('jour-là,', 'jour-là', 0), ('le', 'le', 0), ('feu', 'feu', '#12B76A'), ('venait', 'venait', 0), ('de', 'de', 0), ('passer', 'passer', 0), ('au', 'au', 0), ('vert.', 'vert', '#12B76A')], [('Mais', 'Mais', 0), ('Éden', 'Éden', '#FFD21F'), ('avait', 'avait', 0), ('les', 'les', 0), ('fenêtres', 'fenêtres', 0), ('ouvertes.', 'ouvertes', '#FF4A3D')], [('Le', 'Le', 0), ('livreur', 'livreur', '#FFD21F'), ('a', 'a', 0), ('lâché', 'lâché', '#FF4A3D'), ('sa', 'sa', 0), ('pizza.', 'pizza', 0)], [("L'agent", "L'agent", '#FFD21F'), ('de', 'de', 0), ('la', 'la', 0), ('circulation', 'circulation', 0), ('a', 'a', 0), ('arrêté', 'arrêté', '#FF4A3D'), ('de', 'de', 0), ('diriger.', 'diriger', 0)], [('Sur', 'Sur', 0), ('le', 'le', 0), ('chantier,', 'chantier', '#FFB020'), ('le', 'le', 0), ('marteau-piqueur', 'marteau-piqueur', 0), ('était', 'était', 0), ('déjà', 'déjà', 0), ('sur', 'sur', 0), ('le', 'le', 0), ('tempo.', 'tempo', '#FF4A3D')], [('Même', 'Même', 0), ('le', 'le', 0), ('chien', 'chien', '#FFD21F'), ('du', 'du', 0), ('voisin.', 'voisin', 0), ('Même', 'Même', 0), ('les', 'les', 0), ('pigeons.', 'pigeons', '#4CC3FF')], [('En', 'En', 0), ('six', 'six', 0), ('minutes :', 'minutes', 0), ('trois', 'trois', '#FF4A3D'), ('kilomètres', 'kilomètres', '#FF4A3D'), ('de', 'de', 0), ('bouchon.', 'bouchon', 0)], [('Et', 'Et', 0), ('personne', 'personne', 0), ('ne', 'ne', 0), ('klaxonnait.', 'klaxonnait', 0), ('Tout', 'Tout', 0), ('le', 'le', 0), ('monde', 'monde', 0), ('bougeait.', 'bougeait', '#12B76A')], [('Le', 'Le', 0), ('maire', 'maire', '#FFD21F'), ('est', 'est', 0), ('venu', 'venu', 0), ('régler', 'régler', 0), ('ça', 'ça', 0), ('lui-même.', 'lui-même', '#FF4A3D')], [('Il', 'Il', 0), ('est', 'est', 0), ('sorti', 'sorti', 0), ('de', 'de', 0), ('sa', 'sa', 0), ('voiture,', 'voiture', 0), ('très', 'très', 0), ('énervé.', 'énervé', '#FF4A3D')], [('Il', 'Il', 0), ('a', 'a', 0), ('tenu', 'tenu', 0), ('quatre', 'quatre', '#FFD21F'), ('secondes.', 'secondes', '#FF4A3D')], [('Depuis,', 'Depuis', 0), ('le', 'le', 0), ('feu', 'feu', '#12B76A'), ('est', 'est', 0), ('resté', 'resté', 0), ('vert.', 'vert', '#12B76A')], [('Et', 'Et', 0), ('la', 'la', 0), ('ville', 'ville', 0), ('a', 'a', 0), ('mis', 'mis', 0), ('des', 'des', 0), ('enceintes', 'enceintes', '#FFD21F'), ('à', 'à', 0), ('chaque', 'chaque', 0), ('carrefour.', 'carrefour', '#4CC3FF')]]
TAGS=['[calm]', '[mysterious]', '[calm]', '[sarcastic]', '[surprised]', '[sarcastic]', '[serious]', '[excited]', '[serious]', '[mysterious]', '[serious]', '[angry]', '[sarcastic]', '[calm]', '[proud]']
PUNCT=['', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.', '.']
PAUSE=[0.06, 3.5, 0.9, 1.1, 1.2, 1.2, 1.3, 1.4, 1.2, 1.3, 0.9, 0.9, 1.6, 1.1, 4.0]
VOICES=['d704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938']
PITCH=[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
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
