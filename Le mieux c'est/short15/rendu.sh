#!/bin/bash
# rendu en 4 morceaux en parallèle → video-muette.mp4
cd "$(dirname "$0")"; N=$(python3 -c "import re,math;print(math.ceil(float(re.search(r'DURATION=([0-9.]+)',open('words.js').read()).group(1))*30))"); Q=$(((N+3)/4)); rm -f part?.mp4
for i in 0 1 2 3; do F=$((i*Q)); T=$(((i+1)*Q)); [ $T -gt $N ] && T=$N; FROM=$F TO=$T OUT=part$i.mp4 node render.js > part$i.log 2>&1 & done; wait
for i in 0 1 2 3; do echo "file 'part$i.mp4'"; done > parts.txt; ffmpeg -loglevel error -y -f concat -safe 0 -i parts.txt -c copy video-muette.mp4 && rm -f part?.mp4 part?.log parts.txt && echo RENDU_OK
