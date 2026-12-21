#!/usr/bin/env python3
"""mux.py : voix + bruitages calés sur les mots → le-chat.mp4 (−14 LUFS comme la référence)."""
import sys,json,subprocess,wave,re,unicodedata,math,numpy as np
sys.path.insert(0,'/home/user/videos-pubs/identite/voix');import sfx_lib as L
SR=44100;txt=open('words.js').read();D=float(txt.split('DURATION=')[1].rstrip(';'));W=json.loads(txt.split(';window.DURATION')[0][len('window.WORDS='):])
def k(s):return re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',s.lower()).encode('ascii','ignore').decode())
def wq(t,n=0):
    c=0
    for w in W:
        if k(w[0])==t:
            if c==n:return w[1]
            c+=1
    raise KeyError(t)
A=dict(si=wq('si'),tu=wq('tu',1),car=wq('caresser'),et=wq('et'),prendre=wq('prendre'),d360=wq('360'),le3=wq('le',2),bomb=wq('bombarder'),puis=wq('puis'),lancer=wq('lancer'),ciel=wq('ciel'),ret=wq('retourne'),cr7=wq('cr7'),sinon=wq('sinon'),sans=wq('sans'),sans2=wq('sans',1))
f0=A['bomb']+.05;f1=A['puis']-.2;thr=A['lancer']+.05;hit=A['ret']+.7
ev=[(0.05,'pop',-20),(.3,'heartbeat',-22),(A['si']-.05,'whoosh',-20),(A['tu']-.1,'whoosh',-20),(A['tu']+.1,'heart',-18),(A['car']+.1,'success',-22),(A['car']+.3,'sparkle',-22),
(A['et']-.05,'error',-18),(A['et']-.05,'drop_bass',-20),(A['prendre']-.05,'whoosh',-16),(A['d360']-.05,'swoosh_up',-14),(A['d360']+.25,'whoosh',-14),(A['d360']+.55,'pop_low',-14),
(A['le3']-.06,'whoosh',-18),(A['bomb'],'rise_tension',-18),(f0,'drop_bass',-12)]
t=f0
while t<f1: ev.append((t,'snare',-24)); ev.append((t+.02,'plip',-24)); t+=.067
ev+=[(f1+.1,'stamp',-14),(f1+.15,'pop_high',-16),
(A['puis']-.06,'whoosh',-16),(thr,'swoosh_up',-10),(thr+.1,'flutter',-16),(A['ciel']+.1,'riser',-16),
(A['ret']-.1,'reverse_whoosh',-16),(hit-.33,'swish',-14),(hit,'boom',-8),(hit,'kick',-6),(hit,'crack',-10),(hit+.05,'hit',-8),(hit+.4,'thud',-10),(hit+.7,'sparkle_up',-14),(hit+.75,'ding',-16),
(A['cr7']-.05,'clap',-14),(A['cr7']+.45,'slam',-12),(A['cr7']+.5,'achievement',-16),
(A['sinon']-.25,'reverse_whoosh',-16),(A['sans']-.1,'error',-18),(A['sans2']-.05,'error',-18),(A['sans2']+.3,'page_turn',-16)]
def rd(p):
    w=wave.open(p);a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
    return a if w.getnchannels()==1 else a.reshape(-1,w.getnchannels()).mean(1)
v=rd('voix/voix.wav');mix=np.zeros(int(D*SR)+SR);mix[:len(v)]+=v[:len(mix)]
for t,n,db in ev:
    s=L.load(n).astype(np.float32)
    if s.ndim>1:s=s.mean(1)
    g=10**(db/20);i=int(max(0,t)*SR);mix[i:i+len(s)]+=s[:len(mix)-i]*g
mix=mix[:int(D*SR)];pk=np.max(np.abs(mix));mix=mix/pk*.9 if pk>.95 else mix
tmp='voix/mix.wav';w=wave.open(tmp,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype(np.int16).tobytes());w.close()
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','video-muette.mp4','-i',tmp,'-af','loudnorm=I=-14:TP=-1.5:LRA=7','-c:v','copy','-c:a','aac','-b:a','192k','-ar','44100','-shortest','le-chat.mp4'],check=True)
print('OK le-chat.mp4')
