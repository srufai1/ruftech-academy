#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > debts.mjs <<'JS'
export function order(charges) {
  return charges.toSorted((a,b) => a.postedAt.localeCompare(b.postedAt) || a.id - b.id);
}
JS
cat > sample.mjs <<'JS'
import {order} from "./debts.mjs";
const charges = [
  {id: 1, year: 2026, term: 1, postedAt: "2026-11-08", outstanding: "4.00"},
  {id: 2, year: 2026, term: 2, postedAt: "2026-11-01", outstanding: "2.00"},
];
console.log(order(charges).map(charge => charge.id).join(","));
JS
