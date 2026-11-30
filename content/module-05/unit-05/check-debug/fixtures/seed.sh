#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > workflow.mjs <<'JS'
export function makePackage(){
  const items=[{id:1,editable:false},{id:2,editable:false}];
  const returns=[];
  function sendBack(itemId,reason){
    const affected=items.filter(i=>i.id===itemId);
    for(const item of affected)item.editable=true;
    returns.push({reason,items:affected.map(i=>i.id)});
  }
  return {items,returns,sendBack};
}
JS
