#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > index.html <<'HTML'
<!doctype html><meta charset="utf-8"><title>Club register</title>
<link rel="stylesheet" href="globals.css"><link rel="stylesheet" href="register.css">
<h1>Club register</h1><div class="register"><div>Name · Activity</div>
HTML
for n in $(seq 1 45); do echo "<div class='row'>Member $n · Reading club</div>" >> index.html; done
echo '</div>' >>index.html
echo '@page { size: A4 portrait; margin: 15mm; }' > globals.css
echo '@page { size: landscape; } .register{display:flex;flex-direction:column} .row{padding:8mm}' >register.css
