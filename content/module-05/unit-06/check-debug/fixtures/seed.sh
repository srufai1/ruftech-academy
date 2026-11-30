#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > reprint.mjs <<'JS'
export const issue={id:"ZZ-Issue-A",payload:{student:"ZZ Practice",className:"Basic 3",exam:60}};
export function reprint(saved,current){
  return {...saved.payload,className:current.className};
}
JS
