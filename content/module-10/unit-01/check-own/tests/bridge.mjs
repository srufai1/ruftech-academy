import assert from "node:assert/strict";
import {spawnSync} from "node:child_process";

const program = `
from decimal import Decimal
import json
import sys

from results_core import aggregate, calculate_total, competition_ranks, grade

def mark(value):
    return value if value in (None, "ABS") else Decimal(value)

def json_value(value):
    if isinstance(value, Decimal):
        return format(value.quantize(Decimal("0.01")), "f")
    raise TypeError(type(value).__name__)

def execute(kind, args):
    if kind == "grades":
        return [grade(Decimal(score)) for score in args]
    if kind == "ranks":
        return competition_ranks([Decimal(score) for score in args])
    if kind == "scores":
        return [calculate_total({key: mark(value) for key, value in parts.items()}, Decimal(top))
                for parts, top in args]
    if kind == "aggregates":
        return [aggregate([{**item, "final": mark(item["final"])} for item in offerings])
                for offerings in args]
    raise ValueError("Unknown fixture")

kind, args = json.load(sys.stdin)
print(json.dumps(execute(kind, args), default=json_value))
`;

export function python(kind, args) {
  const result = spawnSync("python", ["-c", program], {
    cwd: "services/results", input: JSON.stringify([kind, args]), encoding: "utf8", timeout: 10_000,
  });
  assert.ifError(result.error);
  assert.equal(result.status, 0, "Python fixture failed");
  return JSON.parse(result.stdout);
}
