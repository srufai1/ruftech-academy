#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > mount.json <<'JSON'
{"source":"old.json"}
JSON
cat > old.json <<'JSON'
{"route":"/yesterday"}
JSON
cat > approved.json <<'JSON'
{"route":"/today"}
JSON
cat > worker.mjs <<'JS'
import {readFile} from "node:fs/promises";
const mount = JSON.parse(await readFile("mount.json", "utf8"));
const config = JSON.parse(await readFile(mount.source, "utf8"));
console.log(JSON.stringify({loaded: mount.source, route: config.route, startedAt: new Date().toISOString()}));
JS
