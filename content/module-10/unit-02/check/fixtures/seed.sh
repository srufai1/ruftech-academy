#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > 'access.log' <<'LOG'
41.215.160.12 - - [14/Dec/2026:08:00:00 +0000] "GET / HTTP/1.1" 200 2048
196.44.12.9 - - [14/Dec/2026:08:00:58 +0000] "POST /login HTTP/1.1" 401 512
197.251.144.20 - - [14/Dec/2026:08:01:56 +0000] "GET /login HTTP/1.1" 200 2048
154.160.3.88 - - [14/Dec/2026:08:02:54 +0000] "POST /login HTTP/1.1" 302 0
102.176.65.3 - - [14/Dec/2026:08:03:52 +0000] "POST /login HTTP/1.1" 401 512
41.66.201.7 - - [14/Dec/2026:08:04:50 +0000] "GET /students HTTP/1.1" 200 2048
41.215.160.12 - - [14/Dec/2026:08:05:48 +0000] "POST /login HTTP/1.1" 401 512
196.44.12.9 - - [14/Dec/2026:08:06:46 +0000] "GET /dashboard HTTP/1.1" 200 2048
197.251.144.20 - - [14/Dec/2026:08:07:44 +0000] "GET /students HTTP/1.1" 304 0
154.160.3.88 - - [14/Dec/2026:08:08:42 +0000] "POST /login HTTP/1.1" 401 512
102.176.65.3 - - [14/Dec/2026:08:09:40 +0000] "GET /dashboard HTTP/1.1" 304 0
41.66.201.7 - - [14/Dec/2026:08:10:38 +0000] "GET / HTTP/1.1" 200 2048
41.215.160.12 - - [14/Dec/2026:08:11:36 +0000] "POST /login HTTP/1.1" 401 512
196.44.12.9 - - [14/Dec/2026:08:12:34 +0000] "GET /login HTTP/1.1" 200 2048
197.251.144.20 - - [14/Dec/2026:08:13:32 +0000] "POST /login HTTP/1.1" 401 512
154.160.3.88 - - [14/Dec/2026:08:14:30 +0000] "POST /login HTTP/1.1" 302 0
102.176.65.3 - - [14/Dec/2026:08:15:28 +0000] "GET /students HTTP/1.1" 200 2048
41.66.201.7 - - [14/Dec/2026:08:16:26 +0000] "POST /login HTTP/1.1" 401 512
41.215.160.12 - - [14/Dec/2026:08:17:24 +0000] "GET /dashboard HTTP/1.1" 200 2048
196.44.12.9 - - [14/Dec/2026:08:18:22 +0000] "GET /students HTTP/1.1" 304 0
197.251.144.20 - - [14/Dec/2026:08:19:20 +0000] "POST /login HTTP/1.1" 401 512
154.160.3.88 - - [14/Dec/2026:08:20:18 +0000] "GET /dashboard HTTP/1.1" 304 0
102.176.65.3 - - [14/Dec/2026:08:21:16 +0000] "POST /login HTTP/1.1" 401 512
41.66.201.7 - - [14/Dec/2026:08:22:14 +0000] "GET / HTTP/1.1" 200 2048
41.215.160.12 - - [14/Dec/2026:08:23:12 +0000] "GET /login HTTP/1.1" 200 2048
196.44.12.9 - - [14/Dec/2026:08:24:10 +0000] "POST /students/import HTTP/1.1" 500 512
197.251.144.20 - - [14/Dec/2026:08:25:08 +0000] "POST /login HTTP/1.1" 302 0
154.160.3.88 - - [14/Dec/2026:08:26:06 +0000] "GET /students HTTP/1.1" 200 2048
102.176.65.3 - - [14/Dec/2026:08:27:04 +0000] "POST /students/import HTTP/1.1" 500 512
41.66.201.7 - - [14/Dec/2026:08:28:02 +0000] "GET /dashboard HTTP/1.1" 200 2048
41.215.160.12 - - [14/Dec/2026:08:29:00 +0000] "POST /students/import HTTP/1.1" 500 512
196.44.12.9 - - [14/Dec/2026:08:29:58 +0000] "GET /students HTTP/1.1" 304 0
197.251.144.20 - - [14/Dec/2026:08:30:56 +0000] "GET /dashboard HTTP/1.1" 304 0
154.160.3.88 - - [14/Dec/2026:08:31:54 +0000] "POST /students/import HTTP/1.1" 500 512
102.176.65.3 - - [14/Dec/2026:08:32:52 +0000] "GET / HTTP/1.1" 200 2048
41.66.201.7 - - [14/Dec/2026:08:33:50 +0000] "GET /login HTTP/1.1" 200 2048
41.215.160.12 - - [14/Dec/2026:08:34:48 +0000] "POST /students/import HTTP/1.1" 500 512
196.44.12.9 - - [14/Dec/2026:08:35:46 +0000] "POST /login HTTP/1.1" 302 0
197.251.144.20 - - [14/Dec/2026:08:36:44 +0000] "POST /students/import HTTP/1.1" 500 512
154.160.3.88 - - [14/Dec/2026:08:37:42 +0000] "GET /students HTTP/1.1" 200 2048
102.176.65.3 - - [14/Dec/2026:08:38:40 +0000] "GET /dashboard HTTP/1.1" 200 2048
41.66.201.7 - - [14/Dec/2026:08:39:38 +0000] "GET /api/scores HTTP/1.1" 403 512
41.215.160.12 - - [14/Dec/2026:08:40:36 +0000] "GET /students HTTP/1.1" 304 0
196.44.12.9 - - [14/Dec/2026:08:41:34 +0000] "GET /dashboard HTTP/1.1" 304 0
197.251.144.20 - - [14/Dec/2026:08:42:32 +0000] "GET /api/scores HTTP/1.1" 403 512
154.160.3.88 - - [14/Dec/2026:08:43:30 +0000] "GET / HTTP/1.1" 200 2048
102.176.65.3 - - [14/Dec/2026:08:44:28 +0000] "GET /api/scores HTTP/1.1" 403 512
41.66.201.7 - - [14/Dec/2026:08:45:26 +0000] "GET /login HTTP/1.1" 200 2048
41.215.160.12 - - [14/Dec/2026:08:46:24 +0000] "POST /login HTTP/1.1" 302 0
196.44.12.9 - - [14/Dec/2026:08:47:22 +0000] "GET /api/scores HTTP/1.1" 403 512
197.251.144.20 - - [14/Dec/2026:08:48:20 +0000] "GET /students HTTP/1.1" 200 2048
154.160.3.88 - - [14/Dec/2026:08:49:18 +0000] "GET /dashboard HTTP/1.1" 200 2048
102.176.65.3 - - [14/Dec/2026:08:50:16 +0000] "GET /favicon.ico HTTP/1.1" 404 512
41.66.201.7 - - [14/Dec/2026:08:51:14 +0000] "GET /students HTTP/1.1" 304 0
41.215.160.12 - - [14/Dec/2026:08:52:12 +0000] "GET /favicon.ico HTTP/1.1" 404 512
196.44.12.9 - - [14/Dec/2026:08:53:10 +0000] "GET /favicon.ico HTTP/1.1" 404 512
197.251.144.20 - - [14/Dec/2026:08:54:08 +0000] "GET /favicon.ico HTTP/1.1" 404 512
154.160.3.88 - - [14/Dec/2026:08:55:06 +0000] "GET /reports/print HTTP/1.1" 500 512
102.176.65.3 - - [14/Dec/2026:08:56:04 +0000] "GET /reports/print HTTP/1.1" 500 512
41.66.201.7 - - [14/Dec/2026:08:57:02 +0000] "GET /old-page HTTP/1.1" 404 512
LOG
cat > 'term 1 access.log' <<'LOG'
41.215.160.12 - - [10/Oct/2026:09:00:00 +0000] "GET / HTTP/1.1" 200 2048
102.176.65.3 - - [10/Oct/2026:09:04:00 +0000] "GET /favicon.ico HTTP/1.1" 404 512
197.251.144.20 - - [10/Oct/2026:09:08:00 +0000] "GET /login HTTP/1.1" 200 2048
41.215.160.12 - - [10/Oct/2026:09:12:00 +0000] "POST /login HTTP/1.1" 302 0
102.176.65.3 - - [10/Oct/2026:09:16:00 +0000] "GET /favicon.ico HTTP/1.1" 404 512
197.251.144.20 - - [10/Oct/2026:09:20:00 +0000] "GET /students HTTP/1.1" 200 2048
41.215.160.12 - - [10/Oct/2026:09:24:00 +0000] "POST /login HTTP/1.1" 401 512
102.176.65.3 - - [10/Oct/2026:09:28:00 +0000] "GET /dashboard HTTP/1.1" 200 2048
197.251.144.20 - - [10/Oct/2026:09:32:00 +0000] "GET /favicon.ico HTTP/1.1" 404 512
41.215.160.12 - - [10/Oct/2026:09:36:00 +0000] "GET /students HTTP/1.1" 304 0
102.176.65.3 - - [10/Oct/2026:09:40:00 +0000] "GET / HTTP/1.1" 200 2048
197.251.144.20 - - [10/Oct/2026:09:44:00 +0000] "GET /dashboard HTTP/1.1" 200 2048
LOG
cat > 'no-failures.log' <<'LOG'
41.215.160.12 - - [15/Dec/2026:07:10:00 +0000] "GET / HTTP/1.1" 200 2048
41.66.201.7 - - [15/Dec/2026:07:17:00 +0000] "GET /login HTTP/1.1" 200 2048
102.176.65.3 - - [15/Dec/2026:07:24:00 +0000] "POST /login HTTP/1.1" 302 0
154.160.3.88 - - [15/Dec/2026:07:31:00 +0000] "GET /students HTTP/1.1" 200 2048
197.251.144.20 - - [15/Dec/2026:07:38:00 +0000] "GET /dashboard HTTP/1.1" 200 2048
LOG
: > empty.log
cat > malformed.log <<'LOG'
ZZ bad line
192.0.2.2 - - [15/Dec/2026:09:00:00 +0000] "GET /missing HTTP/1.1" 404 500
LOG
mkdir -p debug
(cd debug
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
)
