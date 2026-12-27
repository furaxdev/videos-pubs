"""Sons de coups réalistes, fabriqués (aucun fichier téléchargé). Pas de balayage de fréquence tonal (le « djuii ») :
uniquement des bruits filtrés large bande, des chocs sourds et une petite pièce (réverbération courte).
Usage : coups.gen('poing', graine) → np.array mono 44,1 kHz. Dans une attaque : [t, 'coup:poing', dB]."""
import numpy as np
from scipy.signal import butter, sosfilt
SR = 44100

def _t(d): return np.arange(int(d * SR)) / SR
def _bp(x, f0, f1, o=2): return sosfilt(butter(o, [f0, f1], 'band', fs=SR, output='sos'), x)
def _lp(x, f, o=2): return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)
def _hp(x, f, o=2): return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)
def _env(d, a, tau):          # attaque a (s) puis décroissance exponentielle tau (s)
    t = _t(d); return np.minimum(1, t / max(a, 1e-4)) * np.exp(-np.maximum(0, t - a) / tau)
def _bruit(r, d): return r.standard_normal(int(d * SR))
def _piece(x, r, d=.09, mix=.18):  # petite pièce : réflexions denses et courtes
    ir = _bruit(r, d) * np.exp(-_t(d) / (d / 4)); ir = _lp(ir, 5000); ir /= np.abs(ir).sum() / 6
    w = np.convolve(x, ir)[:len(x) + int(d * SR)]; y = np.zeros_like(w); y[:len(x)] += x; return y + mix * w
def _sourd(r, d, f, tau, chute=.25):  # choc sourd du corps : sinus grave qui baisse à peine (≤ 25 %, pas de « djuii »)
    t = _t(d); fr = f * (1 - chute * (1 - np.exp(-t / .03))); ph = 2 * np.pi * np.cumsum(fr) / SR
    return np.sin(ph + r.uniform(0, 6)) * _env(d, .002, tau)
def _norm(x, p=.95): return x / (np.abs(x).max() + 1e-9) * p

def poing(r):         # coup de poing : claquement de peau + « toc » du muscle + petit grave
    d = .32
    peau = _bp(_bruit(r, d), 1200, 6000) * _env(d, .0008, .007)
    toc = _bp(_bruit(r, d), 180, 900) * _env(d, .002, .035)
    toc2 = _bp(_bruit(r, d), 350, 1600) * _env(d, .001, .018)
    return _piece(1.1 * peau + 2.2 * toc + 1.2 * toc2 + .6 * _sourd(r, d, r.uniform(125, 140), .04, .1), r)
def poing_fort(r):    # gros coup de poing : plus de corps, plus long, vêtements froissés
    d = .45
    peau = _bp(_bruit(r, d), 1000, 6500) * _env(d, .0008, .009)
    toc = _bp(_bruit(r, d), 120, 700) * _env(d, .002, .06)
    tissu = _bp(_bruit(r, d), 2500, 8000) * _env(d, .01, .06) * .25
    toc2 = _bp(_bruit(r, d), 300, 1400) * _env(d, .001, .025)
    return _piece(1.2 * peau + 2.4 * toc + 1.3 * toc2 + .45 * _sourd(r, d, r.uniform(110, 125), .07, .1) + tissu, r, mix=.22)
def pied(r):          # coup de pied dans le corps : choc plus grave et plus sourd
    d = .45
    peau = _bp(_bruit(r, d), 800, 5000) * _env(d, .001, .01)
    toc = _bp(_bruit(r, d), 90, 500) * _env(d, .003, .08)
    toc2 = _bp(_bruit(r, d), 250, 1100) * _env(d, .002, .035)
    return _piece(.9 * peau + 2.4 * toc + 1.2 * toc2 + .5 * _sourd(r, d, r.uniform(100, 115), .08, .1), r, mix=.22)
def claque(r):        # gifle / revers : claquement sec
    d = .3
    x = _bp(_bruit(r, d), 1500, 9000) * _env(d, .0005, .018) + .4 * _bp(_bruit(r, d), 300, 1500) * _env(d, .001, .02)
    return _piece(x, r, mix=.3)
def craque(r):        # os / articulation qui craque : petits clics secs rapprochés
    d = .2; x = np.zeros(int(d * SR))
    for k in range(r.integers(4, 7)):
        i = int(r.uniform(0, .07) * SR); n = int(.004 * SR); x[i:i + n] += r.standard_normal(n) * np.exp(-np.arange(n) / (n / 5)) * r.uniform(.5, 1)
    return _piece(_bp(x, 1500, 7000), r, mix=.2)
def chute(r):         # corps qui tombe au sol : gros choc grave + rebond + froissement
    d = .9; x = np.zeros(int(d * SR))
    def choc(t0, g, f, tau):
        n = int((d - t0) * SR); s = g * (.55 * _sourd(r, d - t0, f, tau, .08) + 2.2 * _bp(_bruit(r, d - t0), 120, 900) * _env(d - t0, .004, tau * .8)
                                       + .5 * _bp(_bruit(r, d - t0), 1200, 5000) * _env(d - t0, .002, .015))
        i = int(t0 * SR); x[i:i + n] += s[:len(x) - i]
    choc(0, 1, r.uniform(80, 95), .14); choc(r.uniform(.11, .15), .35, r.uniform(100, 115), .07)
    x += _bp(_bruit(r, d), 2000, 7000) * _env(d, .02, .12) * .12
    return _piece(x, r, d=.12, mix=.25)
def slam(r):          # projeté au sol avec violence (catch) : chute plus lourde + plancher qui résonne
    x = chute(r); d = len(x) / SR
    return x + .3 * _sourd(r, d, r.uniform(70, 78), .2, .05)
def souffle(r, d=.28):  # souffle d'air d'un geste rapide : bruit large bande, bosse d'intensité, AUCUN ton
    t = _t(d); g = np.exp(-((t - d * .55) / (d * .22)) ** 2)
    x = _bp(_bruit(r, d), 250, 3500, 1)
    hi = _bp(_bruit(r, d), 1800, 6000, 1) * np.exp(-((t - d * .6) / (d * .15)) ** 2) * .35
    return (x * g + hi) * .9
def souffle_long(r): return souffle(r, .45)
def pas(r):           # appui / pas au sol
    d = .2; return _piece(_bp(_bruit(r, d), 80, 900) * _env(d, .002, .025) + .25 * _sourd(r, d, 90, .03, .05), r)

def tir(r, lourd=1.0):   # coup de feu : claquement sec large bande + souffle grave + queue de pièce (pas de ton)
    d = .7; t = _t(d)
    crack = _hp(_bruit(r, d), 900) * _env(d, .0003, .006 * lourd)
    corps = _bp(_bruit(r, d), 120, 1400) * _env(d, .001, .03 * lourd)
    grave = .8 * _sourd(r, d, 75 / lourd ** .3, .07 * lourd, .2)
    queue = _bp(_bruit(r, d), 300, 3000) * _env(d, .01, .16 * lourd) * .22
    return _piece(1.6 * crack + 1.6 * corps * lourd + grave * lourd + queue, r, d=.18, mix=.35)
def tir_lourd(r): return tir(r, 1.6)
def tir_petit(r):        # petite arme automatique (Uzi) : plus sec, plus court
    d = .35
    return _piece(1.5 * _hp(_bruit(r, d), 1200) * _env(d, .0003, .004) + 1.2 * _bp(_bruit(r, d), 200, 2000) * _env(d, .001, .018), r, d=.1, mix=.25)
def clic(r):             # gâchette à vide / culasse
    d = .12; x = np.zeros(int(d * SR))
    for t0, g in ((0, 1), (.035, .6)):
        i = int(t0 * SR); n = int(.006 * SR); x[i:i + n] += r.standard_normal(n) * np.exp(-np.arange(n) / (n / 6)) * g
    return _bp(x, 1500, 8000)
def douille(r):          # douille qui tombe : petits « tink » métalliques (partiels inharmoniques, très courts)
    d = .5; t = _t(d); x = np.zeros_like(t)
    for t0, g in ((0, 1), (.12, .5), (.2, .25)):
        tt = np.maximum(0, t - t0)
        for f, a in ((4200, 1), (6900, .6), (9800, .35)): x += g * a * np.sin(2 * np.pi * f * r.uniform(.97, 1.03) * tt) * np.exp(-tt / .03) * (t >= t0)
    return x
def poele(r):            # coup de poêle : « BONG » métallique (partiels inharmoniques d'une plaque) + choc
    d = 1.2; t = _t(d); x = np.zeros_like(t)
    for f, a, tau in ((310, 1, .5), (742, .7, .35), (1215, .5, .25), (1890, .35, .18), (2730, .2, .12)):
        x += a * np.sin(2 * np.pi * f * t + r.uniform(0, 6)) * np.exp(-t / tau)
    return _piece(.7 * x + 1.2 * _bp(_bruit(r, d), 300, 4000) * _env(d, .0005, .01), r, mix=.2)
def eau(r, d=.9):        # jet d'eau sous pression : bruit modulé qui gargouille
    t = _t(d); mod = 1 + .5 * np.sin(2 * np.pi * 23 * t) * np.sin(2 * np.pi * 3.1 * t)
    x = _bp(_bruit(r, d), 600, 6000) * mod * np.minimum(1, t / .04) * np.minimum(1, (d - t) / .1)
    return x + .3 * _bp(_bruit(r, d), 150, 600) * mod
def eclaboussure(r):
    d = .5; return _piece(_bp(_bruit(r, d), 400, 7000) * _env(d, .002, .07), r, mix=.3)
def nerf(r):             # « pfft » de pistolet Nerf (air comprimé) + petit pop
    d = .3; return _bp(_bruit(r, d), 500, 4000) * _env(d, .002, .045) + .4 * _bp(_bruit(r, d), 150, 700) * _env(d, .001, .015)
def ventouse(r):         # fléchette en mousse qui tape et colle
    d = .25; return _piece(_bp(_bruit(r, d), 200, 1500) * _env(d, .001, .02) * .8, r)
def bois(r):             # chaise en bois qui se brise : craquements + chocs
    x = craque(r); n = len(x); y = np.zeros(int(.5 * SR)); y[:n] += x
    p = poing_fort(r); y[:min(len(p), len(y))] += .7 * p[:len(y)]
    return y

SONS = dict(poing=poing, poing_fort=poing_fort, pied=pied, claque=claque, craque=craque, chute=chute, slam=slam, souffle=souffle, souffle_long=souffle_long, pas=pas, tir=tir, tir_lourd=tir_lourd, tir_petit=tir_petit, clic=clic, douille=douille, poele=poele, eau=eau, eclaboussure=eclaboussure, nerf=nerf, ventouse=ventouse, bois=bois)
def gen(nom, graine=0):
    r = np.random.default_rng(abs(hash((nom, graine))) % (2 ** 32)); x = SONS[nom](r)
    return _norm(x[:int(len(x))] * np.concatenate([np.ones(max(0, len(x) - 400)), np.linspace(1, 0, min(400, len(x)))]))

if __name__ == '__main__':   # écrit un échantillon de chaque son dans /tmp pour écoute / spectre
    import sys, subprocess
    out = sys.argv[1] if len(sys.argv) > 1 else '/tmp/coups.wav'
    seq = np.concatenate([np.concatenate([gen(n, k), np.zeros(int(.35 * SR))]) for n in SONS for k in range(2)])
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', out], input=(seq * .8).astype(np.float32).tobytes(), check=True)
    print('ok', out, ' / '.join(SONS))
