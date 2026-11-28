#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1
export GIT_AUTHOR_NAME="Lab Seed" GIT_AUTHOR_EMAIL="seed@example.invalid"
export GIT_COMMITTER_NAME="Lab Seed" GIT_COMMITTER_EMAIL="seed@example.invalid"
day=0
commit() { # commit "message": one commit, one day after the last
  day=$((day + 1))
  local when; when="2026-11-0${day}T09:00:00+0000"
  GIT_AUTHOR_DATE="$when" GIT_COMMITTER_DATE="$when" git commit -q -m "$1"
}

git init -q -b main
printf 'Monday: assembly\nTuesday: sports\n' > timetable.md
git add timetable.md && commit "Add the first timetable"
printf 'Wednesday: library\n' >> timetable.md
git add timetable.md && commit "Add the Wednesday library hour"
printf 'notes/\n' > .gitignore
git add .gitignore && commit "Ignore the notes folder"
git switch -q --detach HEAD~1
printf 'Friday: assembly\n' >> timetable.md
git add timetable.md && commit "Add the Friday assembly"
sed -i 's/^Tuesday: sports$/Tuesday: music/' timetable.md
printf 'Wednesday: sports\n' >> timetable.md
git add timetable.md && commit "Move sports to Wednesday"
git switch -q main
mkdir -p notes
printf '# Meeting, 13 November\n\nThe timetable changes start in Term 2.\n' > notes/meeting.md
cat > diagnosis.md <<'MD'
## Observe

## Possible causes

## Tests

## Cause

## Fix
MD
