#!/usr/bin/env python3
"""mux.py : voix + bruitages calés sur les mots → le-livreur.mp4 (−14 LUFS comme la référence)."""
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
A=dict(si=wq('si'),bon=wq('bon'),tu=wq('tu',1),merci=wq('merci'),et=wq('et'),pistolet=wq('pistolet'),gm=wq('grandmere'),le2=wq('le',2),pompe=wq('pompe'),tante=wq('tante'),la=wq('la'),minigun=wq('minigun'),puis=wq('puis'),mille=wq('mille'),sinon=wq('sinon'),sans=wq('sans'),sans1=wq('sans',1),avec2=wq('avec',1))
f1=A['gm']-.12;pump=A['pompe']-.05;f2=A['tante']-.05;mg0=A['minigun']+.3;mg1=A['puis']-.25
ev=[(0.05,'pop',-20),(.1,'knock',-14),(.35,'knock',-14),(.6,'ding',-18),(A['si']-.05,'whoosh',-20),(A['tu']-.1,'whoosh',-20),(A['merci']+.1,'success',-22),
(A['et']-.05,'error',-18),(A['et']-.05,'drop_bass',-20),(A['pistolet']-.05,'lock',-14),(f1-.25,'reverse_whoosh',-16),(f1,'boom',-8),(f1,'snap',-6),(f1+.06,'hit',-8),(f1+.3,'swish',-14),(f1+.5,'thud',-12),
(A['le2']-.06,'whoosh',-18),(pump,'lock',-10),(pump+.15,'click',-10),(f2,'boom',-4),(f2,'crack',-8),(f2+.05,'hit',-8),(f2+.4,'thud',-10),(f2+.45,'flutter',-14),
(A['la']-.06,'whoosh',-18),(A['minigun'],'rise_tension',-16)]
t=mg0
while t<mg1: ev.append((t,'snare',-23)); ev.append((t+.017,'tick',-28)); t+=.067
ev+=[(mg0,'drop_bass',-12),(mg0+.6,'crack',-12),(mg0+.9,'thud',-14),(mg0+1.2,'crack',-12),
(A['puis']-.06,'whoosh',-16),(A['puis']+.3,'slide',-16),(A['mille']-.05,'level_up',-14),(A['mille']+.1,'sparkle_up',-16),
(A['sinon']-.25,'reverse_whoosh',-16),(A['sans']-.1,'error',-18),(A['sans1']-.05,'error',-18),(A['avec2']-.08,'notif_double',-12),(A['avec2']+.4,'error',-16)]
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
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','video-muette.mp4','-i',tmp,'-af','loudnorm=I=-14:TP=-1.5:LRA=7','-c:v','copy','-c:a','aac','-b:a','192k','-ar','44100','-shortest','le-livreur.mp4'],check=True)
print('OK le-livreur.mp4')
