#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
if [[ ! -e diagnosis.md ]]; then printf '## Observe\n\n## Possible causes\n\n## Tests\n\n## Cause\n\n## Fix\n' > diagnosis.md; fi
