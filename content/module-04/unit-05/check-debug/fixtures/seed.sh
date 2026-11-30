#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > start.sql <<'SQL'
create schema debug_45;
create table debug_45.pupils (id integer primary key, class_id integer, status text, total integer);
alter table debug_45.pupils enable row level security;
insert into debug_45.pupils values
  (1,1,'withdrawn',90),(2,1,'active',80),(3,1,'active',80),(4,1,'withdrawn',95),
  (5,2,'active',82),(6,2,'active',61),(7,2,'active',82),(8,2,'active',75);
create function debug_45.on_roll(p_class integer) returns bigint
language sql stable as $$
  select count(*) from debug_45.pupils where class_id=p_class and status='active'
$$;
create function debug_45.positions(p_class integer) returns table(id integer, "position" bigint)
language sql stable as $$
  select id,row_number() over (order by total desc, id)
  from debug_45.pupils where class_id=p_class
$$;
SQL
