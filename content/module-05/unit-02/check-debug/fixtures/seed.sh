#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > store.mjs <<'JS'
export function makeStore(classes){
  const students=[], members=[];
  function admit(pupil,classId){
    students.push(pupil);
    if(!classes.includes(classId))throw Error("Unknown class");
    members.push({pupil,classId});
  }
  return {admit, counts:()=>[students.length,members.length]};
}
JS
