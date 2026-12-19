#!/usr/bin/env python3
"""Headbop « Huss Huss Huss » (piste funk de djfunkyehh) — usage : python3 headbop.py <original.mp4> <funk.wav> <sortie.mp4>
- 0 → 2,28 s : la vidéo originale telle quelle (« In this town, everybody goes out partying except me ») ; la phrase de la piste funk tombe pile dessus.
- 2,28 s : premier « HUSS HUSS HUSS » de nuit → le headbop commence : la caméra « bop » sur chaque « huss » puis sur chaque temps du beat
  (zoom qui pulse, l'image pique vers le bas et remonte, bascule gauche/droite), flash + secousse et coupe tous les 4 temps.
- Plans des mesures suivantes : les autres « HUSS » de la vidéo. Fin coupée avant la signature parlée du DJ (17,5 s)."""
import sys,subprocess,numpy as np,math
from PIL import Image,ImageEnhance
SRC,AUD,OUT=sys.argv[1:4]; W,H,FPS=1080,1920,30
START=2.28                                    # premier « HUSS » (nuit)
P=0.4297; G0=3.225                            # grille du beat (139,6 BPM), premier temps fort après les « huss »
BOPS=[2.28,2.51,2.69]+[G0+k*P for k in range(40)]
BAR0_END=G0+4*P                               # 1re mesure : le « HUSS » de nuit, en continu
CLIPS=[20.84,24.42,36.28,37.35,39.0,55.72,72.44]
END=17.45; DUR=END
def src_time(t):
    if t<START: return t,None,None
    if t<BAR0_END: return 2.32+(t-START),0,START
    i=min(int((t-BAR0_END)/(4*P)),len(CLIPS)-1); s=BAR0_END+i*4*P; return CLIPS[i]+(t-s),i+1,s
# on ne décode que les morceaux utiles (la vidéo entière en brut ferait ~14 Go)
SEGS=[(0,START+.1),(2.32,2.32+BAR0_END-START+.1)]+[(c,c+4*P+.6) for c in CLIPS]
cache={}
def grab(a,b):
    if (a,b) not in cache:
        cache.clear()
        raw=subprocess.run(['ffmpeg','-v','error','-ss',f'{a:.3f}','-i',SRC,'-t',f'{b-a:.3f}','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
        cache[(a,b)]=np.frombuffer(raw,np.uint8).reshape(-1,H,W,3)
    return cache[(a,b)]
def frame_at(st):
    for a,b in SEGS:
        if a-.001<=st<b: fr=grab(a,b); return fr[min(len(fr)-1,int(round((st-a)*FPS)))]
    raise ValueError(st)
yy,xx=np.mgrid[0:H,0:W]; VG=(1-.42*np.clip(((xx-W/2)/(W*.78))**2+((yy-H/2)/(H*.78))**2,0,1))[...,None].astype(np.float32)
ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-i',AUD,
  '-filter_complex',f'[1:a]atrim=0:{DUR:.3f},afade=t=out:st={DUR-.35:.3f}:d=0.35,loudnorm=I=-14:TP=-1.5:LRA=7[a]','-map','0:v','-map','[a]',
  '-c:v','libx264','-pix_fmt','yuv420p','-crf','16','-preset','medium','-c:a','aac','-b:a','192k','-shortest',OUT],stdin=subprocess.PIPE)
for f in range(int(DUR*FPS)):
    t=f/FPS; st,bar,bs=src_time(t); im=Image.fromarray(frame_at(st))
    if bar is None: s=1+.03*t/START; rot=0; dy=0; flash=0; sh=(0,0)
    else:
        k=max(i for i,b in enumerate(BOPS) if b<=t+1e-6); d=t-BOPS[k]; pu=math.exp(-d*10); newBar=abs(BOPS[k]-bs)<.02
        s=1.06+.075*pu+(.06*math.exp(-d*7) if newBar else 0)
        rot=(1.8 if k%2 else -1.8)*pu
        dy=40*pu*(math.sin(d/.08*math.pi/2) if d<.08 else 1)
        flash=.5*math.exp(-d*14) if newBar else 0
        a=(20 if bar==0 else 11)*math.exp(-d*9) if newBar else 0; sh=(a*math.sin(t*97),a*math.cos(t*83))
    w2,h2=int(W*s),int(H*s); im=im.resize((w2,h2),Image.BICUBIC)
    if rot: im=im.rotate(rot,resample=Image.BICUBIC)
    x0=(w2-W)//2+int(sh[0]); y0=(h2-H)//2-int(dy)+int(sh[1]); im=im.crop((x0,y0,x0+W,y0+H))
    a=np.asarray(im).astype(np.float32)
    if bar is not None:
        a=np.asarray(ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(1.25)).enhance(1.12)).astype(np.float32)*VG
        if flash: a=a*(1-flash)+255*flash
    ff.stdin.write(np.clip(a,0,255).astype(np.uint8).tobytes())
ff.stdin.close(); ff.wait(); print('OK',OUT,'durée',DUR)
