#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > capacity.csv <<'CSV'
schools,pupils_per_school,pupils
50,400,20000
CSV
cat > summary.json <<'JSON'
{"schools":40,"pupilsPerSchool":400,"pupils":16000}
JSON
