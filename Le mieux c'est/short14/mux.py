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
A=dict(titre=wq('allo'),appel=wq('allo',1),boul=wq('le'),pol=wq('la'),meme=wq('meme'),alors=wq('alors'),dern=wq('dernier'),mil=wq('million'),lucas=wq('lucas'),s1=wq('secondes'),lis=wq('lisana'),s2=wq('secondes',1),et=wq('et'),pied=wq('pied'),bouge=wq('bouge'),il=wq('il'),
 stat=wq('statue'),montez=wq('montez'),son=wq('son',1),eden=wq('eden'),gagne=wq('gagne',1),mais=wq('mais'),hein=wq('hein'),etla=wq('et',1),enl=wq('enleve'),cas=wq('casque',1),app2=wq('allo',3),toi=wq('toi'))
SEC=json.load(open('sections.json'));D1,D3=SEC[0][0],SEC[2][0]
ev=[(.05,'pop',-20),(A['titre'],'sparkle',-20),(A['appel']-.1,'static',-20),(A['appel']-.3,'beep_double',-20),(D1-.75,'riser',-14),(D1,'boom',-8),(A['boul']-.06,'whoosh',-20),(A['pol']-.06,'whoosh',-20),(A['meme']-.06,'whoosh',-20),(A['meme']+.2,'drop_bass',-14),
 (SEC[0][1],'reverse_whoosh',-18),(SEC[0][1]+.02,'pop_low',-16),(A['dern']-.3,'mouse_click',-18),(A['mil']-.5,'coin',-14),(A['mil']-.4,'success',-18),(A['lucas'],'countdown_beep',-20),(A['s1']-.1,'boom',-12),(A['s1']+.25,'stamp',-8),(A['s1']+.27,'error',-14),
 (A['lis'],'countdown_beep',-20),(A['s2'],'tick',-16),(A['pied']-.1,'rise_tension',-18),(A['bouge']+.1,'boom',-12),(A['bouge']+.65,'stamp',-8),(A['bouge']+.67,'error',-14),(A['il']-.06,'whoosh',-20),(A['stat']-.7,'flutter',-14),(A['stat']-.05,'pop_low',-16),
 (A['montez']-.1,'whoosh',-18),(A['son']+.1,'scan',-14),(A['son']+.45,'boom',-5),(A['son']+.45,'drop_bass',-8),(A['gagne']-.05,'achievement',-10),(A['gagne']-.02,'clap',-14),(A['gagne']+.15,'clap',-14),(A['gagne']+.3,'clap',-16),(A['gagne']+.1,'flutter',-14),
 (A['mais']-.1,'whoosh',-20),(A['hein']-.1,'pop',-18),(A['etla']-.1,'heartbeat',-10),(A['etla']+.5,'heartbeat',-9),(A['enl'],'unlock',-14),(A['cas']+.05,'thud',-14),(A['app2']-.1,'static',-20),(D3-.7,'riser',-12),(D3,'boom',-5),(D3,'clap',-14),(D3+.2,'sparkle_up',-16),(A['toi']-.4,'pop',-16)]
for i in range(8): ev.append((A['il']+.2+i*.42,'tick_clock',-20))
def rd(p):
    w=wave.open(p);a=np.frombuffer(w.readframes(w.getnframes()),dtype=np.int16).astype(np.float32)/32768
    return a if w.getnchannels()==1 else a.reshape(-1,w.getnchannels()).mean(1)
v=rd('voix/voix.wav');n=int(D*SR);v=np.pad(v,(0,max(0,n-len(v))))[:n]
# la musique s'efface sous la voix (compression latérale)
e=np.convolve(np.abs(v),np.ones(2205)/2205,'same');e=np.convolve(np.minimum(1,e/.03),np.ones(5292)/5292,'same')
tt=np.arange(n)/SR;fort=np.where((tt>A['son']+.45)&(tt<A['eden']-.08),1.5,1.0)
mus=rd('voix/musique.wav')[:n]*.62*(1-.72*np.clip(e,0,1))*fort
def bruitages():
    m=np.zeros(n+SR)
    for t,nom,db in ev:
        x=L.load(nom).astype(np.float32);x=x.mean(1) if x.ndim>1 else x;i=int(max(0,t)*SR);x=x[:max(0,len(m)-i)];m[i:i+len(x)]+=x*10**(db/20)
    return m[:n]
fx=bruitages()
def sortie(mix,nom):
    mix=np.tanh(mix*.95);w=wave.open('voix/mix.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype(np.int16).tobytes());w.close()
    subprocess.run(['ffmpeg','-loglevel','error','-y','-i','video-muette.mp4','-i','voix/mix.wav','-af','loudnorm=I=-14:TP=-1.5:LRA=9','-c:v','copy','-c:a','aac','-b:a','192k','-ar','44100','-shortest',nom],check=True);print('OK',nom)
sortie(v*1.15+mus+fx,'allo-doudou.mp4')
sortie(v*1.15+fx,'allo-doudou-sans-musique.mp4')          # pour poser le vrai son officiel dans TikTok
