#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > ranks.mjs <<'JS'
const read=(term)=>term===1?["ZZ First"]:["ZZ Second"];
export function rankings(){
  const cache=new Map();
  const key=(scope,school,room,term)=>JSON.stringify([scope,school,room]);
  return {
    get(scope,school,room,term){
      const k=key(scope,school,room,term);
      if(!cache.has(k))cache.set(k,read(term));
      return cache.get(k);
    },
    invalidate(scope,school,room,term){cache.delete(key(scope,school,room,term));}
  };
}
JS
