# Own build — Two JHS 3 mock sittings

Use the same School Management System and disposable learner lab.

1. Add mock_sittings with id, academic_year_id and sequence_number unique within the year. Implement next_mock_sitting(p_year) to allocate the next number. Check two consecutive calls yourself (D-27, D-80).

   **Hint.** Start the year’s sequence once. A term change does not restart it.

2. Create mock_scores with id, membership_id, mock_sitting_id, subject_id, ca, ca_absent, exam, exam_absent and exam_max. Enable RLS on both tables. Validate whole CA marks from 0 to 30 and raw exams out of 100 or 140.

   **Hint.** D-80 scales the raw exam to 70 as a whole number. Neither absence flag can accompany a numeric mark.

3. Write mock_totals exposing mock_score_id, exam_scaled and total. Store two sittings for the same JHS 3 pupil and subject. Keep each final tied to its own sitting.

   **Hint.** 113 out of 140 scales to 57. CA of 21 gives a final of 78. A missing component cannot produce a final.

4. Require a JHS 3 membership. Record the enforcement choice in notes/unit-4-3.md. Run `npx academy check m4-p3-own`.

   **Hint.** The checker uses two sitting IDs and also tries a pupil in a different class category. Review numbering under concurrent requests yourself.
