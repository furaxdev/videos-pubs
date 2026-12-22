#!/usr/bin/env python3
"""mux.py : voix + bruitages calés sur les mots → meow.mp4 (−14 LUFS comme la référence)."""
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
A=dict(meow0=wq('meow'),tout=wq('tout'),moi=wq('moi'),et=wq('et'),meow1=wq('meow',1),un=wq('un'),dylan=wq('dylan'),meow2=wq('meow',2),puis0=wq('puis'),oh=wq('oh'),toute=wq('toute'),pour2=wq('pour',2),
 cri=wq('meeeeeow'),dylan2=wq('dylan',1),je1=wq('je',1),ce=wq('ce'),puis2=wq('puis',2),tout3=wq('tout',3),mais=wq('mais'),jai2=wq('jai',2),meow3=wq('meow',3),puis3=wq('puis',3),jai3=wq('jai',3),
 tout4=wq('tout',4),on=wq('on'),like=wq('like'),abo=wq('abonnetoi'),chaton=wq('chaton'),au=wq('au'))
ev=[(0.02,'whoosh',-20),(A['meow0']-.05,'pop',-16)]
for i in range(4): ev+=[(A['tout']+.12+i*.22,'pop_high',-18),(A['tout']+.12+i*.22,'magic',-24)]
ev+=[(A['tout']+.3+i*.5,'tick',-28) for i in range(5)]
ev+=[(A['moi']-.1,'select',-18),(A['et']-.05,'swish',-20),(A['meow1']-.05,'pop',-16)]
for i in range(4): ev+=[(A['meow1']+.19+i*.14,'pop_high',-18),(A['meow1']+.19+i*.14,'magic',-25)]
ev+=[(A['meow1']+.3,'coin',-20),(A['meow1']+.55,'coin',-22),(A['meow1']+.8,'level_up',-20)]
ev+=[(A['un']-.1,'whoosh',-18),(A['un']+.05,'bell',-20),(A['dylan']-.05,'alert',-22),(A['meow2']-.05,'pop',-16),(A['meow2']+.37,'magic',-18),(A['meow2']+.37,'pop_low',-16),
 (A['oh']+.1,'error',-22),(A['toute']-.05,'swish',-22),(A['pour2']-.1,'rise_tension',-16),(A['cri']-.05,'boom',-10),(A['cri']-.05,'drop_bass',-10),(A['cri']+.27,'magic',-16),(A['cri']+.27,'pop_low',-14),
 (A['dylan2']+.3,'error',-20),(A['je1']-.1,'swoosh_down',-18),(A['ce']+.45,'heart',-18),(A['ce']+.5,'sparkle',-22),(A['puis2']-.08,'warning',-20),(A['puis2']+.1,'riser',-18)]
t=A['puis2']+.82
while t<A['mais']: ev+=[(t,'slam',-14),(t,'thud',-12)]; t+=.62
ev+=[(A['tout3']-.05,'alert',-22),(A['mais']-.05,'swish',-20),(A['meow3']-.05,'boom',-8),(A['meow3']-.05,'drop_bass',-10)]
for i in range(12): ev.append((A['meow3']+.22+i*.05,'pop_high' if i%2 else 'pop',-24))
ev+=[(A['puis3']-.05,'sparkle_up',-18),(A['jai3']-.08,'slam',-14),(A['jai3']+.1,'rise_tension',-18),(A['tout4']-.08,'swoosh_up',-16)]
t=A['tout4']
while t<A['on']-.1: ev.append((t,'tap',-24)); t+=.11
ev+=[(A['toute']-.05,'voix/rires.wav',-15),(A['dylan2']+.9,'voix/rires.wav',-17),(A['tout3']-.05,'voix/cris.wav',-14),(A['puis3']+.1,'voix/cris.wav',-20),(A['jai3']+.75,'voix/attaque.wav',-15)]
ev+=[(A['on']-.08,'success',-18),(A['like']+.15,'heart',-14),(A['abo']+.2,'click',-14),(A['abo']+.25,'success',-18),(A['abo']+.55,'bell',-20),(A['chaton']+.05,'magic',-18),(A['chaton']+.05,'pop_high',-16),
 (A['au']-.1,'achievement',-18),(A['au']+.2,'clap',-18),(A['au']+.45,'clap',-18),(A['au']+.7,'clap',-18)]
def rd(p):
    w=wave.open(p);a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
    return a if w.getnchannels()==1 else a.reshape(-1,w.getnchannels()).mean(1)
v=rd('voix/voix.wav');mix=np.zeros(int(D*SR)+SR);mix[:len(v)]+=v[:len(mix)]
for t,n,db in ev:
    s=rd(n) if n.startswith('voix/') else L.load(n).astype(np.float32)
    if s.ndim>1:s=s.mean(1)
    g=10**(db/20);i=int(max(0,t)*SR);mix[i:i+len(s)]+=s[:len(mix)-i]*g
mix=mix[:int(D*SR)];pk=np.max(np.abs(mix));mix=mix/pk*.9 if pk>.95 else mix
tmp='voix/mix.wav';w=wave.open(tmp,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype(np.int16).tobytes());w.close()
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','video-muette.mp4','-i',tmp,'-af','loudnorm=I=-14:TP=-1.5:LRA=7','-c:v','copy','-c:a','aac','-b:a','192k','-ar','44100','-shortest','meow.mp4'],check=True)
print('OK meow.mp4')
