#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > reader.mjs <<'JS'
import {readFile} from "node:fs/promises";
export async function decision(path, key) {
  try {
    const matrix = JSON.parse(await readFile(path, "utf8"));
    return matrix[key] ?? "deny";
  } catch {
    return "deny";
  }
}
JS
cat > access.json <<'JSON'
{"staff/catalogue/select":"allow","visitor/rare_books/select":"deny"}
JSON
