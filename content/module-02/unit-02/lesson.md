# Arrays, objects and sorting

## 1. Arrays

**In simple words**

A row of lockers has a fixed order. You can point to the first locker or the third. Swapping their contents changes which item you find in each place.

**The technical way**

An [array](/glossary#array) is a list: `const totals = [90, 90, 80];`

- The first item is `totals[0]`; the index starts at 0. `totals.length` is 3.
- `totals.push(70)` adds at the end. `totals.at(-1)` reads the last item.
- `totals[10]` past the end gives `undefined`, not an error. Watch for it.

**See it**

```js
const rows = ["Ama", "Yaw"]; console.log(rows[0]);
```

**Learn more (free)**

[Reading an array by index](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array#access_an_array_item_by_its_index) (read · 96 words · about 1 min)

## 2. Objects

**In simple words**

An index card has a box for a name and a box for a phone number. Read the label before copying a value. The labels still tell you what each value means if someone rearranges the boxes.

**The technical way**

An [object](/glossary#object) groups named values: `const pupil = { id: "s1", total: 150 };`

- `pupil.total` reads a property.
- **Destructuring** takes properties out: `const { id, total } = pupil;`
- **Spread** copies: `const copy = { ...pupil, total: 151 };` — a new object; `pupil` is
  unchanged.

A class is an array of objects: `[{ id: "s1", total: 150 }, { id: "s2", total: 130 }]`.

**See it**

```js
const row = { name: "Ama", marks: 80 }; console.log(row.marks);
```

**Learn more (free)**

[Reading object properties](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Working_with_objects#accessing_properties) (read · 475 words · about 3 min)

## 3. References

**In simple words**

Two pupils may point at the same classroom chart. If one changes the chart, both see the change. A separate photocopy lets one pupil rearrange the rows for practice.

**The technical way**

```js
const a = [3, 1];
const b = a;      // not a copy: two names for ONE array
b.sort();
a[0];             // 1 — a changed too
```

`const` stops you giving `a` a new value. It does not stop the array from changing. To change
something safely, copy it first: `[...a]`, or use `a.toSorted(…)`, which returns a sorted
copy.

**See it**

```js
const original = [2, 1]; const copy = [...original]; copy.reverse();
```

**Learn more (free)**

[How far a shallow copy goes](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax#copying_an_array) (read · 131 words · about 1 min)

## 4. Loops

**In simple words**

A clerk walks along a shelf and counts every blue folder. Each folder gets one visit. The clerk stops after the last folder.

**The technical way**

| Tool | Gives | Example |
| :--- | :--- | :--- |
| `for (const x of list)` | Whatever you do in the loop | Add up, stop early |
| `list.map(f)` | A new array, same length | Students → their totals |
| `list.filter(f)` | A new array, fewer items | Only active students |
| `list.reduce(f, start)` | One value | The sum of all totals |

Choose the one that says what you mean. A `for…of` loop is always fine.

**See it**

```js
for (const mark of [70, 80]) console.log(mark);
```

**Learn more (free)**

[Visiting each array item](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/for...of#iterating_over_an_array) (read · 21 words · about 1 min)

## 5. Sorting

**In simple words**

Ordering house numbers as printed words can put 100 before 9. Ordering the numbers by size gives a different street list. Decide which order you need before arranging them.

**The technical way**

`list.sort(compare)` sorts **in place**: it changes `list`. The compare function gets two
items and returns a negative number (a first), positive (b first) or 0 (keep their order):

```js
students.toSorted((a, b) => b.total - a.total); // biggest total first, a new array
```

Without a compare function, `sort()` compares **as text**: `[10, 9, 100].sort()` gives
`[10, 100, 9]`. Always pass one for numbers.

Sorting is **stable**: two equal items keep the order they had.

**See it**

```js
console.log([10, 9, 100].toSorted((a, b) => a - b));
```

**Learn more (free)**

[Sorting records using a comparison](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort#sorting_array_of_objects) (read · 98 words · about 1 min)

## 6. Ranking

**In simple words**

Two runners cross the line together before a third runner. Call both winners first. The last runner still has two people ahead and takes third.

**The technical way**

Ties share a position (GPIS decision D-02). standard competition ranking. **My position = 1 + the number of pupils with a strictly
higher total.** Pupils with equal totals share a position, and the next position jumps.

```text
 total   sorted   competition (D-02)   dense (not GPIS)
  91       91          1                   1
  91       91          1                   1
  91       91          1                   1
  77       77          4   ← three are ahead  2
  64       64          5                   3
  64       64          5                   3
```

**See it**

```text
90, 90, 80 → 1st, 1st, 3rd (GPIS decision D-02)
```

**Learn more (free)**

[Why tied ranks leave a gap](https://learn.microsoft.com/en-us/sql/t-sql/functions/rank-transact-sql?view=sql-server-ver17#remarks) (read · 105 words · about 1 min)

## 7. Dense ranking, and why not

**In simple words**

A paint box has three red pencils and one blue pencil. Counting colours gives blue the second colour label. Counting individual pencils puts blue after three reds. The two counts answer different questions.

**The technical way**

Dense ranking gives 1, 1, 1, 2, 3, 3. It hides how many pupils are ahead: "2nd" would mean
three pupils beat you. D-02 says it is wrong for GPIS.

**See it**

```text
Distinct totals: 90, 80. Dense labels: 1, 1, 2.
```

**Learn more (free)**

[Why dense ranks leave no gap](https://learn.microsoft.com/en-us/sql/t-sql/functions/dense-rank-transact-sql?view=sql-server-ver17#remarks) (read · 149 words · about 1 min)

## 8. Keeping the order

**In simple words**

A teacher gathers exercise books in seating order. She works out the scores on a separate sheet. Handing the books back in their original order keeps each score with the right pupil.

**The technical way**

A function that ranks must return the positions **in the order it was given**, so the caller
can match row 3 to pupil 3. Two ways: count higher totals for each pupil in place, or rank a
sorted **copy** and write each position back by its original index. Never sort the caller's
array.

**See it**

```js
console.log([3, 1].map(n => n * 2));
```

**Learn more (free)**

[Transforming rows with map](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map#using_map_to_reformat_objects_in_an_array) (read · 73 words · about 1 min)

## 9. Decimals

**In simple words**

A ruler divided into thirds cannot mark every quarter exactly. A tiny gap can appear even when the arithmetic on paper looks tidy. Agree where to round before comparing totals.

**The technical way**

`0.1 + 0.2` is `0.30000000000000004`. Computers store most decimals almost, not exactly.
Round a total to two places: `Math.round(x * 100) / 100`. Two totals that should be equal are
then equal, and tie as they should.

**See it**

```js
console.log(Math.round((0.1 + 0.2) * 100) / 100);
```

**Learn more (free)**

[Precision and equality](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/EPSILON#testing_equality) (read · 449 words · about 3 min)

## 10. Missing values

**In simple words**

A register can hold a written zero or an empty box. A written zero says a count was made. The empty box says the clerk still lacks a value.

**The technical way**

A pupil who missed a subject has `null` for it. GPIS decision D-10: the missing subject adds **nothing**,
and the pupil still gets a position. `null` is not 0 — 0 means "scored nothing" — and it does
not remove the pupil.

**See it**

```js
console.log([70, null].filter(mark => mark !== null));
```

**Learn more (free)**

[Giving a missing value a default](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing#assigning_a_default_value_to_a_variable) (read · 185 words · about 1 min)

## 11. In GPIS

**In simple words**

A race official checks the list of entrants before handing out places. Someone who left before the race must not move a runner down a place. Decide who belongs in this race before comparing times.

**The technical way**

Rank within one class (GPIS decision D-03). ranking is on total score, inside **one** class, never across classes. Only active pupils enter the ranking pool (GPIS decision D-04). only
pupils with an open membership **and** `status = 'active'` are ranked. A withdrawn pupil
must not move anyone's position. The position word ("1st", "22nd") is made in one place.

**See it**

```text
Active: 70, 60. Withdrawn: 90. Active positions: 1, 2 (GPIS decision D-04).
```

**Learn more (free)**

[Filtering records in an array](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter#filtering_invalid_objects_from_an_array_of_objects) (read · 98 words · about 1 min)
