import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {pathToFileURL} from "node:url";

const {decision} = await import(pathToFileURL(join(process.cwd(), "reader.mjs")));

test("A missing fixture is reported and the known working controls still work", async () => {
  await assert.rejects(() => decision("missing.json", "visitor/rare_books/select"));
  assert.equal(await decision("access.json", "staff/catalogue/select"), "allow");
  assert.equal(await decision("access.json", "visitor/rare_books/select"), "deny");
});
