#!/usr/bin/env python3
"""Banque de bruitages synthétiques (numpy seul, aucune licence) : python3 sfx_lib.py → écrit sfx/*.wav (48 kHz mono).
Sons : whoosh (wipe), swish, pop (apparition), tick (frappe clavier), click (envoi), ding (notif), bell (cloche), heart (like), thud (tampon), sparkle (éclat)."""
import numpy as np, wave, os
SR = 48000
rng = np.random.default_rng(7)
def t_(d): return np.arange(int(d * SR)) / SR
def norm(x, p=.9): return x / (np.max(np.abs(x)) + 1e-9) * p
def fade(x, a=.004, b=.01):
    n = len(x); fa, fb = int(a * SR), int(b * SR); x = x.copy(); x[:fa] *= np.linspace(0, 1, fa); x[-fb:] *= np.linspace(1, 0, fb); return x
def bandnoise(d, f0, f1, q=.35):
    """bruit blanc filtré par un passe-bande dont le centre glisse de f0 à f1 (FFT par blocs)"""
    n0 = int(d * SR); n = max(n0, 4096); x = rng.standard_normal(n); out = np.zeros(n); B = 1024; win = np.hanning(B)
    for i in range(0, n - B, B // 2):
        fc = f0 * (f1 / f0) ** (i / n); fr = np.fft.rfftfreq(B, 1 / SR); m = np.exp(-((np.log(fr + 1) - np.log(fc)) / q) ** 2)
        out[i:i + B] += np.fft.irfft(np.fft.rfft(x[i:i + B] * win) * m, B) * win
    return out[:n0]
def whoosh(d=.6):
    x = bandnoise(d, 400, 6500, .55); t = t_(d)[:len(x)]; env = np.sin(np.pi * np.clip(t / d, 0, 1)) ** 2.2 * (0.35 + 0.65 * t / d); return fade(norm(x * env))
def swish(d=.28):
    x = bandnoise(d, 1500, 7000, .45); t = t_(d)[:len(x)]; return fade(norm(x * np.sin(np.pi * np.clip(t / d, 0, 1)) ** 1.5))
def pop(f=640, d=.14):
    t = t_(d); ph = 2 * np.pi * np.cumsum(f * (1 - .45 * np.clip(t / .05, 0, 1))) / SR; return fade(norm(np.sin(ph) * np.exp(-t / .035)))
def tick(f=2300, d=.03):
    t = t_(d); return fade(norm(np.sin(2 * np.pi * f * t) * .5 * np.exp(-t / .006) + rng.standard_normal(len(t)) * np.exp(-t / .004) * .5), .0005, .004)
def click():
    a, b = tick(1500, .03), tick(2800, .03); out = np.zeros(int(.12 * SR)); out[:len(a)] += a; out[int(.06 * SR):int(.06 * SR) + len(b)] += b; return norm(out)
def ding(d=.7):
    t = t_(d); return fade(norm(sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t / tau) for f, a, tau in ((1318.5, 1, .22), (1976, .45, .16), (2637, .2, .1)))), .002, .05)
def bell(d=1.1):
    t = t_(d); return fade(norm(sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t / tau) for f, a, tau in ((880, 1, .35), (2217, .5, .22), (3320, .3, .15), (1320, .25, .3)))), .002, .08)
def heart(d=.28):
    t = t_(d); ph = 2 * np.pi * np.cumsum(380 + 380 * np.clip(t / .09, 0, 1)) / SR; return fade(norm(np.sin(ph) * np.exp(-t / .07)))
def thud(d=.4):
    t = t_(d); lo = np.sin(2 * np.pi * (85 - 35 * np.clip(t / .2, 0, 1)) * t) * np.exp(-t / .09); nz = bandnoise(d, 300, 900, 1.2)[:len(t)] * np.exp(-t / .025) * .5; return fade(norm(lo + nz))
def sparkle(d=.5):
    t = t_(d); out = np.zeros(len(t))
    for k, f in enumerate((2093, 2637, 3136, 4186)):
        s = int(k * .045 * SR); tt = t[:len(t) - s]; out[s:] += np.sin(2 * np.pi * f * tt) * np.exp(-tt / .09) * (.9 ** k)
    return fade(norm(out), .002, .05)

# ---------- briques communes ----------
def tone(f, d, tau=.1, glide=0., a=.002, harm=((1, 1),)):
    """sinus (ou harmoniques) avec glissando relatif `glide` (ex. -.4 = descend de 40 %) et décroissance exponentielle tau"""
    t = t_(d); fr = f * (1 + glide * np.clip(t / min(d, .08), 0, 1)); ph = 2 * np.pi * np.cumsum(fr) / SR
    x = sum(g * np.sin(ph * k) for k, g in harm) * np.exp(-t / tau); return fade(norm(x), a, .01)
def burst(d, f0, f1, tau=.02, q=.6):
    t = t_(d); x = bandnoise(d, f0, f1, q)[:len(t)] * np.exp(-t / tau); return fade(norm(x), .0005, .004)
def seq(items, total=None):
    """assemble [(délai_s, signal, gain)] en un seul son"""
    end = max(int(dl * SR) + len(x) for dl, x, g in items) if total is None else int(total * SR); out = np.zeros(end)
    for dl, x, g in items: i = int(dl * SR); out[i:i + len(x)] += x * g
    return norm(out)
def arp(freqs, step=.07, d=.35, tau=.12): return seq([(k * step, tone(f, d, tau, harm=((1, 1), (2, .3))), 1) for k, f in enumerate(freqs)])
def square(f, d, tau=.1):
    t = t_(d); x = np.sign(np.sin(2 * np.pi * f * t)) * np.exp(-t / tau); return fade(norm(x, .6), .001, .01)
def saw(f, d, tau=.2, glide=0.):
    t = t_(d); fr = f * (1 + glide * t / d); ph = np.cumsum(fr) / SR; x = (2 * (ph % 1) - 1) * np.exp(-t / tau); return fade(norm(x, .6), .002, .02)

# ---------- catalogue (≈ 70 sons) ----------
S = {}
# interface
S['pop'] = pop; S['pop_high'] = lambda: pop(900, .12); S['pop_low'] = lambda: pop(380, .18); S['tick'] = tick; S['click'] = click
S['tap'] = lambda: seq([(0, burst(.04, 600, 1800, .012), 1), (0, tone(220, .06, .02), .6)])
S['toggle_on'] = lambda: seq([(0, tone(700, .06, .02), 1), (.05, tone(1050, .09, .03), 1)])
S['toggle_off'] = lambda: seq([(0, tone(1050, .06, .02), 1), (.05, tone(700, .09, .03), 1)])
S['select'] = lambda: tone(1500, .08, .025, glide=.15)
S['hover'] = lambda: tone(1200, .05, .015) * .7
S['drop'] = lambda: tone(500, .22, .06, glide=-.55)
S['plip'] = lambda: tone(1400, .1, .03, glide=-.3)
S['snap'] = lambda: seq([(0, burst(.03, 2500, 7000, .007), 1), (.002, tone(900, .05, .012), .5)])
S['bubble'] = lambda: tone(420, .16, .05, glide=1.2)
S['water_drop'] = lambda: seq([(0, tone(1100, .12, .03, glide=-.5), 1), (.11, tone(700, .2, .05, glide=-.3), .35)])
# transitions
S['whoosh'] = whoosh; S['swish'] = swish
S['swoosh_up'] = lambda: fade(norm(bandnoise(.4, 300, 7000, .5)[:int(.4 * SR)] * np.linspace(0, 1, int(.4 * SR)) ** 1.5))
S['swoosh_down'] = lambda: fade(norm(bandnoise(.4, 7000, 300, .5)[:int(.4 * SR)] * np.linspace(1, 0, int(.4 * SR)) ** 1.2))
S['wipe_fast'] = lambda: whoosh(.35)
S['slide'] = lambda: fade(norm(bandnoise(.25, 900, 2500, .8)[:int(.25 * SR)] * np.sin(np.pi * np.linspace(0, 1, int(.25 * SR)))))
S['riser'] = lambda: fade(norm(bandnoise(1.2, 200, 9000, .5)[:int(1.2 * SR)] * np.linspace(0, 1, int(1.2 * SR)) ** 2), .01, .03)
S['reverse_whoosh'] = lambda: whoosh(.6)[::-1].copy()
S['zoom_in'] = lambda: saw(180, .45, .5, glide=3) * np.hanning(int(.45 * SR)) * .7
S['zoom_out'] = lambda: saw(700, .45, .5, glide=-.75) * np.hanning(int(.45 * SR)) * .7
S['flutter'] = lambda: seq([(k * .04, burst(.05, 2000 + 300 * k, 6000, .012), 1 - k * .08) for k in range(6)])
S['page_turn'] = lambda: seq([(0, bandnoise(.3, 1500, 5000, .9)[:int(.3 * SR)] * np.sin(np.pi * np.linspace(0, 1, int(.3 * SR))) ** 2, 1), (.28, burst(.03, 3000, 6000, .01), .6)])
# notifications / retours
S['ding'] = ding; S['bell'] = bell
S['chime'] = lambda: arp([1046.5, 1318.5, 1568], .09, .6, .18)
S['notif_double'] = lambda: seq([(0, tone(1568, .18, .06), 1), (.14, tone(2093, .3, .1), 1)])
S['message'] = lambda: seq([(0, tone(988, .12, .04), 1), (.1, tone(1319, .22, .08), 1)])
S['mail'] = lambda: seq([(0, tone(1319, .1, .04), 1), (.09, tone(1568, .1, .04), 1), (.18, tone(2093, .3, .1), 1)])
S['success'] = lambda: arp([523.3, 659.3, 784, 1046.5], .08, .45, .15)
S['error'] = lambda: seq([(0, square(150, .16, .12), 1), (.18, square(120, .24, .16), 1)])
S['warning'] = lambda: seq([(0, tone(880, .18, .12), 1), (.2, tone(660, .3, .18), 1)])
S['alert'] = lambda: seq([(k * .22, saw(800 + 400 * (k % 2), .2, .5) * 1, .8) for k in range(4)])
S['unlock'] = lambda: seq([(0, burst(.03, 1500, 5000, .01), 1), (.06, tone(1200, .08, .03), 1), (.14, tone(1800, .2, .08), 1)])
S['lock'] = lambda: seq([(0, tone(900, .06, .02), 1), (.07, burst(.04, 500, 2000, .015), 1), (.07, tone(200, .08, .03), .8)])
S['level_up'] = lambda: arp([392, 494, 587, 784, 988], .07, .5, .18)
S['coin'] = lambda: seq([(0, tone(1319, .07, .05, harm=((1, 1), (2, .4))), 1), (.07, tone(1760, .4, .16, harm=((1, 1), (2, .4))), 1)])
S['achievement'] = lambda: seq([(0, arp([523, 659, 784], .08, .3, .12), 1), (.28, arp([784, 1046, 1318], .08, .6, .2), 1)])
S['heart'] = heart; S['sparkle'] = sparkle
S['magic'] = lambda: seq([(k * .05, tone(1400 * 1.26 ** (k % 5), .35, .12, harm=((1, 1), (3, .2))), .8 ** (k // 3)) for k in range(9)])
# frappe / souris
S['key1'] = lambda: seq([(0, burst(.025, 1200, 4000, .006), 1), (0, tone(300, .03, .008), .5)])
S['key2'] = lambda: seq([(0, burst(.025, 900, 3000, .006), 1), (0, tone(240, .03, .008), .6)])
S['key3'] = lambda: seq([(0, burst(.025, 1500, 5000, .006), 1), (0, tone(360, .03, .008), .4)])
S['enter'] = lambda: seq([(0, burst(.03, 700, 2500, .01), 1), (0, tone(180, .06, .02), .8)])
S['backspace'] = lambda: seq([(0, burst(.03, 1000, 3000, .008), 1), (.0, tone(320, .05, .015), .5)])
S['typewriter_bell'] = lambda: seq([(0, tone(2400, .7, .25, harm=((1, 1), (2.4, .3))), 1)])
S['mouse_click'] = lambda: seq([(0, burst(.02, 2000, 6000, .004), 1), (.045, burst(.02, 1500, 4500, .004), .6)])
S['double_click'] = lambda: seq([(0, S['mouse_click'](), 1), (.16, S['mouse_click'](), 1)])
# impacts
S['thud'] = thud
S['hit'] = lambda: seq([(0, burst(.06, 300, 1500, .02), 1), (0, tone(120, .15, .05, glide=-.4), 1)])
S['boom'] = lambda: seq([(0, tone(60, .9, .3, glide=-.35), 1), (0, bandnoise(.5, 100, 600, 1)[:int(.5 * SR)] * np.exp(-t_(.5) / .12), .5)])
S['stamp'] = lambda: seq([(0, thud(.35), 1), (.0, burst(.05, 800, 3500, .015), .7)])
S['slam'] = lambda: seq([(0, burst(.12, 200, 2000, .04), 1), (0, tone(70, .5, .15, glide=-.4), 1)])
S['knock'] = lambda: seq([(k * .12, seq([(0, tone(170, .1, .03), 1), (0, burst(.04, 300, 1500, .01), .6)]), 1) for k in range(3)])
S['crack'] = lambda: seq([(0, burst(.08, 1500, 9000, .015, .9), 1), (.03, burst(.1, 400, 2500, .03), .5)])
S['pluck'] = lambda: tone(440, .4, .12, harm=((1, 1), (2, .5), (3, .3)))
S['kick'] = lambda: tone(110, .3, .09, glide=-.6)
S['snare'] = lambda: seq([(0, burst(.18, 1500, 7000, .05), 1), (0, tone(200, .12, .04), .5)])
S['clap'] = lambda: seq([(k * .012, burst(.1, 1200, 4500, .025), 1) for k in range(3)])
S['hat'] = lambda: burst(.06, 6000, 12000, .015)
S['camera'] = lambda: seq([(0, burst(.03, 2000, 8000, .008), 1), (.06, burst(.04, 1000, 5000, .012), .8)])
S['flash'] = lambda: seq([(0, burst(.02, 3000, 9000, .005), 1), (0, tone(2600, .25, .08, glide=-.25), .5)])
# techno / mesures
S['beep'] = lambda: square(1000, .12, .5) * .6
S['beep_double'] = lambda: seq([(0, S['beep'](), 1), (.16, S['beep'](), 1)])
S['countdown_beep'] = lambda: square(800, .15, .5) * .6
S['count_go'] = lambda: square(1600, .45, .6) * .6
S['laser'] = lambda: saw(2400, .25, .15, glide=-.85) * .7
S['glitch'] = lambda: seq([(0, burst(.04, 500, 9000, .02, 1.2), 1), (.05, square(180, .05, .5), .7), (.1, burst(.03, 2000, 9000, .01, 1.2), 1), (.15, square(90, .04, .5), .6)])
S['static'] = lambda: fade(norm(bandnoise(.5, 500, 9000, 1.5)[:int(.5 * SR)] * (.5 + .5 * np.random.default_rng(3).random(int(.5 * SR)))), .01, .05)
S['scan'] = lambda: tone(600, .8, 5, glide=1.5, harm=((1, 1), (2, .2))) * np.hanning(int(.8 * SR)) * .6
S['radar_ping'] = lambda: seq([(0, tone(1500, .9, .25, harm=((1, 1), (2, .15))), 1)])
S['sonar'] = lambda: seq([(0, tone(900, 1.2, .35), 1), (.35, tone(900, 1.0, .3), .3)])
S['tick_clock'] = lambda: seq([(0, burst(.02, 2000, 6000, .004), 1), (0, tone(1800, .02, .005), .6)])
S['rise_tension'] = lambda: saw(110, 1.6, 5, glide=2.5) * np.linspace(0, 1, int(1.6 * SR)) ** 1.5 * .7
S['drop_bass'] = lambda: seq([(0, tone(55, 1.0, .35, glide=-.3), 1)])
S['heartbeat'] = lambda: seq([(0, tone(60, .18, .06), 1), (.2, tone(55, .22, .07), .8)])
S['sparkle_up'] = lambda: arp([1568, 1976, 2349, 2794, 3136], .05, .35, .1)
LIB = S
CATS = {'Interface': 'pop pop_high pop_low tick click tap toggle_on toggle_off select hover drop plip snap bubble water_drop'.split(),
        'Transitions': 'whoosh swish swoosh_up swoosh_down wipe_fast slide riser reverse_whoosh zoom_in zoom_out flutter page_turn'.split(),
        'Notifications et réussite': 'ding bell chime notif_double message mail success error warning alert unlock lock level_up coin achievement heart sparkle sparkle_up magic'.split(),
        'Clavier et souris': 'key1 key2 key3 enter backspace typewriter_bell mouse_click double_click'.split(),
        'Impacts': 'thud hit boom stamp slam knock crack pluck kick snare clap hat camera flash'.split(),
        'Techno et mesure': 'beep beep_double countdown_beep count_go laser glitch static scan radar_ping sonar tick_clock rise_tension drop_bass heartbeat'.split()}
def load(name):
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sfx', name + '.wav')
    with wave.open(p) as w: return np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float) / 32767
def write(path, x):
    with wave.open(path, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes())
if __name__ == '__main__':
    d = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sfx'); os.makedirs(d, exist_ok=True)
    allnames = [n for v in CATS.values() for n in v]; assert set(allnames) == set(LIB), set(LIB) ^ set(allnames)
    for k, f in LIB.items():
        x = np.asarray(f(), float); x = x / max(1e-9, np.max(np.abs(x))) * .9; assert np.isfinite(x).all(); write(os.path.join(d, k + '.wav'), x)
    print(len(LIB), 'sons →', d)
    # démo : tous les sons à la suite (catalogue.wav) + liste horodatée (SONS.md)
    out = []; t = 0.; lines = ['# Kit de bruitages — %d sons\n' % len(LIB), 'Écouter : `identite/voix/sfx/catalogue.m4a` (chaque son une fois, 0,5 s de silence entre deux). Utiliser : `L.load(nom)` dans `sfx.py`, ou `window.SFX = [[t, \'nom\', dB], …]` dans `scene.js` (dB typique −24 à −17).\n']
    for cat, names in CATS.items():
        lines.append('\n## %s\n\n| Son | durée | à (s) dans catalogue |\n|---|---|---|' % cat)
        for n in names:
            x = load(n); lines.append('| `%s` | %.2f s | %.1f |' % (n, len(x) / SR, t)); out += [x, np.zeros(int(.5 * SR))]; t += len(x) / SR + .5
    write(os.path.join(d, 'catalogue.wav'), np.concatenate(out)); open(os.path.join(d, 'SONS.md'), 'w').write('\n'.join(lines) + '\n'); print('catalogue.wav', round(t, 1), 's')
