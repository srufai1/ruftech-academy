#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > tasks.csv <<'CSV'
id,depends,hours,proof
T1,,2,risk note
T2,T1;T3,3,index query works
T3,T2,4,screen renders result
CSV
