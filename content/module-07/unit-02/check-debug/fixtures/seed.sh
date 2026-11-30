#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > catalogue.json <<'JSON'
[{"name":"publish_notice","intended":"private","execute":["PUBLIC","editor"]},{"name":"read_notice","intended":"public","execute":["PUBLIC"]}]
JSON
cat > inspect.mjs <<'JS'
import {readFile} from "node:fs/promises";
const functions = JSON.parse(await readFile("catalogue.json", "utf8"));
console.log(JSON.stringify(functions.filter(row => row.execute.includes("anon")).map(row => row.name)));
JS
