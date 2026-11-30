#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > report.mjs <<'JS'
export const versions = [
  {revision:1,state:"submitted",total:60},
  {revision:2,state:"draft",total:80}
];
export function visible(packages){
  return packages.toSorted((a,b)=>b.revision-a.revision)[0]?.total??null;
}
JS
