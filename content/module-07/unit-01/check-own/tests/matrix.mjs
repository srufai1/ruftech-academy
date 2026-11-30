import assert from "node:assert/strict";

export const roles = ["anon", "assessment", "admin", "root", "inactive"];
export const operations = ["select", "insert", "update", "delete"];
export const coreTables = [
  "academic_years", "terms", "classes", "students", "class_memberships",
  "membership_terms", "subjects", "scores", "score_parts",
];
export const internalTables = [
  "academy_lab", "houses", "admission_sequence", "admission_bills",
  "staff_finance_access", "student_phone_events", "staff_accounts",
  "subject_offerings", "mock_sittings", "subject_submissions", "report_issue_locks",
  "subject_returns", "subject_return_items", "document_signatories", "issued_documents",
];
export const targets = ["anon/students/select", "assessment/subject_returns/delete", "inactive/issued_documents/insert"];

export function parse(text) {
  const [heading, ...rows] = text.trim().split(/\r?\n/);
  assert.equal(heading, "role,table,operation,expected");
  const cells = new Map();
  for (const row of rows) {
    const fields = row.split(",");
    assert.equal(fields.length, 4, row);
    const [role, table, operation, decision] = fields;
    const key = [role, table, operation].join("/");
    assert.ok(roles.includes(role), key);
    assert.ok(operations.includes(operation), key);
    assert.ok(["allow", "deny"].includes(decision), key);
    assert.ok(!cells.has(key), "Duplicate " + key);
    cells.set(key, decision);
  }
  return cells;
}
