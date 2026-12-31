"""La Cucaracha (air traditionnel, domaine public) — arrangement synthétisé : trompette, guitare, basse oom-pah, maracas.
python3 musique.py → musique.wav + temps.json (tempo, début). Fa majeur, 132 BPM, 2 tours de 24 temps."""
import numpy as np, wave, json
SR = 44100; BPM = 132; B = 60 / BPM; T0 = 1.0          # la musique commence à 1 s
N = {'C4': 261.63, 'D4': 293.66, 'E4': 329.63, 'F4': 349.23, 'G4': 392.0, 'A4': 440.0, 'Bb4': 466.16, 'C5': 523.25, 'D5': 587.33, 'E5': 659.25, 'F5': 698.46, 'G5': 783.99, 'A5': 880.0}
MEL = [('C5', .5), ('C5', .5), ('C5', .5), ('F5', 1), ('A5', 1.5), ('C5', .5), ('C5', .5), ('C5', .5), ('F5', 1), ('A5', 1.5),
       ('F5', .5), ('F5', .5), ('E5', .5), ('E5', .5), ('D5', .5), ('D5', .5), ('C5', 1),
       ('C5', .5), ('C5', .5), ('C5', .5), ('E5', 1), ('G5', 1.5), ('C5', .5), ('C5', .5), ('C5', .5), ('E5', 1), ('G5', 1.5),
       ('C5', .5), ('D5', .5), ('C5', .5), ('Bb4', .5), ('A4', .5), ('G4', .5), ('F4', 1)]
CH = ['F', 'F', 'C7', 'C7', 'C7', 'F']                      # un accord par mesure de 4 temps
ACC = {'F': [174.61, 220.0, 261.63, 349.23], 'C7': [130.81, 164.81, 196.0, 233.08]}
BAS = {'F': (87.31, 130.81), 'C7': (65.41, 98.0)}
TOURS = 2; BEATS = 24 * TOURS; D = T0 + BEATS * B + 1.6
t = np.arange(int(D * SR)) / SR; mix = np.zeros_like(t)
def env(n, a=.01, r=.08):
    e = np.ones(n); na, nr = int(a * SR), int(r * SR); e[:na] = np.linspace(0, 1, na); e[-nr:] *= np.linspace(1, 0, nr); return e
def note(t0, dur, f, voix, g):
    i = int(t0 * SR); n = int(dur * SR); tt = np.arange(n) / SR
    if voix == 'trompette':
        vib = 1 + .006 * np.sin(2 * np.pi * 5.5 * tt) * np.minimum(1, tt / .15); ph = 2 * np.pi * np.cumsum(f * vib) / SR
        x = sum(np.sin(k * ph) / k ** .9 for k in range(1, 9)) * (1 - .3 * np.exp(-tt / .05)); x *= env(n, .02, .06)
    elif voix == 'guitare':
        x = sum(np.sin(2 * np.pi * f * k * tt) * np.exp(-tt * (3 + 2 * k)) / k for k in range(1, 6)); x *= env(n, .002, .03)
    else:  # basse
        x = (np.sin(2 * np.pi * f * tt) + .3 * np.sin(4 * np.pi * f * tt)) * np.exp(-tt * 4) * env(n, .005, .04)
    mix[i:i + n] += g * x[:len(mix) - i]
for tour in range(TOURS):
    tb = T0 + tour * 24 * B; k = 0
    for nm, d in MEL: note(tb + k * B, d * B * .95, N[nm], 'trompette', .16); note(tb + k * B, d * B * .95, N[nm] / 2, 'trompette', .05); k += d
    for m, c in enumerate(CH):
        for bt in range(4):
            tm = tb + (m * 4 + bt) * B
            note(tm, B * .9, BAS[c][bt % 2], 'basse', .5)                                  # oom-pah : fondamentale / quinte
            if bt % 2 == 1 or True:
                for j, f in enumerate(ACC[c]): note(tm + B / 2 + j * .008, B * .45, f, 'guitare', .07)   # guitare sur le contretemps
rng = np.random.default_rng(3)
for k in range(int(BEATS * 2)):                                                             # maracas en croches
    i = int((T0 + k * B / 2) * SR); n = int(.06 * SR); x = rng.standard_normal(n) * np.exp(-np.arange(n) / (n / 4))
    x = np.convolve(x, [1, -1], 'same'); mix[i:i + n] += (.05 if k % 2 else .08) * x
for k in range(BEATS // 4):                                                                 # petite caisse claire sur le 3e temps
    i = int((T0 + (k * 4 + 2) * B) * SR); n = int(.12 * SR); mix[i:i + n] += .12 * rng.standard_normal(n) * np.exp(-np.arange(n) / (n / 5))
mix = np.tanh(mix * 1.4) * .8
w = wave.open('musique.wav', 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes()); w.close()
json.dump({'bpm': BPM, 'T0': T0, 'beats': BEATS, 'D': round(D, 3)}, open('temps.json', 'w')); print('musique.wav', round(D, 2), 's')
