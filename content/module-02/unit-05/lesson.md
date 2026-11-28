# Reading and repairing code

## 1. Reading order

**In simple words**

Before repairing a neighbour’s bicycle, ask what the rider expects each lever to do. Then follow the cable from that lever to the brake. Starting with loose screws could take you to the wrong wheel.

**The technical way**

Read in this order:

1. **The tests.** They say what the code promises. A test name is a sentence about the rule.
2. **The exports.** What can other files use?
3. **One function at a time.** Write one sentence for each: "`nextAdmissionNumber` takes the
   numbers that exist and a year, and returns the next number."

Code in a style you would not write is not wrong. A `reduce`, a regular expression or an
object lookup may be correct. Understand it before you judge it.

**See it**

```bash
git ls-files tests src
```

**Learn more (free)**

[Find named exports](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules#named_exports) (read · 123 words · about 1 min)

## 2. From report to test

**In simple words**

A pupil says a ruler gives the wrong length. Ask which object was measured, what the ruler showed and what it should have shown. Measure that same object again before changing the ruler.

**The technical way**

A report says: "For input X I expected Y and got Z." Turn it into a test with exactly that:

```ts
test("numbers from another year are not counted (D-48)", () => {
  assert.equal(nextAdmissionNumber(["ADM/GPIS/2026/150"], 2027), "ADM/GPIS/2027/001");
});
```

Run it. It must **fail**, and fail **for the right reason**: the wrong answer, not "Cannot
find module" or a typo. Read the failure message every time.

The expected answer comes from the **rule** (the D-number), not from what the code does today.

**See it**

```js
assert.equal(nextAdmissionNumber(["ADM/GPIS/2026/150"],2027),"ADM/GPIS/2027/001");
```

**Learn more (free)**

[Compare expected and observed values](https://nodejs.org/api/assert.html#assertstrictequalactual-expected-message) (read · 429 words · about 3 min)

## 3. Finding the cause

**In simple words**

One light in a long row has gone dark. Check a switch halfway along the row. Each observation helps you narrow the part you need to inspect next.

**The technical way**

Experiments, not guesses:

- **Shrink the input.** One item, not a hundred. Which smallest input still fails?
- **Print one value.** `console.log(JSON.stringify(words))` shows hidden spaces and empty
  strings. Remove the line afterwards.
- **Halve the path.** Is the value right halfway through? Then the bug is in the second half.

Write down what each experiment showed. That is your evidence.

**See it**

```js
console.log(JSON.stringify(" Ada  Mensah ".split(" ")));
```

**Learn more (free)**

[Narrowing a regression with a small experiment](https://git-scm.com/docs/git-bisect#_basic_bisect_commands_start_bad_good) (read · 228 words · about 2 min)

## 4. The smallest fix

**In simple words**

A shirt has one loose button. Sew that button back on and keep the other seams in place. The owner can see exactly what changed.

**The technical way**

Change the line that is wrong. Do **not** rename, reformat or "improve" the lines around it,
even when they are ugly. A fix of one line can be reviewed in a minute; a fix inside a
rewrite cannot be reviewed at all, and brings new bugs.

**See it**

```bash
git diff --stat -- src
```

**Learn more (free)**

[Reading the size of a change](https://git-scm.com/docs/git-diff#_examples) (read · 287 words · about 2 min)

## 5. Proving it

**In simple words**

A mended latch needs two checks. Try the door that used to stick and the other door that still worked. A repair must let both open normally.

**The technical way**

- The new test passes.
- **Every** old test passes.
- `git diff --stat` is small: it shows how many lines changed in each file.

**See it**

```bash
npm test
```

**Learn more (free)**

[Running tests from the command line](https://nodejs.org/api/test.html#running-tests-from-the-command-line) (read · 822 words · about 5 min)

## 6. The shape of the commits

**In simple words**

In a repair notebook, one entry describes the fault and how to show it. The next entry describes the change that fixed it. Another caretaker can follow both steps later.

**The technical way**

One bug, two commits:

```text
Test: numbers from another year are not counted (D-48)     ← the failing test
Fix: count only admission numbers of the same year          ← the change
```

Anyone reading the history sees the proof, then the cure. `git add -p` lets you put part of
your work in one commit and the rest in the next.

**See it**

```bash
git log -2 --format="%s"
```

**Learn more (free)**

[Staging one part of a change](https://git-scm.com/docs/git-add#_interactive_mode) (read · 695 words · about 4 min)

## 7. In GPIS

**In simple words**

A teacher asks a pupil to show the arithmetic behind an answer. If the answer changes, the written working shows why. A developer keeps evidence for the same reason.

**The technical way**

GPIS AGENTS.md, “Engineering discipline” and “Working style”, gives these instructions:

- "Never change working code merely to make an error message disappear."
- "Stay inside the task. Do not reformat, rename, refactor or 'tidy' code that your task did
  not require. If you notice something wrong nearby, say so and leave it."
- **OBSERVE → ISOLATE → TEST → PROVE → DOCUMENT → MOVE ON.**

**See it**

```text
Observe: extra blank in surname. Test: repeat with a single space and with two.
```

**Learn more (free)**

[Recording the reason for a change](https://git-scm.com/docs/git-commit#_discussion) (read · 539 words · about 3 min)
