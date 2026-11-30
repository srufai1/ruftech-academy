# Review and mastery check

## Review checklist

- [ ] Git tracks no practice archive.
- [ ] I restored the archive beside the damaged data before copying back.
- [ ] I measured the data-loss window and restore time.
- [ ] I recorded which later rows the archive could not restore.
- [ ] I can explain what the replica did when the primary deleted rows.

## Compare with GPIS

Read D-240 and GPIS docs/BACKUPS.md. How are archives protected? Where are the private settings kept? Read GPIS AGENTS.md, security rule 5. Which three controls keep this exercise separate from school data? Look for the documented practice-restore steps and identify what the operator inspects.

## Mastery check

1. In 20 minutes, back up a synthetic table, delete half its rows and prove recovery beside the source.
2. Explain the two measured recovery times to someone who reads the paper register.
3. Describe what a replica does when it replays a committed delete.
4. List the evidence you would review before restoring a real system.

## Reflection

Which rows were absent from the archive? What would have made them recoverable?
