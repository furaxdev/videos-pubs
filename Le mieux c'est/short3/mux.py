#!/usr/bin/env python3
"""mux.py : voix + bruitages calés sur les mots-clés → short.mp4 (−14 LUFS comme la référence)."""
import sys,os,json,subprocess,wave,numpy as np
sys.path.insert(0,'/home/user/videos-pubs/identite/voix');import sfx_lib as L
SR=44100;D=float(open('words.js').read().split('DURATION=')[1].rstrip(';'))
W=json.loads(open('words.js').read().split(';window.DURATION')[0][len('window.WORDS='):])
def wq(t,n=0):
    c=0
    for w in W:
        if w[0].replace(',','').replace('.','').replace('«','').replace('»','').replace('?','').strip().lower()==t:
            if c==n:return w[1]
            c+=1
    raise KeyError(t)
def wend(t):
    return [w for w in W if w[0].strip(',.').lower()==t][0][2]
A=dict(vous=.45,oui=wq('tu'),eh=wq('et'),up=wq('uppercut'),prise=wq('prise'),s360=wq('360'),sniper=wq('sniper'),rayon=wq('travers'),cons=wq('grillage'),sinon=wq('sinon'),sans2=wq('farell',1))
ev=[(A['vous']-.1,'whoosh',-20),(A['vous']-.05,'pop',-20),(A['oui']-.15,'whoosh',-20),(A['oui']-.15,'success',-24),
(A['eh']-.05,'error',-18),(A['eh']-.05,'drop_bass',-20),(A['up']-.2,'pop',-20),
(A['up']+.15,'hit',-9),(A['up']+.15,'boom',-18),(A['up']+.5,'swish',-20),
(A['prise']-.1,'pop',-20),(A['prise']+.12,'whoosh',-14),(A['prise']+.55,'slam',-10),(A['prise']+.9,'swoosh_up',-16),
(A['s360']-.05,'pop',-20),(A['s360']+.12,'riser',-18),(A['s360']+.35,'whoosh',-16),
(A['sniper']-.1,'laser',-16),(A['sniper']+.3,'boom',-8),(A['sniper']+.3,'snare',-14),
(A['rayon']-.1,'pop_high',-20),(A['cons']-.05,'crack',-8),(A['cons']-.03,'slam',-9),(A['cons']+.15,'achievement',-18),
]+([] if os.environ.get('SANS_FIN') else [(A['sinon']-.2,'pop',-20),(A['sans2']-.15,'error',-18),(A['sans2']-.1,'thud',-14)])
for k in range(9): ev.append((A['cons']+k*.06,['tick','knock','tap'][k%3],-18))
def rd(p):
    w=wave.open(p);a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
    return a if w.getnchannels()==1 else a.reshape(-1,w.getnchannels()).mean(1)
v=rd('voix/voix.wav');mix=np.zeros(int(D*SR)+SR)
mix[:len(v)]+=v[:len(mix)]
for t,n,db in ev:
    s=L.load(n);s=s.astype(np.float32)
    if s.ndim>1:s=s.mean(1)
    g=10**(db/20);i=int(max(0,t)*SR);mix[i:i+len(s)]+=s[:len(mix)-i]*g
# bips de censure sur les bulles de gros mots (Farell)
tt=np.arange(int(.16*SR))/SR;bip=np.sin(2*np.pi*1000*tt)*np.minimum(1,np.minimum(tt,.16-tt)/.008)
for b in np.arange(.1,A['oui']-.15,.3):
    i=int(b*SR);mix[i:i+len(bip)]+=bip*10**(-24/20)
mix=mix[:int(D*SR)];pk=np.max(np.abs(mix));mix=mix/pk*.9 if pk>.95 else mix
tmp='voix/mix.wav';w=wave.open(tmp,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype(np.int16).tobytes());w.close()
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','video-muette.mp4','-i',tmp,'-af','loudnorm=I=-14:TP=-1.5:LRA=7','-c:v','copy','-c:a','aac','-b:a','192k','-ar','44100','-shortest','si-farell-cour.mp4'],check=True)
print('OK si-farell-cour.mp4')
