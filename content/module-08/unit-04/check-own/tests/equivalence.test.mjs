import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {pathToFileURL} from "node:url";
const {search, makeSearchIndex} = await import(pathToFileURL(join(process.cwd(), "src/lib/algorithms/search.ts")));

test("Short and longer synthetic queries agree with an independent linear scan", async () => {
  const {rows, queries} = JSON.parse(await readFile("notes/search-variation.json", "utf8"));
  assert.ok(rows.length >= 5 && queries.length >= 2);
  assert.equal(new Set(rows.map(row => row.id)).size, rows.length);
  const normal = text => text.toLowerCase().replaceAll(".", " ").trim();
  const indexed = makeSearchIndex(rows);
  assert.ok(queries.some(query => normal(query).split(/\s+/).length === 1 && query.trim()));
  assert.ok(queries.some(query => normal(query).split(/\s+/).length >= 3));
  const observedLengths = [];
  for (const query of queries) {
    const tokens = normal(query).split(/\s+/).filter(Boolean);
    const want = rows.filter(row => {
      const name = normal([row.firstName, row.middleName ?? "", row.lastName].join(" "));
      return tokens.every(word => name.includes(word));
    }).map(row => row.id);
    observedLengths.push(want.length);
    assert.deepEqual(search(rows, query), want);
    assert.deepEqual(indexed.search(query), want);
  }
  assert.ok(observedLengths.some(length => length > 0) && observedLengths.some(length => length < rows.length));
});
