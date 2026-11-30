#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > track.txt <<'TXT'
fees
TXT
cat > proposal.json <<'JSON'
{"required":["report-card","results-slip","fees","books"],"excluded":["teacher","books"]}
JSON
