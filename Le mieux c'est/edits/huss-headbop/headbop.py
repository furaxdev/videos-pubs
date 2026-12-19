#!/usr/bin/env python3
"""Headbop « Huss Huss Huss » (son : « huss huss huss funk » de djfunkyehh) — c'est la TÊTE qui bop, pas l'image.
usage : python3 headbop.py <original.mp4> <funk.wav> <sortie.mp4>
Méthode (comme les edits CapCut / Alight Motion) : on découpe la tête du perso (image à 57,6 s de la vidéo : nuit, bonnet, bouche en « O »),
le corps reste fixe (trou bouché par inpainting), la tête pivote au niveau du cou et pique vers le bas à chaque temps, en alternant gauche/droite.
 0 → 2,28 s   vidéo originale (« In this town, everybody goes out partying except me »), calée avec l'intro du son.
 2,28 s       1er « HUSS HUSS HUSS » de nuit → gros plan, la tête bop sur chaque « huss » puis sur chaque temps (139,6 BPM).
 mesures 5-8  les « 4 têtes » sur fond noir, de la plus petite à la plus grande, qui bop chacune leur tour.
 fin          retour au gros plan, jusqu'à 17,45 s (avant la signature parlée du DJ)."""
import sys,subprocess,numpy as np,math,cv2
from PIL import Image,ImageDraw,ImageFilter
SRC,AUD,OUT=sys.argv[1:4]; W,H,FPS=1080,1920,30
START=2.28; P=0.4297; G0=3.225; END=17.45
BOPS=[2.28,2.51,2.69]+[G0+k*P for k in range(40)]
SEC_B=G0+16*P; SEC_C=G0+32*P                     # 4 têtes, puis retour gros plan
def grab(t):
    raw=subprocess.run(['ffmpeg','-v','error','-ss',f'{t:.3f}','-i',SRC,'-frames:v','1','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    return np.frombuffer(raw,np.uint8).reshape(H,W,3).copy()
# ---- découpe de la tête (bonnet + visage) sur l'image 57,6 s
still=grab(57.6); mask=Image.new('L',(W,H),0); d=ImageDraw.Draw(mask)
d.rounded_rectangle((160,470,920,915),radius=200,fill=255); d.rounded_rectangle((205,860,875,1296),radius=70,fill=255)
d.rectangle((160,700,920,915),fill=255)
mask=mask.filter(ImageFilter.GaussianBlur(2)); PIV=(540,1290)
mk=np.array(mask); hole=cv2.dilate((mk>8).astype(np.uint8)*255,np.ones((25,25),np.uint8))
bg=cv2.inpaint(cv2.cvtColor(still,cv2.COLOR_RGB2BGR),hole,9,cv2.INPAINT_TELEA); bg=Image.fromarray(cv2.cvtColor(bg,cv2.COLOR_BGR2RGB))
head=Image.fromarray(still).convert('RGBA'); head.putalpha(mask)
bbox=mask.getbbox(); hcrop=head.crop(bbox); hpiv=(PIV[0]-bbox[0],PIV[1]-bbox[1])
def env(d): return 0 if d<0 else (d/.05 if d<.05 else math.exp(-(d-.05)*7.5))
def bop_state(t):
    k=max(i for i,b in enumerate(BOPS) if b<=t+1e-6); dd=t-BOPS[k]; e=env(dd); s=1 if k%2 else -1
    return k,e,s
def draw_head(canvas,img,piv,pos,scale,angle,dy,sy=1):
    h=img.resize((int(img.width*scale),int(img.height*scale*sy)),Image.BICUBIC)
    p=(piv[0]*scale,piv[1]*scale*sy)
    r=h.rotate(angle,resample=Image.BICUBIC,center=p,expand=False)
    canvas.alpha_composite(r,(int(pos[0]-p[0]),int(pos[1]-p[1]+dy)))
ff=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-i',AUD,
  '-filter_complex',f'[1:a]atrim=0:{END:.3f},afade=t=out:st={END-.35:.3f}:d=0.35,loudnorm=I=-14:TP=-1.5:LRA=7[a]','-map','0:v','-map','[a]',
  '-c:v','libx264','-pix_fmt','yuv420p','-crf','16','-preset','medium','-c:a','aac','-b:a','192k','-shortest',OUT],stdin=subprocess.PIPE)
intro=subprocess.Popen(['ffmpeg','-v','error','-i',SRC,'-t',f'{START:.3f}','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
for f in range(int(END*FPS)):
    t=f/FPS
    if t<START:
        buf=intro.stdout.read(W*H*3); fr=np.frombuffer(buf,np.uint8).reshape(H,W,3) if len(buf)==W*H*3 else still; ff.stdin.write(fr.tobytes()); continue
    k,e,s=bop_state(t)
    if SEC_B<=t<SEC_C:                           # les 4 têtes sur fond noir
        cv=Image.new('RGBA',(W,H),(8,8,12,255)); sizes=[.2,.27,.36,.47]; x=30
        for i,sc in enumerate(sizes):
            w=hcrop.width*sc; act=(k%4)==i; a=(14 if act else 5)*e*s; dy=(18 if act else 6)*e*sc/.45
            draw_head(cv,hcrop,hpiv,(x+w/2,1180),sc,a,dy,1-(.08 if act else .03)*e); x+=w+16
        fr=cv.convert('RGB')
    else:                                        # gros plan : corps fixe, la tête bop
        cv=bg.convert('RGBA'); a=11*e*s; dy=16*e
        if t<G0: a=7*e*s; dy=12*e                # les 3 « huss » : petits coups de tête rapides
        draw_head(cv,hcrop,hpiv,PIV,1,a,dy,1-.06*e); fr=cv.convert('RGB')
    trans=min(abs(t-START),abs(t-SEC_B),abs(t-SEC_C))
    if trans<.12: fl=.45*(1-trans/.12); fr=Image.blend(fr,Image.new('RGB',(W,H),'white'),fl)
    ff.stdin.write(np.asarray(fr).tobytes())
ff.stdin.close(); ff.wait(); print('OK',OUT)
