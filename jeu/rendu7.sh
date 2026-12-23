#!/bin/bash
cd "$(dirname "$0")"; N=$1; Q=$(((N+3)/4)); rm -f p7_?.mp4 p7_?.log
for i in 0 1 2 3; do F=$((i*Q)); T=$(((i+1)*Q)); [ $T -gt $N ] && T=$N; HEROS=2,3,4,5,6,7,8 FROM=$F TO=$T OUT=p7_$i.mp4 node render.js > p7_$i.log 2>&1 & done; wait
for i in 0 1 2 3; do echo "file 'p7_$i.mp4'"; done > p7.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i p7.txt -c copy anims-heros-2-8.mp4 && rm -f p7_?.mp4 p7_?.log p7.txt && echo RENDU_OK
