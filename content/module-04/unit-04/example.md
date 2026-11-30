# Guided example — The club notice board

Use psql on your marked practice database. Check that the name ex44_notices is available before you start. The two notices are fictional.

1. Create the table, enable RLS and grant read access to the two API roles.

```sql
create table public.ex44_notices (
  id integer primary key,
  title text not null,
  members_only boolean not null
);
alter table public.ex44_notices enable row level security;
grant select on public.ex44_notices to anon, authenticated;
insert into public.ex44_notices values
  (1,'Saturday reading',false),(2,'Committee agenda',true);

```

2. As anon, ask for the notices. Before a policy exists, the query should give zero rows. Roll back to leave the practice role.

```sql
begin;
set local role anon;
select id,title from public.ex44_notices order by id;
rollback;

```

3. Let anon read public rows. Check each role again. The signed-out reader sees Saturday reading. The signed-in role has yet to receive a matching policy.

```sql
create policy public_notices on public.ex44_notices
  for select to anon using (not members_only);
begin;
set local role anon;
select id,title from public.ex44_notices order by id;
rollback;
begin;
set local role authenticated;
select id,title from public.ex44_notices order by id;
rollback;

```

4. Give authenticated callers both notices. Grant permission to attempt an insert, then show that an insert is still refused until a policy allows it. Finish the transaction with ROLLBACK.

```sql
create policy member_notices on public.ex44_notices
  for select to authenticated using (id > 0);
grant insert,update on public.ex44_notices to authenticated;
begin;
set local role authenticated;
select id,title from public.ex44_notices order by id;
insert into public.ex44_notices values (3,'Practice editor notice',true);
rollback;

```

5. Add an INSERT policy for the editor role from app_metadata. Compare the result for a synthetic editor and a member within separate transactions. Include a profile-only role test in your own matrix.

   **Hint.** Let the member read the two rows first. A table grant and an insert policy are different.

6. Write an update policy that allows an editor’s title change and keeps the committee notice members-only. Try both edits and inspect the policy error.

   **Hint.** USING tests the existing row. WITH CHECK can require members_only on what the edit would write.

7. Find RLS tables with no policies. Compare pg_class with pg_policy. Include one exercise table with RLS and no policies as a control if you need it.

   **Hint.** Match pg_policy.polrelid to the table OID.

8. When you finish, drop only the new practice table you created.

```sql
drop table public.ex44_notices;
```
