#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
mkdir -p reports/term-2
printf 'Term report ready\n' > reports/term-2/report.txt
chmod 200 reports/term-2/report.txt
ln -sfn reports/term2 current
printf 'Term 2\n' > office.txt
