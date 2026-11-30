#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > reader.py <<'PYCODE'
import json
from decimal import Decimal

source = [(910001, None), (910002, Decimal("0.00"))]
print(json.dumps([{"student_id": key, "total": f"{total or Decimal(0):.2f}"} for key, total in source]))
PYCODE
