#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
export GIT_AUTHOR_NAME="Lab Seed" GIT_AUTHOR_EMAIL="seed@example.invalid"
export GIT_COMMITTER_NAME="Lab Seed" GIT_COMMITTER_EMAIL="seed@example.invalid"
git init -q -b main
mkdir -p src scripts node_modules/menu-helper
cat > package.json <<'J'
{
  "name": "canteen",
  "private": true,
  "type": "module",
  "scripts": { "lint": "eslint .", "verify": "./scripts/verify.sh" },
  "devDependencies": { "@eslint/js": "^10.0.1", "eslint": "^10.0.0" }
}
J
cat > eslint.config.mjs <<'J'
import js from "@eslint/js";

export default [
  {
    files: ["**/*.mjs"],
    rules: js.configs.recommended.rules,
    languageOptions: { globals: { console: "readonly", process: "readonly" } },
  },
];
J
cat > src/menu.mjs <<'J'
const prices = { rice: 8, beans: 6, kelewele: 5 };
let total = 0;
for (const price of Object.values(prices)) total += price;
console.log(`Menu total: GHS ${totl}`);
J
printf '#!/usr/bin/env bash\nnpm run lint\necho "verify ok"\n' > scripts/verify.sh
chmod 755 scripts/verify.sh
git add package.json eslint.config.mjs src scripts && git commit -q -m "Add the canteen menu and its checks"
printf '{ "name": "menu-helper", "version": "1.0.0" }\n' > node_modules/menu-helper/package.json
printf 'export const helper = true;\n' > node_modules/menu-helper/index.js
git add node_modules && git commit -q -m "Add the menu helper package"
printf 'node_modules/\n' > .gitignore
git add .gitignore && git commit -q -m "Ignore node_modules from now on"
printf '## Observe\n\n## Possible causes\n\n## Tests\n\n## Cause\n\n## Fix\n' > diagnosis.md
