#!/usr/bin/env python3
"""Voix v2 « plus d'émotion » : Fish s2.1 avec balises d'émotion par ligne ([shouting], [excited]…),
chaque ligne recalée (atempo) sur la fenêtre de la v1 pour garder les sous-titres et le rendu tels quels."""
import json,os,subprocess,wave,numpy as np
SR=44100;MODEL=os.environ.get('FISH_MODEL','s2.1-pro-free')
TAGS=['[shouting] [angry]','[excited]','[excited] [shouting]','[shouting] [excited]','[shouting] [laughing]','[sarcastic]']
PUNCT=['!','!','!','!','!','.']
src=open('build_audio.py').read();LINES=eval(src.split('LINES=')[1].split('\ndef sh')[0],{'G':1,'V':1,'R':1,'B':1})
W=json.loads(open('words.js').read().split(';window.DURATION')[0][len('window.WORDS='):]);D=float(open('words.js').read().split('DURATION=')[1].rstrip(';'))
def rd(p):
    w=wave.open(p);return np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
mix=np.zeros(int(D*SR)+SR);k=0
NL=int(os.environ.get('NLINES',len(LINES)))
for i,L in enumerate(LINES):
    if i>=NL: break
    s0=W[k][1];s1=W[k+len(L)-1][2];k+=len(L);win=s1-s0
    say=TAGS[i]+' '+" ".join(x[1] for x in L)+PUNCT[i];raw=f'voix/e{i}.wav'
    if not(os.environ.get('REUSE') and os.path.exists(raw)):
        body=json.dumps({"text":say,"reference_id":"6d3a8a05a287483ab32da9891d7f7fc9","format":"wav","sample_rate":SR,"normalize":True,"latency":"normal"})
        subprocess.run(["curl","-sS","-f","-o",raw,"-X","POST","https://api.fish.audio/v1/tts","-H","Content-Type: application/json","-H","Authorization: Bearer proxy-injected","-H","model: "+MODEL,"-d",body],check=True)
    tr=f'voix/et{i}.wav'
    subprocess.run(["ffmpeg","-v","error","-y","-i",raw,"-af","silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.03,areverse,silenceremove=start_periods=1:start_threshold=-48dB:start_silence=0.03,areverse","-ar",str(SR),"-ac","1",tr],check=True)
    n=len(rd(tr))/SR;f=n/win
    fin=f'voix/ef{i}.wav'
    subprocess.run(["ffmpeg","-v","error","-y","-i",tr,"-af",f"atempo={f:.4f}","-ar",str(SR),"-ac","1",fin],check=True)
    a=rd(fin);j=int(s0*SR);mix[j:j+len(a)]+=a[:len(mix)-j]
    print(i,TAGS[i],'brut %.2fs → fenêtre %.2fs (×%.2f)'%(n,win,f))
mix=mix[:int(D*SR)];pk=np.abs(mix).max();mix*=.95/pk if pk>.95 else 1
w=wave.open('voix/voix.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype(np.int16).tobytes());w.close()
