#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > profile.mjs <<'JS'
export const pupils = [
  {id:7, name:"Jo", currentClass:"Blue", periods:["Green","Blue"]},
  {id:8, name:"Amal", currentClass:"Green", periods:["Yellow","Green"]},
];
export function profile(raw) {
  const pupil=pupils.find(p=>p.id===parseInt(raw,10));
  if(!pupil) return {status:404};
  return {status:200, history:pupil.periods.map(()=>pupil.currentClass)};
}
JS
cat > server.mjs <<'JS'
import {createServer} from "node:http";
import {profile} from "./profile.mjs";
createServer((req,res)=>{
  const match=/^\/pupils\/([^/?]+)$/.exec(req.url);
  const result=match ? profile(match[1]) : {status:404};
  res.writeHead(result.status,{"content-type":"text/plain"});
  res.end(result.history?.join(" → ") ?? "Pupil not found");
}).listen(3034,"127.0.0.1");
JS
