#!/usr/bin/env python3
"""Fabrique (ou réutilise) le mot anglais seul, prononcé à l'anglaise, dans identite/voix/mots/<mot>.wav.
usage : mot_en.py <Mot> [phrase-anglaise-contenant-le-mot]
La voix lit une phrase 100 % anglaise ; le mot est découpé avec les repères de temps de faster-whisper.
Python avec faster-whisper : /tmp/cbenv/bin/python (sinon python3)."""
import sys,os,subprocess,json,difflib,re
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),"mots");os.makedirs(D,exist_ok=True)
REF="6d3a8a05a287483ab32da9891d7f7fc9"
def norm(s):return re.sub(r"[^a-z0-9]","",s.lower())
def build(word,phrase=None):
    out=os.path.join(D,norm(word)+".wav")
    if os.path.exists(out):return out
    phrase=phrase or f"Today I want to talk about {word}, and nothing else."
    mp3="/tmp/_mot.mp3";wav="/tmp/_mot.wav"
    subprocess.run(["curl","-sS","-f","-o",mp3,"-X","POST","https://api.fish.audio/v1/tts","-H","Content-Type: application/json","-H","Authorization: Bearer proxy-injected","-H","model: s1","-d",json.dumps({"text":phrase,"reference_id":REF,"format":"mp3"})],check=True)
    subprocess.run(["ffmpeg","-loglevel","error","-y","-i",mp3,"-ar","16000","-ac","1",wav],check=True)
    import soundfile as sf
    from faster_whisper import WhisperModel
    a,_=sf.read(wav,dtype="float32")
    segs,_=WhisperModel("base",compute_type="int8").transcribe(a,language="en",word_timestamps=True)
    W=[w for s in segs for w in s.words]
    best=max(W,key=lambda w:difflib.SequenceMatcher(None,norm(w.word),norm(word)).ratio())
    if difflib.SequenceMatcher(None,norm(best.word),norm(word)).ratio()<0.6:raise SystemExit(f"mot introuvable : {[w.word for w in W]}")
    subprocess.run(["ffmpeg","-loglevel","error","-y","-i",mp3,"-ss",str(max(0,best.start-0.03)),"-to",str(best.end+0.14),"-ar","44100","-ac","1",out],check=True)
    return out
if __name__=="__main__":print(build(sys.argv[1],sys.argv[2] if len(sys.argv)>2 else None))
