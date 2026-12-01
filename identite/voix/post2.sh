#!/bin/bash
V=${3:-1.2}
ffmpeg -y -loglevel error -i "$1" -af "highpass=f=100,afftdn=nr=10:nf=-50,equalizer=f=250:t=q:w=2:g=-4,equalizer=f=615:t=q:w=3:g=-4,equalizer=f=768:t=q:w=3:g=-2,equalizer=f=1400:t=q:w=4:g=-2,equalizer=f=1852:t=q:w=4:g=-2.5,equalizer=f=450:t=q:w=1:g=2,equalizer=f=7320:t=q:w=6:g=-5,equalizer=f=5500:t=q:w=3:g=-3,equalizer=f=3000:t=q:w=0.7:g=2.5,agate=threshold=0.015:ratio=4:attack=2:release=50,acompressor=threshold=-22dB:ratio=2.5:attack=5:release=80,atempo=$V,loudnorm=I=-16:TP=-1.5:LRA=7" -ar 44100 "$2"
