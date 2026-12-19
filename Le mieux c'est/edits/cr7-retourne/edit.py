#!/usr/bin/env python3
"""Edit « Retourné de CR7 » (Juventus – Real Madrid, Turin, 03/04/2018) sur FUNK SHENANIGANS.
usage : python3 edit.py <resume_1080p.mp4> <funk.mp3> <sortie.mp4> [preview]
Le contact du retourné (39,2 s de la source) tombe pile sur le drop de la musique (14,30 s).
Avant : ralentis (dribble de Carvajal, centre, Ronaldo qui s'envole). Au drop : image figée + flash + secousse,
puis plans calés sur les temps (127 BPM) : suite du geste, filet, ralenti derrière le but, plan large, standing ovation, célébration."""
import sys,subprocess,numpy as np,math
from PIL import Image,ImageEnhance
SRC,AUD,OUT=sys.argv[1:4]; PREVIEW=len(sys.argv)>4; W,H,FPS=1080,1920,30; SW,SH=1920,1080; CW=int(SH*9/16)   # largeur du recadrage vertical (607 px)
DROP_T=14.30; S0=DROP_T-5.5; P=0.4705; END=23.29-S0           # fenêtre de musique : 8,80 → 23,29 s
D=5.5; b=lambda n: D+n*P                                           # temps (dans l'edit) du n-ième temps après le drop
# plans : (début edit, fin edit, début source, fin source, centre x début, centre x fin, effet)
SHOTS=[(0.0,2.9,36.66,37.45,1160,1280,'slow'),(2.9,D,37.95,39.20,1100,1380,'slow'),
  (D,b(1),39.20,39.20,1380,1380,'freeze'),(b(1),b(3),39.20,39.60,1380,1320,'normal'),(b(3),b(5),40.50,41.44,850,800,'normal'),
  (b(5),b(9),46.70,48.20,1250,1250,'slow'),(b(9),b(13),42.80,44.60,1150,1300,'normal'),(b(13),b(15),50.00,50.94,960,960,'normal'),(b(15),END,35.75,36.30,1250,1250,'slow')]
BEATS=[b(n) for n in range(0,40)]
def shot_at(t):
    for s in SHOTS:
        if s[0]<=t<s[1]+1e-9: return s
    return SHOTS[-1]
def decode(a,dur):
    raw=subprocess.run(['ffmpeg','-v','error','-ss',f'{a:.3f}','-i',SRC,'-t',f'{dur:.3f}','-vf','fps=60','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    return np.frombuffer(raw,np.uint8).reshape(-1,SH,SW,3)
cache={}
def src_frame(s,t):
    key=(s[2],s[3]); 
    if key not in cache: cache.clear(); cache[key]=decode(s[2],max(.1,s[3]-s[2])+.1)
    fr=cache[key]; u=(t-s[0])/(s[1]-s[0]); st=(s[3]-s[2])*u
    return fr[min(len(fr)-1,int(round(st*60)))],u
if PREVIEW:                                                         # planche : 3 images par plan avec le recadrage prévu
    tiles=[]
    for s in SHOTS:
        for u in (0.05,.5,.95):
            t=s[0]+(s[1]-s[0])*u; fr,u2=src_frame(s,t); cx=s[4]+(s[5]-s[4])*u2; x0=int(max(0,min(SW-CW,cx-CW/2)))
            tiles.append(Image.fromarray(fr[:,x0:x0+CW]).resize((135,240)))
    sheet=Image.new('RGB',(135*9,240*((len(tiles)+8)//9)))
    for i,tl in enumerate(tiles): sheet.paste(tl,((i%9)*135,(i//9)*240))
    sheet.save(OUT); print('planche',OUT); sys.exit()
yy,xx=np.mgrid[0:H,0:W]; VG=(1-.38*np.clip(((xx-W/2)/(W*.8))**2+((yy-H/2)/(H*.8))**2,0,1))[...,None].astype(np.float32)
ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-ss',f'{S0:.3f}','-i',AUD,
  '-filter_complex',f'[1:a]atrim=0:{END:.3f},afade=t=out:st={END-0.4:.3f}:d=0.4,loudnorm=I=-14:TP=-1.5:LRA=7[a]','-map','0:v','-map','[a]',
  '-c:v','libx264','-pix_fmt','yuv420p','-crf','17','-preset','medium','-c:a','aac','-b:a','192k','-shortest',OUT],stdin=subprocess.PIPE)
for f in range(int(END*FPS)):
    t=f/FPS; s=shot_at(t); fr,u=src_frame(s,t); cx=s[4]+(s[5]-s[4])*u
    zoom=1.0; sh=(0,0); flash=0
    if s[6]=='slow' and t<D: zoom=1+.10*u                          # avant le drop : lent zoom avant
    if t>=D:
        k=max(i for i,bb in enumerate(BEATS) if bb<=t+1e-6); d=t-BEATS[k]; pu=math.exp(-d*9)
        zoom=1.04+.06*pu                                            # après le drop : l'image pulse sur chaque temps
        if s[6]=='freeze': zoom=1.12+.25*(1-math.exp(-(t-D)*6)); a=26*math.exp(-(t-D)*5); sh=(a*math.sin(t*91),a*math.cos(t*77))
    cut=min(abs(t-s[0]),9); flash=(.75 if abs(s[0]-D)<1e-6 else .35)*max(0,1-cut/.1) if t>.05 else 0
    cw=CW/zoom; ch=SH/zoom; x0=max(0,min(SW-cw,cx-cw/2))+sh[0]; y0=(SH-ch)/2+sh[1]
    im=Image.fromarray(fr).crop((int(x0),int(y0),int(x0+cw),int(y0+ch))).resize((W,H),Image.BICUBIC)
    im=ImageEnhance.Contrast(ImageEnhance.Color(im).enhance(1.18)).enhance(1.1)
    a=np.asarray(im).astype(np.float32)*VG
    if flash>0: a=a*(1-flash)+255*flash
    ff.stdin.write(np.clip(a,0,255).astype(np.uint8).tobytes())
ff.stdin.close(); ff.wait(); print('OK',OUT,round(END,2),'s')
