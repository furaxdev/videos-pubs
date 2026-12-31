#!/bin/bash
# rendu en 4 morceaux vérifiés (repris si incomplets) → video-muette.mp4
cd "$(dirname "$0")"; N=$(python3 -c "import re,math;print(math.ceil(float(re.search(r'DURATION=([0-9.]+)',open('words.js').read()).group(1))*30))"); Q=$(((N+3)/4))
compte() { ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 "$1" 2>/dev/null; }
for essai in 1 2 3; do
  for i in 0 1 2 3; do F=$((i*Q)); T=$(((i+1)*Q)); [ $T -gt $N ] && T=$N
    [ "$(compte part$i.mp4)" = "$((T-F))" ] || (FROM=$F TO=$T OUT=part$i.mp4 node render.js > part$i.log 2>&1) & done; wait
  ok=1; for i in 0 1 2 3; do F=$((i*Q)); T=$(((i+1)*Q)); [ $T -gt $N ] && T=$N; n=$(compte part$i.mp4); echo "morceau $i : $n/$((T-F))"; [ "$n" = "$((T-F))" ] || ok=0; done
  [ $ok = 1 ] && break; done
for i in 0 1 2 3; do echo "file 'part$i.mp4'"; done > parts.txt; ffmpeg -loglevel error -y -f concat -safe 0 -i parts.txt -c copy video-muette.mp4 && rm -f part?.mp4 part?.log parts.txt && echo RENDU_OK
