# Lesson — Incident and postmortem

## 1. Measure impact

**In simple words**

The office clock stops during a power cut. A teacher writes when the last bell worked and when the next one rang. Another classroom may have a different clock. The teacher keeps that room’s result open until someone checks it.

**The technical way**

Record the first observed failure and the verified recovery. A canary is a known synthetic record that exercises the same read path. Record what you measured and label scope you cannot establish. GPIS AGENTS.md, “Engineering discipline,” starts with observing actual behaviour.

**See it**

The canary failed at 09:00 and worked at 09:12. You observed a twelve-minute gap. One probe gives evidence about that read path.

**Learn more (free)**

- [Observe symptoms from the user side](https://sre.google/sre-book/monitoring-distributed-systems/#black-box-versus-white-box-q8sJuw) (read · 256 words · about 2 min)

## 2. Restore a scoped backup

**In simple words**

A library loses Monday’s schedule from a folder. The librarian has a spare copy in another drawer. The librarian replaces Monday’s sheet and leaves Tuesday’s in place. Another person reads the restored time aloud.

**The technical way**

A backup proves you saved something. A restore test reads the same key and checks its value. Keep the repair in a disposable drill table. GPIS D-218 says “Existing issued snapshots and verification identities remain immutable.” Retain both when protecting issue history.

**See it**

Restore the rehearsal row by its recorded key. Compare its note and digest before and after. Check a second row to detect a change outside the drill scope.

**Learn more (free)**

- [SQL dumps and restoring a backup](https://www.postgresql.org/docs/current/backup-dump.html) (read · 1530 words · about 8 min)

## 3. Write a blameless report

**In simple words**

A book cart rolled into the hallway. The class records where it stopped and which brake worked. They decide who will check the new wheel stop next week. A name beside a task helps the class follow up.

**The technical way**

Separate observations, hypotheses and contributing conditions. Assign each follow-up an owner and an acceptance test. GPIS AGENTS.md, “Engineering discipline,” calls for evidence of the cause and repair. State uncertainty when the affected scope is unknown.

**See it**

Observed: staging could not read the canary. Hypothesis: the wrong backup was selected. Follow-up: the practice operator compares the dated manifest and restored row before marking recovery complete.

**Learn more (free)**

- [Blameless postmortems](https://sre.google/sre-book/postmortem-culture/) (read · 2372 words · about 12 min)

Detect → scope → restore → read → prevent.
