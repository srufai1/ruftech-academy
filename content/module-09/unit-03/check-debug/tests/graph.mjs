import assert from "node:assert/strict";

export function tasks(text, min = 5) {
  const [header, ...rows] = text.trim().split(/\r?\n/);
  assert.equal(header, "id,depends,hours,proof");
  assert.ok(rows.length >= min);
  const entries = new Map();
  for (const [index, row] of rows.entries()) {
    const fields = row.split(",");
    assert.equal(fields.length, 4, row);
    const [id, prior, estimate, proof] = fields.map(field => field.trim());
    assert.equal(id, "T" + (index + 1));
    assert.match(estimate, /^\d+(?:\.\d+)?$/);
    const hours = Number(estimate);
    assert.ok(Number.isFinite(hours) && hours > 0, id + " positive estimate");
    assert.ok(proof.split(/\s+/).length >= 2, id + " needs an observable");
    const depends = prior ? prior.split(";").map(item => item.trim()) : [];
    assert.equal(new Set(depends).size, depends.length, id + " duplicate dependency");
    assert.equal(depends.length === 0, index === 0, "The risk trial precedes all implementation tasks");
    entries.set(id, {depends, hours});
  }
  for (const [id, task] of entries) {
    for (const from of task.depends) assert.ok(entries.has(from), id + " has an unknown predecessor");
  }
  timeline(entries);
  return entries;
}
export function timeline(entries) {
  const active = new Set();
  const completion = new Map();
  function finish(id) {
    if (completion.has(id)) return completion.get(id);
    assert.ok(!active.has(id), "Dependency cycle reaches " + id);
    active.add(id);
    const task = entries.get(id);
    const hours = task.hours + Math.max(0, ...task.depends.map(finish));
    active.delete(id);
    completion.set(id, hours);
    return hours;
  }
  for (const id of entries.keys()) finish(id);
  return completion;
}
