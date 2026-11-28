import assert from "node:assert/strict";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import test from "node:test";

const { leagueTable } = await import(pathToFileURL(resolve("src/lib/league.mjs")));
test("all rows of a three-way tie and a loss", () => {
  const games = ["C","B","A"].map(home => ({home, away:"D", homeGoals:2, awayGoals:0}));
  games.push({ home:"E",away:"F",homeGoals:1,awayGoals:1 });
  const before = structuredClone(games);
  const rows = leagueTable(games).map(r => [r.team,r.played,r.won,r.drawn,r.lost,r.goalsFor,r.goalsAgainst,r.points,r.position]);
  assert.deepEqual(rows, [
    ...["A","B","C"].map(team => [team,1,1,0,0,2,0,3,1]),
    ...["E","F"].map(team => [team,1,0,1,0,1,1,1,4]),
    ["D",3,0,0,3,0,6,0,6],
  ]);
  assert.deepEqual(games,before);
});
test("impossible results are refused", () => {
  for (const [away, homeGoals] of [["A",0],["B",-1],["B",1.5]]) {
    assert.throws(() => leagueTable([{home:"A",away,homeGoals,awayGoals:0}]));
  }
});
