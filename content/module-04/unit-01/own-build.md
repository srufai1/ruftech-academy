# Own build — Houses and student constraints

Continue in `~/projects/school-system` against the same practice lab.

1. Create a new migration for houses with an identity ID and a unique name. Enable RLS. Add nullable students.house_id referencing houses. Seed House 1 through House 4.

   **Hint.** Try both a real House and an ID that does not exist.

2. In a second migration, constrain practice birthdays to 1 January 2000 through today. In a third, constrain the optional phone format to 10–15 digits, spaces and an optional leading plus.

   **Hint.** These are exercise rules. Document that distinction in a comment. Test the number of digits after excluding spaces and the plus.

3. Apply the new files to your learner lab and record representative refused rows and error messages in notes/unit-4-1.md. Do not record private details.

   **Hint.** Keep the valid control row as well as the invalid row. A missing prerequisite can otherwise imitate a successful rejection.

4. Run `npx academy check m4-p1-own`. Review seed contents, migration grouping and RLS on the new table yourself.

   **Hint.** The checker verifies the foreign key, uniqueness, birthday and phone constraints inside rolled-back transactions.
