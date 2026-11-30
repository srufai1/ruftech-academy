#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > gate.sh <<'SH'
#!/usr/bin/env bash
bash validate.sh "${1:-good}"
echo "release ready"
SH
cat > validate.sh <<'SH'
#!/usr/bin/env bash
if [ "${1:-good}" = bad ]; then
  echo "invalid catalogue row"
  exit 1
fi
echo "catalogue valid"
SH
