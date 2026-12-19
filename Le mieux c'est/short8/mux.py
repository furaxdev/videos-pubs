#!/usr/bin/env python3
"""mux.py : voix + bruitages calés sur les mots → range-ta-chambre.mp4 (−14 LUFS comme la référence)."""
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
A=dict(si=wq('si'),gta=wq('gta6'),et=wq('et'),range=wq('range'),fdp=wq('fdp'),tu2=wq('tu',2),oui=wq('oui'),et2=wq('et',1),bal=wq('balancer'),maths=wq('maths'),la=wq('la'),mur=wq('mur'),puis=wq('puis'),atom=wq('latomiser'),race=wq('race'),car=wq('car'),sans=wq('sans'),avec=wq('avec'))
door=A['et']+.12;rel=A['bal']+.2;bhit=A['maths']+.08;tack=A['mur']+.05;fire=A['atom']+.22;boom=A['race']+.12
ev=[(0.05,'pop',-20),(.3,'key1',-22),(.6,'key2',-22),(.9,'key3',-22),(A['si'],'whoosh',-20),(A['gta'],'level_up',-22),(1.6,'key1',-22),(2.0,'key2',-22),
(door,'slam',-6),(door,'thud',-10),(A['fdp'],'alert',-20),(A['tu2']-.1,'whoosh',-20),(A['oui']+.1,'success',-22),(A['oui']+.3,'sparkle',-24),
(A['et2']-.05,'error',-18),(A['et2']-.05,'drop_bass',-20),(rel-.1,'swish',-14),(rel,'page_turn',-14),(bhit,'hit',-7),(bhit,'slap' if False else 'knock',-10),(bhit+.05,'page_turn',-16),
(A['la']-.06,'whoosh',-18),(A['la'],'swoosh_down',-16),(tack-.3,'swish',-14),(tack,'slam',-5),(tack,'thud',-8),(tack+.02,'crack',-8),
(A['puis']-.06,'whoosh',-18),(A['puis']+.05,'lock',-14),(fire,'laser',-10),(fire,'whoosh',-12),(fire+.05,'swoosh_up',-14),(boom,'boom',-3),(boom+.04,'drop_bass',-8),(boom+.08,'crack',-10),(boom+.12,'slam',-12),(boom+.6,'sparkle_up',-16),(boom+.7,'chime',-18),
(A['car']-.2,'reverse_whoosh',-16),(A['sans']-.1,'error',-18),(A['avec']-.08,'whoosh',-18),(A['avec']+.2,'key1',-22),(A['avec']+.45,'key2',-22),(A['avec']+.7,'key3',-22),(A['avec']+.95,'key1',-22),(A['avec']+1.2,'level_up',-22)]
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
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','video-muette.mp4','-i',tmp,'-af','loudnorm=I=-14:TP=-1.5:LRA=7','-c:v','copy','-c:a','aac','-b:a','192k','-ar','44100','-shortest','range-ta-chambre.mp4'],check=True)
print('OK range-ta-chambre.mp4')
