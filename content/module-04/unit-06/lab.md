# Project — Backup, restore and a replica

Work in `~/projects/school-system`. Part A uses the disposable learner database only. Part B runs two local containers or uses the captured walkthrough.

## Part A · A measured recovery

1. Check the learner database and the versions printed by pg_dump --version and pg_restore --version. Use clients of the same major version as SHOW server_version. Check the academy_lab marker.

   **Hint.** Install the relevant PostgreSQL client package in WSL. Check the dedicated lab identity before doing any write.

2. Add an RLS-enabled recovery_drill table with id and non-null note in a new migration. Populate precisely IDs 1–10 with “drill row 1” through “drill row 10”.

   **Hint.** Use generate_series(1,10), and build the note from each id. Keep the table separate from the School Management System’s data.

3. Ignore backups/ in Git. Write executable scripts/backup.sh to create a dated custom-format public schema dump in that folder. Keep the file private and print its file name only after success.

   **Hint.** Use a temporary file and rename it after pg_dump succeeds and produces a nonempty archive. A set LAB_DATABASE_URL, including an empty value, takes precedence over .env. Exit 1 on an unset or empty value.

4. Run the backup. Record the file size, start time and completion time in UTC. Use pg_restore --list to confirm it contains TABLE DATA for recovery_drill.

   **Hint.** Use date -u before and after. Keep the connection value out of the log and examples.

5. Add rows 11 and 12 after the backup. Record the time, then delete only IDs 4 through 12 from the disposable recovery_drill table. Confirm that three rows remain (self-review).

   **Hint.** Write and check the WHERE condition before executing the delete. This is the intentional failure in your own synthetic drill.

6. Create a separate recovery_compare schema and a recovery_drill table there, using LIKE public.recovery_drill INCLUDING ALL. Restore the archived rows into that empty table with the commands below. Compare counts and individual IDs.

   **Hint.** The example copies the data block only for the named drill table. Use a backup you made yourself. A generic restore can use a separate disposable database.

7. Copy back missing IDs from recovery_compare.recovery_drill into public.recovery_drill. Confirm 1–10 are present and 11 and 12 are absent. Record the time the exercise recovered.

   **Hint.** Use INSERT ... SELECT and WHERE NOT EXISTS. The archive has no evidence for rows 11 or 12.

8. In docs/db/recovery.md write Backup, What I deleted, Restore, Data-loss window, Restore time, What could not come back and Replica as headings. Give at least 25 words for each.

   **Hint.** Include the timestamps and compare the backup and live counts. For the replica use your observed result or the captured evidence below.

### Restore only the drill rows

Set archive to the dated practice dump file you selected. Stop if the scratch schema already contains a table from another exercise. Read the archive list before copying data.

```bash
pg_restore --data-only --table=recovery_drill --no-owner --no-privileges \
  --file=backups/drill-data.sql "$archive"

awk '
  /^COPY public[.]recovery_drill / {
    sub(/^COPY public[.]recovery_drill /,"COPY recovery_compare.recovery_drill ")
    copying=1; seen=1
  }
  copying { print }
  copying && $0=="\\." { copying=0 }
  END { if (!seen || copying) exit 1 }
' backups/drill-data.sql > backups/drill-copy.sql

psql "$LAB_DATABASE_URL" -X -v ON_ERROR_STOP=1 -f backups/drill-copy.sql
```

## Part B · Streaming replication [Docker]

1. Create labs/replica and save the four files below. Keep the mounted scripts readable in the container. Use Docker Desktop with WSL integration.

   **Hint.** On Linux or WSL, use chmod 644 for the SQL and shell files if your editor made them owner-only.

2. Set REPLICA_LAB_PASSWORD to a new local value in this terminal, then run docker compose with the named file. Keep the variable available for commands that use Compose.

   **Hint.** Use openssl rand to make a fresh practice password. The configuration publishes two ports on localhost only.

3. Confirm pg_is_in_recovery() on the replica. Create a synthetic drill_replica table on the primary. Insert IDs 1 to 100 and observe the replica count.

   **Hint.** Use docker compose exec for psql. Retry the count for a few seconds if necessary and record the delay you actually observe.

4. Delete primary IDs above 50 and check the replica again. As a final exercise, try a direct INSERT on the replica. It should be refused during recovery.

   **Hint.** Compare the read-only error with the success of the primary operation. The replica copies committed mistakes too.

5. Record your commands and results under Replica in recovery.md. Run `npx academy check m4-p6-docker` from the school repository.

   **Hint.** The checker adds a uniquely named probe on the primary and removes it after testing. Keep the two containers available for the check.

```bash
export REPLICA_LAB_PASSWORD="$(openssl rand -hex 24)"
docker compose -f labs/replica/docker-compose.yml up -d
```

### docker-compose.yml

```yaml
services:
  primary:
    image: postgres:17
    environment:
      POSTGRES_PASSWORD: ${REPLICA_LAB_PASSWORD:?Set a practice password in your terminal}
    command: [postgres, -c, wal_level=replica, -c, max_wal_senders=5]
    ports:
      - "127.0.0.1:54321:5432"
    volumes:
      - primary-data:/var/lib/postgresql/data
      - ./init-replication.sql:/docker-entrypoint-initdb.d/01-replication.sql:ro
      - ./allow-replication.sh:/docker-entrypoint-initdb.d/02-replication.sh:ro
    healthcheck:
      test: [CMD, pg_isready, -h, 127.0.0.1, -U, postgres]
      interval: 2s
      timeout: 2s
      retries: 20
  replica:
    image: postgres:17
    environment:
      PGPASSWORD: ${REPLICA_LAB_PASSWORD:?Set a practice password in your terminal}
    depends_on:
      primary:
        condition: service_healthy
    ports:
      - "127.0.0.1:54322:5432"
    volumes:
      - replica-data:/var/lib/postgresql/data
      - ./start-replica.sh:/practice/start-replica.sh:ro
    entrypoint: [bash, /practice/start-replica.sh]
volumes:
  primary-data:
  replica-data:
```

### init-replication.sql

```sql
\getenv password POSTGRES_PASSWORD
create role replica_reader with login replication password :'password';
```

### allow-replication.sh

```bash
#!/usr/bin/env bash
set -eu
printf '%s\n' 'host replication replica_reader samenet scram-sha-256' >> "$PGDATA/pg_hba.conf"
```

### start-replica.sh

```bash
#!/usr/bin/env bash
set -eu
install -d -m 0700 -o postgres -g postgres "$PGDATA"
if [ ! -s "$PGDATA/PG_VERSION" ]; then
  gosu postgres pg_basebackup -h primary -U replica_reader -D "$PGDATA" -X stream -R
fi
exec gosu postgres postgres -D "$PGDATA"
```

### Worked example without Docker

Start the Replica section of your report with the line `Worked example (no Docker)`. Use the observed results below and explain what the replica can protect, what it cannot protect, and the delay that was measured.

```text
replica pg_is_in_recovery(): t
replica count after primary inserted 100 rows: 100 (observed after 118 ms)
replica count after primary deleted 50 rows: 50 (observed after 98 ms)
replica direct INSERT: ERROR: cannot execute INSERT in a read-only transaction
```

## How to check your work

Run `npx academy check m4-p6` from the school repository. It checks the backup script and final recovery evidence. With live Docker, run `npx academy check m4-p6-docker` separately for the replica result.
