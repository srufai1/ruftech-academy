# Lesson — Know what can come back

## 1. Notice how data can disappear

**In simple words**

A clerk corrects one entry in a paper register. Their pen slips onto the next line. A spare sheet kept elsewhere gives them something to compare.

**The technical way**

Data loss can come from an unfiltered write, a faulty migration, a dropped project or a failed machine. Identify the target before a write. GPIS AGENTS.md, security rule 5, records an accidental loss of a test database.

**See it**

Run a SELECT showing the intended IDs before a DELETE. In a private practice table, compare the count before and after.

**Learn more (free)**

- [Why PostgreSQL needs recoverable backups](https://www.postgresql.org/docs/current/backup.html) (read · 168 words · about 1 min)

## 2. Take a logical backup

**In simple words**

A teacher copies the contents of a register into a sealed envelope. It holds the names and dates that were present when they copied it. The envelope itself contains private information.

**The technical way**

A **logical backup** contains database structure or rows in a portable form. pg_dump format custom produces an archive. Use pg_restore --list to inspect it. Flags can choose a schema or table.

**See it**

A custom dump can contain TABLE DATA for notes. A schema-only dump can recreate the columns with no notes inside.

**Learn more (free)**

- [Logical backup with pg_dump](https://www.postgresql.org/docs/current/app-pgdump.html) (read · 6661 words · about 34 min)

## 3. Measure two times

**In simple words**

A classroom clock shows when a paper copy was made. Another time marks when the register went missing. A third records when the office could use the register again.

**The technical way**

The **data-loss window** measures the gap from the latest usable copy to the failure. **Restore time** here is the measured time from failure until service resumes. Set objectives separately from observed measurements.

**See it**

Backup 08:00, failed write 10:40, recovered at 11:20. The window is 2 hours 40 minutes. Restore time is 40 minutes, including discovery.

**Learn more (free)**

- [Recovery objectives](https://docs.cloud.google.com/architecture/dr-scenarios-planning-guide) (read · 2864 words · about 15 min)

## 4. Inspect before copying back

**In simple words**

A mechanic checks a spare part on the workbench. Fitting it straight into the running machine can hide the fault. Comparing the parts first gives a safer choice.

**The technical way**

Restore to a separate practice location first. Inspect both row counts and identities. Copy only known missing records. A test of the restored data verifies more than the existence of a dump file.

**See it**

If the live exercise table has five records and the archive has twenty, compare which IDs differ. Import the fifteen matching missing IDs. Leave newer valid rows in place.

**Learn more (free)**

- [Restore from an archive with pg_restore](https://www.postgresql.org/docs/current/app-pgrestore.html) (read · 3862 words · about 20 min)

## 5. Follow a primary server

**In simple words**

Two receptionists keep matching sign-in sheets. The second copies each line the first changes. A mistaken crossing-out reaches the second copy too.

**The technical way**

A streaming **replica** replays changes from the primary’s write-ahead log. A standby can help serve reads while it waits. Lag varies. An accidental committed delete is replayed just like other writes.

**See it**

The primary drops from 100 practice rows to 50. The replica also reaches 50. A direct INSERT is refused while it remains in recovery mode.

**Learn more (free)**

- [Warm standby and streaming replication](https://www.postgresql.org/docs/current/warm-standby.html) (read · 5473 words · about 28 min)

## 6. Choose an earlier recovery point

**In simple words**

A time-stamped notebook records each adjustment to a cupboard. Starting with yesterday’s inventory, you can replay the adjustments up to a chosen entry. Stopping before the damaged entry gives an earlier state.

**The technical way**

Point-in-time recovery uses a base backup and archived write-ahead logs. Replay can stop before the damaging transaction. It depends on log coverage and hosting features. This unit practises a logical backup instead.

**See it**

With a usable base and every required log segment, a restore target of just before 10:40 can preserve writes made after the 08:00 backup.

**Learn more (free)**

- [Archive and replay the write-ahead log](https://www.postgresql.org/docs/current/continuous-archiving.html) (read · 7227 words · about 37 min)

## 7. Keep archives private

**In simple words**

The office places a spare register in a locked cabinet. Only the person handling records holds the key. Old copies are removed after the agreed period.

**The technical way**

Ignore backups/ in Git. Restrict local file permissions and encrypt stored school backups. Control who can decrypt them and how long they are kept. Git ignore rules do not remove files already tracked.

**See it**

Run git check-ignore against an example path. Then check git ls-files for that folder. Both checks matter before creating a practice dump.

**Learn more (free)**

- [Keep private practice files out of Git](https://git-scm.com/docs/gitignore) (read · 1351 words · about 7 min)

## 8. Prove a school backup is usable

**In simple words**

A fire drill tests how doors and people work together. A checklist on a wall alone cannot measure how long evacuation takes. A separate restore drill plays that role for records.

**The technical way**

GPIS D-240 records encrypted school backups. GPIS docs/BACKUPS.md documents archive storage and restore practice. This exercise uses only synthetic data. Read the procedure and check the restored records after each test.

**See it**

A backup log can say success while an archive is empty or contains only structure. Inspect its table-data entries and perform the restore drill.

**Learn more (free)**

- [Protect database data with encryption](https://www.postgresql.org/docs/current/encryption-options.html) (read · 665 words · about 4 min)

**Recovery timeline**

```text
08:00 backup ────────── 10:40 loss ── 10:55 noticed ── 11:20 restored
       |<-- 2h 40m -->|       |<---------- 40m --------->|
                  The replica also replays the 10:40 delete.
```

**Words to remember**

[Logical backup](/glossary#logical-backup) · [Replica](/glossary#replica)
