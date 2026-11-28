# TypeScript and input you cannot trust

## 1. Why types

**In simple words**

A lunch order asks for a number of meals. A name in that box would confuse the cook. Spotting the mismatch before the order leaves the office saves a second trip.

**The technical way**

A test checks the cases you thought of. A [type](/glossary#type) checks every call, everywhere, before the
code runs. TypeScript is JavaScript with types written in. The type checker (`tsc`) reads
them; Node removes them and runs the rest.

**See it**

```ts
const count: number = 3;
```

**Learn more (free)**

[Checking types before execution](https://www.typescriptlang.org/docs/handbook/2/basic-types.html#static-type-checking) (read · 255 words · about 2 min)

## 2. Setting up

**In simple words**

A referee writes the match rules down before kick-off. Every team then plays under the same rules. Keeping them on one sheet stops the rules changing from one classroom to the next.

**The technical way**

```bash
npm install --save-dev typescript @types/node
```

`tsconfig.json` tells `tsc` how strict to be. This course uses `strict`,
`noUncheckedIndexedAccess`, `noEmit`, `module` and `moduleResolution` `nodenext`, `target`
`es2023`, `allowImportingTsExtensions`, `erasableSyntaxOnly`, `types: ["node"]`, and
`include: ["src", "tests"]`. Add `"typecheck": "tsc --noEmit"` to `package.json`.

Node 22.18 and later runs `.ts` files directly. So: imports name the file with `.ts`, and you
use only types that can be erased — no `enum`, no `namespace`.

**See it**

```bash
npx tsc --noEmit
```

**Learn more (free)**

[How TypeScript locates a configuration](https://www.typescriptlang.org/docs/handbook/tsconfig-json.html#using-tsconfigjson-or-jsconfigjson) (read · 89 words · about 1 min)

## 3. Basic types

**In simple words**

A register has boxes for a name, an age and a tick. Each box tells you what kind of answer belongs there. It is easier to catch a slip when each box has a clear label.

**The technical way**

```ts
function remarkFor(total: number): string { … }
const totals: number[] = [90, 80];
type Pupil = { id: string; middleName?: string };   // ? means "may be missing"
```

`type` gives a name to a shape. `readonly number[]` is an array you promise not to change.

**See it**

```ts
const label: string = "Class A";
```

**Learn more (free)**

[String, number and boolean types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#the-primitives-string-number-and-boolean) (read · 130 words · about 1 min)

## 4. Unions and literals

**In simple words**

A library ticket may say “adult” or “child”. Those two allowed words tell the desk which service to offer. A third word needs attention before the ticket can be used.

**The technical way**

A [union](/glossary#union) is "one of these": `type RawMark = number | "ABS" | null;`. `"ABS"` here is a
**literal** type: exactly that text.

To use a union, **narrow** it with a check. Inside the check, TypeScript knows which one you
have:

```ts
if (mark === null) return "blank";
if (mark === "ABS") return "absent";
return mark.toFixed(2);   // here mark can only be a number
```

**See it**

```ts
type Reply = "yes" | "no";
```

**Learn more (free)**

[Literal types](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html#literal-types) (read · 703 words · about 4 min)

## 5. `unknown` at the edge

**In simple words**

Imagine opening a parcel with no label. First look inside to find out what it holds. You would handle a book and a glass bottle differently.

**The technical way**

A value from a form, a file or a request could be anything. Give it the type `unknown`.
TypeScript will not let you use it until you check what it is. **Never use `any`**: it
switches checking off, and the mistake runs anyway. `x as number` is the same lie in another
form.

**See it**

```ts
function isText(x: unknown) { return typeof x === "string"; }
```

**Learn more (free)**

[Checking an unknown value](https://www.typescriptlang.org/docs/handbook/2/functions.html#unknown) (read · 113 words · about 1 min)

## 6. Results, not exceptions

**In simple words**

A repair desk returns one of two slips. One says the job is finished and names the repaired item. The other explains why the desk could not accept it.

**The technical way**

A teacher typing `16` in a box out of 15 is not a crash. It is an answer to give back. Return
a **result**:

```ts
type MarkResult = { ok: true; value: RawMark } | { ok: false; error: string };
```

This is a **discriminated union**: `ok` tells which shape you have. TypeScript will not let
the caller read `value` before checking `ok`.

**See it**

```ts
type Result = { ok: true; value: number } | { ok: false; error: string };
```

**Learn more (free)**

[Distinguishing results using a tag](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#discriminated-unions) (read · 998 words · about 5 min)

## 7. Parsing a mark

**In simple words**

A clerk checks every character of a ticket number. A ticket ending in a stray letter cannot pass just because the first three characters look right. Check the whole entry before using it.

**The technical way**

```text
text from the box ──▶ parseMark ──▶ number │ "ABS" │ null │ error
                                     └──────────┬──────────┘
                                          calculateTotal ──▶ total, or null
```

In order: trim the spaces; blank gives `null`; `ABS` in any case gives `"ABS"`; then the
**whole** text must match a strict pattern — digits, and at most two decimals:
`/^\d+(\.\d{1,2})?$/`. That refuses `"1e2"`, `"0x10"`, `" -1"`, `"12."` and `"12abc"`, which
`Number` or `parseFloat` would accept. Last, the range: 0 to the maximum.

**See it**

```js
console.log(/^\d+$/.test("17O"));
```

**Learn more (free)**

[Matching an entire input](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Input_boundary_assertion#matching_entire_input) (read · 155 words · about 1 min)

## 8. Zero, blank, ABS

**In simple words**

At sports day, a scorekeeper can write zero, leave a space or mark someone absent. These tell three different stories. Turning them all into zero would give families the wrong account.

**The technical way**

Three different facts:

| Value | Means | Prints |
| :--- | :--- | :--- |
| `0` | The pupil scored nothing | 0 |
| `null` | Nothing was entered | blank |
| `"ABS"` | The pupil was absent | ABS |

None may turn into another (D-162, D-10). The traps: `Number("")` is 0, and `x || null`
turns a real 0 into `null`.

**See it**

```js
console.log(0 ?? "blank", null ?? "blank");
```

**Learn more (free)**

[Default only a missing value](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing#assigning_a_default_value_to_a_variable) (read · 185 words · about 1 min)

## 9. The total

**In simple words**

Imagine measuring two jugs with different scales. Read each against its own full mark before combining the amounts. Adding the two printed numbers directly would tell the wrong story.

**The technical way**

The raw assessment rule for Creche to JHS 2 (GPIS decision D-162) uses four parts out of 15 (Individual Test, Class Test, Group Work,
Project Work) give CA raw out of 60, scaled to 50. The exam is scaled to 50. Final = CA
scaled + exam scaled, out of 100. Round each number to two decimals.

A total exists **only** when all five parts are numbers. One blank or one `ABS`: no total.

**See it**

```text
49.5 ÷ 60 × 50 = 41.25 (raw assessment, GPIS decision D-162).
```

**Learn more (free)**

[Rounding a computed number](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/round#using_round) (read · 44 words · about 1 min)

## 10. Maxima are data

**In simple words**

Two question papers can have different numbers of available points. Keep the maximum beside the earned mark. Later a reader can still tell what that mark meant.

**The technical way**

The exam maximum arrives as an argument, because GPIS stores the maximum on each record
(D-27). JHS Integrated Science has a 140-mark exam (GPIS decision D-171) — the same function, another
number. 112 out of 140 scales to 40.

**See it**

```text
112 ÷ 140 × 50 = 40 (Integrated Science, GPIS decision D-171).
```

**Learn more (free)**

[Setting numeric limits](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/number#specifying_minimum_and_maximum_values) (read · 95 words · about 1 min)

## 11. In GPIS

**In simple words**

A school checks a delivery note when it is filled in, again when it arrives, and once more before filing it. One missing check should not allow an impossible entry into the permanent register. Each check serves a different reader.

**The technical way**

`raw-marks.ts` has the same rules. GPIS AGENTS.md, security rule 6, requires three checks: in the browser, in the
Server Action, and by CHECK constraints in the database. The first two can be skipped by a
clever user; the database cannot.

**See it**

```text
Browser reports an error → server checks again → database enforces its constraint.
```

**Learn more (free)**

[Why browser validation needs a server check](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/number#validation) (read · 468 words · about 3 min)
