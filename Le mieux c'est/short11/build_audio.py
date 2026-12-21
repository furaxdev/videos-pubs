#!/usr/bin/env python3
"""Voix Fish Audio (WAV 44,1 kHz lossless) → voix/voix.wav + words.js + duration.js.
FISH_MODEL=s2.1-pro-free tant que le crédit s1 est épuisé (HTTP 402)."""
import json,os,subprocess,wave,numpy as np
os.makedirs('voix',exist_ok=True);MODEL=os.environ.get('FISH_MODEL','s1');SR=44100;TEMPO=1.10;GAP=.28
VOICE=os.environ.get("FISH_VOICE","d704cf8f1216490cbfbed89955f0e938")  # « Arnold » : la plus proche de la vidéo originale (empreinte vocale)
G='#FFD21F';V='#3DDC84';R='#FF4A3D';B='#4CC3FF'
# (affiché, lu, couleur)
LINES=[
 [("Dans","Dans",0),("cette","cette",0),("ville,","ville",0),("à","à",0),("chaque","chaque",0),("fois","fois",0),("que","que",0),("tu","tu",0),("dis","dis",0),("« Meow »,","Miaou",G)],
 [("tout","tout",0),("le","le",0),("monde","monde",0),("autour","autour",0),("de","de",0),("toi","toi",0),("se","se",0),("transforme","transforme",0),("en","en",0),("chat","chat",G),("pendant","pendant",0),("une","une",0),("minute.","minute",B)],
 [("Moi,","Moi",0),("c'est","c'est",0),("Timéo,","Timéo",B)],
 [("et","et",0),("pour","pour",0),("faire","faire",0),("chier","chier",0),("les","les",0),("gens,","gens",0),("je","je",0),("dis","dis",0),("« Meow »","Miaou",G),("tout","tout",0),("le","le",0),("temps.","temps",0)],
 [("Un","Un",0),("jour,","jour",0),("la","la",0),("brute","brute",R),("de","de",0),("l'école,","l'école",0),("Dylan,","Dylan",R),("a","a",0),("dit","dit",0),("« Meow »","Miaou",G)],
 [("juste","juste",0),("pour","pour",0),("me","me",0),("voir","voir",0),("me","me",0),("transformer.","transformer",0)],
 [("Puis","Puis",0),("quand","quand",0),("il","il",0),("a","a",0),("vu","vu",0),("que","que",0),("j'étais","j'étais",0),("un","un",0),("chat","chat",G),("noir,","noir",0)],
 [("il","il",0),("a","a",0),("dit","dit",0),("«","",0),("Oh,","Oh",0),("regardez,","regardez",0),("un","un",0),("noir","noir",R),("! »","",0)],
 [("Toute","Toute",0),("l'école","l'école",0),("a","a",0),("rigolé.","rigolé",0)],
 [("Pour","Pour",0),("me","me",0),("venger,","venger",V),("j'ai","j'ai",0),("crié","crié",0)],
 [("« MEEEEEOW","Miiiiiiiaaaaaouuuuu",R),("! »","",0)],
 [("Dylan","Dylan",R),("s'est","s'est",0),("transformé,","transformé",0),("et","et",0),("tout","tout",0),("le","le",0),("monde","monde",0),("s'est","s'est",0),("moqué","moqué",0),("quand","quand",0),("ils","ils",0),("ont","ont",0),("vu","vu",0),("qu'il","qu'il",0),("était","était",0),("noir.","noir",0)],
 [("Je","Je",0),("suis","suis",0),("allé","allé",0),("chez","chez",0),("lui,","lui",0),("puis","puis",0),("j'ai","j'ai",0),("dit","dit",0),("«","",0),("Ce","Ce",0),("n'est","n'est",0),("pas","pas",0),("grave.","grave",V),("»","",0)],
 [("Puis","Puis",0),("une","une",0),("souris","souris",R),("géante","géante",R),("est","est",0),("apparue","apparue",0),("dans","dans",0),("la","la",0),("ville.","ville",0)],
 [("Tout","Tout",0),("le","le",0),("monde","monde",0),("avait","avait",0),("peur","peur",R),("!","",0),("Mais","Mais",0),("pas","pas",0),("moi.","moi",B)],
 [("J'ai","J'ai",0),("crié","crié",0),("« Meow ! »","Miaou !",G)],
 [("Puis","Puis",0),("toute","toute",0),("la","la",0),("ville","ville",0),("s'est","s'est",0),("transformée.","transformée",G)],
 [("J'ai","J'ai",0),("crié","crié",0),("«","",0),("À","À",0),("l'attaque","l'attaque",R),("! »","",0)],
 [("Tout","Tout",0),("le","le",0),("monde","monde",0),("a","a",0),("chassé","chassé",R),("la","la",0),("souris…","souris",0)],
 [("on","on",0),("a","a",0),("fait","fait",0),("un","un",0),("bon","bon",0),("festin","festin",G),("!","",0)],
 [("Like","Like",R),("et","et",0),("abonne-toi","abonne-toi",R),("si","si",0),("tu","tu",0),("veux","veux",0),("te","te",0),("transformer","transformer",0),("en","en",0),("petit","petit",0),("chaton","chaton",G),("tout","tout",0),("mignon","mignon",G),("!","",0)],
 [("AU","Au",R),("REVOIR","revoir",R),("!!!","",0)]]
TAGS=['[mysterious]','[mysterious]','[confident]','[mischievous] [laughing]','[serious]','[annoyed]','[sad]','[mocking] [laughing]','[sad]','[angry]','[shouting] [screaming]','[laughing]','[gentle]','[scared] [excited]','[scared]','[confident] [shouting]','[excited]','[shouting] [excited]','[excited]','[satisfied]','[excited]','[shouting] [excited]']
PUNCT=[',','.',',','.','','.',',','!','.',' :','!','.','.','.','.','!','.','!','…','!','!','!']
PAUSE=[.12,.45,.15,.45,.15,.4,.12,.3,.4,.15,.4,.4,.45,.3,.3,.25,.3,.2,.12,.5,.45,0]
CROWD=21
def sh(*a):subprocess.run(a,check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
def rd(p):
    w=wave.open(p);a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768;return a
parts=[];t=0.0;words=[]
for i,L in enumerate(LINES):
    say=TAGS[i]+" "+" ".join(x[1] for x in L)+PUNCT[i]
    raw=f'voix/l{i}.wav'
    if not(os.environ.get('REUSE') and os.path.exists(raw)):
        body=json.dumps({"text":say,"reference_id":VOICE,"format":"wav","sample_rate":SR,"normalize":True,"latency":"normal"})
        subprocess.run(["curl","-sS","-f","-o",raw,"-X","POST","https://api.fish.audio/v1/tts","-H","Content-Type: application/json","-H","Authorization: Bearer proxy-injected","-H","model: "+MODEL,"-d",body],check=True)
    fin=f'voix/f{i}.wav'
    sh("ffmpeg","-y","-i",raw,"-af","silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.03,areverse,atempo=%s"%TEMPO,"-ar",str(SR),"-ac","1",fin)
    if i==CROWD:
        lay=[]
        for j,(r,dl) in enumerate([(1,0),(.82,.03),(1.18,.05),(1.35,.02),(.92,.07),(1.08,.04)]):
            o=f'voix/c{j}.wav';sh("ffmpeg","-y","-i",fin,"-af","asetrate=%d,aresample=%d,atempo=%.4f,adelay=%d"%(SR*r,SR,1/r,dl*1000),"-ar",str(SR),"-ac","1",o);lay.append(rd(o))
        n=max(len(x) for x in lay);a=np.zeros(n)
        for x in lay:a[:len(x)]+=x*.42
    else:a=rd(fin)
    d=len(a)/SR;parts.append((t,a))
    # timings par mot : répartition proportionnelle à la longueur du texte lu
    wt=[max(2,len(x[1].replace(' ',''))) if x[1] else .01 for x in L];tot=sum(wt);c=t
    for x,w in zip(L,wt):
        e=c+d*w/tot;words.append([x[0],round(c,2),round(e,2),x[2] or None]);c=e
    t+=d+PAUSE[i]
D=round(t+1.2,2);mix=np.zeros(int(D*SR)+SR)
for s,a in parts:mix[int(s*SR):int(s*SR)+len(a)]+=a
mix=mix[:int(D*SR)];w=wave.open('voix/voix.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(mix,-1,1)*32767).astype(np.int16).tobytes());w.close()
open('words.js','w').write('window.WORDS='+json.dumps(words,ensure_ascii=False)+';window.DURATION='+str(D)+';')
print('durée',D,'mots',len(words));print([ (w[0],w[1]) for w in words])
