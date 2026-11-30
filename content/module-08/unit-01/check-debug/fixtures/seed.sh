#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > ranks.mjs <<'JS'
export function ranks(totals) {
  const unique = [...new Set(totals)].sort((a,b) => b - a);
  return totals.map(total => unique.indexOf(total) + 1);
}
JS
cat > sample.mjs <<'JS'
import {ranks} from "./ranks.mjs";
console.log(ranks([75,70,70,65]).join(","));
JS
