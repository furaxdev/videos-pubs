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
A=lambda m,n=0:wq(m,n)
M0=round(([w for w in W if k(w[0])=='retenir'][0][2])+.16,3); SOIR=round(A('ce')-.12,3); DJ0=round(A('bouton'),3); BUT0=round(A('but')-.2,3); M2=round(A('but')+.62,3)
SECT=[(M0,SOIR),(DJ0,BUT0),(M2,D)];P=.4297
tir=A('penalty',1)+.35; la=A('tete')-.12
ev=[(.05,'pop',-22),(M0,'boom',-8),(SOIR,'whoosh',-16),(A('derniere')-.08,'whoosh',-20),(A('penalty')+.5,'notif_double',-22),
 (DJ0-.14,'swish',-13),(DJ0,'boom',-6),(DJ0+.04,'glitch',-15),(A('gardien')-.07,'whoosh',-20),(A('craque'),'crack',-17),
 (A('puis')-.07,'whoosh',-20),(A('larbitre')-.25,'whoosh',-20),(A('soixante')-.1,'riser',-15),(A('soixante')+1.3,'drop_bass',-10),
 (A('penalty',1)-.45,'whoosh',-18),(tir,'hit',-6),(tir+.02,'slam',-10),(tir+1.25,'error',-19),
 (A('plus')-.08,'whoosh',-20),(A('eden')-.1,'whoosh',-18),(A('ballon')+.25,'tap',-22),
 (la,'swish',-13),(la+.06,'pop_high',-17),(A('gardien',1)-.08,'rise_tension',-13),
 (BUT0,'boom',-3),(BUT0,'hit',-5),(BUT0+.02,'slam',-7),(BUT0+.06,'clap',-13),(M2,'boom',-5),(M2,'clap',-11),
 (A('gagne')-.1,'sparkle_up',-18),(A('trophee')-.1,'chime',-16),(A('trophee')+.6,'sparkle',-18)]
for i in range(3):
    t0=A('plus')-.08+i*((A('eden')-.1-(A('plus')-.08))/3)+.5
    ev+=[(t0,'swish',-17),(t0+.22,'hit',-9),(t0+.3,'error',-20)]
def rd(p):
    w=wave.open(p);a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
    return a if w.getnchannels()==1 else a.reshape(-1,w.getnchannels()).mean(1)
v=rd('voix/voix.wav');n=int(D*SR);v=np.pad(v,(0,max(0,n-len(v))))[:n]
e=np.convolve(np.abs(v),np.ones(2205)/2205,'same');e=np.convolve(np.minimum(1,e/.03),np.ones(5292)/5292,'same');tt=np.arange(n)/SR
# « huss huss huss funk » de djfunkyehh (TikTok), hors dépôt : boucle de 32 temps à 139,6 BPM à partir de 3,225 s
st=rd('voix/huss-funk.wav');L4=32*P;nl=int(L4*SR);x=int(.01*SR);a0=int(3.225*SR);bou=st[a0:a0+nl+x].copy();bou[:x]*=np.linspace(0,1,x);bou[-x:]*=np.linspace(1,0,x);bou/=np.abs(bou).max()
mus=np.zeros(n+nl*3)
for s0,s1 in SECT:
    q=np.zeros(nl*4+x);i=0
    while i*L4<s1-s0: j=int(round(i*L4*SR));q[j:j+len(bou)]+=bou;i+=1
    m=int((s1-s0)*SR);q=q[:m];f=int(.03*SR);q[-f:]*=np.linspace(1,0,f);j=int(s0*SR);mus[j:j+m]+=q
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
sortie(v*1.15+mus+fx,'huss-finale.mp4')
