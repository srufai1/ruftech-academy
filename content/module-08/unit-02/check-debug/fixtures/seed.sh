#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > mock.mjs <<'JS'
export function summary(core, elective) {
  const selectedElectives = elective.toSorted((a,b) => b - a).slice(0, 2);
  const grade = score => [80,70,65,60,55,50,45,40].filter(min => score < min).length + 1;
  return {
    raw: [...core, ...elective].reduce((sum, score) => sum + score, 0),
    aggregate: [...core, ...selectedElectives].reduce((sum, score) => sum + grade(score), 0),
  };
}
JS
cat > sample.mjs <<'JS'
import {summary} from "./mock.mjs";
const electives = [80,61];
if (process.argv[2] !== "without") electives.push(20);
console.log(JSON.stringify(summary([72,68,75,70], electives)));
JS
