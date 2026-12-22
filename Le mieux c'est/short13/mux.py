#!/usr/bin/env python3
"""mux.py : voix + bruitages calés sur les mots → la-pizza.mp4 (−14 LUFS comme la référence)."""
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
A=dict(si=wq('si'),la=wq('la'),mama=wq('mama'),devant=wq('devant'),elle=wq('elle'),deg=wq('degommer'),donc=wq('donc'),pardon=wq('pardon'),et=wq('et'),tomate=wq('tomate'),puis=wq('puis'),pour=wq('pour'),rko=wq('rko'),et2=wq('et',1),casse=wq('casse'),elle2=wq('elle',1),
 car=wq('car'),te=wq('te',4),puis2=wq('puis',1),terre=wq('terre'),et3=wq('et',2),spas=wq('spas12'),dar=wq('daronne'),pour2=wq('pour',1),jup=wq('jupiter'),car2=wq('car',1),et4=wq('et',3),glo=wq('glorbo'))
splash=A['tomate']+.12;land=A['rko']+.22;snap=A['casse']+.12;slam=A['terre']+.1;fire=A['dar']+.12;lj=A['jup']+.2;p=A['puis']+.15
ev=[(.05,'pop',-20),(A['la']-.1,'pop_high',-14),(A['la']-.1,'sparkle',-20),(A['mama']+.3,'chime',-20),(A['devant']-.06,'whoosh',-20),(A['elle']+.1,'glitch',-16),(A['elle']+.3,'static',-20),(A['elle']+.5,'drop_bass',-10),(A['deg'],'heartbeat',-12),(A['deg']+.45,'heartbeat',-14),
 (A['donc']-.1,'whoosh',-20),(A['pardon']+1.6,'success',-22),(A['et']-.06,'error',-18),(splash-.24,'swish',-14),(splash,'water_drop',-8),(splash,'slam',-12),(splash+.05,'bubble',-14),(splash+.3,'rise_tension',-22)]
t=p
i=0
while t<A['pour']-.1: ev.append((t,['hit','thud','crack','slam','clap'][i%5],-11)); t+=.115; i+=1
ev+=[(A['pour']-.05,'whoosh',-16),(A['rko']-.3,'swish',-14),(land,'slam',-8),(land,'thud',-8),(land+.2,'swoosh_up',-18),(A['et2']-.06,'pop',-20),(snap,'snap',-4),(snap,'crack',-6),(snap+.3,'tick',-20),(snap+.42,'tick',-22),(A['elle2']-.1,'glitch',-16),(A['elle2'],'drop_bass',-9),
 (A['car']+.1,'swish',-14),(A['car']+.4,'thud',-10),(A['car']+.95,'swoosh_up',-16)]
# toupie : un souffle par tour, de plus en plus rapproché
S0=A['te']-.02;S1=A['puis2']-.06
for n in range(1,15): ev.append((S0+(S1-S0)*(n/14)**(1/2.1),'swish',-18+n*.4))
ev+=[(S0+.2,'riser',-16),(A['puis2']+.05,'whoosh',-14),(slam,'boom',-6),(slam,'slam',-6),(slam,'crack',-10),(A['et3'],'lock',-14),(A['spas']-.02,'lock',-8),(A['spas']+.16,'unlock',-10),(A['spas']+.6,'tick',-18),(fire,'boom',-3),(fire,'snap',-6),(fire,'hit',-8),(fire+.22,'crack',-8),(fire+.25,'slam',-10),
 (A['pour2'],'riser',-18),(lj-.45,'swoosh_down',-14),(lj,'thud',-8),(lj,'bubble',-14),(A['car2']-.08,'reverse_whoosh',-18),(A['car2']+.75,'radar_ping',-16),(A['et4']-.06,'pop',-18),(A['glo']-.02,'plip',-16),(A['glo']+.45,'plip',-16),(A['glo']+1.0,'notif_double',-18)]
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
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','video-muette.mp4','-i',tmp,'-af','loudnorm=I=-14:TP=-1.5:LRA=7','-c:v','copy','-c:a','aac','-b:a','192k','-ar','44100','-shortest','la-pizza.mp4'],check=True)
print('OK la-pizza.mp4')
