#!/usr/bin/env python3
"""mux.py : voix + bruitages calés sur les mots → le-frere.mp4 (−14 LUFS comme la référence)."""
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
A=dict(si=wq('si'),chier=wq('chier'),he=wq('he'),alors=wq('alors'),tu=wq('tu',1),ou=wq('ou'),et=wq('et'),tel=wq('tel'),un2=wq('un',2),scope=wq('scope'),puis=wq('puis'),rko=wq('rko'),le4=wq('le',1),mur=wq('mur'),
 et2=wq('et',1),bazooka=wq('bazooka'),pour=wq('pour'),mars=wq('mars'),martiens=wq('martiens'),bip=wq('bip'),et3=wq('et',2),tu3=wq('tu',2),moto=wq('motocross'),car=wq('car'),sans=wq('sans'),avec3=wq('avec',3))
thr=A['tel']-.25;hit=A['tel']+.12;fire=A['scope']-.05;land=A['rko']+.2;wall=A['mur'];boom=A['bazooka']+.35;landM=A['mars']+.05
ev=[(0.05,'pop',-20)]
t=.1
while t<A['alors']-.1: ev.append((t,'key1' if int(t*10)%2 else 'key2',-30)); t+=.23
ev+=[(A['si']-.05,'whoosh',-20),(A['he'],'tap',-20),(A['he']+.3,'tap',-20),(A['alors']-.05,'whoosh',-18),(A['alors']+.45,'zoom_in',-16),(A['alors']+.9,'mouse_click',-20),(A['alors']+1.6,'mouse_click',-20),
 (A['tu']-.08,'whoosh',-20),(A['tu']+.1,'beep_double',-20),(A['ou']-.05,'success',-22),(A['et']-.04,'error',-18),(A['et']-.04,'drop_bass',-20),
 (thr,'swish',-14),(hit,'hit',-8),(hit,'crack',-12),(hit+.1,'thud',-14),(A['un2']-.05,'lock',-14),(fire-.3,'rise_tension',-20),(fire,'boom',-10),(fire,'snap',-8),(fire+.08,'hit',-10),(fire+.5,'thud',-14),
 (A['puis']-.06,'whoosh',-16),(A['rko']-.32,'swish',-14),(land,'slam',-8),(land,'thud',-8),(A['le4']-.06,'swoosh_up',-16),(wall-.3,'whoosh',-14),(wall,'boom',-10),(wall,'crack',-8),(wall+.1,'thud',-10),
 (A['et2']-.04,'lock',-12),(A['bazooka']-.1,'laser',-16),(A['bazooka']-.1,'whoosh',-12),(boom,'boom',-4),(boom,'drop_bass',-8),(A['pour']-.05,'riser',-16),(landM-.5,'swoosh_down',-14),(landM,'boom',-8),(landM,'thud',-8),
 (A['martiens']+.1,'error',-20),(A['bip']-.05,'beep',-18),(A['et3']-.04,'swish',-20),(A['tu3']-.06,'whoosh',-18),(A['moto']+.3,'rise_tension',-14),(A['car']-.1,'reverse_whoosh',-16),(A['sans']-.1,'error',-18),(A['avec3']-.05,'notif_double',-14),(A['avec3']+.3,'error',-16)]
t=A['moto']+.3
while t<A['car']-.1: ev.append((t,'static',-26)); t+=.09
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
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','video-muette.mp4','-i',tmp,'-af','loudnorm=I=-14:TP=-1.5:LRA=7','-c:v','copy','-c:a','aac','-b:a','192k','-ar','44100','-shortest','le-frere.mp4'],check=True)
print('OK le-frere.mp4')
