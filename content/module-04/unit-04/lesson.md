# Lesson — Give each caller the right records

## 1. Identify the caller

**In simple words**

A library card lets you borrow books. A staff badge can open the returns cupboard. Using the same key for every visitor would make the cupboard public.

**The technical way**

A Supabase publishable key identifies the application. A session determines whether the caller acts as anon or authenticated. A secret key bypasses row-level security. GPIS AGENTS.md, security rule 1, keeps that key out of source.

**See it**

A signed-out visitor uses the anon database role. After sign-in, the same application uses authenticated with the user’s signed session.

**Learn more (free)**

- [Supabase API keys](https://supabase.com/docs/guides/api/api-keys) (read · 2685 words · about 14 min)

## 2. Check the table and the row

**In simple words**

A clerk can enter the records room but may only open certain folders. A key to the room does not identify every folder they can read. Both rules have to agree.

**The technical way**

A table privilege permits a command on the table. **Row-level security** controls which rows that command can read or write. With RLS on and no applicable policy, ordinary users see no rows.

**See it**

Grant SELECT on the practice notices table. Before writing its first policy, a permitted reader’s query returns zero rows.

**Learn more (free)**

- [Table privileges](https://www.postgresql.org/docs/current/ddl-priv.html) (read · 2147 words · about 11 min)

## 3. Write a policy for a command

**In simple words**

A lending desk checks the current book before approving a repair. It also checks the label that will be on the book afterward. Looking only at the old label can miss a bad change.

**The technical way**

USING checks rows a command can see or change. WITH CHECK validates a proposed new row. PostgreSQL combines applicable permissive policies with OR. Write an explicit check when the proposed state matters.

**See it**

An editor can update a notice title. WITH CHECK can require members_only to remain true in the updated record.

**Learn more (free)**

- [Define a row policy](https://www.postgresql.org/docs/current/sql-createpolicy.html) (read · 3096 words · about 16 min)

## 4. Read a signed claim

**In simple words**

A school secretary signs a staff list. A visitor can write their preferred name on an entry slip. That slip does not give them the secretary’s authority.

**The technical way**

A **JWT** can carry signed claims from the authentication system. auth.uid() identifies the caller. auth.jwt() exposes claims in SQL. Under GPIS AGENTS.md, security rule 2, use app_metadata for access decisions.

**See it**

An account without an application role stays unprivileged even if its profile contains a field called role. Keep profile and access data separate.

**Learn more (free)**

- [Supabase JWT claims](https://supabase.com/docs/guides/auth/jwts) (read · 1628 words · about 9 min)

## 5. Give role decisions one source

**In simple words**

A caretaker keeps a current staff list at the gate. Each room can ask the gatekeeper about the same person. Copying the list into every room invites different answers.

**The technical way**

Define app_role() as a small STABLE helper. It reads the role from auth.jwt() and returns null when that claim is absent. Use the same helper in the policies.

**See it**

The JSON expression `auth.jwt() -> 'app_metadata' ->> 'role'` extracts a text value. An empty metadata object returns null.

**Learn more (free)**

- [Function volatility and STABLE](https://www.postgresql.org/docs/current/xfunc-volatility.html) (read · 801 words · about 5 min)

## 6. Write a clear access matrix

**In simple words**

One colleague can edit the register and another can enter test scores. Both need to read the pupil names. Handing each colleague the same marker would remove that distinction.

**The technical way**

This course gives Admin read, insert and update on the nine school tables. Assessment can read them and edit only scores and score_parts. Keep pupil and membership deletion closed.

**See it**

An Assessment user can read Ama’s name and update her practice score. The same caller cannot rename the pupil.

**Learn more (free)**

- [Database roles](https://www.postgresql.org/docs/current/user-manag.html) (read · 189 words · about 1 min)

## 7. Test using the caller’s role

**In simple words**

A teacher checks whether a pupil can reach a shelf by borrowing the pupil’s seat. Testing from a ladder gives the wrong answer. Try the same action from each seat.

**The technical way**

A practice transaction can use SET LOCAL ROLE. Supply synthetic claims inside the local test and roll back. Run the checks with each intended role, including a user without an application role.

**See it**

An authenticated practice user with a table grant and no matching SELECT policy sees zero rows. Testing as owner would give a different result.

**Learn more (free)**

- [Change the role within a transaction](https://www.postgresql.org/docs/current/sql-set-role.html) (read · 536 words · about 3 min)

## 8. Test a refusal and a success

**In simple words**

Two lockers look closed. One has the right key and the other has no working lock. Trying a known key on both tells you which result to expect.

**The technical way**

A negative test verifies an action is refused under the access matrix. Pair it with a successful control. A SELECT can return no rows. An INSERT may raise a row-level security error.

**See it**

Check that Admin sees the practice student. Then make the same SELECT as a caller without a role. A wrong fixture ID would otherwise make both queries empty.

**Learn more (free)**

- [Row security policy examples](https://www.postgresql.org/docs/current/ddl-rowsecurity.html) (read · 2383 words · about 12 min)

## 9. Choose whose rights a helper uses

**In simple words**

A staff member can ask a runner to carry a form. Usually the runner has only the caller’s permission. A master key needs a very specific reason and a record of who may use it.

**The technical way**

SECURITY INVOKER uses the caller’s privileges. SECURITY DEFINER uses the function owner’s privileges. For a definer function, constrain EXECUTE, pin search_path and check the application role. Keep its operation narrow.

**See it**

score_totals uses security_invoker, so a reader without record access cannot see its totals. Check function privileges individually as well as view access.

**Learn more (free)**

- [Invoker and definer functions](https://www.postgresql.org/docs/current/sql-createfunction.html) (read · 3748 words · about 19 min)

## 10. Inspect the security catalogues

**In simple words**

A building manager walks a list of doors and checks each lock. The locks are easier to account for when the manager can read a single list. Missing entries need follow-up.

**The technical way**

pg_class records which tables have RLS enabled. pg_policies lists row rules. pg_proc records function security mode and settings. SQL privilege functions report which roles can execute a helper.

**See it**

List public tables with relrowsecurity false. Then list definer functions and inspect their owner, role checks, search_path and EXECUTE grants.

**Learn more (free)**

- [Inspect policies with pg_policies](https://www.postgresql.org/docs/current/view-pg-policies.html) (read · 124 words · about 1 min)

## 11. Start from closed access

**In simple words**

A new records cupboard arrives with its lock closed. The office gives keys to the named users after reviewing who needs them. This is easier to inspect than taking away keys later.

**The technical way**

GPIS AGENTS.md, security rules 1–3, protects secret keys, uses server-managed role claims and enables RLS from table creation. Add explicit allowances when a role needs them.

**See it**

A new scores table can start with RLS and zero policies. Add the required Assessment actions only when the practice tests can prove them.

**Learn more (free)**

- [Secure data with RLS](https://supabase.com/docs/guides/database/postgres/row-level-security) (read · 4680 words · about 24 min)

**Request and database access**

```text
API key → session role → table privilege → row policy → allowed rows
                                               ↑
                                app_role() reads app_metadata
```

**Words to remember**

[Row-level security](/glossary#row-level-security) · [JWT](/glossary#jwt)
