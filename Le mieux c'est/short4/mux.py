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
def wq2(t,n=0):
    import unicodedata,re
    c=0
    for w in W:
        k=re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFD',w[0].lower()).encode('ascii','ignore').decode())
        if k==t:
            if c==n:return w[1]
            c+=1
    raise KeyError(t)
A=dict(si=wq2('si'),tu=wq2('tu',1),oui=wq2('oui'),et=wq2('et'),rko=wq2('rko'),ret=wq2('retourne'),dans=wq2('dans'),pour=wq2('pour'),mur=wq2('mur'),et2=wq2('et',1),baz=wq2('bazooka'),pour2=wq2('pour',1),mars=wq2('mars'),kmh=wq2('5350'),sinon=wq2('sinon'),sans=wq2('sans'),sans2=wq2('sans',1))
hit=A['rko']+.46;kick=A['dans']-.04;fire=A['baz']-.1;boom=A['baz']+.32;space=A['mars']-.25;impact=A['sinon']-.35
ev=[(0.05,'pop',-20),(A['si']-.05,'whoosh',-20),(A['si'],'pop',-22),(A['tu']-.15,'whoosh',-20),(A['tu']-.15,'success',-24),
(A['et']-.05,'error',-18),(A['et']-.05,'drop_bass',-20),(A['rko']-.12,'pop',-20),(A['rko']-.05,'swoosh_up',-16),
(hit,'hit',-8),(hit,'boom',-16),(A['ret']-.1,'pop',-20),(A['ret']+.1,'whoosh',-14),(kick,'hit',-8),(kick,'snare',-14),
(A['pour']-.1,'pop',-20),(A['pour']+.1,'swish',-16),(A['mur'],'slam',-8),(A['mur']+.02,'crack',-10),(A['mur']+.02,'thud',-12),
(A['et2']-.1,'pop',-20),(A['et2'],'swoosh_up',-18),(fire,'laser',-14),(fire+.02,'whoosh',-14),(boom,'boom',-5),(boom+.05,'drop_bass',-10),(boom+.1,'crack',-12),
(A['pour2']-.05,'pop',-20),(A['pour2']+.1,'riser',-16),(space,'whoosh',-14),(A['kmh'],'tick',-18),(A['kmh']+.3,'tick',-18),(A['kmh']+.6,'beep',-20),
(impact,'boom',-8),(impact,'hit',-10),(impact+.05,'achievement',-18),(A['sans']-.1,'error',-18),(A['sans2']-.05,'slam',-10),(A['sans2']+.1,'boom',-12),(A['sans2']+.2,'thud',-12)]
def rd(p):
    w=wave.open(p);a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
    return a if w.getnchannels()==1 else a.reshape(-1,w.getnchannels()).mean(1)
v=rd('voix/voix.wav');mix=np.zeros(int(D*SR)+SR)
mix[:len(v)]+=v[:len(mix)]
for t,n,db in ev:
    s=L.load(n);s=s.astype(np.float32)
    if s.ndim>1:s=s.mean(1)
    g=10**(db/20);i=int(max(0,t)*SR);mix[i:i+len(s)]+=s[:len(mix)-i]*g
mix=mix[:int(D*SR)];pk=np.max(np.abs(mix));mix=mix/pk*.9 if pk>.95 else mix
tmp='voix/mix.wav';w=wave.open(tmp,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype(np.int16).tobytes());w.close()
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','video-muette.mp4','-i',tmp,'-af','loudnorm=I=-14:TP=-1.5:LRA=7','-c:v','copy','-c:a','aac','-b:a','192k','-ar','44100','-shortest','le-serveur.mp4'],check=True)
print('OK le-serveur.mp4')
