# Types that model the school

## 1. A type is a promise about data

**In simple words**

A blank pupil card leaves space for a name and a birthday. The printed boxes tell the clerk what belongs on each line. A class move belongs on a different card.

**The technical way**

```ts
type SchoolClass = { readonly id: ClassId; readonly name: string };
```

`readonly` means nobody may change the property after the object is made. To "change" it you
make a new object. Then a value handed to a function cannot be changed behind your back.

Optional and "known to be empty" are different:

- `middleName?: string` — the property may be missing. Missing could mean "none", or "we
  forgot to load it".
- `middleName: string | null` — the property is always there; `null` says "known to be
  empty". Prefer this for data from the database.

**See it**

```ts
type Book = { readonly title: string };
```

**Learn more (free)**

[Read-only properties](https://www.typescriptlang.org/docs/handbook/2/objects.html#readonly-properties) (read · 307 words · about 2 min)

## 2. Small exact sets

**In simple words**

A lunch ticket comes in just two colours this week. Everyone at the counter knows what each colour means. A third colour needs an explanation before anyone can use it.

**The technical way**

```ts
type StudentStatus = "active" | "withdrawn" | "alumni";
```

`"Active"`, `"actve"` and `"inactive"` are now compile errors. With `status: string`, all of
them would be stored. (GPIS has no `inactive` status: D-23.)

**See it**

```ts
type Light = "red" | "green";
```

**Learn more (free)**

[Exact sets of values](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-types) (read · 703 words · about 4 min)

## 3. Identifiers that cannot be mixed up

**In simple words**

A classroom and a pupil might both have the number 12. One key opens a room and the other label names a child. Put different tags on the numbers so nobody mixes them up.

**The technical way**

A student id and a class id are both numbers. Passing one where the other is wanted is a
real, quiet bug. A **brand** makes them different types:

```ts
type StudentId = number & { readonly __brand: "StudentId" };
type ClassId = number & { readonly __brand: "ClassId" };
const asStudentId = (n: number) => n as StudentId;   // the one place an `as` is allowed
```

The brand exists only for the type checker; at run time it is a plain number.

**See it**

```ts
type RoomId = number & { readonly tag: "room" };
```

**Learn more (free)**

[Combining constraints with intersection types](https://www.typescriptlang.org/docs/handbook/2/objects.html#intersection-types) (read · 152 words · about 1 min)

## 4. Tagged unions again

**In simple words**

A library form can say either “loan recorded” or “book already out”. Each answer has its own next step. Read the heading first so you do not look for a return date on an error slip.

**The technical way**

`Result<T>` from unit 2.3 returns success or an error. A `switch` over a union can be made
**exhaustive**:

```ts
function label(s: StudentStatus): string {
  switch (s) {
    case "active": return "On roll";
    case "withdrawn": return "Left";
    case "alumni": return "Graduated";
    default: { const never: never = s; return never; }
  }
}
```

Add a fourth status and the compiler points at every `switch` that forgot it.

**See it**

```ts
type Reply = { ok: true; value: string } | { ok: false; error: string };
```

**Learn more (free)**

[Reading a discriminated union](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions) (read · 998 words · about 5 min)

## 5. Generic helpers

**In simple words**

An envelope can hold a permission slip or a receipt. The same folding instructions work for either. Label the envelope with the kind of paper inside.

**The technical way**

`Array<T>` and `readonly T[]`; `Record<K, V>` (an object whose keys are `K`); `Pick<T, "a">`
and `Omit<T, "a">` (a type with some properties); `Readonly<T>`.

**See it**

```ts
type Box<T> = { value: T };
```

**Learn more (free)**

[A generic type parameter](https://www.typescriptlang.org/docs/handbook/2/generics.html#hello-world-of-generics) (read · 526 words · about 3 min)

## 6. The obvious model, and why it is wrong

**In simple words**

Suppose a club erases the old team name from each member’s badge after a move. You can read today’s team easily. You can no longer work out who played last season.

**The technical way**

The obvious design puts `classId` on the student. The legacy GPIS did that: one class per
student, overwritten when they move. Reprint last term's report card and it prints **today's**
class, and ranks the pupil against today's classmates. The document looks normal and is
wrong. (The evidence is in GPIS's `docs/LEGACY_TEMPORAL_FINDINGS.md`.)

**See it**

```text
Old report → its membership → the class at the time (GPIS decision D-21).
```

**Learn more (free)**

[Avoiding duplicate facts](https://react.dev/learn/choosing-the-state-structure#avoid-duplication-in-state) (read · 565 words · about 3 min)

## 7. Membership

**In simple words**

A sports club keeps one joining card for each spell on a team. The card says when the player joined and when they left. The player keeps the same identity after changing teams.

**The technical way**

A [membership](/glossary#membership) is a record of a period: student, class, academic year, `startedOn`,
`endedOn` (`null` while it is open), and the terms it covers (D-19). A student may have
several in one year. They never overlap (D-22), and the database enforces that.

```text
Student ──< Membership >── SchoolClass
               │
               └──< Score          AcademicYear ──< Term
   (no line from Student to SchoolClass: the class is found through a membership)
```

The current class is **derived** from the open membership, never stored on the student.

**See it**

```text
Student 7: Class A in term 1; Class B in term 2 (membership periods, GPIS decision D-19).
```

**Learn more (free)**

[Modelling the fields of a record](https://www.typescriptlang.org/docs/handbook/2/objects.html#property-modifiers) (read · 1214 words · about 7 min)

## 8. Moves happen at term boundaries

**In simple words**

Two classrooms swap pupils during the holiday. Close the old class list before opening the next term’s list. A test taken last term should keep its original classmates.

**The technical way**

A pupil changes class only between terms (GPIS decision D-20). So a term always belongs to exactly one
class, and a term's scores have one cohort.

**See it**

```text
Term 1 ends → previous membership closes → next term opens (GPIS decision D-20).
```

**Learn more (free)**

[Inclusive date-text comparisons](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Less_than_or_equal#string_to_string_comparison) (read · 14 words · about 1 min)

## 9. A score points to its membership

**In simple words**

A race result is pinned to the entry card for that race. Changing teams later leaves the old entry card in place. The times still belong to the team in which they were earned.

**The technical way**

A score records the membership it was earned under (GPIS decision D-21), chosen once when it is written and
never worked out again when it is read. The class and the position on a report card come from
that membership. A score also carries its maxima (D-27).

**See it**

```text
Score 14 → membership 32 → Basic 3A (GPIS decision D-21).
```

**Learn more (free)**

[Looking up the record referenced by an ID](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find#find_an_object_in_an_array_by_one_of_its_properties) (read · 76 words · about 1 min)

## 10. Two statuses

**In simple words**

A library member can leave the library while an old loan remains on record. Returning a book closes the loan. Leaving the library and closing a loan answer different questions.

**The technical way**

A student has a status: `active`, `withdrawn` or `alumni`. A membership is open or ended.
They are separate facts (D-23). A withdrawal ends the membership **and** sets the status. A
return opens a new membership. Alumni is a status, never a class: graduates keep all their
memberships and scores.

**See it**

```text
Pupil status: active. Prior class membership: ended (GPIS decision D-23).
```

**Learn more (free)**

[Keeping independent facts separate](https://react.dev/learn/choosing-the-state-structure#avoid-contradictions-in-state) (read · 360 words · about 2 min)

## 11. "Who is on the roll?"

**In simple words**

A coach checks two lists before counting today’s players. One says who belongs to the team for this match. The other says who is active. Counting only one list can include someone who left.

**The technical way**

For a ranking or on-roll count (GPIS decision D-04), the class list covers students with a membership of that class for that term
**and** `status === "active"`. Both conditions, because a withdrawn pupil's membership may
have been left open by mistake, and an active pupil may be in another class. A historical enrolment roster includes former pupils whose membership covered that period (GPIS decision D-76).

**See it**

```text
A withdrawn pupil with an open record stays outside the ranking pool (GPIS decision D-04).
```

**Learn more (free)**

[Filtering a list to its qualifying rows](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter#filtering_invalid_objects_from_an_array_of_objects) (read · 98 words · about 1 min)

## 12. Planning this milestone

**In simple words**

Before building a shelf, sketch the two boards you will cut. Yesterday’s work on another shelf can stay in the workshop. Date your sketch before cutting either of today’s boards.

**The technical way**

Revisit the plan structure from Project 1.6. Write the requirements, specification and two decisions for typed memberships. Commit these plans before changing either implementation file. Earlier units can already have code in the same repository.

**See it**

```bash
git log --oneline -- docs/plans/2.6
```

**Learn more (free)**

[Finding commits that touched a path](https://git-scm.com/docs/git-log#_examples) (read · 271 words · about 2 min)
