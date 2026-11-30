# Guided example — Restore a library schedule

Use only a scratch PostgreSQL session with temporary tables. Save the commands as `library-restore.sql` and run `psql -X -v ON_ERROR_STOP=1 -f library-restore.sql` using your local practice connection.

1. Save Monday’s time in the temporary backup and record its digest.

   **Hint.** The digest compares one value before and after the drill.

2. Change Monday’s time in the rehearsal table and read it.

   **Hint.** The incorrect time should be 10:00. Tuesday keeps its own time.

3. Restore Monday only and compare time and digest with the backup.

   **Hint.** Check the update scope. The two timetable rows should still exist.

4. Write one detection gap and an acceptance test (self-review).

   **Hint.** Think of a read that would detect the wrong time even with the correct row count.

```sql
begin;
create temporary table library_hours (day text primary key, opens text not null);
insert into pg_temp.library_hours values ('Monday', '09:00'), ('Tuesday', '08:30');
create temporary table library_backup as
  select * from pg_temp.library_hours where day = 'Monday';
select day, opens, md5(opens) as digest from pg_temp.library_backup;
update pg_temp.library_hours set opens = '10:00' where day = 'Monday';
select day, opens from pg_temp.library_hours order by day;
update pg_temp.library_hours live
   set opens = backup.opens
  from pg_temp.library_backup backup
 where live.day = backup.day;
select live.day, live.opens, md5(live.opens) = md5(backup.opens) as matches
  from pg_temp.library_hours live join pg_temp.library_backup backup using (day);
select opens from pg_temp.library_hours where day = 'Tuesday';
rollback;
```

The first read gives Monday 09:00. The rehearsal shows Monday 10:00 and Tuesday 08:30. After restoration, Monday shows 09:00 with matches true, and Tuesday still shows 08:30.
