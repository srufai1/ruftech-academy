import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {join} from "node:path";
import {pathToFileURL} from "node:url";
import {spawnSync} from "node:child_process";

const getTrack = async () => (await readFile("docs/capstone/track.txt", "utf8")).trim();

test("Both learner suites pass all declared cases and the static gates are available", async () => {
  const {scripts} = JSON.parse(await readFile("package.json", "utf8"));
  assert.ok(scripts?.lint && scripts?.build);
  await readFile("tsconfig.json", "utf8");
  const env = {...process.env};
  delete env.NODE_TEST_CONTEXT;
  for (const file of ["tests/capstone/core.test.mjs", "tests/capstone/track.test.mjs"]) {
    const result = spawnSync(process.execPath, ["--test", "--test-reporter=tap", file],
      {encoding: "utf8", timeout: 35_000, env});
    assert.ifError(result.error);
    assert.equal(result.status, 0, file);
    assert.match(result.stdout, /^# pass [1-9]\d*$/m, file);
    assert.match(result.stdout, /^# skipped 0$/m, file);
    assert.match(result.stdout, /^# todo 0$/m, file);
  }
});

const scenarios = {
  async teacher(open) {
    const practice = await open({
      track: "teacher",
      assignment: {actorId: "ZZ Teacher", classId: 910001, year: 2090, start: "2090-09-01", end: "2090-09-30"},
    });
    const read = (app, classId, on) => app.readClass({actorId: "ZZ Teacher", classId, year: 2090, on});
    try {
      assert.equal(await read(practice, 910001, "2090-09-30"), true);
      assert.equal(await read(practice, 910002, "2090-09-30"), false);
      assert.equal(await read(practice, 910001, "2090-10-01"), false);
      const reloaded = await practice.reload();
      assert.equal(await read(reloaded, 910001, "2090-09-30"), true);
      assert.equal(await read(reloaded, 910001, "2090-10-01"), false);
    } finally {
      await practice.close();
    }
  },
  async fees(open) {
    const practice = await open({track: "fees", studentId: 910001, charges: [
      {id: 910011, year: 2089, term: 3, outstanding: "4.00"},
      {id: 910012, year: 2090, term: 1, outstanding: "5.00"},
    ]});
    const input = {actorId: "ZZ Finance", studentId: 910001, requestKey: "ZZ-FEES-1", amount: "6.00"};
    try {
      const receipt = await practice.pay(input);
      assert.match(String(receipt.receiptId ?? ""), /\S/);
      assert.deepEqual(receipt.allocations, [
        {chargeId: 910011, amount: "4.00"}, {chargeId: 910012, amount: "2.00"},
      ]);
      const reloaded = await practice.reload();
      assert.deepEqual(await reloaded.pay(input), receipt);
      await assert.rejects(() => reloaded.pay({...input, amount: "3.01", requestKey: "ZZ-FEES-2"}));
      assert.deepEqual(await reloaded.account(), {receipts: 1, outstanding: "3.00"});
    } finally {
      await practice.close();
    }
  },
  async books(open) {
    const practice = await open({track: "books", bookId: 910001, stock: 1});
    const request = key => ({actorId: "ZZ Books", bookId: 910001, requestKey: key});
    const keys = ["ZZ-SALE-A", "ZZ-SALE-B"];
    try {
      const results = await Promise.allSettled(keys.map(key => practice.sell(request(key))));
      assert.equal(results.filter(row => row.status === "fulfilled").length, 1);
      const first = results.findIndex(row => row.status === "fulfilled");
      const sale = results[first].value;
      assert.match(String(sale.saleId ?? ""), /\S/);
      const reloaded = await practice.reload();
      assert.deepEqual(await reloaded.stockAndSales(), {stock: 0, sales: 1});
      assert.deepEqual(await reloaded.sell(request(keys[first])), sale);
      assert.deepEqual(await reloaded.stockAndSales(), {stock: 0, sales: 1});
    } finally {
      await practice.close();
    }
  },
};
test("The selected workflow satisfies its boundary on isolated synthetic state", async () => {
  const track = await getTrack();
  assert.ok(Object.hasOwn(scenarios, track));
  const {openPractice} = await import(pathToFileURL(join(process.cwd(), "tests/capstone/practice.mjs")));
  await scenarios[track](openPractice);
});
