#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > puzzle.mjs <<'JS'
export function split(n) {
  const result = [];
  for (let candidate = 2; candidate * candidate < n; candidate++) {
    while (n % candidate === 0) {
      result.push(candidate);
      n /= candidate;
    }
  }
  if (n > 1) result.push(n);
  return result;
}
JS
cat > sample.mjs <<'JS'
import {split} from "./puzzle.mjs";
console.log(split(Number(process.argv[2] ?? 49)).join(","));
JS
