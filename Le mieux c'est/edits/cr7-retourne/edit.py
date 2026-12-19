#!/usr/bin/env python3
"""Edit « Retourné de CR7 » (Juventus – Real Madrid, Turin, 03/04/2018) sur FUNK SHENANIGANS — version « edit foot » avec effets.
usage : python3 edit.py <resume_1080p.mp4> <funk.mp3> <sortie.mp4> [preview]
Effets (ceux des edits foot CapCut/AE) : velocity (rampes de vitesse : rapide → ralenti sur le geste), motion blur quand ça va vite,
transitions (zoom + flou radial, whip pan avec flou directionnel, flash), séparation RGB + secousse sur les temps forts, strobe sur le drop,
image figée au contact (assombrie autour, zoom), pulsation sur chaque temps, grain + étalonnage contrasté.
Le contact du retourné (39,2 s de la source) tombe pile sur le drop de la musique (14,30 s)."""
import sys,subprocess,numpy as np,math
from PIL import Image,ImageEnhance,ImageFilter
SRC,AUD,OUT=sys.argv[1:4]; PREVIEW=len(sys.argv)>4; W,H,FPS=1080,1920,30; SW,SH=1920,1080; CW=int(SH*9/16)
DROP_T=14.30; S0=DROP_T-5.5; P=0.4705; END=23.29-S0
D=5.5; b=lambda n: D+n*P
# warp : 'lin' constant · 'out' rapide puis ralenti (velocity vers le geste) · 's' rapide-lent-rapide · 'in' lent puis rapide
# (début edit, fin edit, début source, fin source, centre x début, centre x fin, warp, transition en entrée)
SHOTS=[(0.0,2.9,36.66,37.45,1160,1280,'s','none'),(2.9,D,37.95,39.30,1100,1380,'out','zoom'),
  (D,b(1),39.30,39.30,1380,1380,'freeze','drop'),(b(1),b(3),39.30,39.80,1380,1300,'in','zoom'),(b(3),b(5),40.40,41.44,850,800,'out','whip'),
  (b(5),b(9),46.60,48.30,1250,1250,'s','zoom'),(b(9),b(13),42.60,44.70,1150,1300,'s','whip'),(b(13),b(15),50.00,50.94,960,960,'lin','flash'),(b(15),END,35.75,36.30,1250,1250,'out','zoom')]
BEATS=[b(n) for n in range(-12,40)]
def warp(kind,u):
    u=min(1,max(0,u))
    if kind=='out': return 1-(1-u)**2.2
    if kind=='in': return u**2.2
    if kind=='s': return .5*(1+math.copysign(abs(2*u-1)**2.2,2*u-1))      # rapide, ralenti au milieu (le geste), rapide
    return u
def shot_at(t):
    for i,s in enumerate(SHOTS):
        if s[0]<=t<s[1]+1e-9: return i,s
    return len(SHOTS)-1,SHOTS[-1]
cache={}
def frames_of(s):
    key=(s[2],s[3])
    if key not in cache:
        cache.clear(); dur=max(.1,s[3]-s[2])+.15
        raw=subprocess.run(['ffmpeg','-v','error','-ss',f'{max(0,s[2]-.05):.3f}','-i',SRC,'-t',f'{dur:.3f}','-vf','fps=60','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
        cache[key]=np.frombuffer(raw,np.uint8).reshape(-1,SH,SW,3)
    return cache[key]
def src_t(s,t): u=(t-s[0])/(s[1]-s[0]); return s[2]+(s[3]-s[2])*warp(s[6],u),u
def frame(s,st):
    fr=frames_of(s); return fr[min(len(fr)-1,max(0,int(round((st-(s[2]-.05))*60))))]
def speed(s,t): a,_=src_t(s,t-1/60); c,_=src_t(s,t+1/60); return (c-a)*30       # vitesse source / vitesse réelle
def crop(img,cx,zoom,dx=0,dy=0,rot=0):
    cw=CW/zoom; ch=SH/zoom; x0=max(0,min(SW-cw,cx-cw/2))+dx; y0=(SH-ch)/2+dy
    im=img.crop((int(x0),int(y0),int(x0+cw),int(y0+ch))).resize((W,H),Image.BILINEAR)
    if rot: im=im.rotate(rot,resample=Image.BILINEAR)
    return im
def radial_blur(im,strength):
    if strength<.01: return im
    acc=np.asarray(im).astype(np.float32); n=4
    for i in range(1,n+1):
        z=1+strength*i/n*.12; w2,h2=int(W*z),int(H*z); r=im.resize((w2,h2),Image.BILINEAR).crop(((w2-W)//2,(h2-H)//2,(w2-W)//2+W,(h2-H)//2+H)); acc+=np.asarray(r)
    return Image.fromarray((acc/(n+1)).astype(np.uint8))
def dir_blur(a,px):
    if px<2: return a
    k=int(px); out=a.copy()
    for i in range(1,k,max(1,k//6)): out+=np.roll(a,i,axis=1)
    return out/(1+len(range(1,k,max(1,k//6))))
rng=np.random.default_rng(7); GRAIN=[rng.normal(0,7,(H//2,W//2,1)).astype(np.float32) for _ in range(6)]
yy,xx=np.mgrid[0:H,0:W]; VG=(1-.42*np.clip(((xx-W/2)/(W*.78))**2+((yy-H/2)/(H*.78))**2,0,1))[...,None].astype(np.float32)
if PREVIEW: sys.exit()
ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-ss',f'{S0:.3f}','-i',AUD,
  '-filter_complex',f'[1:a]atrim=0:{END:.3f},afade=t=out:st={END-0.4:.3f}:d=0.4,loudnorm=I=-14:TP=-1.5:LRA=7[a]','-map','0:v','-map','[a]',
  '-c:v','libx264','-pix_fmt','yuv420p','-crf','17','-preset','medium','-c:a','aac','-b:a','192k','-shortest',OUT],stdin=subprocess.PIPE)
for f in range(int(END*FPS)):
    t=f/FPS; i,s=shot_at(t); st,u=src_t(s,t); cx=s[4]+(s[5]-s[4])*u
    sp=0 if s[6]=='freeze' else speed(s,t)
    # motion blur : on mélange les images source couvertes pendant 1/30 s quand ça va vite
    img=frame(s,st)
    if sp>1.2: n=min(5,int(sp)); img=np.mean([frame(s,st-k/60*sp/2) for k in range(n)],axis=0).astype(np.uint8)
    img=Image.fromarray(img)
    zoom=1.0; dx=dy=0; rot=0; flash=0; rgb=0; rb=0; whip=0; dark=0
    k=max(j for j,bb in enumerate(BEATS) if bb<=t+1e-6); d=t-BEATS[k]; pu=math.exp(-d*9)
    if t<D: zoom=1+.08*u+.03*pu*(t>2.9)                              # avant le drop : zoom avant lent, petits coups sur les temps
    else: zoom=1.05+.06*pu; rgb=10*pu                                  # après : pulsation + séparation RGB sur chaque temps
    a_in=t-s[0]; a_out=s[1]-t; tr=s[7]
    if tr=='zoom' and a_in<.2: zoom*=1+.35*(1-a_in/.2)**2; rb=1.6*(1-a_in/.2)
    if i+1<len(SHOTS) and SHOTS[i+1][7]=='zoom' and a_out<.13: zoom*=1+.4*(1-a_out/.13)**2; rb=max(rb,1.6*(1-a_out/.13))
    if tr=='whip' and a_in<.15: whip=(1-a_in/.15); dx=-260*whip**2
    if i+1<len(SHOTS) and SHOTS[i+1][7]=='whip' and a_out<.1: whip=max(whip,1-a_out/.1); dx=260*(1-a_out/.1)**2
    if tr=='flash' and a_in<.12: flash=.6*(1-a_in/.12)
    if s[6]=='freeze':                                                 # contact : image figée, zoom, secousse, strobe, bords assombris
        e=t-D; zoom=1.15+.3*(1-math.exp(-e*5)); amp=30*math.exp(-e*5); dx=amp*math.sin(t*91); dy=amp*math.cos(t*77); rot=2.5*math.exp(-e*6)*math.sin(t*60)
        flash=.85*math.exp(-e*10)+(.35 if int(e*30)%4==1 and e<.35 else 0); rgb=22*math.exp(-e*4); dark=.35
    if i==3 and a_in<.4: amp=18*(1-a_in/.4); dx+=amp*math.sin(t*97); dy+=amp*math.cos(t*83)   # le ballon part : secousse
    im=crop(img,cx,zoom,dx,dy,rot); im=radial_blur(im,rb)
    im=ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(1.25)).enhance(1.14); im=ImageEnhance.Sharpness(im).enhance(1.35)
    a=np.asarray(im).astype(np.float32)
    if whip>0: a=dir_blur(a,90*whip)
    if rgb>1: r=int(rgb); a[...,0]=np.roll(a[...,0],r,axis=1); a[...,2]=np.roll(a[...,2],-r,axis=1)
    a*=VG
    if dark: a*=(1-dark*(1-VG/VG.max())*2.2).clip(.3,1)
    g=GRAIN[f%6]; a+=np.repeat(np.repeat(g,2,0),2,1)
    if flash>0: a=a*(1-flash)+255*flash
    ff.stdin.write(np.clip(a,0,255).astype(np.uint8).tobytes())
ff.stdin.close(); ff.wait(); print('OK',OUT,round(END,2),'s')
