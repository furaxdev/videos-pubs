import perth
if perth.PerthImplicitWatermarker is None: perth.PerthImplicitWatermarker=perth.DummyWatermarker
import json,sys,torchaudio as ta
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
L=json.load(open('lines.json'));m=ChatterboxMultilingualTTS.from_pretrained(device="cpu")
for i,(t,s) in enumerate(L):
    w=m.generate(s or t,language_id="fr",audio_prompt_path="../../identite/voix/ref_secours_fish.wav",exaggeration=0.4,cfg_weight=0.4)
    ta.save(f"voix/raw{i}.wav",w,m.sr);print("ok",i,flush=True)
