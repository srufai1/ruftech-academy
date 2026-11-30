#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > release.json <<'JSON'
{"candidate":"babb002","expectedReport":"Report Card v2","expectedSlip":"Results Slip v2"}
JSON
cat > staging.json <<'JSON'
{"alias":"caffe01","versions":{"caffe01":{"report":"Report Card v1","slip":"Results Slip v1"},"babb002":{"report":"Report Card v2","slip":"Results Slip v2"}}}
JSON
cat > inspect.mjs <<'JS'
import {readFile} from "node:fs/promises";
const {alias,versions}=JSON.parse(await readFile("staging.json","utf8"));
console.log(JSON.stringify({revision:alias,...versions[alias]}));
JS
