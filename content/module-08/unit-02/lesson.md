# Lesson — BECE aggregate

## 1. Select the eligible curriculum

**In simple words**

A teacher reads the programme for an exhibition. Some entries are compulsory. Other entries compete for two slots. The programme shows which group each entry belongs to.

**The technical way**

Read kind, display order and final score for each offering of the sitting. GPIS D-81 takes offerings for the relevant class and year. Use the current submitted result under GPIS D-218. A draft cannot become a grade.

**See it**

A year with five core offerings counts all five. The function uses each offering’s kind from the input.

**Learn more (free)**

- [Model a subject kind with a literal union](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-types) (read · 698 words · about 4 min)

## 2. Use one selected set

**In simple words**

A judge chooses two optional projects. A clerk adds their scores and a colleague counts their awards. Both clerks use the same names. A different name changes which work the total describes.

**The technical way**

GPIS D-81 says “Best Six = ALL core subjects + the best 2 electives.” Both sums use one selected set. Sort electives by final score and break a tie by earlier display order. The grade thresholds come from GPIS D-80.

**See it**

Finals 72, 68, 75, 70, 80 and 61 make raw 426 and aggregate 14. Scores 80 and 79.99 get grades 1 and 2. A submitted zero gets grade 9.

**Learn more (free)**

- [Filter a collection by one rule](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter) (read · 959 words · about 5 min)

## 3. Report incompleteness

**In simple words**

A teacher has marks for most exhibition tables. A judge is still checking one optional entry. That entry could change which optional projects win. The board shows the marks it has and waits for the final total.

**The technical way**

The course exercise requires a final for every offering. GPIS D-81 and D-89 allow an incomplete slip to have totals when all cores and two electives have results. GPIS D-218 supplies the submitted state. Represent a missing final as null.

**See it**

A third elective has no submitted score. The course function returns unavailable sums. The GPIS slip can count the other two electives if both have results and every core has a result (D-81).

**Learn more (free)**

- [Narrow missing results with explicit comparisons](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#equality-narrowing) (read · 306 words · about 2 min)

## 4. Planning a project

**In simple words**

A class writes its judging rules before placing the entries on tables. It decides who records ties. It tests what happens if a mark is missing. Then it records why those rules make the results repeatable.

**The technical way**

Commit the milestone requirements, specification and decisions before touching the two implementation files. Write an edge case for a missing elective that could have changed the selection. Define the unavailable result before implementing the function.

**See it**

The fifth core must count in a complete case. Changing an unselected elective to draft makes the result incomplete. These are separate tests in the plan.

**Learn more (free)**

- [Record a decision before implementation](https://learn.microsoft.com/en-us/azure/well-architected/architect-role/architecture-decision-record) (read · 602 words · about 4 min)

Offerings → complete? → selected IDs → raw and grade sums.
