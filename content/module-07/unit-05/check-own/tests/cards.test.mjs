import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
test("Each incident card identifies a layer, disconfirming observation and restart check", async () => {
  const cards = JSON.parse(await readFile("notes/web-stack-cards.json", "utf8"));
  assert.deepEqual(cards.map(item => item.layer).sort(), ["config", "database", "proxy"]);
  for (const card of cards) {
    for (const field of ["symptom", "disconfirming", "restartCheck"]) {
      assert.ok(card[field]?.trim().split(/\s+/).length >= 5, card.layer + " " + field);
    }
    assert.notEqual(card.disconfirming, card.restartCheck);
  }
});
