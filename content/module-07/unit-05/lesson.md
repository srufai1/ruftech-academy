# Lesson — Web stack debugging

## 1. Trace a working request

**In simple words**

A pupil asks the office to print a name label. The office passes the right note to the printer desk. The worker opens a template and prints a label. Each handoff can be checked on its own.

**The technical way**

The proxy forwards a route to the app. The app reads its config and borrows a connection to make a database query. GPIS AGENTS.md, security rule 5, sets the practice target boundary for GPIS work. This exercise uses a local scratch database.

**See it**

A listening port tells you a service is listening. A successful health response should include the exact value returned by a harmless query.

**Learn more (free)**

- [Service discovery in Docker Compose](https://docs.docker.com/compose/how-tos/networking/) (read · 1988 words · about 10 min)

## 2. Localise three failures

**In simple words**

A teacher receives an unprinted card. The request could have gone to the wrong desk. The worker could be unable to open the template. The print trolley could also be stuck at another room.

**The technical way**

A wrong upstream route can give 404. A read permission problem can produce EACCES for the file. A pool timeout can follow an unreleased connection. Read the evidence at the layer that emitted it. Give the application identity only the access it needs.

**See it**

One query works with the sole connection. A second waits after the first never returns it. Release the connection after both success and failure.

**Learn more (free)**

- [Borrow and release database connections](https://node-postgres.com/features/pooling) (read · 631 words · about 4 min)

## 3. Prove recovery

**In simple words**

A caretaker restarts a label printer after clearing a jam. A light comes on first. The caretaker prints three labels and reads them. The same check can be repeated after another restart.

**The technical way**

Record process start evidence and repeat the functional request. Compare the expected config and returned query. An issued snapshot and verification identity remain immutable in GPIS D-218. A restart must preserve that stored history.

**See it**

Start the stack, record times and restart. Three requests read query value 1. A failed GPIS login at minute 29 can still be locked under D-170. That expected state is separate from service health.

**Learn more (free)**

- [Test and treat each candidate cause](https://sre.google/sre-book/effective-troubleshooting/#test-and-treat-EvsWceuj) (read · 498 words · about 3 min)

Proxy → route → config → connection → query.
