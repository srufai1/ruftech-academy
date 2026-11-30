import assert from "node:assert/strict";
import test from "node:test";
import {readFile} from "node:fs/promises";
import {readdir} from "node:fs/promises";
import {coreTables, internalTables, operations, parse, roles} from "./matrix.mjs";

test("Cover every practice table, role and table operation", async () => {
  const matrix = parse(await readFile("docs/security/access.csv", "utf8"));
  const directory = "supabase/migrations";
  const paths = (await readdir(directory)).filter(path => path.endsWith(".sql")).sort();
  const tables = [...coreTables, ...internalTables];
  const grants = new Set();
  for (const path of paths) {
    const sql = (await readFile(directory + "/" + path, "utf8"))
      .replace(/\/\*[\s\S]*?\*\//g, "").replace(/--[^\n]*/g, "");
    for (const statement of sql.matchAll(/\b(grant|revoke)\s+((?:all(?:\s+privileges)?|select|insert|update|delete)(?:\s*,\s*(?:select|insert|update|delete))*)\s+on\s+(?:table\s+)?(public\.[a-z_\d]+(?:\s*,\s*public\.[a-z_\d]+)*)\s+(?:to|from)\s+([^;]+);/gi)) {
      const [, change, list, names, rawRecipients] = statement.map(part => part.toLowerCase());
      const recipients = rawRecipients.replace(/\s+with grant option\s*$/, "").split(",").map(name => name.trim());
      const affected = list.startsWith("all") ? operations : list.split(",").map(name => name.trim());
      for (const name of names.split(",").map(name => name.trim().slice(7))) {
        if (!tables.includes(name)) continue;
        for (const recipient of recipients) {
          for (const operation of affected) {
            const key = [recipient, name, operation].join("/");
            if (change === "grant") grants.add(key);
            else grants.delete(key);
          }
        }
      }
    }
  }
  assert.equal(matrix.size, roles.length * tables.length * operations.length);
  for (const role of roles) {
    for (const table of tables) {
      for (const operation of operations) {
        const key = [role, table, operation].join("/");
        const granted = grants.has("authenticated/" + table + "/" + operation);
        assert.ok(!grants.has("public/" + table + "/" + operation), "Public grant " + key);
        assert.ok(!grants.has("anon/" + table + "/" + operation), "Anonymous grant " + key);
        assert.ok(!granted || (coreTables.includes(table) && operation !== "delete"), "Unexpected direct grant " + key);
        const allowed = granted && (role === "admin" || (role === "assessment" && operation === "select"));
        assert.equal(matrix.get(key), allowed ? "allow" : "deny", key);
      }
    }
  }
  assert.equal(matrix.get("admin/students/select"), "allow");
});
