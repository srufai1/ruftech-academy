#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > lookup.mjs <<'JS'
export function result(rows, {studentId, membershipId, termId, mockId}) {
  return rows.find(row => row.studentId === studentId &&
    row.membershipId === membershipId && row.termId === termId) ?? null;
}
JS
cat > sample.mjs <<'JS'
import {result} from "./lookup.mjs";
const rows = [
  {studentId: 7, membershipId: 8, termId: 9, mockId: 1, grade: 2},
  {studentId: 7, membershipId: 8, termId: 9, mockId: 2, grade: 4},
];
console.log(JSON.stringify(result(rows,{studentId:7,membershipId:8,termId:9,mockId:Number(process.argv[2] ?? 2)})));
JS
