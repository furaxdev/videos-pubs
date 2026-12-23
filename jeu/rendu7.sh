#!/bin/bash
# rendu en 4 morceaux, avec vérification du nombre d'images et reprise si un morceau est court
cd "$(dirname "$0")"; N=$1; Q=$(((N+3)/4)); rm -f p7_?.mp4 p7_?.log p7.txt
un() { local i=$1 F=$2 T=$3; HEROS=2,3,4,5,6,7,8 FROM=$F TO=$T OUT=p7_$i.mp4 node render.js > p7_$i.log 2>&1
  local n=$(ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 p7_$i.mp4 2>/dev/null)
  echo "morceau $i : $n / $((T-F))"; [ "$n" = "$((T-F))" ]; }
for essai in 1 2 3; do
  pids=()
  for i in 0 1 2 3; do
    F=$((i*Q)); T=$(((i+1)*Q)); [ $T -gt $N ] && T=$N
    n=$(ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 p7_$i.mp4 2>/dev/null)
    [ "$n" = "$((T-F))" ] && { echo "morceau $i déjà complet"; continue; }
    un $i $F $T & pids+=($!)
  done
  wait
  ok=1; for i in 0 1 2 3; do F=$((i*Q)); T=$(((i+1)*Q)); [ $T -gt $N ] && T=$N
    n=$(ffprobe -v error -count_frames -select_streams v -show_entries stream=nb_read_frames -of csv=p=0 p7_$i.mp4 2>/dev/null)
    [ "$n" = "$((T-F))" ] || { echo "morceau $i INCOMPLET ($n/$((T-F)))"; ok=0; }; done
  [ $ok = 1 ] && break
  echo "=== essai $essai : on reprend les morceaux incomplets"
done
for i in 0 1 2 3; do echo "file 'p7_$i.mp4'"; done > p7.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i p7.txt -c copy anims-heros-2-8.mp4 && rm -f p7_?.mp4 p7_?.log p7.txt && echo RENDU_OK
