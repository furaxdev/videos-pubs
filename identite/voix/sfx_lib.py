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
    n = int(d * SR); x = rng.standard_normal(n); out = np.zeros(n); B = 1024; win = np.hanning(B)
    for i in range(0, n - B, B // 2):
        fc = f0 * (f1 / f0) ** (i / n); fr = np.fft.rfftfreq(B, 1 / SR); m = np.exp(-((np.log(fr + 1) - np.log(fc)) / q) ** 2)
        out[i:i + B] += np.fft.irfft(np.fft.rfft(x[i:i + B] * win) * m, B) * win
    return out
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
LIB = dict(whoosh=whoosh, swish=swish, pop=pop, tick=tick, click=click, ding=ding, bell=bell, heart=heart, thud=thud, sparkle=sparkle)
def load(name):
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sfx', name + '.wav')
    with wave.open(p) as w: return np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(float) / 32767
if __name__ == '__main__':
    d = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sfx'); os.makedirs(d, exist_ok=True)
    for k, f in LIB.items():
        x = f()
        with wave.open(os.path.join(d, k + '.wav'), 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes())
        print(k, round(len(x) / SR, 2), 's')
