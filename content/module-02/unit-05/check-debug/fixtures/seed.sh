#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
export GIT_CONFIG_GLOBAL=/dev/null GIT_CONFIG_NOSYSTEM=1
export GIT_AUTHOR_NAME="Lab Seed" GIT_AUTHOR_EMAIL="seed@example.invalid"
export GIT_COMMITTER_NAME="Lab Seed" GIT_COMMITTER_EMAIL="seed@example.invalid"
day=0
commit() {
  day=$((day + 1))
  local when; when="2026-10-0${day}T09:00:00+0000"
  GIT_AUTHOR_DATE="$when" GIT_COMMITTER_DATE="$when" git commit -q -m "$1"
}

git init -q -b main
printf '{ "name": "class-codes", "private": true, "type": "module", "scripts": { "test": "node --test" } }\n' > package.json
cat > canonical.ts <<'TS'
// D-45: class names match ignoring case, spacing and punctuation. Never fuzzy.
export function canonicalClassKey(name: string): string { return name.toLowerCase().replace(/[^a-z0-9]/g, ""); }
TS
git add package.json canonical.ts && commit "Add canonicalClassKey for matching class names"
cat > canonical.test.ts <<'TS'
import { test } from "node:test";
import assert from "node:assert/strict";
import { canonicalClassKey } from "./canonical.ts";

test("upper case does not matter", () => assert.equal(canonicalClassKey("JHS3"), "jhs3"));
test("a space does not matter", () => assert.equal(canonicalClassKey("JHS 3"), "jhs3"));
test("Basic 1", () => assert.equal(canonicalClassKey("Basic 1"), "basic1"));
test("KG 2", () => assert.equal(canonicalClassKey("KG 2"), "kg2"));
test("a name with no separator", () => assert.equal(canonicalClassKey("Creche"), "creche"));
test("an empty name", () => assert.equal(canonicalClassKey(""), ""));
TS
git add canonical.test.ts && commit "Test class names with case and spaces"
cat > classes.ts <<'TS'
import { canonicalClassKey } from "./canonical.ts";

export const KNOWN_CLASSES = ["Creche", "KG 1", "KG 2", "Basic 1", "Basic 2", "JHS 1", "JHS 2", "JHS 3"];

export function findClass(typed: string): string | null {
  const key = canonicalClassKey(typed);
  return KNOWN_CLASSES.find((name) => canonicalClassKey(name) === key) ?? null;
}
TS
git add classes.ts && commit "Add findClass for the import screen"
cat > canonical.ts <<'TS'
/**
 * Canonical class keys.
 *
 * D-45: class names match ignoring case, spacing and punctuation.
 * The match is never fuzzy: two names match only when their keys are equal.
 *
 * Examples:
 *   "JHS 3"   -> "jhs3"
 *   "Basic 1" -> "basic1"
 *   "KG 2"    -> "kg2"
 */

/** Characters that are not lower-case letters or digits. */
const NOT_LETTER_OR_DIGIT = /[^a-z0-9]/;

/**
 * The key used to compare two class names.
 * @param name the class name as typed or imported
 * @returns the name in lower case, with every other character removed
 */
export function canonicalClassKey(name: string): string {
  const lower = name.toLowerCase();
  return lower.replace(NOT_LETTER_OR_DIGIT, "");
}
TS
git add canonical.ts && commit "Tidy canonical name helper"
cat > README.md <<'MD'
# class-codes

Matches class names typed on the import screen with the school's classes (D-45).
Run the tests with `npm test`.
MD
git add README.md && commit "Explain the class-codes helpers in a README"
cat > diagnosis.md <<'MD'
## Observe

## Possible causes

## Tests

## Cause

## Fix
MD
