#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > export.py <<'PYCODE'
# Build the exporter described in the lab.
PYCODE
mkdir -p samples debug
cat > samples/page-a.json <<'JSON'
{"items":[{"id":"1","name":"River Atlas"}],"next":"B"}
JSON
cat > samples/page-b.json <<'JSON'
{"items":[{"id":"2","name":"Atlas of Roads"}],"next":null}
JSON
printf '%s\n' 'id,name' '9,Earlier complete export' > prior.csv
(cd debug
cat > trace.json <<'JSON'
{"A":{"items":[{"id":"1","name":"River Atlas"}],"next":"B"},"B":{"items":[{"id":"2","name":"Atlas of Roads"}],"next":"B"}}
JSON
printf '%s\n' 'id,name' '9,Earlier complete export' > prior.csv
cat > trace_export.py <<'PYCODE'
import json
import sys

with open(sys.argv[1], encoding="utf-8") as source:
    trace = json.load(source)
cursor = "A"
for _ in range(6):
    print(f"request {cursor}", file=sys.stderr)
    page = trace[cursor]
    cursor = page["next"]
    if cursor is None:
        break
else:
    print("practice attempt cap reached", file=sys.stderr)
    raise SystemExit(1)
PYCODE
)
