import torchaudio as ta
from chatterbox.mtl_tts import ChatterboxMultilingualTTS
m=ChatterboxMultilingualTTS.from_pretrained(device="cpu")
w=m.generate("Le Californie a porté plainte. La situation est ambiguë, et Zéphyr a tout envoyé à OpenAI.",language_id="fr",audio_prompt_path="/tmp/vclone/fb/ref_fish.wav",exaggeration=0.4,cfg_weight=0.4)
ta.save("/tmp/vclone/fb/secours.wav",w,m.sr)
