#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > evidence.csv <<'CSV'
path,case,run,elapsed_ms,row_count
next,warm,1,8,50
python,warm,1,42,50
next,warm,2,7,50
python,warm,2,10,50
next,cold,1,28,50
CSV
cat > observations.txt <<'TXT'
Python 42 ms was the first startup observation.
Both paths can repeat two warmed requests over 50 synthetic rows.
TXT
