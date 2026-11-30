#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > desks.mjs <<'JS'
export function deskCredits(){
  let window=-1,used=0;
  return {
    take(key,now){
      const next=Math.floor(now/10000);
      if(window!==next){window=next;used=0;}
      if(used>=2)return false;
      used++;
      return true;
    }
  };
}
JS
