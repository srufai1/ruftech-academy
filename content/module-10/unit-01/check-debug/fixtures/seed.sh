#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > marks.py <<'PYCODE'
import json
import sys

def state(mark):
    if not mark:
        return "blank"
    if mark == "ABS":
        return "absent"
    return "number"

print(json.dumps([state(value) for value in json.load(sys.stdin)]))
PYCODE
