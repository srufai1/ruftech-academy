#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > status.mjs <<'JS'
export function interpret(status, rows) {
  const result = status === 200 ? rows : [];
  return result.length ? "Class results" : "No results";
}
JS
cat > sample.mjs <<'JS'
import {interpret} from "./status.mjs";
console.log(interpret(503, []));
console.log(interpret(200, []));
console.log(interpret(200, ["75.25"]));
JS
