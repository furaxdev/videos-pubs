# garde les temps Whisper seulement s'ils restent croissants et proches du temps proportionnel (sinon : temps proportionnel)
import json
def ld(p):
    t=open(p).read();return json.loads(t.split(';window.DURATION')[0][len('window.WORDS='):]),t.split('DURATION=')[1]
W,D=ld('words.js');P,_=ld('voix/words-prop.js')
prev=-1
for w,p in zip(W,P):
    if w[1]<prev or abs(w[1]-p[1])>.6: w[1]=max(p[1],prev+.05)
    prev=w[1]
for a,b in zip(W,W[1:]): a[2]=round(max(a[1]+.08,min(a[2],b[1])),2)
for w in W: w[1]=round(float(w[1]),2)
open('words.js','w').write('window.WORDS='+json.dumps(W,ensure_ascii=False)+';window.DURATION='+D)
print([(w[0],w[1]) for w in W][40:60])
