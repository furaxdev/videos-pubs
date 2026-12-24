#!/bin/bash
# ./rendu.sh <lot> <nb images> : 4 morceaux vérifiés (repris si incomplets) → lot<N>-muet.mp4 → mux.py → lot<N>.mp4
cd "$(dirname "$0")"; L=$1; N=$2; Q=$(((N+3)/4)); rm -f pl${L}_?.mp4
compte() { ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 "$1" 2>/dev/null; }
for essai in 1 2 3; do
  for i in 0 1 2 3; do F=$((i*Q)); T=$(((i+1)*Q)); [ $T -gt $N ] && T=$N
    [ "$(compte pl${L}_$i.mp4)" = "$((T-F))" ] || (LOT=$L FROM=$F TO=$T OUT=pl${L}_$i.mp4 node render.js > pl${L}_$i.log 2>&1) & done; wait
  ok=1; for i in 0 1 2 3; do F=$((i*Q)); T=$(((i+1)*Q)); [ $T -gt $N ] && T=$N; n=$(compte pl${L}_$i.mp4); echo "morceau $i : $n/$((T-F))"; [ "$n" = "$((T-F))" ] || ok=0; done
  [ $ok = 1 ] && break; echo "=== essai $essai : reprise"; done
for i in 0 1 2 3; do echo "file 'pl${L}_$i.mp4'"; done > pl$L.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i pl$L.txt -c copy lot$L-muet.mp4 && rm -f pl${L}_?.mp4 pl${L}_?.log pl$L.txt && python3 mux.py $L && echo RENDU_OK
