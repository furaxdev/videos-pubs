#!/usr/bin/env bash
# usage : identite/queue/run.sh queue/NN-slug [--from scene|render]   (voix → scène → rendu → QA → mux+sfx → miniature → variété)
set -e; R="$(cd "$(dirname "$0")/../.." && pwd)"; D="$(cd "$1" && pwd)"; S=$(python3 -c "import json;print(json.load(open('$D/spec.json'))['slug'])"); B="python3 $R/identite/queue/build.py $D"
case "$2$3" in --fromscene|--fromrender) ;; *) $B voice;; esac
[ "$3" != render ] && $B scene
(cd $D && node render.js | tail -1)
python3 $R/identite/qa/check.py $D/$S.mp4 | tail -4 || true
(cd $D && node $R/identite/qa/audit.js . | tail -8) || true
$B mux | tail -1; $B thumb >/dev/null
python3 $R/identite/qa/variety.py $D $NOB 2>&1 | tail -4
