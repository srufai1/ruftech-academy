#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > match.mjs <<'JS'
export function matches(rows, query) {
  const tokens = query.toLowerCase().replace(/\./g," ").split(/\s+/).filter(Boolean);
  return rows.filter(row => tokens.length === 0 ||
      tokens.some(token => row.name.toLowerCase().includes(token))).map(row => row.id);
}
JS
cat > sample.mjs <<'JS'
import {matches} from "./match.mjs";
const rows = [{id:1,name:"ZZ Kojo Adu"},{id:2,name:"ZZ Ama Adu"},{id:3,name:"ZZ Kofi Mensah"}];
console.log(JSON.stringify(matches(rows, process.argv[2] ?? "Adu Kyei")));
JS
