#!/usr/bin/env python3
"""Recale words.js sur les temps mot à mot de Whisper (même ordre), garde la répartition proportionnelle en secours."""
import json,re,subprocess,numpy as np
from faster_whisper import WhisperModel
txt=open('words.js').read();W=json.loads(txt.split(';window.DURATION')[0][len('window.WORDS='):]);D=txt.split('DURATION=')[1]
r=subprocess.run(['ffmpeg','-v','error','-i','voix/voix.wav','-ac','1','-ar','16000','-f','s16le','-'],capture_output=True).stdout
y=np.frombuffer(r,np.int16).astype(np.float32)/32768
ww=[]
for s in WhisperModel('small',compute_type='int8').transcribe(y,language='fr',word_timestamps=True)[0]:
    for w in s.words:
        t=w.word.strip()
        if ww and (t.startswith("'") or not re.sub(r"[^\w]","",t)): ww[-1][0]+=t;ww[-1][2]=w.end;continue
        ww.append([t,w.start,w.end])
n=lambda s:re.sub(r"[^a-z0-9]","",s.lower().replace('î','i').replace('ç','c').replace('é','e').replace('è','e').replace('ê','e').replace('à','a'))
j=0
for w in W:
    k=n(w[0]);k='miaou' if k.startswith('me') and 'ow' in k else k
    if not k: continue
    for jj in range(j,min(j+3,len(ww))):
        if n(ww[jj][0])==k or (k=='rko' and 'rko' in n(ww[jj][0])) or (k=='5350' and '5350' in n(ww[jj][0])) or (k=='kmh' and 'km' in n(ww[jj][0])):
            w[1]=round(ww[jj][1],2);j=jj+1;break
for a,b in zip(W,W[1:]): a[2]=round(max(a[1]+.08,min(a[2],b[1])),2)
open('words.js','w').write('window.WORDS='+json.dumps(W,ensure_ascii=False)+';window.DURATION='+D)
print([(w[0],w[1]) for w in W])
