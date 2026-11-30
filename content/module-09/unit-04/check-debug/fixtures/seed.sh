#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > print-preview.mjs <<'JS'
export function printPreview(result, state) {
  const issueId = "ZZ-ISSUE-" + (state.issues.length + 1);
  state.issues.push({id: issueId, mark: result.mark});
  return {label: "INCOMPLETE", issueId, verification: "ZZ-QR", mark: result.mark};
}
JS
cat > sample.mjs <<'JS'
import {printPreview} from "./print-preview.mjs";
const state = {issues: []};
const preview = printPreview({mark: 70, missingElective: true}, state);
console.log(JSON.stringify({preview, issueCount: state.issues.length}));
JS
