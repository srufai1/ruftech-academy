# Values, functions and tests

## 1. Running JavaScript

**In simple words**

A music player can play a tune without opening a web page. It needs the notes and a way to play them. A laptop can follow a set of written instructions in the same way.

**The technical way**

`node file.mjs` runs a file. `node` alone opens the **REPL**: you type a line, it answers.
`.exit` leaves. `console.log(x)` prints a value — use it to look, never inside a rule
function. A rule function returns its answer; it does not print.

**See it**

```bash
node -e "console.log(3 + 4)"
```

**Learn more (free)**

[Running JavaScript from the terminal](https://nodejs.org/en/learn/command-line/run-nodejs-scripts-from-the-command-line#pass-string-as-argument-to-node-instead-of-file-path) (read · 75 words · about 1 min)

## 2. Values

**In simple words**

A box can hold a number card, a name tag or a yes-or-no slip. They look different because they answer different questions. A tag printed with “12” is still a tag until someone reads it as a number.

**The technical way**

| Kind | Examples | `typeof` gives |
| :--- | :--- | :--- |
| number | `80`, `79.5`, `-1` | `"number"` |
| string (text) | `"80"`, `"High"` | `"string"` |
| boolean | `true`, `false` | `"boolean"` |
| nothing yet | `undefined` | `"undefined"` |
| nothing, on purpose | `null` | `"object"` (an old mistake in the language) |

`NaN` means "not a number", but `typeof NaN` is `"number"`. `0 / 0` and `Number("abc")` give
`NaN`. `Number.isFinite(x)` is true only for a real, finite number: false for `NaN`,
`Infinity` and any string.

**See it**

```js
console.log(typeof 12, typeof "12");
```

**Learn more (free)**

[JavaScript primitive values](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Data_structures#primitive_values) (read · 1397 words · about 7 min)

## 3. Names

**In simple words**

Put a label on the lunch box you plan to use each day. You can now ask for it by name. For a changing head count, use a tally you can update.

**The technical way**

`const total = 80;` gives a name to a value. Use `const` first. Use `let` only when the value
must change. Never `var`.

**See it**

```js
const limit = 100;
let count = 0;
count += 1;
```

**Learn more (free)**

[Declaring a constant](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/const#basic_const_usage) (read · 102 words · about 1 min)

## 4. Comparing

**In simple words**

A librarian compares two cards before joining their records. A shelf label showing “2” and two books on the table are different things. Ask whether both the value and its kind match.

**The technical way**

- `===` is "same kind and same value". `==` converts first, and surprises you. Use `===`.
- `<`, `<=`, `>`, `>=` compare numbers.
- `&&` is "and", `||` is "or", `!` is "not".

The trap: `"80" >= 80` is `true`, because `>=` turns the text into a number. But
`"80" === 80` is `false`. A score that arrives as text can pass one check and fail another.

**See it**

```js
console.log(12 === "12");
```

**Learn more (free)**

[Comparing different types](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Strict_equality#comparing_operands_of_different_types) (read · 20 words · about 1 min)

## 5. Functions

**In simple words**

Think of a stamp that prints a date on each slip you give it. You can use it many times without writing the instructions again. The stamp does the same job for every slip.

**The technical way**

```js
function remarkFor(total) {
  if (total >= 80) return "Highest";
  return "Lower";
}
```

A function has **parameters** (`total`) and **returns** a value. `return` ends it at once — an
**early return**. One function, one job.

**See it**

```js
function double(n) { return 2 * n; }
console.log(double(4));
```

**Learn more (free)**

[Declaring a function](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Functions#function_declarations) (read · 301 words · about 2 min)

## 6. Choosing

**In simple words**

At a fork in a footpath, read the sign before choosing left or right. A second fork only matters after the first choice. The order of your choices changes where you end up.

**The technical way**

GPIS uses nine grading bands from Creche through JHS 2 (GPIS decision D-01). GPIS keeps a numbered rule book so you can look up each school decision. Check from the **top** band down, with `>=`:

```text
 0         40   45   50   55   60   65   70        80              100
 ├─Lowest──┼─Lr─┼─L──┼─LA─┼─Av─┼─HA─┼─H──┼─Higher──┼────Highest─────┤
           ↑ each band starts AT its lower number: 40 is Lower, 39.9 is Lowest
```

Checked from the top, the first `>=` that is true gives the band. Checked from the bottom,
`total >= 0` is true for everything, so every remark would be "Lowest".

A second way: put the bands in an **array** of objects and loop over it. The words are typed
once, in the table.

```js
const BANDS = [{ low: 80, label: "Highest" }, { low: 70, label: "Higher" } /* … */];
for (const band of BANDS) {
  if (total >= band.low) return band.label;
}
```

**See it**

```js
const message = 3 >= 2 ? "enough" : "short";
```

**Learn more (free)**

[Choosing with else if](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/if...else#using_else_if) (read · 39 words · about 1 min)

## 7. Modules

**In simple words**

The school keeps a single copy of a song sheet in the music room. Many classes can borrow it. When a verse changes, they all use the updated sheet.

**The technical way**

```js
// src/lib/grading.mjs
export function remarkFor(total) { … }
```

```js
// tests/grading.test.mjs
import { remarkFor } from "../src/lib/grading.mjs";
```

The import path starts with `./` or `../` and names the file with its ending.

**See it**

```js
export function square(n) { return n * n; }
```

**Learn more (free)**

[Sharing a named export](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules#named_exports) (read · 123 words · about 1 min)

## 8. Tests

**In simple words**

A tailor keeps a sample buttonhole beside the sewing machine. After changing the stitch, the tailor tries the same button again. The sample makes a mistake easy to repeat and check.

**The technical way**

Node has a test runner. A test is a sentence about the rule, and a check:

```js
import { test } from "node:test";
import assert from "node:assert/strict";

test("80 is Highest", () => {
  assert.equal(remarkFor(80), "Highest");
});
```

`"test": "node --test"` in `package.json` makes `npm test` run every `*.test.mjs` file.

Write the test **first**. Run it and watch it fail. Then write the code that makes it pass.
A test you never saw fail may be testing nothing.

**See it**

```js
import assert from "node:assert/strict";
assert.equal(2 + 3, 5);
```

**Learn more (free)**

[The Node.js test runner](https://nodejs.org/api/test.html#test-runner) (read · 23476 words · about 118 min)

## 9. Boundaries

**In simple words**

Think of crossing a line painted on the playground. One shoe just short of the line and one just over it should count differently. Try both positions before trusting the rule.

**The technical way**

A band has two edges. Most mistakes happen exactly at an edge. Test both sides of every
edge: 79 and 80; 69 and 70; 64 and 65; and so on. A "typical value" in the middle of a band
proves almost nothing.

**See it**

```js
console.log(79.99 >= 80, 80 >= 80);
```

**Learn more (free)**

[Comparing two numbers at a boundary](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Greater_than_or_equal#number_to_number_comparison) (read · 14 words · about 1 min)

## 10. Refusing

**In simple words**

A bus ticket machine expects a coin. A paper clip should come back out with a clear signal. Taking it as a coin would give the wrong answer quietly.

**The technical way**

When the input is wrong, **throw** an error:

```js
if (typeof total !== "number") throw new TypeError("total must be a number");
if (!Number.isFinite(total) || total < 0 || total > 100) throw new RangeError("total must be 0 to 100");
```

`TypeError` for the wrong kind of value; `RangeError` for a number outside the range. Test it:
`assert.throws(() => remarkFor(101), RangeError)`.

Why throw? A wrong remark on a report card looks normal, and nobody notices. An error is
noticed at once.

**See it**

```js
if (!Number.isFinite(Infinity)) console.log("invalid total");
```

**Learn more (free)**

[Throwing an error](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/throw#throwing_a_user-defined_error) (read · 74 words · about 1 min)

## 11. In GPIS

**In simple words**

Imagine keeping two separate copies of the same class notice on two doors. After one is changed, pupils may read different instructions. Print both from the same current notice instead.

**The technical way**

For Creche through JHS 2, one shared function calculates the remark from the score. Every screen uses it (GPIS decision D-01). Because the remark is worked out when needed, a
change of scale can never leave old, wrong words in the database.

**See it**

```text
One recorded total of 52 → Low Average everywhere (GPIS decision D-01).
```

**Learn more (free)**

[Deriving values instead of storing duplicates](https://react.dev/learn/choosing-the-state-structure#avoid-redundant-state) (read · 507 words · about 3 min)
