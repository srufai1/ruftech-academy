# Build log

## Final report · 30 November 2026

The handoff’s repository work is complete through Python unit P.6. The course now has 58 units across ten modules, including the Python track. Modules 1 and 2 were revised, and the remaining modules and their checks were published in order. The 341 numbered lesson sections each have an everyday explanation, a technical explanation, a worked example and topic-specific reading with a reading time. The generated index has 304 items and 178 checks.

The platform now supports checking print views, separate Docker check badges, unit time ranges and human deployment reviews. The frontend restyle includes folded project hints and a fix for the email confirmation link. The check fixtures and release walkthroughs used disposable local services and synthetic accounts.

The final content index check, `npm run lint`, `npm run typecheck` and `npm run build` passed. The build reported two existing filesystem-tracing warnings. `npm test` finished with 27 passed and 0 failed. The browser runner finished with 13 passed and 0 failed.

The clean WSL walkthrough and hosted practice and sign-in reviews remain open. The owner applies `supabase/migrations/0009_deployment_reviews.sql` and sets up the reviewer role before enabling deployment reviews. The remaining teaching and verification decisions are in [Owner questions](OWNER-QUESTIONS.md). See the [runbook](runbook.md) for deployment steps.

## T34 · Unit 1.1 · The terminal and the filesystem

Revised eight lesson sections and their matching design notes. Each has an everyday picture, technical explanation, example and reading. Opened all eight sources, checked the linked passages and counted their words. Reading times assume 200 words per minute.

Updated the guided repair steps and the learner’s project path. Added the first entries in the course glossary. Ran the example against a disposable reference checkout. Its README had mode 600, so the example now explains both that result and 644.

The main check failed all ten steps on the fresh office and passed all ten after repair. The content build produced 46 items and 12 checks. At 360px, all nine lesson assertions and all sixteen project-page assertions passed.

Commit title: `Content: unit 1.1 the terminal and the filesystem`. Lint, TypeScript and the production build succeeded. The build reported two filesystem-tracing warnings. The offline suite finished with 27 passed and 0 failed. The lesson, project and review browser suites finished with 3 passed and 0 failed. The legacy single-duration test now uses an explicit fixture, so that behaviour stays covered when a published unit adopts a range.

## T34 · Unit 1.2 · Text, pipes and small scripts

Revised ten lesson sections and paired each with its own reading in the design. The glossary now explains pipelines and exit codes. The guided example produced the expected twelve-line log, counts and exit codes.

Eight of nine checks failed before writing the report script. All nine passed after repair. Changing the input log then failed just its integrity check. The open guide question records why integrity passes on a fresh seed.

For `Content: unit 1.2 text, pipes and small scripts`, the content build, lint, typecheck and production build succeeded. The offline suite reported 27 passed, 0 failed. The lesson and project browser suites reported 2 passed, 0 failed. Unit 1.1 is commit `38af23a`.

## T34 · Unit 1.3 · Processes, signals and ports

Reworked seven lesson sections, verified seven readings, and added a hint to each repair step. The example now records the child process IDs for cleanup. Its local server answered, refused a connection after shutdown, and reported the expected conflict when a second copy started.

Seven of eight checks failed on the running starter. The program-file integrity check passed. All eight passed after fixing the configuration and stopping the leaking process. The local network test used a proxy exception for both loopback addresses.

For `Content: unit 1.3 processes, signals and ports`, content generation, lint, typecheck and build succeeded. The offline suite reported 27 passed, 0 failed. The two browser suites passed. Unit 1.2 is commit `ef2f385`.

## T34 · Unit 1.4 · Git rescue

Added section-specific pictures, examples and readings from the Git manual, and updated the glossary and the unit design. Ran the timetable example in a disposable repository. The two Tuesday edits produced the expected conflict and the deleted branch tip was recoverable from the reflog.

The fresh project failed seven of eleven checks. Four existing protections already passed. After recovering the missing work and merging both calendar edits, all eleven passed. Content, lint, typecheck and build succeeded. The offline suite reported 27 passed and the lesson and task browser suites reported 2 passed. The commit title is `Content: unit 1.4 Git rescue`. Unit 1.3 is commit `37a45ed`.

## T34 · Unit 1.5 · Request journey

Revised eleven sections and replaced the design’s general reading with links for DNS, TCP, TLS, HTTP, row security, rendering and caching. Project 1.5 now loads the Academy sign-in page with GET and saves only public response headers. The checker’s project path changed, so its version is 1.0.1.

The fresh check failed nine of ten steps. Its privacy check had nothing to reject. All ten passed with a completed journey and real DNS, certificate and HTTP evidence. The public page returned HTTP 200. This environment uses a proxy. Direct TLS did not return a certificate, the proxy presented its own certificate, and the invalid hostname produced a proxy refusal instead of the direct DNS error shown for learners.

For `Content: unit 1.5 request journey`, content generation, lint, typecheck and build succeeded. The offline suite reported 27 passed and both affected browser suites passed. Unit 1.4 is commit `2ee7a6e`.

## T34 · Unit 1.6 · Project home

Added eleven section readings, a filled library-project plan, and the four exact implementation paths to the milestone instructions. Main check 1.1.0 validates the three current documents and checks Git ancestry. It accepted a complete prior plan and rejected a simultaneous plan, a late completion, and a plan on a separate branch merged after implementation.

On an empty main branch the main check failed fourteen steps, passed two starting-state checks and skipped lint. All seventeen passed in the completed repository. The tuck-shop example produced the expected failing lint and showed the difference between the two verify scripts. The clean clone printed `verify ok`.

For `Content: unit 1.6 project home`, content generation, lint, typecheck and build succeeded. The offline suite reported 27 passed and both browser suites passed. Unit 1.5 is commit `8125d97`. Module 1 verification used a Linux workspace. A native WSL walkthrough is still outstanding.

## T34 · Unit 2.1 · Grading scale

Revised eleven lesson sections and their design readings. Verified the nine grading bands against GPIS decision D-01. Ran the guided example through its missing-module, boundary, refusal and NaN cases. Fixed a checker error found during the fresh run: an absent learner test file could satisfy the eighteen-test requirement. Check version 1.1.0 now rejects it.

Eight of nine main-check steps failed before the project was built. Lint already passed in the inherited project. All nine passed on the completed copy. For `Content: unit 2.1 grading scale`, content generation, lint, typecheck and build succeeded. The offline suite reported 27 passed and both browser suites passed. Content and review tests also passed after the final wording edits. Unit 1.6 is commit `daea977`.

## T34 · Unit 2.2 · Class ranking

Revised eleven lesson sections and their readings. The project now explains each school rule beside its GPIS decision. Missing scores use D-10, which explicitly says that an eligible pupil still receives a position. Ran the race example and observed both the stable sorted copy and the original input order.

Six of eight ranking-check steps failed on the inherited project. Its existing tests and lint already passed. All eight passed with ranking implemented. Check version 1.0.1 includes the updated rule references and project path.

For `Content: unit 2.2 class ranking`, content generation, lint, typecheck and build succeeded. All 27 offline suites and both browser suites passed. Content validation passed again after the final wording changes. Unit 2.1 is commit `eb06a30`.

## T34 · Unit 2.3 · Score rules in TypeScript

Revised eleven lesson sections, verified their readings, and cited GPIS security rule 6 for validation at three layers. The height example reproduced the empty-project compiler error, the unchecked-result compiler error and three failing tests after the deliberately early conversion. Restoring the check made the types and tests pass.

Five of nine main-check steps failed on the inherited JavaScript project. Four earlier behaviours already passed. All nine passed after the TypeScript conversion and mark calculations. Check version 1.0.1 updates the project path and missing-score citation.

For `Content: unit 2.3 score rules in TypeScript`, content generation, lint, typecheck and build succeeded. The offline suite reported 27 passed and both browser suites passed. Unit 2.2 is commit `5db4fa1`.

## T34 · Unit 2.4 · School dates and name searches

Updated twelve sections and their readings, including named time zones, real dates, inclusive periods and reordered names. The calendar lesson cites GPIS decision D-143 for whole days in Accra. The name search cites D-247.

Seven of ten project checks failed before implementation. All ten passed after implementation, including the checks in two machine time zones. The library example reproduced the Tokyo midnight change, the failures with a machine-local clock, and February overflow. Its final typecheck and tests passed.

For `Content: unit 2.4 school dates and name searches`, content generation, lint, typecheck and build succeeded. All 27 offline suites and both browser suites passed. Check version 1.0.1 records the renamed project path. Unit 2.3 is commit `3829c17`.

## T34 · Unit 2.5 · Reading and repairing code

Updated seven lesson sections and their readings. The seed and project now identify the House counts as active-pupil counts and cite the clearance rule for manual admissions. Check version 1.0.1 carries the revised reports. The lunch receipt example reproduced the missing leading zero and the separate test and repair commits.

Seven of ten main-check steps failed on the seed. All ten passed after three failing tests and three focused repairs. Content generation, lint, typecheck and the production build succeeded. All 27 offline suites and both browser suites passed. The commit title is `Content: unit 2.5 reading and repairing code`. Unit 2.4 is commit `7becbdc`.

## T34 · Unit 2.6 · Typed school data

The milestone names both implementation files and checks that the completed plan precedes their first changes. Eleven of thirteen checks failed on the inherited project. All thirteen passed on the solved copy. The worked example reproduced the invalid status, mixed-up IDs and unused TypeScript expectation before the final typecheck and tests passed.

The twelve revised units cover 121 lesson sections. Their designs record section readings, word counts and estimated reading times. The glossary page and lesson links share 105 terms. Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and task browser suites passed. The outstanding WSL walkthrough and fresh-state acceptance question are in OWNER-QUESTIONS.md. Unit 2.5 is commit cb57590. Next is T28.

## T28 · Unit 1.1 · File repairs and a project folder

The debugging and own-build checks use independent IDs. All three debugging steps and all five own-build steps failed on the start states and passed on the solved copies. The named-check regression suite builds its own single-check baseline. Content generation wrote 14 checks. Lint, typecheck and build succeeded and all 27 offline suites passed. The preceding unit 2.6 commit is 56fc624.

## T28 · Unit 1.2 · Debugging and own-build checks

The checker reruns both address reports, including the spaced filename. The own-build suite covers tied paths, limits, errors and an empty success list. The seeded debugging and empty project checks failed and both solved copies passed. Content generation, lint, typecheck and build succeeded. All 27 offline suites passed.

## T28 · Unit 1.3 · Debugging and own-build checks

The checker starts a disposable local app and verifies its stop script twice. The port checker identifies a live listener and reports the freed port. The seeded debugging and empty project checks failed and both solved copies passed. Content generation, lint, typecheck and build succeeded. All 27 offline suites passed.

## T28 · Unit 1.4 · Debugging and own-build checks

The checker reads the recovered timetable and tracked meeting notes. The own-build suite verifies ignored paths, committed scripts and the merged Git guide. The seeded debugging and empty project checks failed and both solved copies passed. Content generation, lint, typecheck and build succeeded. All 27 offline suites passed.

## T28 · Unit 1.5 · Debugging and own-build checks

Four case reports require matching observations and diagnoses. The own-build check requests the two local routes and compares their cache rules with the captured login trace. The seeded debugging and empty project checks failed and both solved copies passed. Content generation, lint, typecheck and build succeeded. All 27 offline suites passed.

## T28 · Unit 1.6 · Debugging and own-build checks

The canteen check repeats the crash and deliberately returns a lint error. The own-build check exercises note creation and overwrite protection and compares local main with its upstream. The seeded debugging and empty project checks failed and both solved copies passed. Content generation, lint, typecheck and build succeeded. All 27 offline suites passed.

## T28 · Unit 2.1 · Debugging and own-build checks

The checker exercises all nine lower remark boundaries and a fractional score. The medal variation is checked across percentage scores and invalid maxima. The seeded debugging and empty project checks failed and both solved copies passed. Content generation, lint, typecheck and build succeeded. All 27 offline suites passed.

## T28 · Unit 2.2 · Debugging and own-build checks

The ranking repair keeps its input order and handles ties. The variation is tested with wins, draws and a three-way league tie. The seeded debugging and empty project checks failed and both solved copies passed. Content generation, lint, typecheck and build succeeded. All 27 offline suites passed.

## T28 · Unit 2.3 · Debugging and own-build checks

The checker distinguishes blank, absent and zero marks and exercises whole-number mock exam scaling at the half-mark boundary. The seeded debugging and empty project checks failed and both solved copies passed. Content generation, lint, typecheck and build succeeded. All 27 offline suites passed.

## T28 · Unit 2.4 · Debugging and own-build checks

The checker repeats the end-of-term case in two machine time zones, checks a reordered name and exercises leap-day birthdays. The seeded debugging and empty project checks failed and both solved copies passed. Content generation, lint, typecheck and build succeeded. All 27 offline suites passed.

## T28 · Unit 2.5 · Debugging and own-build checks

Both checks replay the learner’s regression against consecutive commits in disposable directories. The debugging check also identifies the introducing commit and repeats the original dotted class name. The seeded debugging and empty project checks failed and both solved copies passed. Content generation, lint, typecheck and build succeeded. All 27 offline suites passed.

## T28 · Unit 2.6 · Debugging and own-build checks

The debugging check repeats historic report cards for active and withdrawn pupils. The own-build check exercises sorted membership history, gaps and an open placement. The seeded debugging and empty project checks failed and both solved copies passed. Content generation, lint, typecheck and build succeeded. All 27 offline suites passed.

## T33 · Academy screens and signup confirmation

Applied the approved light and dark colours, locally served fonts, lesson reading width and glossary styling. Phones have four tabs and computers have a sidebar. The top bar and Me page share a device-saved theme switch. Every project level shows numbered steps. Half-guided and independent steps have individually folded hints. The public home describes nine core modules plus Python. Existing signup links to the home page now pass their code to the confirmation route and open the map after a successful exchange.

Lint, typecheck and the production build succeeded. All 27 offline suites and all 13 browser suites passed. The screen audit covered 36 light and dark states. The shell test passed 12 checks and the project page passed 27. The auth test used a fake exchange client. The owner can verify delivery with a real confirmation email after deployment and should allow the site's /auth/confirm redirect in Supabase. T28 finished at fa8a8f1 with 24 separately verified checks. T29, T30 and T31 were already present. Next is module 3.

## Module 3 · Unit 3.1 · HTML, CSS and a first Next.js site

Published the portfolio lesson, notice-page example, quiz, three practice checks and review. The design lists eleven individually opened readings with word counts and estimated times. The school interface reference is GPIS AGENTS.md, Interface rules.

On an empty portfolio, the files, README, history, server structure and address checks failed. Static checking skipped and the three page steps reported that the app was needed. The solved local portfolio passed all nine. The debugging lab went from two failures to two passes. The own-build check went from one prerequisite and one failure to two passes. The example reproduced sideways scrolling at 360px and then passed the keyboard and desktop checks. Its production build listed both / and /contact. The independent check of a public deployment belongs to the owner. The local fixture used a reserved example address.

Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. The preceding T33 commit is 6c55a6a.

## Module 3 · Unit 3.2 · Layouts, navigation and components

Published the application-shell project, two-role variation and last-row debugging lab. Each of the ten lesson sections has its own everyday picture, example and measured reading. Navigation uses GPIS decision D-254. The phone checks use T26 visible-text actions because the same link labels also occur in a hidden desktop sidebar.

The inherited project passed only the existing school-name, school-info and old-test checks. The completed school app passed all 13 main steps. Both extra checks failed before the repairs and passed afterward. I ran the club example, including shadcn setup. Chromium found five phone links and six desktop links, the correct current link and a keyboard path through the labelled form.

Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 3.1 is commit 8df6095.

## Module 3 · Unit 3.3 · Server Components and URL state

Published the searchable Students list, a broken paging exercise, class counts and a shared sample of 24 fictional pupils. Opened and measured the ten section readings. The inherited project failed the main and extra checks. The solved copies passed all 12 main steps, five debugging steps and two own-build steps.

Chromium displayed the production search results with JavaScript on and off. In the book exercise, filtering, paging and empty-state recovery passed with JavaScript off. With JavaScript on, the deliberately slow streaming example also completed. The exercise runs these experiments separately because a streamed result can stay hidden without JavaScript.

Content generation wrote 85 items and 45 checks. Lint, typecheck and production build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 3.2 is commit 93e01e1.

## Module 3 · Unit 3.4 · Dynamic routes and tabs

Published the profile, history and documents project, the class-roster variation and the two-fault debugging lab. Opened seven section-specific readings. With a shared loading boundary the app returned HTTP 200 for missing students. A route group kept the profile outside that boundary and all four invalid IDs returned 404.

The inherited main check passed static checks only. The solved project passed all ten main and four own-build steps. The seeded bug failed all three debugging steps and passed after repair. Chromium verified the book exercise’s keyboard navigation, shared tabs, loan order, empty reviews, phone and desktop layouts and both missing-book responses.

Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 3.3 is commit c44ef3e.

## Module 3 · Unit 3.5 · Client Components and forms

Published the local score draft, desktop variation and broken-draft exercise. Eleven readings were opened and measured. The milestone check requires the plan before any commit that changes the four named implementation files.

The inherited app passed only the static step. The solved copies passed all 15 main steps, three desktop-variation steps and three debugging steps. The seeded bug failed all three. At 360px the attendance example restored a valid note, refused an oversized one, warned only during an invalid edit and moved keyboard focus to the next pupil.

Content generation wrote 95 items and 51 checks. Lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 3.4 is commit 1073294.

## Module 3 · Unit 3.6 · Printing

Published class lists, individual summaries, a seven-pupil batch and a broken 45-row register. The empty-cell check uses student 3, who already has both missing fields in the protected unit 3.3 fixture. Eight section readings were opened and measured. The lesson distinguishes the desktop print exercise from the live phone PDF workflow under D-190.

The inherited main check passed only static checks. The solved app passed all ten main steps, including the optional print-media step, and all three own-build steps. The debugging exercise went from three failures to three passes. A PDF exposed an eighth blank sheet in the first batch. Breaking before adjacent summaries produced seven pupils on seven sheets. The repaired register kept its headings on four sheets. The notice example printed all 60 events on four A4 pages.

Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 3.5 is commit 0d611d4. The clean WSL walkthrough remains open in OWNER-QUESTIONS.md.

## Module 4 · Unit 4.1 · Tables, keys and migrations

Published the first schema, duplicate-class debugging lab and House constraints variation. Opened and measured eleven readings. With no schema, five main steps failed and seven reported the lab prerequisite. All twelve passed on each of two independently built in-memory databases. The four own-build steps and three debugging steps passed on solved copies. The seeded duplicate classes and broken name-based links failed both data checks.

I used psql 17.12 against a disposable PGlite database to run the library example. The duplicate ISBN, invalid email and duplicate canonical title were refused. An unfiltered delete showed zero rows in the transaction and rollback restored two. The hosted project setup and linked resets still need a learner walkthrough, recorded in OWNER-QUESTIONS.md.

Content generation wrote 105 items and 57 checks. Lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 3.6 is commit a4eb4e0.

## Module 4 · Unit 4.2 · Membership over time

Published membership periods, transfers, withdrawal, the double-membership lab and the reinstatement variation. Opened ten subject readings. The inherited schema passed its existing RLS check only. The solved schema passed all twelve main steps, four own-build steps and three debugging steps. The seeded double membership and split transfer failed both data checks before repair.

Two psql clients submitted conflicting bookings to the same in-memory database. One succeeded and one received an exclusion-constraint error. PGlite multiplexes the clients, so this verifies the data outcome. The learner’s two-session exercise additionally observes PostgreSQL locking on the lab server.

Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 4.1 is commit 99c09e9.

## Module 4 · Unit 4.3 · Rows that explain themselves

Published the score-table milestone, the historical-marks debugging lab and the JHS 3 mock variation. Opened and measured nine readings. The milestone checks that the plan precedes changes to the two named migrations. The inherited schema passed its existing RLS check and failed the score-specific checks. The completed in-memory schema passed all 15 main steps, two own-build steps and three debugging steps. The faulty fixture failed all three debugging steps before repair.

The psql science-fair example showed a partial sum of 20, a blank final and separate 20- and 25-point maxima. The database refused a withdrawal flag paired with an existing mark. I verified that numeric(5,2) rounds 7.555 to 7.56 and recorded the storage contract question in OWNER-QUESTIONS.md.

Content generation wrote 115 items and 63 checks. Lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 4.2 is commit ebb497b.

## Module 4 · Unit 4.4 · Who may see which row

Published the access matrix, assigned-teacher exercise and debugging lab. The debugging fixture starts with access closed. Learners restore the intended staff and marks readers and verify that the other callers remain outside those permissions. Opened and measured eleven readings.

The inherited schema failed the new role checks. The solved in-memory schema passed all 15 main steps, three teacher steps and five debugging steps. The seeded debugging lab failed all five steps before the repair. In the psql notice-board example, anonymous readers saw only the public notice. An editor could change the title, and the policy refused both publishing the restricted notice and a member’s attempt to insert.

Content generation wrote 120 items and 66 checks. Lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 4.3 is commit e1e9a41.

## Module 4 · Unit 4.5 · Questions in SQL

Published the current roll, competition positions, historical roster and report debugging lab. Opened and measured nine readings. The current roll uses active pupils with an open membership covering the requested term. The historical roster retains the pupils who attended.

The inherited schema failed all ten main steps. The solved in-memory project passed all ten main and three own-build steps. The fresh debugging fixture put four pupils in a two-pupil ranking and split a tie. The repaired check passed all three steps. The sports example ran in psql with 50,000 generated times. The lookup changed from a sequential scan discarding 50,005 rows to an index scan returning one row. Tied runners shared first place.

Content generation wrote 125 items and 69 checks. Lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 4.4 is commit 7bae128.

## Module 4 · Unit 4.6 · Losing data and getting it back

Published the backup and restore drill and a separate live Docker replica check. Opened eight topic readings. The fresh project failed all seven main steps, all three own-build steps and both Docker steps. On local PostgreSQL 17.12, I archived IDs 1–10, added 11 and 12, deleted IDs 4–12 and restored the archived rows beside the damaged table. The main check confirmed all ten original rows and no 11 or 12. The own-build check accepted a complete archive, refused an incomplete one and left no scratch schema. The seeded backup script failed all three debugging steps before repair.

The two Docker steps passed on a live primary and standby. The standby followed 100 rows and then 50, and the direct write was refused as read-only. The printed walkthrough includes the observed 118 ms and 98 ms delays. The guided example restored 20 notes and confirmed that the three later notes were absent.

Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 4.5 is commit 07f28b5. The clean WSL and hosted practice walkthroughs remain in OWNER-QUESTIONS.md.

## Module 5 · Unit 5.1 · Login and roles

Published the staff sign-in project, the moving-deadline debugging lab and the countdown exercise. Opened three topic readings. The inherited app failed the access tests and had no saved session. The completed local app passed all eight main steps, including Chromium sign-out and a protected-page revisit. It used an isolated Auth test double for the saved session. The learner workflow uses the marked Supabase practice project and still needs a hosted walkthrough.

The simulated clock preserved 09:30 through two locked retries, accepted a valid attempt at 09:30 and reset failure counts after success. Both debugging steps failed on the seed and passed after repair. All three countdown steps passed after the variation was added. The library example allowed one active reader, refused an expired pass, then renewed one reader without changing the other.

Content generation, lint, typecheck and build succeeded. All 27 offline suites passed. The lesson, project, checker page and checker action browser suites passed. Unit 4.6 is commit 73d16f3.

## Module 5 · Unit 5.2 · Admit a student

Published the four-step wizard, waiting record, clearance, permanent identity, audited phone change and receipt exercise. Opened three topic readings. The inherited project failed the admission checks. The solved app passed the wizard and receipt using an isolated local session and an in-memory database. The three SQL steps passed for the House and membership at clearance, stable IDs across withdrawal and return, and a single immutable event for a changed phone.

The debugging seed left one pupil without a membership and failed both steps. Both passed after repair. Two native PostgreSQL sessions registered library copies with distinct stock numbers. The failed shelf reference left both counts at two, and the successful retry raised both to three.

The regression run exposed that unit 4.4’s authorisation wrappers required Admin claims for earlier move and withdrawal tests. Updated the main and own checks for 4.2 and the main check for 4.3 to version 1.0.1. All their required steps passed on the extended schema. The required 4.1 steps also passed. Its optional initial no-policy check reports policies after unit 4.4 as designed.

Content generation, lint, typecheck and build succeeded. All 27 offline suites and the lesson, project and checker action browser suites passed. Unit 5.1 is commit 6ce065a.

## Module 5 · Unit 5.3 · Student import

Published the workbook import, moving-date debugging exercise and per-class preview summary. Opened and measured three section readings. The main check uses four real XLSX workbooks and an isolated transactional store. It verified exact row numbers, the active default, rejected token reuse, transaction rollback and one audited phone change. The stale identity fixture produced a skip without a write.

The inherited project passed only its history check. The completed work passed all five main and both own-build steps. The two debugging steps failed before the repair and passed afterward with both locale choices. The catalogue example refused a workbook missing Price, identified sheet row 3, created two entries and preserved an existing ISBN when it appeared before confirmation.

Content generation wrote 146 items and 82 checks. Lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 5.2 is commit b0c2341.

## Module 5 · Unit 5.4 · Submit scores

Published the planned submission milestone, draft-report debugging lab and progress variation. Opened three topic readings. The inherited project passed its history and static checks and failed the submission checks. The solved in-memory schema passed all ten main steps. It refused an invalid replacement and a changed roster while keeping both original rows. Mock 1 preserved 78 while Mock 2 showed 70 for the same pupil and subject. Mock 2 became complete after both other offerings were submitted.

Both debugging steps failed on the seed and passed after repair. The own build kept a zero after reopening and separated absence from blank. The choir example preserved two editions and left the second edition current after refusing an invalid draft. The SQL check also passed with the later return migration in a disposable test database.

Content generation wrote 151 items and 85 checks. Lint, typecheck, build, all 27 offline suites and both lesson and project browser suites passed. Unit 5.3 is commit 69bac0a.

## Module 5 · Unit 5.5 · Send back and resubmit

Published whole-subject returns, the two-pupil debugging lab and a read-only timeline. Opened three topic readings. The inherited schema failed the return checks. The solved schema passed all six main and both own-build steps. It refused Assessment and inactive Root, rejected a 501-character reason, retained two affected items and kept the event identical after resubmission. The concert example preserved two issued running orders under distinct identifiers.

The design and lesson apply D-230, which permits an active Admin or Root to return a submitted subject before issuance. The mock check confirmed edits remain possible after a slip issues, close when the next sitting starts and reopen for the authorised correction. The unit 5.4 submission check also passed after the return migration.

Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 5.4 is commit d22b396.

## Module 5 · Unit 5.6 · Issue a document

Published the issued-snapshot project, changed-class debugging exercise and issue history. Opened three section readings. The earlier schema failed the freeze check. The solved in-memory database retained the original payload and gave the correction a new issue and verification identity. Attempts to edit or delete the original were refused.

The inherited app had no reprint routes. The solved app passed the screen and print checks and both history steps with a local synthetic Admin session. I generated both A4 PDFs. Each printed its own mark and verification ID, and neither included screen controls. The debugging seed failed both steps before repair. In the sports fixture example, Preview showed 11:00 while the first issue kept 10:00 and the corrected issue showed 11:00.

Content generation, lint, typecheck and build succeeded. All 27 offline suites and four lesson, project and checker browser suites passed. Unit 5.5 is commit 2dd1794. The hosted practice and WSL walkthroughs remain in OWNER-QUESTIONS.md.

## Module 6 · Unit 6.1 · Capacity estimate

Published the 50-school paper estimate, unit-conversion debugging lab and cache-hit variation. Opened and measured three targeted readings. The inherited fixture passed only history. The solved worksheet passed all four main steps and both variation steps. The debugging check failed both steps before repair and then verified 100 requests per second. The library example produced 60 cards, 120 original pages and 240 doubled pages. Spreading the doubled run over two hours reduced the rate from four to two pages per minute.

Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 5.6 is commit 430f58b.

## Module 6 · Unit 6.2 · Multi-tenancy options

Published the paper comparison of database, schema and shared-row boundaries, the restore debugging lab and two-school cost exercise. Opened and measured three specific references. The inherited project failed the comparison checks. The solved matrix passed all four main steps and the own-build document check. The seeded restore changed School B and failed the debugging check. The repaired example restored A and confirmed the exact records for B and C were identical.

Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 6.1 is commit 2e96526.

## Module 6 · Unit 6.3 · Scaling reads and caching

Published the read-measurement case, period-key debugging lab and freshness variation. Opened three specific readings. The inherited project lacked the designs and the lab prerequisite. The solved project passed all five main steps, including the rolled-back 10,000-row query with the same 67 IDs before and after the index. Both own-build steps passed. The wrong-term fixture failed both debugging steps and passed after the key included term.

In local PostgreSQL, the 20,000-row case returned the same 134 IDs after the access path changed. The 10,000-book example returned Book 431 in both runs. Its plan changed from a sequential scan at 0.472 ms to an index scan at 0.025 ms in that run.

Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 6.2 is commit 107cacb.

## Module 6 · Unit 6.4 · Queues and slow work

Published the PDF and SMS queue design, duplicate-message debugging lab and failed-job variation. Opened three readings. The inherited project failed the queue checks. The solved worksheet passed all four main checks and both own-build checks. The seeded retry wrote a second receipt and failed both debugging steps. Reconciliation under the original key preserved one receipt and both passed.

The simulated printer example retained one job and one receipt. With no way to read that receipt, its outcome stayed unknown. Content generation, lint, typecheck, build, all 27 offline suites and both lesson and project browser suites passed. Unit 6.3 is commit 86a3e12.

## Module 6 · Unit 6.5 · Rate limits and abuse

Published the graduated response for login, preview and issue requests, the class-scope debugging lab and the boundary exercise. Opened three readings. The solved project passed all four main steps and both own-build steps. The seeded case failed both debugging steps. The repair kept the unrelated class within its own allowance and passed both steps. The example let Desk B proceed while Desk A waited eight seconds, then reopened Desk A at the boundary.

Content generation, lint, typecheck, build, all 27 offline suites and both lesson and project browser suites passed. Unit 6.4 is commit 9a904c6.

## Module 6 · Unit 6.6 · Design review

Published the 50-school review and written defence, the outdated-baseline debugging lab and the outage-day exercise. Opened three section readings. The fresh review failed the three design steps, and its history already passed. The completed review passed all four main steps. Both own-build steps failed then passed. The debugging seed failed both steps. After the repair, the summary and worksheet showed 50 schools and 20,000 pupils and both steps passed.

The kiosk example showed ten of ten desks receiving the notice on time, then nine of ten when one network link was down for an hour. Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 6.5 is commit cbd4cdd.

## Module 7 · Unit 7.1 · Negative tests

Published the synthetic access grid, missing-fixture debugging lab and new-table variation. Opened three section readings. The inherited project failed the deliverables, inventory and sensitivity steps. History already passed. The completed grid and named assertions passed all four main steps. Each of the three altered CSV copies failed at its named cell. No database or app ran the altered decisions. The own-build and debugging checks each failed both steps before repair and passed both after.

The library example printed “Two decisions match” and named the individual checkout and catalogue rows in the two altered runs. Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 6.6 is commit 262fc1d.

## Module 7 · Unit 7.2 · Security review

Published the private-function review, inherited-grant debugging lab, storage-path variation and optional Docker check. Opened three section readings. All four main steps passed on the solved fixture. The catalogue query confirmed that all seven functions exist and none grants anonymous execute. The baseline lacked the documents and functions, and its history passed. The debugging and own-build checks failed both steps before repair and passed both after.

The noticeboard example reported a public reader and an editor-only writer. The optional check failed before the simulator started, then passed in Docker. Both loopback clients read the teaching label, and the TLS client reported encryption. The certificate was generated in memory. The learner’s marked practice database was represented by an in-memory fixture.

Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 7.1 is commit d7d2087.

## Module 7 · Unit 7.3 · CI pipeline

Published the shared CI gate, masked-status debugging lab and disposable type-error exercise. Opened three readings. The baseline failed the four new gate steps and passed history. The solved fixture used npm ci and passed all five main steps. Its clean run executed a real test. The inert-marker commit stopped at the source guard and named only the path. The type-error transcript stopped before build. Both debugging and own-build checks failed on their starting state and passed on their solved state.

The library example printed “catalogue valid” with exit 0 and “missing title” with exit 1. Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 7.2 is commit cb1f34f. The learner’s hosted GitHub job remains a self-review.

## Module 7 · Unit 7.4 · Deploy and configure

Published the deployment milestone, stale-alias debugging lab and rollback drill. Opened four section readings. All nine main steps passed on the local Next.js fixture and synthetic evidence files. The empty fixture lacked plans and deliverables, and the local app showed a prerequisite. A plan committed with the first deliverables failed the ancestry test. Both debugging and both own-build steps failed initially and passed after repair.

The timetable rehearsal returned status 200 for v1, v2, the repeated v2 and the restored v1. The hosted review and practice sign-in are in OWNER-QUESTIONS.md. Content generation, lint, typecheck and build succeeded. All 27 offline suites and four lesson, project and checker browser suites passed. Unit 7.3 is commit cd22f66.

## Module 7 · Unit 7.5 · Web stack debugging

Published the three-fault stack, supplied-log path, stale-mount debugging lab and layer-specific incident cards. Opened three readings. The fresh written check failed all three steps, and the unstarted Docker check failed. The live stack reproduced the wrong-route 404, denied config read, and exhausted pool after one successful request. After the repairs and full restart, the checker verified new start times and three successful queries through the proxy. The written, debugging and own-build checks passed on their repaired copies.

The label printer reported EACCES and then printed “Library shelf 4” after the owner read bit was restored. The Docker image uses Debian’s node-pg package. The container’s npm download could not verify the proxy certificate. Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 7.4 is commit 7d2324d.

## Module 7 · Unit 7.6 · Incident and postmortem

Published the scoped restore drill, wrong-day backup lab and second-canary variation. Opened three section readings. The starting database had no restored canary, and all new main steps failed. History already passed. The solved in-memory fixture restored the exact canary, retained the other record and passed all five main steps. Both debugging and both own-build steps failed before the repairs and passed afterwards.

The PostgreSQL example returned Monday 10:00 during the rehearsal and 09:00 after restore, with a matching digest. Tuesday remained 08:30. The example rolled back its temporary tables. The hosted observation remains a learner review. Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 7.5 is commit 8d3d8ff.

## Module 8 · Unit 8.1 · Ranking at scale

Published the compatible ranking upgrade, dense-rank debugging lab and independent fifty-total comparison. Opened three readings. The inherited unit 2 ranking passed the small position cases and failed the load check. The sorted implementation passed all five main steps. It matched the independent oracle for all fifty totals. Both debugging and both own-build steps failed before the changes and passed afterwards.

The 100,000-total runs took 34.8 ms with repeated totals and 27.7 ms with distinct totals on this Node 24 runner. The sports-day example printed 3,1,1, then 1,1,3 and finally 1,1,1. Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 7.6 is commit e60b030.

## Module 8 · Unit 8.2 · BECE aggregate

Published the mock-result milestone, divergent-selection debugging lab and five-core variation. Opened four readings. The empty baseline failed eight steps and passed history. The completed milestone passed all nine main steps. Committing the plan and implementation together failed the ancestry test. The tests covered every grade boundary, the 426 raw and 14 aggregate result, a tied elective cutoff and every named incomplete case. Both own-build and both debugging steps failed before repair and passed afterwards.

The exhibition example printed “A,B 57”, “A,C 57” and “Incomplete”. Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 8.1 is commit 8cec3ba.

## Module 8 · Unit 8.3 · Oldest debt first

Published the exact allocator, posted-date debugging lab and period reconciliation exercise. Opened three readings. The baseline passed history and failed the three new main steps. All four passed on the solved copy. The check confirmed original-period priority, tied posting time, exact pesewas, refusal of an extra pesewa and the preserved earlier result. Both own-build and both debugging steps failed initially and passed after repair.

The supply example split seven packs 4 and 3, then 6 and 1 after posting order changed. It refused fourteen packs when thirteen were due. Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 8.2 is commit 4a83f86.

## Module 8 · Unit 8.4 · Search

Published the linear and precomputed search contract, any-word debugging lab and short-versus-long workload. Opened three readings. The inherited project passed history and lacked the search and report. The solved copy passed all four main steps and both own-build steps. The debugging fixture accepted a row with a missing word, then passed after every word became required.

The two implementations agreed for all 100 queries over 10,000 synthetic names. This run measured 6.8 ms to prepare the index and warmed medians of 262.1 ms for the linear workload and 21.9 ms for the indexed workload. The shelf example returned both titles for “atlas” and one title for both orderings of “roads atlas”. Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 8.3 is commit 998598a.

## Module 8 · Unit 8.5 · Number puzzle

Published the optional bounded-factorisation project, exact-square debugging lab and distinct-count variation. Opened three readings. The baseline passed history and failed the other four steps. The solved project passed all five, including reconstruction for inputs 2 through 5,000 and the repeated prime fixture. One hundred warmed calls took 1.06 ms on this runner. Both own-build and both debugging steps failed then passed.

The garden example printed five pairs for 36, two for 49 and one for 47. Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 8.4 is commit 918dd45.

## Module 9 · Unit 9.1 · Proposal

Published the capstone scope, two-workstream debugging lab and sponsor brief. Opened three readings. The fresh check failed the three new steps and passed history. The solved proposal passed all four steps for each of teacher, fees and books. Both debugging and both sponsor-brief steps failed before the repair and passed afterwards. The library example returned the same receipt twice and recorded one receipt.

Clarified that unit 8.2 requires complete input as a course exercise. GPIS D-81 and D-89 allow totals for some incomplete slips and allow authorised individual issue with confirmation. The calculator's checker contract stays the same. The capstone verifies the complete issue and a missing-core case. The owner question records the remaining parity choice.

Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 8.5 is commit 7c51ff0.

## Module 9 · Unit 9.2 · MVP specification

Published the specification and acceptance contracts, wrong-sitting debugging lab and refusal and empty-state exercise. Opened three readings. The baseline passed history and failed the new steps. The solved specification passed all four steps while its unbuilt feature assertions were still red. A skipped test failed the contracts check. Both own-build and both debugging steps failed first and passed after the fixes.

The returns example issued a receipt for the known copy, left the loan open for the unknown copy and failed the stated assertion for the unbuilt action. Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 9.1 is commit c4e7156.

## Module 9 · Unit 9.3 · Implementation plan

Published the risk-first plan, circular-dependency debugging lab and delay exercise. Opened three readings. The baseline passed history and failed four steps. The completed plan passed all five steps. An uncommitted plan failed, and a plan first committed with the implementation failed. The delayed fixture lengthened the critical path from nine to eleven hours. Both own-build and both debugging steps failed before the repair and passed afterwards.

The archive example committed a nine-hour plan and verified it was an ancestor of the query proof. Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 9.2 is commit a029d49.

## Module 9 · Unit 9.4 · Build and review

Published both calculation checks, the selected-workflow contract, the protected two-reprint journey and the plan-order checks. Opened three readings. The baseline failed the new work and reported its missing app and marked database. The solved fixture passed all nine main steps. The isolated practice adapter passed the teacher, fees and books scenarios. The Assessment write was refused, and the database comparison still found the original payload and verification identity unchanged. Chromium read 60 on the original, read it again after reload and read 70 on the corrected issue.

The own-build and debugging checks each failed before repair and passed afterward. The ticket example reserved one seat and preserved the original ticket label after the live label changed. The learner reviews the connection between their isolated adapter and production action. Content generation, lint, typecheck and build succeeded. All 27 offline suites and four lesson, project and checker browser suites passed. Unit 9.3 is commit 1f227b5.

## Module 9 · Unit 9.5 · Release and defence

Published the release and defence, stale-release debugging lab and local recorded alternative. Opened three readings. The baseline passed history, lacked the new records and reported that the local app was missing. All five main steps passed on the completed records and local Next.js fixture. Both own-build and both debugging steps failed before the repairs and passed afterwards. A 115-second generated WAV exercised the format and duration check. The spoken defence remains a learner review.

The library example served a receipt and refusal on v2, then returned the v1 schema after rollback. The staging walkthrough awaits human review. Content generation, lint, typecheck and build succeeded. All 27 offline suites and four lesson, project and checker browser suites passed. Unit 9.4 is commit e68f83a.

## Python track · Unit P.1 · Python core

Published the typed results port, disappearing-zero debugging lab and generated boundary comparison. Opened three readings. The baseline passed history and failed the four new steps. The solved Python implementation passed all five steps, including the exact 75.25 total and mock totals 426 and 14. Pytest printed eight passes, and strict mypy reported no issues. Both own-build and both debugging steps failed before the changes and passed afterward.

The library example printed 0.30, “not recorded” and “waived”. Strict mypy accepted it. Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit 9.5 is commit 8c83e3e.

## Python track · Unit P.2 · Log report again

Published the byte-identical log seed, Python CLI checks, tied-order debugging lab and daily summary. Opened three readings. All four main steps failed on the seed and passed on the solved copy. Both original reports matched exactly and their input hashes stayed fixed. Empty input, missing input, and a malformed line with a good neighbour gave distinct outcomes. Both own-build and both debugging steps failed before repair and passed afterwards.

The desk example counted two returns and one loan, then distinguished the empty and missing files. Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit P.1 is commit 268270c.

## Python track · Unit P.3 · API consumer

Published the paginated exporter, bounded cursor drill and row-count manifest variation. Opened three readings. The starter failed all four main steps. The solved copy passed all four and its two Python tests. The checker’s loopback service verified the 429 retry, repeat cursor, malformed JSON, capped retry budget and slow response. Every failure preserved the previous file. Commas, quotes, newlines and Unicode survived the CSV round trip. Formula-like fields kept their teaching prefix.

Both own-build and both debugging steps failed initially and passed after the repair. The three example runs reported three rows, retried B once and retained the old report on a repeated cursor. Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit P.2 is commit e04c776.

## Python track · Unit P.4 · FastAPI service

Published the service milestone, restricted-reader check, nullable-total debugging lab and health exercise. Opened four readings. The baseline passed history and showed missing plans, service and database. All nine main steps passed on the completed plan, in-memory database proof and running FastAPI process. The process used a disposable PostgreSQL reader and returned the two ordered rows, an empty class, and the distinct 401, 404 and 422 outcomes. The SQL check refused score updates and found only the reporting projection readable by the role.

The optional container matched the local process for an authorised read and a refusal. The builder used the same installed runtime packages in the scratch image. Both own-build and both debugging steps failed initially and passed afterward. The museum example printed 200 River Atlas, 401 and 404. Content generation, lint, typecheck and build succeeded. All 27 offline suites and both lesson and project browser suites passed. Unit P.3 is commit 6872657.

## Python track · Unit P.5 · Join the two

Published the joined result view, browser credential check, timeout exercise and three-state evidence. Opened three readings. The inherited project passed history, lacked the new files and reported the missing services. The solved local Next.js and FastAPI application passed all seven main steps. Chromium read 75.25, an actual blank and a separate 0.00. A signed-out read ended on login. The transport check found no service token or direct Python call in the browser.

With Next.js left running, the real Python process stopped and restarted. Chromium showed 75.25, then Results unavailable and Retry, then 75.25 again. The injected slow call ended in 2021 ms. Both own-build and both debugging steps failed initially and passed afterward. The kiosk example showed stock, unavailability and stock again. Content generation, lint, typecheck and build succeeded. All 27 offline suites and four lesson, project and checker browser suites passed. Unit P.4 is commit 0508138.

## Python track · Unit P.6 · Was it worth it?

Published the service decision, rollback proof, paired benchmark and mixed-sample debugging lab. Opened three readings. The baseline passed history and failed the three new main steps. The completed work passed all four main steps. The own-build and debugging checks also failed before the changes and passed afterward.

Two protected Next.js paths returned the same complete ordered response across ten paired warm runs on a disposable PostgreSQL fixture. The median was 11.83 ms for the direct path and 12.84 ms through FastAPI. Cold reads were recorded separately. The rollback comparison checked decimal strings, blanks, assessed zero and ordering. The guided example matched 50 thumbnails.

Content generation, lint, typecheck and build succeeded. The content index was current. All 27 offline suites and all 13 browser suites passed. Unit P.5 is commit 256c58a.

## Beginner setup, lesson navigation and project feedback · 30 November 2026

New learners can open the computer setup guide from the Map. The guide walks through Ubuntu, the editor and checker, and Module 3 links straight to the test-browser instructions. On phones, the Map gives module names and time estimates room to wrap.

Lessons now have Read, Try it, Quiz and Build links and a section list. The last section reached is saved in this browser for that learner and lesson. A project page shows the first issue in the latest main check, the command to try again, or a self-review link after a pass. Done, the main check, self-review and timing still use their separate rules.

GitHub has no published checker v0.1.0 release. Building the checker from the course repository, installing the archive in a fresh practice folder and running doctor reported Ready on Linux. A first-hour walkthrough with people new to coding on Windows and Ubuntu remains open.

Lint, typecheck, production build and the content index check passed. The build retained two filesystem-tracing warnings. All 27 offline suites and 14 browser suites passed, including the full learner journey at 360px with sample data.

## Owner answers · Guide §14 and unit 4.3 · 30 November 2026

Guide §14 now requires the overall check to fail on the starting state and each integrity step to refuse damaged input in a separate copy. The solved copy must pass every required step. This records the first owner answer.

Unit 4.3 keeps `numeric(5,2)` and now checks a raw-input parser that reuses unit 2.3. The parser refuses extra fractional digits before storage and distinguishes assessed zero, blank and absence. The lab and the history check list the parser as a milestone file. The previous solved schema failed the new parser step. The solved fixture passed all 16 steps on a local in-memory database. The main check `m4-p3` moved from 1.0.1 to 1.0.2.

## Owner answer · Capstone partial totals · 30 November 2026

Unit 9.4 shows and checks the GPIS D-81 and D-89 partial-totals rules using submitted results under D-218. With all cores and two electives available, a blank elective leaves raw 426 and aggregate 14. A core with only CA 25 gives raw 383 and aggregate 20. Both slips remain INCOMPLETE. A missing core or fewer than two submitted electives leaves both totals unavailable. Unit 8.2 keeps its complete-input exercise. The main capstone check `m9-p4` moved from 1.0.0 to 1.0.1.

The prior capstone solution failed the two cases with available partial totals. The revised practice fixture passed all five calculation tests and all nine main check steps. The fixture also retained the original 60 and corrected 70 on their protected reprints. The course pages describe the separate confirmation for individual issuance. The automated additions prove the calculation.

A fresh unit 1.2 seed passed its integrity step while the missing report failed. Altering a copy of its log failed the integrity step. A unit 4.3 fixture that rounded input before parsing failed the precision test. No hosted database was used.

The content index check, lint, typecheck and production build passed. The build retained two filesystem-tracing warnings. All 27 offline suites and 14 browser suites passed.
