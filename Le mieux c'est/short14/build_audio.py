#!/usr/bin/env python3
"""Voix Fish Audio (WAV 44,1 kHz lossless) → voix/voix.wav + words.js + duration.js.
FISH_MODEL=s2.1-pro-free tant que le crédit s1 est épuisé (HTTP 402)."""
import json,os,subprocess,wave,numpy as np
os.makedirs('voix',exist_ok=True);MODEL=os.environ.get('FISH_MODEL','s1');SR=44100;TEMPO=1.10;GAP=.28
VOICE=os.environ.get("FISH_VOICE","d704cf8f1216490cbfbed89955f0e938")  # « Arnold » : la plus proche de la vidéo originale (empreinte vocale)
G='#FFD21F';V='#3DDC84';R='#FF4A3D';B='#4CC3FF'
# (affiché, lu, couleur)
LINES=[[('Dans', 'Dans', 0), ('cette', 'cette', 0), ('ville,', 'ville', 0), ('quand', 'quand', 0), ('« Allô', 'Allô', '#FFD21F'), ('Doudou »', 'Doudou', '#FFD21F'), ('passe,', 'passe', 0), ('personne', 'personne', 0), ('peut', 'peut', 0), ('se', 'se', 0), ('retenir.', 'retenir', '#FF4A3D')], [('Alors', 'Alors', 0), ('le', 'le', 0), ('maire', 'maire', '#4CC3FF'), ('a', 'a', 0), ('organisé', 'organisé', 0), ('un', 'un', 0), ('concours.', 'concours', '#FFD21F')], [('« Le', 'Le', '#4CC3FF'), ('dernier', 'dernier', '#4CC3FF'), ('qui', 'qui', '#4CC3FF'), ('résiste', 'résiste', '#4CC3FF'), ('gagne', 'gagne', '#4CC3FF'), ('un', 'un', '#4CC3FF'), ('million ! »', 'million', '#4CC3FF')], [('Ils', 'Ils', 0), ('étaient', 'étaient', 0), ('huit.', 'huit', '#FFD21F')], [('Mamie', 'Mamie', 0), ('Ginette', 'Ginette', '#FFD21F'), ('a', 'a', 0), ('tenu', 'tenu', 0), ('une', 'une', '#FF4A3D'), ('seconde.', 'seconde', 0)], [('Tonton', 'Tonton', 0), ('Momo,', 'Momo', '#FFD21F'), ('deux', 'deux', '#FF4A3D'), ('secondes.', 'secondes', 0)], [('Coach', 'Coach', 0), ('Kévin', 'Kévin', '#FFD21F'), ('et', 'et', 0), ('Chef', 'Chef', 0), ('Luigi', 'Luigi', '#FFD21F'), ('ont', 'ont', 0), ('craqué', 'craqué', '#FF4A3D'), ('ensemble.', 'ensemble', 0)], [('Dylan', 'Dylan', '#FFD21F'), ('a', 'a', 0), ('pleuré…', 'pleuré', 0), ('puis', 'puis', 0), ('il', 'il', 0), ('a', 'a', 0), ('craqué.', 'craqué', '#FF4A3D')], [('Lucas', 'Lucas', '#FFD21F'), ('a', 'a', 0), ('tenu', 'tenu', 0), ('dix', 'dix', '#FF4A3D'), ('secondes.', 'secondes', 0)], [('Lisana', 'Lisana', '#FFD21F'), ('en', 'en', 0), ('a', 'a', 0), ('tenu', 'tenu', 0), ('trente.', 'trente', '#FF4A3D'), ('Et', 'Et', 0), ('puis', 'puis', 0), ('son', 'son', 0), ('pied', 'pied', '#FF4A3D'), ('a', 'a', 0), ('bougé…', 'bougé', 0)], [('Il', 'Il', 0), ('restait', 'restait', 0), ('plus', 'plus', 0), ("qu'Éden.", "qu'Éden", '#FFD21F')], [('« Montez', 'Montez', '#4CC3FF'), ('le', 'le', '#4CC3FF'), ('son ! »', 'son', '#4CC3FF')], [('Sa', 'Sa', 0), ('jambe', 'jambe', '#4CC3FF'), ('a', 'a', 0), ('tremblé.', 'tremblé', 0), ('Ses', 'Ses', 0), ('yeux', 'yeux', '#4CC3FF'), ('ont', 'ont', 0), ('pleuré.', 'pleuré', 0)], [('Mais', 'Mais', 0), ('Éden', 'Éden', '#FFD21F'), ('a', 'a', 0), ('résisté !', 'résisté', '#3DDC84')], [('« Mais', 'Mais', '#FF8FB1'), ('comment', 'comment', '#FF8FB1'), ("t'as", "t'as", '#FF8FB1'), ('fait ?! »', 'fait', '#FF8FB1')], [("« J'ai", "J'ai", '#4CC3FF'), ('pensé', 'pensé', '#4CC3FF'), ('à', 'à', '#4CC3FF'), ('mes', 'mes', '#4CC3FF'), ('devoirs', 'devoirs', '#4CC3FF'), ('de', 'de', '#4CC3FF'), ('maths. »', 'maths', '#4CC3FF')], [('Et', 'Et', 0), ('toi,', 'toi', '#FFD21F'), ('tu', 'tu', 0), ('tiens', 'tiens', 0), ('combien', 'combien', 0), ('de', 'de', 0), ('temps ?', 'temps', 0)]]
TAGS=['[mysterious]', '[calm]', '[excited] [shouting]', '[serious]', '[sarcastic]', '[sarcastic]', '[excited]', '[sarcastic] [laughing]', '[calm]', '[mysterious]', '[serious]', '[angry] [shouting]', '[mysterious]', '[excited] [shouting]', '[surprised] [angry]', '[calm] [proud]', '[curious]']
PUNCT=['.', '.', ' !', '.', '.', '.', '.', '.', '.', '…', '.', '!', '.', '!', ' ?', '.', ' ?']
PAUSE=[6.35, 0.2, 0.3, 0.55, 1.5, 1.1, 1.3, 1.2, 1.2, 1.5, 0.25, 2.6, 0.3, 0.9, 0.25, 0.5, 4.0]
VOICES=['d704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', '9f0935a47689459480b820ed3f6d782d', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', '9f0935a47689459480b820ed3f6d782d', 'd704cf8f1216490cbfbed89955f0e938', 'd704cf8f1216490cbfbed89955f0e938', '391e6298c484429c96e1409bfaa9256f', '4ec55aff25364d1f93998ea26505c2af', 'd704cf8f1216490cbfbed89955f0e938']
PITCH=[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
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
