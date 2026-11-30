import {join} from "node:path";
import {pathToFileURL} from "node:url";

export const {gradeFromTotal, aggregate} = await import(pathToFileURL(join(process.cwd(), "src/lib/algorithms/aggregate.ts")));

const row = (id, kind, displayOrder, final) => Object.freeze({id, kind, displayOrder, final, state: "submitted"});
export const rows = Object.freeze([
  row("english", "core", 1, 72), row("maths", "core", 2, 68),
  row("science", "core", 3, 75), row("social", "core", 4, 70),
  row("twi", "elective", 6, 80), row("career", "elective", 7, 61),
  row("design", "elective", 8, 20),
]);
export const selected = ["english", "maths", "science", "social", "twi", "career"];
export const empty = {complete: false, raw: null, aggregate: null, countedIds: []};
