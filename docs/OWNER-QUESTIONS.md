# Owner questions

## Fresh checks that protect the starting files

Unit 1.2 supplies a correct copy of `access.log`. Its required integrity check must pass before the learner writes anything. Guide §14 also asks for every required step to fail on a fresh seed.

Should §14 require the **overall check** to fail on a fresh seed, with integrity steps tested separately on damaged copies? I recommend this. The alternative is to make preservation a separate check. I am keeping the supplied log and its protection, and recording both the fresh result and the damaged-copy result. Only literal sign-off against the current wording is blocked.

## Final walkthrough on WSL

Guide §14 asks for a clean WSL account. The cloud runner is Debian Linux. Should a reviewer run the final walkthrough on WSL, or should the guide also accept this Linux verification? I recommend keeping a separate WSL walkthrough because the installation experience is part of the course. The examples and checker proofs on Linux can proceed. The WSL sign-off remains open.

## Hosted database walkthroughs

Module 4 asks the learner to link a disposable hosted lab and reset it twice. The handoff bars the builder from connecting to hosted databases or applying migrations. I recommend that the owner verify the linked CLI workflow on their own disposable lab before publishing. The alternative is to accept the local psql and in-memory PostgreSQL evidence as the author’s walkthrough. Only the hosted setup and reset sign-off is pending. The checker, constraints and learning materials can be verified locally.
