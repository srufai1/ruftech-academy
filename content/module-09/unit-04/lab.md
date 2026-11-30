# Project — Build and review the capstone

Continue in `~/projects/school-system` with the committed plan. Build both result views, one chosen workflow and proof that a later correction preserves the earlier issue. Use only synthetic records and the marked practice database. Try each step for 30 minutes before opening its hint.

1. Expose `buildReport(rows)`, `buildSlip(offerings,mockId)` and `percentage(raw,max)` in `src/lib/capstone/results.ts`. Use the interfaces below.

   **Hint.** Reuse the earlier ranking and grade-band tests. Test slip completeness separately from whether the selected subjects can produce totals.

2. Complete the one chosen workstream in `docs/capstone/track.txt`. It has a verified server action, database enforcement, a phone view and a refused operation.

   **Hint.** Use the selected track’s synthetic fixture contract below. Finish the two learner test files from the specification.

3. Create the protected view in `src/app/capstone/page.tsx`. At 360px the page shows Capstone, exactly one marked primary action, and the two practice report links below.

   **Hint.** Use the approved staff session. At `/login`, show **School username** and **Sign in**. Keep targets at least 44px and remove sideways scroll.

4. Demonstrate an original report and a corrected report. Reload the original and show its unchanged mark and verification identity.

   **Hint.** Reuse the unit 5.6 persistent synthetic report records. Run `npx academy session admin` with the app open and keep its saved state ignored by Git.

5. Run lint, TypeScript and the production build. Commit at least three implementation or acceptance-test slices after the plan. Then add `docs/capstone/review.md`.

   **Hint.** Record the commit subjects, one meaningful refusal, both document readings and the exact chosen calculation in the review (self-review).

6. Run the main check from the school project while a local practice app is running.

   **Hint.** The database check repeats the unit 5.6 score correction in a rolled-back fixture. The phone test checks the two reprint links.

### Calculation interface

`buildReport` takes an array of `{id,status,open,finals}`. IDs are integers and finals contain numbers or nulls. Return one row per active, open membership in order, with `id`, `total`, `position` and `marks`. In marks, use strings for values and `""` for a blank. A null beside 80 gives total 80. Compare scores 90, 90 and 80.

`buildSlip` takes the unit 8.2 offerings with numeric IDs and an added numeric `mockId`. Return `countedIds`, numeric or nullable `raw` and `aggregate`, `status` as COMPLETE or INCOMPLETE, and `rawText` and `aggregateText`. Return the numbers as text when totals are available and use NOT AVAILABLE when they are null. Return an empty `countedIds` when there are no totals. Omit class position and remark.

For the capstone’s CA + Mock practice case (GPIS D-215), use only submitted results from the selected sitting (D-81 and D-218). Pass `partial: true` on a submitted offering with only one numeric component. Its `final` is already calculated from the available CA or scaled exam mark (D-89). Keep the missing component blank in the view.

A slip is complete only when each offering has a full submitted result and the curriculum can make a Best Six. Totals can still be counted when the slip says INCOMPLETE. Count all core finals and the best two available elective finals when every core has a result and at least two electives have results (D-81 and D-89). Both totals use those same subjects. Unit 8.2 keeps its stricter exercise.

| Practice case | Result status | Raw score | Aggregate |
| --- | --- | ---: | ---: |
| Core finals 72, 68, 75, 70 and elective finals 80, 61, 20 | COMPLETE | 426 | 14 |
| Third elective blank, other finals unchanged | INCOMPLETE | 426 | 14 |
| Second core has CA 25 and a blank exam, other finals unchanged | INCOMPLETE | 383 | 20 |
| A core is missing, or only one elective has a submitted result | INCOMPLETE | NOT AVAILABLE | NOT AVAILABLE |

In the practice preview, show the incomplete label beside available totals and keep missing marks visibly blank (self-review). For the Results Slip, GPIS D-81 and D-89 require an authorised individual issue with confirmation when marks are blank. Issue All Ready skips the incomplete slip. Compare this with your preview during self-review.

`percentage(112,140)` gives 80. Use the stored maximum for exam scaling (GPIS D-171).

### Two practice reprints

On `/capstone`, give the chosen primary action `data-testid="primary-action"`. Link **Original practice report** to `/documents/910101/reprint` and **Corrected practice report** to `/documents/910102/reprint`, or the equivalent protected reprint paths. The pages show **Exam mark 60** and **Verification ID ZZ-ISSUE-A**, then **Exam mark 70** and **Verification ID ZZ-ISSUE-B** respectively. Use authorised synthetic reads.

### Selected workstream test contract

In `tests/capstone/practice.mjs`, export async `openPractice(seed)`. Give it only isolated synthetic state for the selected track. Return an object that calls the same protected action and database logic as the application. `reload()` returns a new client over the same practice records and `close()` cleans up the fixture. Keep the harness under tests. The app gets its role from verified server claims (GPIS AGENTS.md, security rules 2 and 8).

- **Teacher.** The seed has `track` and `assignment: {actorId,classId,year,start,end}`. Expose `readClass({actorId,classId,year,on})` returning a boolean. Permit the assigned class on the inclusive end date. Refuse another class or the following date. See GPIS D-105.
- **Fees.** The seed has `track`, `studentId` and `charges: [{id,year,term,outstanding}]`. Expose `pay({actorId,studentId,requestKey,amount})` returning `{receiptId,allocations}`. Each allocation is `{chargeId,amount}` in original-period order. Reject overpayment. Expose `account()` returning `{receipts,outstanding}`. See GPIS D-90 and D-124.
- **Books.** The seed has `track`, `bookId` and `stock`. Expose `sell({actorId,bookId,requestKey})` returning `{saleId}` or rejecting the refused sale. Expose `stockAndSales()` returning `{stock,sales}`. Two simultaneous requests for one copy give one success. The winner’s retry returns its existing identity. See GPIS D-113 through D-116.

For the books integration, use two independent requests and verify the stock, ledger and receipt state after a refusal. For every workstream, use the learner tests to check database state as well as the response. Review the action and database binding (self-review).

## How to check your work

```sh
npx academy check m9-p4
```

A pass checks both calculations, including incomplete slips with available totals, the selected workflow’s fixture, three project gates, the frozen issue, the local sign-in and both protected reprints. Review the chosen workflow on the phone and record evidence.
