#!/usr/bin/env python3
"""Narration Fish Audio « Unique » calée sur les fenêtres de sous-titres.
usage : narration.py <narration.json> <dossier-sortie>
Émotion : champ `emo` d'une ligne, ex. "(excited)(shouting)" ou "(serious tone)" → balise Fish ajoutée devant chaque morceau français (les clips anglais restent neutres).
REUSE=1 : réutilise les mp3 déjà générés (recaler les fenêtres sans repayer la synthèse ; la durée d'une prise varie d'une génération à l'autre).
Mots anglais : dans `say`, écrire {en:GitHub} → clip anglais de la bibliothèque identite/voix/mots (créé par mot_en.py), collé dans la phrase ; le reste est lu en français.
narration.json = {"lines":[{"text":"…","start":s,"end":s}], "duration":D, "voice":"<reference_id>"}
sortie : voix.wav (timeline complète, −16 LUFS) + timing.json (début/fin parlés de chaque ligne, vérifiés par transcription)."""
import json,subprocess,sys,os,re

def tts(raw, body):
    """Fish Audio : essaie le modèle demandé (FISH_MODEL, s1 par défaut) ; si le crédit est épuisé (HTTP 402) ou en cas d'erreur,
    bascule sur le modèle gratuit s2.1-pro-free (mêmes voix / reference_id). Crédit Fish épuisé depuis le 29/12."""
    for m in dict.fromkeys([os.environ.get("FISH_MODEL", "s1"), "s2.1-pro-free"]):
        r = subprocess.run(["curl","-sS","-f","-o",raw,"-X","POST","https://api.fish.audio/v1/tts","-H","Content-Type: application/json","-H","Authorization: Bearer proxy-injected","-H","model: "+m,"-d",body])
        if r.returncode == 0: return
        print(f"Fish : modèle {m} refusé, essai suivant…")
    raise SystemExit("Fish Audio : aucun modèle n'a répondu (voix de secours : identite/voix/gen_secours.py)")
cfg=json.load(open(sys.argv[1]));out=sys.argv[2];os.makedirs(out,exist_ok=True)
BASE=float(cfg.get("speed",1.12));MAXV=1.35
def sh(*a):subprocess.run(a,check=True,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
def dur(f):return float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f]).decode())
parts=[];info=[]
for i,l in enumerate(cfg["lines"]):
    trim=f"{out}/t{i}.wav"
    # {en:Mot} dans `say` : le mot est généré SEUL (prononciation anglaise) puis collé dans la phrase française
    segs=[x for x in re.split(r"(\{en:[^}]+\})",l.get("say",l["text"])) if re.search(r"\w",x)]   # ignore les morceaux sans lettre (ex. « . » seul après un mot anglais : lu à voix haute avec la balise d'émotion)
    pieces=[]
    for j,sg in enumerate(segs):
        m=re.fullmatch(r"\{en:([^}]+)\}",sg)
        if m:  # mot anglais : clip de la bibliothèque identite/voix/mots (créé au besoin par mot_en.py)
            nm=re.sub(r"[^a-z0-9]","",m.group(1).lower());lib=os.path.join(os.path.dirname(os.path.abspath(__file__)),"mots",nm+".wav")
            if not os.path.exists(lib):
                py="/tmp/cbenv/bin/python" if os.path.exists("/tmp/cbenv/bin/python") else "python3"
                subprocess.run([py,os.path.join(os.path.dirname(os.path.abspath(__file__)),"mot_en.py"),m.group(1)],check=True)
            pieces.append(lib);continue
        txt=((l["emo"]+" ") if l.get("emo") else "")+sg.strip();raw=f"{out}/l{i}_{j}.mp3";w=f"{out}/l{i}_{j}.wav"
        body=json.dumps({"text":txt,"reference_id":cfg["voice"],"format":"mp3","latency":"normal"})
        if not (os.environ.get("REUSE") and os.path.exists(raw)): tts(raw, body)
        sh("ffmpeg","-y","-i",raw,"-af","silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse","-ar","44100","-ac","1",w);pieces.append(w)
    if len(pieces)==1:sh("ffmpeg","-y","-i",pieces[0],"-ar","44100","-ac","1",trim)
    else:sh("ffmpeg","-y",*sum((["-i",x] for x in pieces),[]),"-filter_complex",f"concat=n={len(pieces)}:v=0:a=1",trim)
    d=dur(trim);room=l["end"]-l["start"]-0.30;v=max(BASE,d/room) if room>0 else BASE
    if v>MAXV:print(f"ligne {i}: trop longue ({d:.2f}s pour {room:.2f}s)");v=MAXV
    fin=f"{out}/f{i}.wav";sh("ffmpeg","-y","-i",trim,"-af",f"atempo={v:.3f}",fin);d2=dur(fin)
    t0=l["start"]+0.1;info.append({"i":i,"text":l["text"],"start":round(t0,3),"end":round(t0+d2,3),"speed":round(v,3),"window":[l["start"],l["end"]]});parts.append((t0,fin))
    print(f"ligne {i}: {d:.2f}s → {d2:.2f}s (×{v:.2f}) fenêtre {l['start']:.1f}-{l['end']:.1f}")
# timeline
D=cfg["duration"];ins=[];flt=[]
for k,(t0,f) in enumerate(parts):
    ins+=["-i",f];flt.append(f"[{k+1}]adelay={int(t0*1000)}|{int(t0*1000)}[a{k}]")
mix="".join(f"[a{k}]" for k in range(len(parts)))
sh("ffmpeg","-y","-f","lavfi","-t",str(D),"-i","anullsrc=r=44100:cl=mono",*ins,"-filter_complex",";".join(flt)+f";[0]{mix}amix=inputs={len(parts)+1}:normalize=0,loudnorm=I=-16:TP=-1.5:LRA=7[o]","-map","[o]","-t",str(D),f"{out}/voix.wav")
json.dump(info,open(f"{out}/timing.json","w"),ensure_ascii=False,indent=1)
