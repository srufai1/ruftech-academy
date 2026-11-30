#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > peak.csv <<'CSV'
requests,window_s,rps
60000,600,6000
CSV
cat > rate.mjs <<'JS'
export function requestsPerSecond(requests,windowSeconds){
  return requests/(windowSeconds/60);
}
JS
