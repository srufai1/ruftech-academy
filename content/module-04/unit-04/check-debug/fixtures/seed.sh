#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > start.sql <<'SQL'
begin;
create table public.ex44_staff (id integer primary key, name text not null);
create table public.ex44_marks (id integer primary key, mark integer not null);
alter table public.ex44_staff enable row level security;
alter table public.ex44_marks enable row level security;
revoke all on public.ex44_staff, public.ex44_marks from public, anon, authenticated;
insert into public.ex44_staff values (900001, 'Practice staff member');
insert into public.ex44_marks values (900001, 12);
create function public.ex44_read_marks() returns setof public.ex44_marks
language sql security invoker set search_path = ''
as 'select * from public.ex44_marks';
revoke execute on function public.ex44_read_marks() from public, anon, authenticated;
commit;
SQL
