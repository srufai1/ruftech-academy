import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {pathToFileURL} from "node:url";
const {allocate} = await import(pathToFileURL(join(process.cwd(), "src/lib/algorithms/allocation.ts")));

function cents(text) {
  assert.match(text, /^\d+\.\d{2}$/);
  return BigInt(text.replace(".", ""));
}
test("Each period reconciles with the actual allocation and there is one partial line", async () => {
  const {charges, payment, periods} = JSON.parse(await readFile("notes/payment-reconciliation.json", "utf8"));
  const lines = allocate(charges, payment);
  const byId = new Map(charges.map(charge => [charge.id, charge]));
  const balances = new Map();
  const scoped = charge => charge.year + "/" + charge.term;
  for (const charge of charges) {
    const key = scoped(charge);
    const previous = balances.get(key) ?? {opening: 0n, applied: 0n};
    previous.opening += cents(charge.outstanding);
    balances.set(key, previous);
  }
  assert.ok(balances.size >= 2 && periods.length === balances.size);
  let partial = false;
  let paid = 0n;
  for (const line of lines) {
    const charge = byId.get(line.chargeId);
    assert.ok(charge);
    const amount = cents(line.amount);
    assert.ok(amount > 0n && amount <= cents(charge.outstanding));
    if (amount < cents(charge.outstanding)) partial = true;
    balances.get(scoped(charge)).applied += amount;
    paid += amount;
    byId.delete(line.chargeId);
  }
  assert.ok(partial && paid === cents(payment));
  for (const row of periods) {
    const amounts = balances.get(scoped(row));
    assert.ok(amounts);
    assert.deepEqual([cents(row.opening), cents(row.applied), cents(row.closing)],
      [amounts.opening, amounts.applied, amounts.opening - amounts.applied]);
    balances.delete(scoped(row));
  }
});
