#!/usr/bin/env bash
set -euo pipefail
root="${1:?lab root required}"
mkdir -p "$root"
cd "$root"
cat > start.sql <<'SQL'
create schema debug_41;
create table debug_41.classes(id bigint primary key, name text not null unique);
create table debug_41.pupils(id bigint primary key, name text not null, class_name text not null);
alter table debug_41.classes enable row level security;
alter table debug_41.pupils enable row level security;
insert into debug_41.classes values (1,'JHS 3'),(2,'J.H.S 3');
insert into debug_41.pupils values (1,'Practice A','JHS 3'),(2,'Practice B','JHS 3'),(3,'Practice C','J.H.S 3'),(4,'Practice D','J.H.S 3'),(5,'Practice E','Jhs 3'),(6,'Practice F','Jhs 3');
SQL
