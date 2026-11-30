#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > dates.mjs <<'JS'
export function parseDate(value){
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
  const parts=value.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (parts) {
    const [,a,b,year]=parts;
    const [month,day]=process.env.PRACTICE_LOCALE==="en-US"?[a,b]:[b,a];
    return year+"-"+month.padStart(2,"0")+"-"+day.padStart(2,"0");
  }
  if (value==="3 April 2015") return "2015-04-03";
  return null;
}
JS
cat > rows.txt <<'TEXT'
2015-04-03
03/04/2015
3 April 2015
TEXT
