#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > restore.mjs <<'JS'
export const current=[
  {school:"A",id:1,title:"A current"},
  {school:"B",id:1,title:"B current"},
  {school:"B",id:2,title:"B new"},
];
export const archive=[
  {school:"A",id:1,title:"A old"},
  {school:"B",id:1,title:"B old"},
];
export function restoreSchool(currentRows,archiveRows,school){
  return structuredClone(archiveRows);
}
JS
