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
T=lambda m,n=0:wq(m,n)
STOP,M1=36.217,40.72;M0=2.70;P=.4297
h=[T('huss',i) for i in range(3)];la=[w for w in W if k(w[0])=='la' and w[1]>T('silence')][0][1]
ev=[(.05,'pop',-22),(M0,'boom',-8),(T('a')-.08,'whoosh',-20),(T('a')+.3,'typewriter_bell',-24),(T('craque'),'crack',-18),(T('puis')-.06,'notif_double',-18),(T('et')-.06,'whoosh',-20),(T('dix')-.12,'whoosh',-20),(T('alors')-.06,'whoosh',-18),(T('bouger')-.1,'drop_bass',-10),(T('elle')-.06,'riser',-16),(T('elle')+1.4,'alert',-20),
 (T('eh')-.1,'boom',-10),(T('eh')-.05,'slam',-14),(T('pour')-.08,'whoosh',-18),(T('eden')+.5,'pop_high',-16),(T('eden',1)-.08,'whoosh',-18),(T('avec')+.4,'sparkle',-16),(STOP-1.0,'rise_tension',-12),(STOP-.24,'swish',-12),(STOP,'boom',-3),(STOP,'hit',-5),(STOP,'slam',-6),(STOP+.05,'glitch',-14),
 (STOP+.9,'tap',-22),(STOP+1.1,'tap',-22),(STOP+1.3,'tap',-22),(la-.06,'chime',-16),(la+.3,'sparkle_up',-20),(T('par')-.06,'whoosh',-20),(T('jupiter',1)+.1,'heartbeat',-14),(M1-.45,'riser',-16),(M1,'boom',-5),(M1,'clap',-16)]
for i in range(24): ev.append((T('et')-.05+i*.1,'static',-30))
for i in range(3): t0=T('bouton')-.55+i*.86; ev+=[(t0+.05,'swish',-16),(t0+.28,'hit',-9),(t0+.3,'error',-18)]
def rd(p):
    w=wave.open(p);a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
    return a if w.getnchannels()==1 else a.reshape(-1,w.getnchannels()).mean(1)
v=rd('voix/voix.wav');n=int(D*SR);v=np.pad(v,(0,max(0,n-len(v))))[:n]
e=np.convolve(np.abs(v),np.ones(2205)/2205,'same');e=np.convolve(np.minimum(1,e/.03),np.ones(5292)/5292,'same');tt=np.arange(n)/SR
# « huss huss huss funk » de djfunkyehh (TikTok), hors dépôt : boucle de 32 temps à 139,6 BPM à partir de 3,225 s
st=rd('voix/huss-funk.wav');L4=32*P;nl=int(L4*SR);x=int(.01*SR);a0=int(3.225*SR);bou=st[a0:a0+nl+x].copy();bou[:x]*=np.linspace(0,1,x);bou[-x:]*=np.linspace(1,0,x);bou/=np.abs(bou).max()
mus=np.zeros(n+nl*3)
for s0,s1 in((M0,STOP),(M1,D)):
    q=np.zeros(nl*4+x);i=0
    while i*L4<s1-s0: j=int(round(i*L4*SR));q[j:j+len(bou)]+=bou;i+=1
    m=int((s1-s0)*SR);q=q[:m];f=int(.012*SR);q[-f:]*=np.linspace(1,0,f);j=int(s0*SR);mus[j:j+m]+=q
f=np.clip((D-tt)/.8,0,1);mus=mus[:n]*.62*(1-.72*np.clip(e,0,1))*f
def bruitages():
    m=np.zeros(n+SR)
    for t,nom,db in ev:
        x=L.load(nom).astype(np.float32);x=x.mean(1) if x.ndim>1 else x;i=int(max(0,t)*SR);x=x[:max(0,len(m)-i)];m[i:i+len(x)]+=x*10**(db/20)
    return m[:n]
fx=bruitages()
def sortie(mix,nom):
    mix=np.tanh(mix*.95);w=wave.open('voix/mix.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype(np.int16).tobytes());w.close()
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i','video-muette.mp4','-i','voix/mix.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=9','-c:v','copy','-c:a','aac','-b:a','192k','-ar','44100','-shortest',nom],check=True);print('OK',nom)
sortie(v*1.15+mus+fx,'huss.mp4')
