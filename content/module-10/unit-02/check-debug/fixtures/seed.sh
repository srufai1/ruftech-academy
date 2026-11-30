#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > report.py <<'PYCODE'
from collections import Counter
import re
import sys

counts = Counter()
with open(sys.argv[1], encoding="utf8") as source:
    for line in source:
        match = re.search(r'"\w+ (\S+) HTTP/\S+" (\d{3}) ', line)
        if match and int(match[2]) >= 400:
            counts[(int(match[2]), match[1])] += 1

for (status, path), count in counts.most_common(5):
    print(count, status, path)
PYCODE
cat > tied.log <<'LOG'
192.0.2.1 - - [15/Dec/2026:09:00:00 +0000] "GET /e HTTP/1.1" 404 10
192.0.2.1 - - [15/Dec/2026:09:00:00 +0000] "GET /d HTTP/1.1" 404 10
192.0.2.1 - - [15/Dec/2026:09:00:00 +0000] "GET /a HTTP/1.1" 404 10
192.0.2.1 - - [15/Dec/2026:09:00:00 +0000] "GET /b HTTP/1.1" 404 10
192.0.2.1 - - [15/Dec/2026:09:00:00 +0000] "GET /c HTTP/1.1" 404 10
LOG
cat > reverse.log <<'LOG'
192.0.2.1 - - [15/Dec/2026:09:00:00 +0000] "GET /c HTTP/1.1" 404 10
192.0.2.1 - - [15/Dec/2026:09:00:00 +0000] "GET /b HTTP/1.1" 404 10
192.0.2.1 - - [15/Dec/2026:09:00:00 +0000] "GET /a HTTP/1.1" 404 10
192.0.2.1 - - [15/Dec/2026:09:00:00 +0000] "GET /d HTTP/1.1" 404 10
192.0.2.1 - - [15/Dec/2026:09:00:00 +0000] "GET /e HTTP/1.1" 404 10
LOG
