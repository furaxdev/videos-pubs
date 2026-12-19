#!/usr/bin/env python3
"""mux.py : voix + bruitages calés sur les mots → le-pnj.mp4 (−14 LUFS comme la référence)."""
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
A=dict(si=wq('si'),tu=wq('tu',1),coup=wq('coup'),et=wq('et'),prendre=wq('prendre'),ecl=wq('leclater'),sol=wq('sol'),puis=wq('puis'),rko=wq('rko'),pour1=wq('pour',1),hs=wq('headshot'),n360=wq('360'),scope=wq('scope'),puis2=wq('puis',1),chaise=wq('chaise'),crane=wq('crane'),pour2=wq('pour',2),bal=wq('balancer'),fen=wq('fenetre'),ecr=wq('lecraser'),piano=wq('piano'),morace=wq('morace'),siecle=wq('siecle'),car=wq('car'),sans=wq('sans'),sans1=wq('sans',1),avec2=wq('avec',1),morace2=wq('morace',1))
punch=A['coup']+.08;SL=[A['ecl']+.06,A['ecl']+.48,A['sol']+.28];land=A['rko']+.35;spin=A['n360']-.08;fire=A['scope']-.08;chair=A['crane']-.12;win=A['fen']+.12;rel=A['bal']+.2;ph=A['piano']+.05
ev=[(0.05,'pop',-20),(A['si']-.05,'whoosh',-20),(A['si'],'pop',-22),(A['tu']-.1,'whoosh',-20),(punch,'hit',-12),(punch,'knock',-16),(A['tu']+.15,'success',-24),
(A['et']-.05,'error',-18),(A['et']-.05,'drop_bass',-20),(A['prendre'],'whoosh',-16)]
for i,s_ in enumerate(SL): ev+=[(s_-.12,'swish',-14),(s_,'slam',-6),(s_,'thud',-9),(s_+.02,'crack',-12 if i<2 else -8)]
ev+=[(A['puis']-.05,'whoosh',-18),(land-.3,'swoosh_up',-14),(land,'slam',-6),(land,'boom',-14),
(A['pour1']-.06,'whoosh',-18),(spin,'swoosh_up',-12),(spin+.25,'swish',-14),(spin+.5,'swish',-14),(fire,'laser',-10),(fire,'boom',-10),(fire+.03,'hit',-8),(fire+.05,'pop_high',-14),(fire+.83,'pop',-12),(fire+.85,'knock',-14),
(A['puis2']-.06,'whoosh',-18),(chair-.15,'swoosh_down',-14),(chair,'hit',-6),(chair,'knock',-10),(chair+.02,'crack',-10),(chair+.1,'sparkle',-22),
(A['pour2']-.1,'whoosh',-18),(rel,'swoosh_up',-12),(win,'crack',-6),(win,'glitch',-16),(win+.05,'sparkle',-14),(win+.1,'snap',-14),
(A['ecr']-.06,'reverse_whoosh',-16),(ph-1.0,'riser',-16),(ph-.5,'swoosh_down',-12),(ph,'boom',-5),(ph,'slam',-7),(ph+.03,'crack',-10),(ph+.06,'pluck',-14),(ph+.12,'pluck',-16),(ph+.2,'drop_bass',-12),
(A['morace']-.05,'bell',-22),(A['siecle']-.05,'flutter',-14),(A['siecle']+.1,'magic',-20),
(A['car']-.2,'reverse_whoosh',-16),(A['sans']-.1,'error',-18),(A['sans1']-.05,'error',-18),(A['avec2']-.08,'whoosh',-18),(A['morace2']-.1,'pluck',-16),(A['morace2']+.2,'pluck',-18),(A['morace2']+.4,'pluck',-20)]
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
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','video-muette.mp4','-i',tmp,'-af','loudnorm=I=-14:TP=-1.5:LRA=7','-c:v','copy','-c:a','aac','-b:a','192k','-ar','44100','-shortest','le-pnj.mp4'],check=True)
print('OK le-pnj.mp4')
