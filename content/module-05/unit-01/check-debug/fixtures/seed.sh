#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > lock.mjs <<'JS'
const minute = 60000;
export function attempt(now, lockedUntil, valid) {
  if (lockedUntil !== null && now < lockedUntil) {
    return {allowed:false,lockedUntil:now + 30*minute};
  }
  return {allowed:valid,lockedUntil:null};
}
JS
