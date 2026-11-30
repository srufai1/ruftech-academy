# Lesson — Minimum viable product specification

## 1. Write observable stories

**In simple words**

A class asks the office for a register. They agree who will open it and what should be on the first page. The teacher describes a visible result. A pupil can check that result without reading the teacher’s notes.

**The technical way**

A story gives a role, initial state, action and observable result. Write three to five for both documents and the selected workflow. Link each story to an acceptance test. A failing test can describe behaviour before the feature exists.

**See it**

A staff member selects Mock 2 and sees its submitted grades. The test sets up two different mocks and expects the Mock 2 result.

**Learn more (free)**

- [Write observable acceptance criteria](https://www.gov.uk/service-manual/agile-delivery/writing-user-stories) (read · 662 words · about 4 min)

## 2. Trace data lineage

**In simple words**

A pupil moves from one class to another. The office keeps both dates in the register. A clerk checks which class covers the earlier report. Today’s seating list cannot answer that question.

**The technical way**

A score keeps the membership for its term under GPIS D-21. GPIS D-81 reads the selected sitting and counts all cores and two eligible electives. GPIS D-218 freezes an issued snapshot. A blank mark stays missing (GPIS D-10).

**See it**

Follow membership → term and selected sitting → submitted results → issue. An updated submission can feed a new issue. Reprint keeps the earlier snapshot.

**Learn more (free)**

- [Foreign keys tie data to the right record](https://www.postgresql.org/docs/current/tutorial-fk.html) (read · 237 words · about 2 min)

## 3. Specify refusal and retry

**In simple words**

A pupil tries to borrow a book from a locked room. The librarian explains the refusal and leaves the book in place. A different pupil searches an empty shelf with permission. They receive a different message.

**The technical way**

Define a denied action and the state that must stay unchanged. Define a separate empty state for an authorised request. GPIS AGENTS.md, security rule 6, calls for server-side validation. A blocked button alone cannot prove refusal.

**See it**

For the books workstream, an unauthorised attempt leaves stock unchanged. A valid read of a shelf with no results can say that no books match.

**Learn more (free)**

- [Validate permissions on every request](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html#validate-the-permissions-on-every-request) (read · 129 words · about 1 min)

Story → data boundary → acceptance assertion.
