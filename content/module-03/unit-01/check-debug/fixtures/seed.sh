#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
fixtures="$(dirname "$(realpath "${BASH_SOURCE[0]}")")"
cp "$fixtures/index.html" "$fixtures/styles.css" .
