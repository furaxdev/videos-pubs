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
A=dict(ret=wq('retenir'),alors=wq('alors'),dern=wq('dernier'),mil=wq('million'),ils=wq('ils'),gin=wq('mamie'),ginK=wq('seconde'),mom=wq('tonton'),momK=wq('secondes'),kev=wq('coach'),kevK=wq('craque'),dyl=wq('dylan'),pleure=wq('pleure'),dylK=wq('craque',1),luc=wq('lucas'),lucK=wq('secondes',1),
 lis=wq('lisana'),et=wq('et',1),pied=wq('pied'),bouge=wq('bouge'),il=wq('il',1),montez=wq('montez'),son=wq('son',1),sa=wq('sa'),ses=wq('ses'),res=wq('resiste',1),mais2=wq('mais',1),jai=wq('jai'),maths=wq('maths'),toi=wq('toi'))
SEC=json.load(open('sections.json'));D1,D3=SEC[0][0],SEC[2][0]
ev=[(.05,'pop',-20),(D1,'boom',-12),(A['alors']-.06,'reverse_whoosh',-18),(A['dern']-.28,'mouse_click',-18),(A['mil']-.5,'coin',-14),(A['mil']-.4,'success',-18),(A['ils']-.08,'whoosh',-20),(A['pied']-.1,'rise_tension',-18),(A['il']-.06,'whoosh',-20),(A['il']+.6,'flutter',-16),
 (A['montez']-.1,'whoosh',-18),(A['son']+.1,'scan',-14),(A['son']+.45,'boom',-6),(A['sa']-.05,'heartbeat',-8),(A['sa']+.55,'heartbeat',-8),(A['ses'],'heartbeat',-7),(A['ses']+.45,'heartbeat',-6),(A['ses']+.1,'water_drop',-16),(A['res']-.1,'achievement',-10),(A['res'],'clap',-14),(A['res']+.17,'clap',-14),(A['res']+.34,'clap',-15),
 (A['mais2']-.1,'whoosh',-20),(A['jai']-.08,'pop',-18),(A['maths']+.1,'ding',-14),(A['toi']-.22,'boom',-10),(A['toi']-.2,'sparkle_up',-18)]
for i in range(8): ev.append((A['ils']+i*.07,'pop_high',-24))
for k in('ginK','momK','kevK','dylK','lucK'): ev+=[(A[k],'boom',-14),(A[k]+.3,'stamp',-8),(A[k]+.32,'error',-15)]
ev+=[(A['bouge']+.1,'boom',-13),(A['bouge']+.4,'stamp',-8),(A['bouge']+.42,'error',-15)]
def rd(p):
    w=wave.open(p);a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
    return a if w.getnchannels()==1 else a.reshape(-1,w.getnchannels()).mean(1)
v=rd('voix/voix.wav');n=int(D*SR);v=np.pad(v,(0,max(0,n-len(v))))[:n]
e=np.convolve(np.abs(v),np.ones(2205)/2205,'same');e=np.convolve(np.minimum(1,e/.03),np.ones(5292)/5292,'same');tt=np.arange(n)/SR
# « Allo Doudou » (mp3 acheté par Furax, hors dépôt) : boucle de 4 mesures sur « Allô doudou, allô doudou… » (146,45 s, 158,96 BPM)
import os
ACHETE=os.path.exists('voix/allo-doudou-achete.wav')
st=rd('voix/allo-doudou-achete.wav') if ACHETE else np.zeros(int(200*44100));T0=146.45;L4=16*60/158.96;nl=int(L4*SR);x=int(.012*SR);a0=int(T0*SR);bou=st[a0:a0+nl+x].copy();bou[:x]*=np.linspace(0,1,x);bou[-x:]*=np.linspace(1,0,x)
mus=np.zeros(n+nl*2)
for s0,s1 in SEC:
    q=np.zeros(int((s1-s0+L4*2)*SR)+x);k=0
    while k*L4<s1-s0: i=int(round(k*L4*SR));q[i:i+len(bou)]+=bou;k+=1
    m=int((min(s1,D)-s0)*SR);q=q[:m];f=int(.03*SR);q[-f:]*=np.linspace(1,0,f);i=int(s0*SR);mus[i:i+m]+=q
fort=np.where((tt>A['son']+.45)&(tt<A['sa']-.06),1.25,1.0);f=np.clip((D-tt)/.8,0,1);mus=mus[:n]*.8*(1-.7*np.clip(e,0,1))*fort*f
def bruitages():
    m=np.zeros(n+SR)
    for t,nom,db in ev:
        x=L.load(nom).astype(np.float32);x=x.mean(1) if x.ndim>1 else x;i=int(max(0,t)*SR);x=x[:max(0,len(m)-i)];m[i:i+len(x)]+=x*10**(db/20)
    return m[:n]
fx=bruitages()
def sortie(mix,nom):
    mix=np.tanh(mix*.95);w=wave.open('voix/mix.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype(np.int16).tobytes());w.close()
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i','video-muette.mp4','-i','voix/mix.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=9','-c:v','copy','-c:a','aac','-b:a','192k','-ar','44100','-shortest',nom],check=True);print('OK',nom)
if ACHETE: sortie(v*1.15+mus+fx,'allo-doudou.mp4')
else: print('mp3 « Allô Doudou » absent (voix/allo-doudou-achete.wav) : seule la version sans musique est faite')
sortie(v*1.15+fx,'allo-doudou-sans-musique.mp4')          # pour poser le vrai son officiel dans TikTok
