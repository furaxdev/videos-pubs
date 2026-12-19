#!/usr/bin/env python3
"""mux.py : voix + bruitages calés sur les mots → le-mannequin-2.mp4 (−14 LUFS comme la référence)."""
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
A=dict(si=wq('si'),tu=wq('tu',1),check=wq('check'),et=wq('et'),attr=wq('lattraper'),ecl=wq('leclater'),lui4=wq('lui',1),chaise=wq('chaise'),jeter=wq('jeter'),fen=wq('fenetre'),lui5=wq('lui',2),dessus=wq('dessus'),et2=wq('et',1),crepe=wq('crepe'),sinon=wq('sinon'),sans=wq('sans'),sans1=wq('sans',1),sans2=wq('sans',2))
bump=A['check']+.1;SL=[A['ecl']+.06,A['ecl']+.56,A['ecl']+1.06,A['ecl']+1.46];chair=A['chaise']+.3;win=A['fen']+.12;rel=A['jeter']+.26;ph=A['dessus']+.12
ev=[(0.05,'pop',-20),(A['si']-.05,'whoosh',-20),(A['si'],'pop',-22),(A['tu']-.1,'whoosh',-20),(bump,'clap',-12),(bump,'pop_high',-18),(A['tu']+.15,'success',-24),
(A['et']-.05,'error',-18),(A['et']-.05,'drop_bass',-20),(A['attr']+.1,'whoosh',-16)]
for i,s_ in enumerate(SL): ev+=[(s_-.12,'swish',-14),(s_,'slam',-6),(s_,'thud',-9),(s_+.02,'crack',-14 if i<3 else -10)]
ev+=[(A['lui4']-.06,'whoosh',-18),(chair-.15,'swoosh_down',-14),(chair,'hit',-6),(chair,'knock',-10),(chair+.02,'crack',-10),(chair+.1,'sparkle',-22),
(A['jeter']-.12,'whoosh',-18),(rel,'swoosh_up',-12),(win,'crack',-6),(win,'glitch',-16),(win+.05,'sparkle',-14),(win+.1,'snap',-14),
(A['lui5']-.06,'reverse_whoosh',-16),(ph-1.2,'riser',-16),(ph-.6,'swoosh_down',-12),(ph,'boom',-5),(ph,'slam',-7),(ph+.03,'crack',-10),(ph+.06,'pluck',-14),(ph+.12,'pluck',-16),(ph+.2,'drop_bass',-12),
(A['et2']-.04,'pop',-18),(ph+.5,'thud',-12),(A['crepe']-.05,'flutter',-14),(A['crepe']+.1,'magic',-20),
(A['sinon']-.25,'reverse_whoosh',-16),(A['sans']-.1,'error',-18),(A['sans1']-.05,'error',-18),(A['sans2']-.08,'whoosh',-18),(A['sans2']-.05,'error',-16),(A['sans2']+.3,'pluck',-20)]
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
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','video-muette.mp4','-i',tmp,'-af','loudnorm=I=-14:TP=-1.5:LRA=7','-c:v','copy','-c:a','aac','-b:a','192k','-ar','44100','-shortest','le-mannequin-2.mp4'],check=True)
print('OK le-mannequin-2.mp4')
