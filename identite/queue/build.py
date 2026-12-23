#!/usr/bin/env python3
"""Chaîne rapide d'une vidéo de la file d'attente (non publiée).
usage : build.py <dossier queue/NN-slug> <étape>   étapes : prep | voice | scene | render | mux | all
Le dossier contient spec.json + beats.js (une fonction par phrase : `const BEATS = [lt => {...}, ...]`, + `const LOGOS = [...]`).
spec.json = {slug, mot, kicker, logos[], thumb:{title,logos,accent}, wipes:[i,j] (index de phrases, + l'appel final), lines:[{say,text,emo,col}]}"""
import json,os,re,shutil,subprocess,sys
D=os.path.abspath(sys.argv[1]);STEP=sys.argv[2] if len(sys.argv)>2 else "all"
R=os.path.abspath(os.path.join(os.path.dirname(__file__),"..",".."));ID=f"{R}/identite";spec=json.load(open(f"{D}/spec.json"))
slug=spec["slug"];mot=spec["mot"];n=len(spec["lines"]);CTA=n
def sh(*a,**k):return subprocess.run(a,check=True,**k)
lines=[dict(l) for l in spec["lines"]]
lines[0].setdefault("emo","(serious tone)")
for l in lines:l.setdefault("text",l["say"])
lines+= [{"text":f"Commente « {mot} », et je t'envoie la ressource en message privé.","say":f"Commente {mot.lower()}, et je t'envoie la ressource en message privé.","emo":"(joyful)","col":"blue"},
 {"text":"Moi, c'est FuraxDev, et ici on parle d'IA tous les jours.","say":"Moi, c'est FuraxDev, et ici on parle d'I A tous les jours.","emo":"(joyful)","col":"blue"},
 {"text":"Like et abonne-toi si tu aimes ce type de contenu, sinon ne t'abonne pas, et laisse la place aux autres.","col":"blue"}]
for l in lines[n+2:]:l.setdefault("say",l["text"])
def wnar(win,D_):json.dump({"voice":"6d3a8a05a287483ab32da9891d7f7fc9","speed":1.22,"duration":round(D_,2),"lines":[{**{k:v for k,v in l.items() if k!='col'},"start":round(a,2),"end":round(b,2)} for l,(a,b) in zip(lines,win)]},open(f"{D}/narration.json","w"),ensure_ascii=False,indent=1)
def prep():
    for f in ("kit.js","kit2.js","kit3.js"):shutil.copy(f"{ID}/anim/{f}",f"{D}/{f}")
    open(f"{D}/index.html","w").write(f'<!doctype html><html><head><meta charset="utf-8"><title>{slug}</title><style>html,body{{margin:0;background:#000}}canvas{{display:block;height:100vh;margin:auto}}</style></head><body><canvas id="c" width="1080" height="1920"></canvas><script src="../../identite/assets/logos.js"></script><script src="../../identite/assets/images.js"></script><script src="kit.js"></script><script src="kit2.js"></script><script src="kit3.js"></script><script src="timing.js"></script><script src="scene.js"></script></body></html>')
    r=open(f"{R}/daily/2026-12-13-search-smuggling/render.js").read().replace("search-smuggling",slug).replace("/tmp/k-","/tmp/q-");open(f"{D}/render.js","w").write(r)
    if not os.path.exists(f"{D}/timing.js"):open(f"{D}/timing.js","w").write("const TIMING = [];\n")
def voice():
    prep();win=[(i*10,i*10+9.7) for i in range(len(lines))];wnar(win,len(lines)*10)
    if os.path.exists(f"{D}/voix/timing.json") and os.environ.get("KEEP"):pass
    sh("python3",f"{ID}/voix/narration.py",f"{D}/narration.json",f"{D}/voix",stdout=subprocess.DEVNULL)
    info=json.load(open(f"{D}/voix/timing.json"));win=[];t=0.0
    for k,x in enumerate(info):
        d=x["end"]-x["start"];a=t;b=a+0.1+d+(0.4 if k<len(info)-1 else 0.5);win.append((a,b));t=b
    wnar(win,t);env=dict(os.environ,REUSE="1")
    sh("python3",f"{ID}/voix/narration.py",f"{D}/narration.json",f"{D}/voix",env=env,stdout=subprocess.DEVNULL)
    info=json.load(open(f"{D}/voix/timing.json"));open(f"{D}/timing.js","w").write("const TIMING = "+json.dumps([[x["start"],x["end"]] for x in info])+";\n")
    json.dump(win,open(f"{D}/voix/win.json","w"));print("durée",round(t,2))
def scene():
    cfg=json.load(open(f"{D}/narration.json"));dur=cfg["duration"];C={"red":"C.red","blue":"C.blue","amber":"C.amber","green":"C.green"}
    narr=",\n".join(f"  [{l['start']}, {l['end']}, {json.dumps(l['text'],ensure_ascii=False)}, {C.get(lines[i].get('col','blue'))}]" for i,l in enumerate(cfg["lines"]))
    cta=open(f"{ID}/queue/tpl_cta.js").read();cta=re.sub(r"NARR\[(8|9)\]",lambda m:f"NARR[{CTA+int(m.group(1))-8}]",cta);cta=re.sub(r"sc\(t, (9|10),",lambda m:f"sc(t, {CTA+int(m.group(1))-8},",cta).replace("'REQUETE'",f"'{mot}'")
    wipes=",".join(f"NARR[{i}][0]" for i in spec["wipes"]+[CTA])
    beats=open(f"{D}/beats.js").read()
    out=f"""// {spec['title']} — voix Fish « Unique », sous-titres de narration en bas. (file d'attente, non publié)
const cv = document.getElementById('c'), ctx = cv.getContext('2d'), DURATION = {dur};
const X = 90, CX = 540, SAFE_K = 840 / 900;
const NARR = [
{narr}
];
const WIPES = [{wipes}];
{open(f"{ID}/queue/tpl_common.js").read()}
{beats}
function mainFrame(t) {{
  BEATS.forEach((fn, i) => sc(t, i, lt => {{ ctx.translate(0, lt * 6); fn(lt, t); }}));
{cta}
  subtitles(t);
}}
function renderFrame(t) {{ ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.save(); ctx.translate(540, 960); ctx.scale(SAFE_K, SAFE_K); ctx.translate(-540, -960); mainFrame(t); ctx.restore(); for (const B of WIPES) wipe(ctx, (t - (B - .25)) * 1.6, {{}}); progress(ctx, t / DURATION); }}
window.renderFrame = renderFrame; window.DURATION = DURATION;
window.ready = Promise.all([document.fonts.load('700 40px Inter'), document.fonts.load('700 40px "Inter Display"'), document.fonts.load('600 30px "JetBrains Mono"'), loadLogos(LOGOS.map(n => [n, null]))]);
"""
    open(f"{D}/scene.js","w").write(out)
def render():sh("node","render.js",cwd=D)
def mux():
    mp=f"{D}/{slug}.mp4";tmp=f"{D}/_m.mp4";sh("ffmpeg","-y","-loglevel","error","-i",mp,"-i",f"{D}/voix/voix.wav","-c:v","copy","-c:a","aac","-b:a","192k","-ar","48000","-shortest",tmp);os.replace(tmp,mp)
    sh("python3",f"{ID}/voix/sfx.py",D,slug)
def thumb():
    t=spec["thumb"];sh("node",f"{ID}/miniature/make.js",D,t["title"],spec["kicker"],",".join(t.get("logos",[])),t.get("accent","#5B86FF"))
{"prep":prep,"voice":voice,"scene":scene,"render":render,"mux":mux,"thumb":thumb}.get(STEP,lambda:[f() for f in (voice,scene,render,mux,thumb)])() if STEP!="all" else [f() for f in (voice,scene,render,mux,thumb)]
