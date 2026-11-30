#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > nightly.sh <<'SH'
#!/usr/bin/env bash
mkdir -p backups
pg_dump --format=custom --schema-only --file=- > backups/nightly.dump
echo "backup ok"
SH
chmod u+x nightly.sh
mkdir -p prior
printf '%s
' 'backup ok' 'backup ok' 'backup ok' > nightly.log
dd if=/dev/zero of=prior/01.dump bs=1024 count=48 status=none
dd if=/dev/zero of=prior/02.dump bs=1024 count=48 status=none
: > prior/03.dump
