#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > deliver.mjs <<'JS'
export function makeDelivery(){
  const receipts=new Map();
  let attempts=0;
  function provider(key,loseAck){
    if(!receipts.has(key))receipts.set(key,"R"+(receipts.size+1));
    if(loseAck)throw Error("Acknowledgement missed");
    return receipts.get(key);
  }
  return {
    async send(key,loseAck=false){
      attempts++;
      return provider(key+"-"+attempts,loseAck);
    },
    delivered:()=>receipts.size,
  };
}
JS
