#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > aliases.json <<'JSON'
{"staging":"v1","candidate":"v2"}
JSON
cat > versions.json <<'JSON'
{"v1":"Library timetable v1","v2":"Library timetable v2"}
JSON
cat > response.mjs <<'JS'
import {readFile} from "node:fs/promises";
const aliases = JSON.parse(await readFile("aliases.json", "utf8"));
const versions = JSON.parse(await readFile("versions.json", "utf8"));
const revision = aliases[process.argv[2] ?? "staging"];
if (!Object.hasOwn(versions, revision)) process.exit(1);
console.log(JSON.stringify({revision, title: versions[revision]}));
JS
