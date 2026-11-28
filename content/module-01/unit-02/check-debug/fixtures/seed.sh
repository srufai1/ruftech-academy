#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
source_dir="$(dirname "$(realpath "${BASH_SOURCE[0]}")")"
cd "$root"
cp "$source_dir/access.log" access.log
cp "$source_dir/term-1-access.log" "term 1 access.log"
cp "$source_dir/by-address.sh" by-address.sh
chmod u+x by-address.sh
