#!/usr/bin/env python3
"""Instru originale à 160 BPM (kick, basse, cuivres, percus) → voix/musique.wav, calée sur les moments de danse. Rien n'est repris d'un enregistrement existant."""
import json,wave,numpy as np
SR=44100;BPM=160;B=60/BPM;S=B/4;rng=np.random.default_rng(4)
t=open('words.js').read();D=float(t.split('DURATION=')[1].rstrip(';'));SEC=json.load(open('sections.json'))   # [[début, fin], …]
N=int(D*SR)+SR
def env(n,a,d): x=np.arange(n)/SR;return np.minimum(1,x/a)*np.exp(-x/d)
def kick(): n=int(.3*SR);x=np.arange(n)/SR;f=48+150*np.exp(-x*38);return np.tanh(2.2*np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-x*9))*.95
def bruit(d,lo,hi,dur): n=int(dur*SR);y=np.fft.rfft(rng.standard_normal(n));f=np.fft.rfftfreq(n,1/SR);y[(f<lo)|(f>hi)]=0;y=np.fft.irfft(y,n);return y/np.abs(y).max()*env(n,.001,d)
def snare(): y=bruit(.07,900,9000,.22);x=np.arange(len(y))/SR;return y*.7+.5*np.sin(2*np.pi*210*x)*np.exp(-x*28)
def tom(f): n=int(.2*SR);x=np.arange(n)/SR;return np.sin(2*np.pi*np.cumsum(f*(1+.6*np.exp(-x*30)))/SR)*np.exp(-x*16)
def saw(f,dur,cut,dt=.006):
    n=int(dur*SR);x=np.arange(n)/SR;y=np.zeros(n)
    for det in(1-dt,1,1+dt):
        k=1
        while k*f*det<min(cut,16000): y+=np.sin(2*np.pi*k*f*det*x+k)/k*np.exp(-(k*f/cut)**2);k+=1
    return y/3
def basse(f,dur): n=int(dur*SR);x=np.arange(n)/SR;return np.tanh(1.8*(np.sin(2*np.pi*f*x)+.35*np.sin(4*np.pi*f*x)))*np.minimum(1,x/.004)*np.minimum(1,(dur-x)/.02).clip(0)*.7
def cuivre(f,dur): y=saw(f,dur,3200)+.6*saw(f*2,dur,4200);n=len(y);x=np.arange(n)/SR;return y*np.minimum(1,x/.008)*np.exp(-x*5)*np.minimum(1,(dur-x)/.02).clip(0)
def cloche(f): n=int(.35*SR);x=np.arange(n)/SR;return (np.sin(2*np.pi*f*x)+.5*np.sin(2*np.pi*f*2.76*x)*np.exp(-x*20))*np.exp(-x*11)
def sifflet(): n=int(.16*SR);x=np.arange(n)/SR;return np.sin(2*np.pi*2350*x+6*np.sin(2*np.pi*38*x))*np.sin(np.pi*x/x[-1])
m=lambda k:440*2**((k-69)/12)
K,SN,HH,OH,CL=kick(),snare(),bruit(.018,6000,16000,.05),bruit(.08,5000,15000,.18),bruit(.09,700,5000,.2)
out=np.zeros(N)
def put(y,at,g):
    i=int(at*SR)
    if i>=N or i<0:return
    y=y[:N-i];out[i:i+len(y)]+=y*g
RAC=[41,41,44,39]                                   # fa, fa, la♭, mi♭ (une par mesure)
HOOK=[(0,65),(3,68),(6,72),(8,70),(11,68),(14,65)]; HOOK2=[(0,72),(2,72),(4,75),(7,72),(10,70),(12,68),(14,70)]   # riff original
for a,b in SEC:
    bar=0
    while a+bar*4*B<b:
        T=a+bar*4*B;r=RAC[bar%4]
        for i in range(4): put(K,T+i*B,.85)
        for i in(3,6,11,14): put(SN,T+i*S,.42 if i in(6,14) else .28)
        for i in range(16): put(HH,T+i*S,.16 if i%2 else .1)
        for i in(2,10): put(OH,T+i*S,.12)
        put(CL,T+4*S,.3);put(CL,T+12*S,.3)
        for i,l in((0,3),(3,3),(6,2),(8,3),(11,3),(14,2)): put(basse(m(r-12 if i!=11 else r-5),l*S*.92),T+i*S,.42)
        for i,n in(HOOK if bar%2==0 else HOOK2): put(cuivre(m(n),2.2*S),T+i*S,.2);put(cloche(m(n+12)),T+i*S,.08)
        if bar%4==3:
            for i,f in enumerate((190,190,150,120)): put(tom(f),T+(12+i)*S,.45)
        if bar%2==1: put(sifflet(),T+12*S,.13);put(sifflet(),T+14*S,.13)
        bar+=1
# coupe nette à la fin de chaque section
g=np.zeros(N);x=np.arange(N)/SR
for a,b in SEC: g[(x>=a)&(x<b)]=1
out*=g; out=np.tanh(out*1.25)*.8
w=wave.open('voix/musique.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((np.clip(out[:int(D*SR)],-1,1)*32767).astype(np.int16).tobytes());w.close();print('musique',D)
