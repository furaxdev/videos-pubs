import time,torchaudio as ta
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
m=ChatterboxMultilingualTTS.from_pretrained(device="cpu")
txt="Aujourd'hui, l'actu IA en trente secondes. Une attaque inédite vient de frapper Hugging Face."
t0=time.time()
w=m.generate(txt,language_id="fr",audio_prompt_path="refs/neutre_dry.wav",exaggeration=0.45,cfg_weight=0.4)
ta.save("out/dry_neutre.wav",w,m.sr);print("ok",round(time.time()-t0,1),flush=True)
