# Own build — Coming back and repeating a year

Work in `~/projects/school-system`.

1. Implement reinstate_student(p_student_id,p_class_id,p_term_id). Accept a withdrawn pupil and a valid class in a later term. Set status active and open a new period while preserving the gap (D-23, D-72 to D-74).

   **Hint.** Test an active pupil and an alumnus as separate refusals. A return never overwrites an ended membership.

2. Implement graduate_student(p_student_id,p_on) for an eligible active pupil. End the open period and set alumni in one transaction. Keep graduation human-triggered (D-23, D-54).

   **Hint.** Do not create an alumni class. Verify that a second call fails and the earlier history remains.

3. Create a security_invoker view enrolment_history with student, year name, class name, start and end. In notes/unit-4-2.md write a query for a pupil attending the same class in consecutive academic years (self-review the query).

   **Hint.** Join dated records and compare years. A permanent repeater flag cannot describe which years matched.

4. Run `npx academy check m4-p2-own` in your repository.

   **Hint.** The check withdraws, reinstates and graduates synthetic pupils inside rolled-back transactions. It also inspects the view setting.
