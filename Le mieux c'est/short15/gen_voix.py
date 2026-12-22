"""Génère les lignes manquantes de build_audio.py en parallèle (voix/lN.wav). usage : gen_voix.py [N…]"""
import json,subprocess,sys,os,concurrent.futures as cf
s=open('build_audio.py').read();ns={};exec(s[s.index("LINES="):s.index("def sh(")],ns)
def g(i):
    say=ns['TAGS'][i]+' '+' '.join(x[1] for x in ns['LINES'][i])+ns['PUNCT'][i]
    subprocess.run(["curl","-sS","-f","-o",f"voix/l{i}.wav","-X","POST","https://api.fish.audio/v1/tts","-H","Content-Type: application/json","-H","Authorization: Bearer proxy-injected","-H","model: s2.1-pro-free","-d",json.dumps({"text":say,"reference_id":ns['VOICES'][i],"format":"wav","sample_rate":44100,"normalize":True,"latency":"normal"})],check=True)
ids=[int(x) for x in sys.argv[1:]] or [i for i in range(len(ns['LINES'])) if not os.path.exists(f'voix/l{i}.wav')]
with cf.ThreadPoolExecutor(5) as e:list(e.map(g,ids))
