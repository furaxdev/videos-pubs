#!/usr/bin/env python3
"""Headbop « Huss Huss Huss » (son : « huss huss huss funk » de djfunkyehh) — c'est la TÊTE qui bop, pas l'image.
usage : python3 headbop.py <original.mp4> <funk.wav> <sortie.mp4>
Méthode (comme les edits CapCut / Alight Motion) : on découpe la tête du perso (image à 57,6 s de la vidéo : nuit, bonnet, bouche en « O »),
le corps reste fixe (trou bouché par inpainting), la tête pivote au niveau du cou et pique vers le bas à chaque temps, en alternant gauche/droite.
 0 → 3,22 s   vidéo originale telle quelle (« In this town… » + le 1er « HUSS HUSS HUSS » de nuit), calée avec l'intro du son.
 3,22 s       le phonk démarre → gros plan, la tête bop sur chaque temps (139,6 BPM).
 7e « huss »  (6,23 s) dézoom : le perso entier, la tête bop et les bras se lèvent puis redescendent à chaque temps.
 10,1 s       les « 4 têtes » sur fond noir (2 mesures), puis retour au perso entier jusqu'à 17,45 s (avant la signature parlée du DJ)."""
import sys,subprocess,numpy as np,math,cv2
from PIL import Image,ImageDraw,ImageFilter
SRC,AUD,OUT=sys.argv[1:4]; W,H,FPS=1080,1920,30
P=0.4297; G0=3.225; START=G0; END=17.45      # le headbop ne commence qu'avec le phonk (1er temps du beat)
BOPS=[G0+k*P for k in range(40)]
HUSS7=G0+7*P                                     # 7e « huss » du phonk (groupes de 3 : 3,22 · 4,48 · 6,23 s) → dézoom : tout le perso, tête + bras qui bop
SEC_B=G0+16*P; SEC_C=G0+24*P                     # 4 têtes (2 mesures), puis retour au perso entier
def grab(t):
    raw=subprocess.run(['ffmpeg','-v','error','-ss',f'{t:.3f}','-i',SRC,'-frames:v','1','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
    return np.frombuffer(raw,np.uint8).reshape(H,W,3).copy()
# ---- découpe de la tête (bonnet + visage) sur l'image 57,6 s
def grabcut(img,rect,fg_polys=(),bg_polys=(),it=6):
    m=np.full(img.shape[:2],cv2.GC_BGD,np.uint8); x0,y0,x1,y1=rect; m[y0:y1,x0:x1]=cv2.GC_PR_FGD
    for p_ in bg_polys: cv2.fillPoly(m,[np.array(p_,np.int32)],cv2.GC_BGD)
    for p_ in fg_polys: cv2.fillPoly(m,[np.array(p_,np.int32)],cv2.GC_FGD)
    cv2.grabCut(cv2.cvtColor(img,cv2.COLOR_RGB2BGR),m,None,np.zeros((1,65)),np.zeros((1,65)),it,cv2.GC_INIT_WITH_MASK)
    return np.where((m==cv2.GC_FGD)|(m==cv2.GC_PR_FGD),255,0).astype(np.uint8)
def soft(m): return Image.fromarray(cv2.GaussianBlur(m,(3,3),0))
# ---- tête du gros plan (57,6 s : nuit, bonnet, bouche en « O ») découpée au pixel près (GrabCut)
still=grab(57.6); PIV=(540,1290)
mk=grabcut(still,(140,430,940,1300),fg_polys=[[(300,620),(780,620),(780,1250),(300,1250)]],bg_polys=[[(0,1300),(W,1300),(W,H),(0,H)]])
mk[1220:,:216]=0; mk[1220:,864:]=0                                          # on retire le haut du sweat de chaque côté du menton
mask=soft(mk)
hole=cv2.dilate((mk>0).astype(np.uint8)*255,np.ones((21,21),np.uint8))
bg=cv2.inpaint(cv2.cvtColor(still,cv2.COLOR_RGB2BGR),hole,9,cv2.INPAINT_TELEA); bg=Image.fromarray(cv2.cvtColor(bg,cv2.COLOR_BGR2RGB))
head=Image.fromarray(still).convert('RGBA'); head.putalpha(mask)
bbox=mask.getbbox(); hcrop=head.crop(bbox); hpiv=(PIV[0]-bbox[0],PIV[1]-bbox[1])
# ---- plan dézoomé : le vrai perso de nuit en entier (20,85 s). Tête et bras découpés au pixel près, le reste ne bouge pas.
med=grab(20.85)
mm=grabcut(med,(140,285,810,1300),fg_polys=[[(380,330),(560,330),(560,540),(380,540)],[(310,600),(580,600),(580,880),(310,880)],[(190,620),(280,620),(280,880),(190,880)],[(600,560),(760,560),(760,880),(600,880)],[(320,920),(610,920),(610,1180),(320,1180)]])
yy_,xx_=np.mgrid[0:H,0:W]
mHead=np.where(yy_<562,mm,0); mArmL=np.where((xx_<298)&(yy_>575)&(yy_<905),mm,0); mArmR=np.where((xx_>582)&(yy_>500)&(yy_<905),mm,0)
MPIV={'head':(470,562),'L':(231,600),'R':(690,571)}
mhole=cv2.dilate(((mHead|mArmL|mArmR)>0).astype(np.uint8)*255,np.ones((15,15),np.uint8))
mbg=cv2.inpaint(cv2.cvtColor(med,cv2.COLOR_RGB2BGR),mhole,9,cv2.INPAINT_TELEA); MBG=Image.fromarray(cv2.cvtColor(mbg,cv2.COLOR_BGR2RGB)).convert('RGBA')
def part(m):
    im=Image.fromarray(med).convert('RGBA'); im.putalpha(soft(m)); bb=im.getbbox(); return im,bb
PARTS={k:part(v) for k,v in (('head',mHead),('L',mArmL),('R',mArmR))}
def rot_part(canvas,name,ang,dy=0,sy=1):
    im,_=PARTS[name]; px,py=MPIV[name]
    if sy!=1: im=im.resize((W,int(H*sy)),Image.BICUBIC); py_s=py*sy; im2=Image.new('RGBA',(W,H)); im2.alpha_composite(im,(0,int(py-py_s))); im=im2
    canvas.alpha_composite(im.rotate(ang,resample=Image.BICUBIC,center=(px,py)),(0,int(dy)))
def medium(head_a,head_dy,head_sy,arm_up):
    cv=MBG.copy()
    rot_part(cv,'L',-arm_up*165); rot_part(cv,'R',arm_up*165)                 # les bras se lèvent par l'extérieur jusqu'au-dessus de la tête
    rot_part(cv,'head',head_a,head_dy,head_sy); return cv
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
    elif t<HUSS7:                                # gros plan : corps fixe, la tête bop
        cv=bg.convert('RGBA'); a=11*e*s; dy=16*e
        draw_head(cv,hcrop,hpiv,PIV,1,a,dy,1-.06*e); fr=cv.convert('RGB')
    else:                                        # dézoom → le vrai perso en entier : la tête bop et les bras se lèvent puis redescendent à chaque temps
        dd=t-BOPS[k]; up=min(1,dd/.06)*math.exp(-max(0,dd-.12)*6.5)
        cvm=medium(12*e*s,14*e,1-.06*e,up).convert('RGB')
        z=min(1,(t-HUSS7)/.3) if t<SEC_B else 1; z=1-(1-z)**3
        if z<1:                                  # zoom arrière depuis la tête (×2,6 → ×1), fondu avec le gros plan au début
            Z=2.6+(1-2.6)*z; cx,cy=470,440; w2,h2=int(W*Z),int(H*Z); big=cvm.resize((w2,h2),Image.BICUBIC)
            x0=int(cx*Z-cx*(1-z)-540*z*0) ; x0=int(cx*Z-(540*(1-z)+cx*z)); y0=int(cy*Z-(960*(1-z)+cy*z))
            x0=max(0,min(w2-W,x0)); y0=max(0,min(h2-H,y0)); cvm=big.crop((x0,y0,x0+W,y0+H))
            if z<.35: cl=bg.convert('RGBA'); draw_head(cl,hcrop,hpiv,PIV,1,0,0); cvm=Image.blend(cl.convert('RGB'),cvm,z/.35)
        fr=cvm
    trans=min(abs(t-START),abs(t-SEC_B),abs(t-SEC_C))
    if trans<.12: fl=.45*(1-trans/.12); fr=Image.blend(fr,Image.new('RGB',(W,H),'white'),fl)
    ff.stdin.write(np.asarray(fr).tobytes())
ff.stdin.close(); ff.wait(); print('OK',OUT)
