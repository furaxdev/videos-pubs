#!/bin/bash
cd "$(dirname "$0")"; N=$1; Q=$(((N+3)/4)); rm -f pu_?.mp4 pu_?.log pu.txt
un() { local i=$1 F=$2 T=$3; HEROS=1,2,3,4,5,6,7,8 ONLY=ult FROM=$F TO=$T OUT=pu_$i.mp4 node render.js > pu_$i.log 2>&1
  local n=$(ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 pu_$i.mp4 2>/dev/null); echo "morceau $i : $n / $((T-F))"; }
for essai in 1 2 3; do
  for i in 0 1 2 3; do F=$((i*Q)); T=$(((i+1)*Q)); [ $T -gt $N ] && T=$N
    n=$(ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 pu_$i.mp4 2>/dev/null)
    [ "$n" = "$((T-F))" ] || un $i $F $T & done; wait
  ok=1; for i in 0 1 2 3; do F=$((i*Q)); T=$(((i+1)*Q)); [ $T -gt $N ] && T=$N
    n=$(ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 pu_$i.mp4 2>/dev/null)
    [ "$n" = "$((T-F))" ] || { echo "morceau $i INCOMPLET ($n/$((T-F)))"; ok=0; }; done
  [ $ok = 1 ] && break; echo "=== essai $essai"
done
for i in 0 1 2 3; do echo "file 'pu_$i.mp4'"; done > pu.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i pu.txt -c copy cinematiques-ults.mp4 && rm -f pu_?.mp4 pu_?.log pu.txt && echo RENDU_OK
