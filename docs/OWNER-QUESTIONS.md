# Owner questions

## Owner's answers (30 November 2026)

1. **Fresh checks:** yes. The overall check must fail on a fresh seed; integrity steps are
   proven on damaged copies. Update guide §14 wording. *(to do)*
2. **WSL walkthrough:** the owner does it. Open.
3. **Hosted module 4:** the owner tests it on a separate throw-away Supabase project. Open.
4. **Unit 4.3 decimals:** keep `numeric(5,2)`; reject extra decimals in the input parser, as in
   unit 2.3. *(to do)*
5. **Hosted releases:** the owner reviews them with a throw-away practice account. Open.
6. **Mock slips with blanks:** keep 8.2 as the bounded exercise; add the GPIS partial-totals
   case (D-81, D-89) to the capstone checks and pages. *(to do)*

Migration 0009 and the `owner` role are applied on the live project (28 November 2026).

---


## Fresh checks that protect the starting files

Unit 1.2 supplies a correct copy of `access.log`. Its required integrity check must pass before the learner writes anything. Guide §14 also asks for every required step to fail on a fresh seed.

Should §14 require the **overall check** to fail on a fresh seed, with integrity steps tested separately on damaged copies? I recommend this. The alternative is to make preservation a separate check. I am keeping the supplied log and its protection, and recording both the fresh result and the damaged-copy result. Only literal sign-off against the current wording is blocked.

## Final walkthrough on WSL

Guide §14 asks for a clean WSL account. The cloud runner is Debian Linux. Should a reviewer run the final walkthrough on WSL, or should the guide also accept this Linux verification? I recommend keeping a separate WSL walkthrough because the installation experience is part of the course. The examples and checker proofs on Linux can proceed. The WSL sign-off remains open.

## Hosted database walkthroughs

Module 4 asks the learner to link a disposable hosted lab and reset it twice. The handoff bars the builder from connecting to hosted databases or applying migrations. I recommend that the owner verify the linked CLI workflow on their own disposable lab before publishing. The alternative is to accept the local psql and in-memory PostgreSQL evidence as the author’s walkthrough. Only the hosted setup and reset sign-off is pending. The checker, constraints and learning materials can be verified locally.

## Unit 4.3 and excess decimal places

The design specifies numeric(5,2) and also asks the database to prevent silent rounding of a third decimal. PostgreSQL converts 7.555 to 7.56 before ordinary row checks inspect it. I recommend retaining the specified storage type and rejecting excess precision in the raw-input parser, as unit 2.3 does. The alternative is unrestricted numeric with an explicit scale check, which changes the schema contract. The learner pages explain the observed behavior. Only database-level rejection of excess input precision is open.

## Hosted release and learner sign-in review

Units 5.1–5.6 and 7.4 use synthetic staff and a separate practice deployment. The local proofs exercise the checker and rendering. Should the owner review a hosted release with a disposable learner identity, or assign a mentor to review it? I recommend that the owner choose the practice project and reviewer. The reviewer needs the dated HTTPS link, revision, synthetic test cases and an agreed access arrangement. The hosted sign-off remains open. The builder did not apply migrations or connect to the hosted database.

## Mock results with blanks

Unit 8.2’s design withholds both totals until every offering has a final. GPIS D-81 and D-89 allow an incomplete slip to have totals when all cores and at least two electives have results. They also allow an authorised individual issue with confirmation. D-218 replaces the old approval state with submission.

Should the course keep the stricter calculator as a bounded exercise, or extend the check and capstone to cover GPIS partial totals and individual issue? I recommend keeping the exercise and adding the partial scenario if the owner wants full GPIS parity. The learner pages now state the difference. The capstone tests can show a complete issue and the unavailable totals when a core is missing. A claim of full GPIS parity remains open.
