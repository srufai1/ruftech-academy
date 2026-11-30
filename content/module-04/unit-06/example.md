# Guided example — Lose one table and recover its rows

Use only the marked learner database. This example uses example_recovery and example_recovery_copy. Inspect the two names before creating them. Keep LAB_DATABASE_URL in your terminal’s private environment. The following shell commands use that variable without printing it.

1. In psql, create the exercise schema and 20 fictional notes. The example assumes the two schemas are new.

```sql
create schema example_recovery;
create table example_recovery.notes (
  id integer primary key,
  note text not null
);
insert into example_recovery.notes
select n, 'practice note ' || n from generate_series(1,20) n;
```

2. Confirm the backup directory is ignored, create a private archive and list its entries.

```bash
umask 077
mkdir -p backups
git check-ignore -v backups/example.dump
date -u
pg_dump "$LAB_DATABASE_URL" --schema=example_recovery \
  --format=custom --file=backups/example.dump
ls -lh backups/example.dump
pg_restore --list backups/example.dump
```

3. Record the time immediately before the intentional practice deletion. Run the two statements in psql. Only five notes should remain.

```sql
delete from example_recovery.notes where id > 5;
select count(*) from example_recovery.notes;
```

4. Create the separate comparison table in psql. In the shell below, extract just the archived COPY block for the exercise table. Change only that block’s destination and load it into the empty comparison table. The archive must be your own known practice file.

```sql
create schema example_recovery_copy;
create table example_recovery_copy.notes (like example_recovery.notes including all);
```

```bash
pg_restore --data-only --table=notes --no-owner --no-privileges \
  --file=backups/example-data.sql backups/example.dump
awk '
  /^COPY example_recovery[.]notes / {
    sub(/^COPY example_recovery[.]notes /,"COPY example_recovery_copy.notes ")
    copying=1
    seen=1
  }
  copying { print }
  copying && $0=="\\." { copying=0 }
  END { if (!seen || copying) exit 1 }
' backups/example-data.sql > backups/example-copy.sql
psql "$LAB_DATABASE_URL" -X -v ON_ERROR_STOP=1 -f backups/example-copy.sql
```

5. Compare counts. You should find 20 archived notes and five current ones. Copy only the missing IDs from the comparison table into the original exercise. Count again.

   **Hint.** Use INSERT ... SELECT with WHERE NOT EXISTS. Keep the existing five notes.

6. Try the drill again against the same 20-row archive. Before the deletion, add notes with IDs 21–23. After deletion and recovery, check those IDs separately.

   **Hint.** Empty just the comparison table from this exercise before loading the same archive a second time. A new backup would change this experiment.

7. Write down the time from the archive to the deletion and the time from deletion to verified recovery. Record the three missing IDs as evidence. Keep both schemas until you have checked the report.

   **Hint.** A narrow exercise can recover in seconds. Record your actual times instead of estimating.
