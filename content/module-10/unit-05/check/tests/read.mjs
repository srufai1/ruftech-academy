import {join} from "node:path";
import {pathToFileURL} from "node:url";

const {readClassResults} = await import(pathToFileURL(join(process.cwd(), "src/lib/results-service.ts")));
export const complete = {
  class_id: 910001, term_id: 910001,
  rows: [{student_id: 910001,total: "75.25"}, {student_id: 910002,total: null}, {student_id: 910003,total: "0.00"}],
};
export const read = fetcher => readClassResults(910001, 910001, fetcher);
