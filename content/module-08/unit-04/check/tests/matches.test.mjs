import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {pathToFileURL} from "node:url";
const {search, makeSearchIndex} = await import(pathToFileURL(join(process.cwd(), "src/lib/algorithms/search.ts")));

const rows = Object.freeze([
  {id: 1, firstName: "Godfred", middleName: "O.", lastName: "Adu"},
  {id: 2, firstName: "Ama", middleName: null, lastName: "Adu"},
  {id: 3, firstName: "Godfred", middleName: null, lastName: "Kyei"},
].map(Object.freeze));
const cases = [
  ["Adu O. Godfred", [1]], ["Godfred O Adu", [1]], ["godfred adu", [1]],
  ["adu", [1, 2]], ["adu kyei", []], ["", [1, 2, 3]],
  ["  \t  ", [1, 2, 3]], ["  AD  godf\t", [1]], ["kye", [3]], ["AdU    AMA", [2]],
];

test("Linear and indexed search both use all words and preserve the input order", () => {
  for (const roster of [rows, Object.freeze(rows.toReversed())]) {
    const indexed = makeSearchIndex(roster);
    for (const [query, hits] of cases) {
      const ordered = roster.filter(row => hits.includes(row.id)).map(row => row.id);
      assert.deepEqual(search(roster, query), ordered, query);
      assert.deepEqual(indexed.search(query), ordered, query);
    }
  }
});
