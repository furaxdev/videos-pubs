import json,subprocess
L=json.load(open('lines.json'));lines=[];t=0.0
def dur(f):return float(subprocess.check_output(["ffprobe","-v","error","-show_entries","format=duration","-of","csv=p=0",f]).decode())
for i,(txt,say) in enumerate(L):
    subprocess.run(["ffmpeg","-loglevel","error","-y","-i",f"voix/raw{i}.wav","-b:a","192k",f"voix/l{i}_0.mp3"],check=True)
    subprocess.run(["ffmpeg","-loglevel","error","-y","-i",f"voix/l{i}_0.mp3","-af","silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse,silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.05,areverse","voix/_m.wav"],check=True)
    d=dur("voix/_m.wav");w=round(0.1+d/1.22+0.4,2)
    lines.append({"text":txt,"say":say or txt,"start":round(t,2),"end":round(t+w,2)});t+=w
json.dump({"voice":"6d3a8a05a287483ab32da9891d7f7fc9","speed":1.22,"duration":round(t,2),"lines":lines},open('narration.json','w'),ensure_ascii=False,indent=1)
print(t)
