#!/usr/bin/env python3
"""mux.py : voix + bruitages calés sur les mots → le-mannequin.mp4 (−14 LUFS comme la référence)."""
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
A=dict(si=wq('si'),tu=wq('tu',1),pich=wq('pichenette'),et=wq('et'),saut=wq('sauter'),lui4=wq('lui',2),bal=wq('balayette'),un=wq('un'),upp=wq('uppercut'),dent=wq('dent'),alors=wq('alors'),et2=wq('et',1),baril=wq('baril'),tnt=wq('tnt'),orb=wq('orbite'),sinon=wq('sinon'),sans=wq('sans'),sans2=wq('sans',1))
flick=A['pich']+.12;land=A['saut']+.22+math.sqrt(2*(3.85-2.12)/9.8);bhit=A['bal']+.05;bfall=bhit+.5;uhit=A['upp']+.2;uland=uhit+(6.2+math.sqrt(6.2**2+4*4.9*.73))/9.8;boom=A['tnt']+.42;walls=A['sans2']+.75
ev=[(0.05,'pop',-20),(A['si']-.05,'whoosh',-20),(A['si'],'pop',-22),(A['tu']-.1,'whoosh',-20),(flick,'snap',-12),(flick,'tap',-16),(A['tu']+.1,'success',-24),
(A['et']-.05,'error',-18),(A['et']-.05,'drop_bass',-20),(A['saut']-.05,'swoosh_down',-14),(land,'slam',-8),(land,'thud',-10),(land+.02,'crack',-14),
(A['lui4']-.06,'whoosh',-18),(bhit-.25,'swish',-14),(bhit,'hit',-9),(bfall,'thud',-10),
(A['un']-.05,'whoosh',-18),(uhit-.1,'swoosh_up',-14),(uhit,'hit',-7),(uhit,'snare',-14),(uhit+.05,'pop_high',-16),(uland,'thud',-10),
(A['alors']-.06,'water_drop',-16),(A['dent']+.2,'plip',-18),
(A['et2']-.06,'whoosh',-18),(A['baril']-.2,'static',-26),(A['tnt'],'tick',-18),(A['tnt']+.2,'tick',-18),(boom,'boom',-4),(boom+.05,'drop_bass',-10),(boom+.1,'crack',-12),(boom+.3,'riser',-16),
(A['orb']-.12,'whoosh',-14),(A['orb']+.1,'sparkle',-18),(A['orb']+.3,'radar_ping',-22),
(A['sinon']-.25,'reverse_whoosh',-16),(A['sans']-.1,'error',-18),(A['sans2']-.05,'error',-18),(walls,'slam',-8),(walls+.05,'boom',-12),(walls+.1,'thud',-10),(walls+.2,'crack',-14)]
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
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','video-muette.mp4','-i',tmp,'-af','loudnorm=I=-14:TP=-1.5:LRA=7','-c:v','copy','-c:a','aac','-b:a','192k','-ar','44100','-shortest','le-mannequin.mp4'],check=True)
print('OK le-mannequin.mp4')
