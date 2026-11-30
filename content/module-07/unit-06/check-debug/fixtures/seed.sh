#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > backup-a.json <<'JSON'
{"id":7,"day":"Tuesday","opens":"10:00"}
JSON
cat > backup-b.json <<'JSON'
{"id":7,"day":"Monday","opens":"09:00"}
JSON
cat > manifest.json <<'JSON'
{"backup":"backup-b.json","id":7,"day":"Monday"}
JSON
cat > restore.mjs <<'JS'
import {readFile, readdir, writeFile} from "node:fs/promises";
const entries = (await readdir(".")).filter(name => name.startsWith("backup-")).sort();
const saved = JSON.parse(await readFile(entries[0], "utf8"));
await writeFile("rehearsal.json", JSON.stringify(saved) + "\n");
JS
