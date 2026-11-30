#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > start.sql <<'SQL'
create schema debug_43;
create table debug_43.marks(pupil int,subject text,mark int,max int default 50);
alter table debug_43.marks enable row level security;
insert into debug_43.marks values(1,'Mathematics',31,50),(2,'Mathematics',34,50),(3,'Mathematics',40,50),(4,'Mathematics',0+42,50),(5,'Mathematics',null,50),(6,'Mathematics',null,50),(7,'Mathematics',null,50),(8,'Science',31,50),(9,'Science',30,50),(10,'Science',29,50),(11,'Science',28,50),(12,'Science',27,50);
create view debug_43.subject_average with(security_invoker=true) as select subject,avg(coalesce(mark,0)) as average from debug_43.marks group by subject;
create view debug_43.pass_list with(security_invoker=true) as select pupil,subject from debug_43.marks where mark>=max/2;
update debug_43.marks set max=100 where subject='Science';
SQL
