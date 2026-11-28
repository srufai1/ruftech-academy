#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
fixtures=$(dirname "$(realpath "${BASH_SOURCE[0]}")")
for name in app.mjs run.sh stop.sh setup.sh old-app.mjs; do cp "$fixtures/$name" "$name"; done
chmod u+x run.sh stop.sh setup.sh
