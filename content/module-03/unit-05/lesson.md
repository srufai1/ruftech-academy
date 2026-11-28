# Lesson — A mark you can trust after reloading

## 1. Let the browser react

**In simple words**

A printed menu can tell you the prices. Pressing it cannot add a dish to your order. An order pad beside the menu lets the waiter record each change.

**The technical way**

A **Client Component** handles browser events, state and storage. Place "use client" above its imports. Its imported client modules join the browser bundle. Keep server-only data access outside it.

**See it**

The heading “Mathematics” can arrive as HTML. A mark box that says “Max 15” as a teacher types needs a change handler.

**Learn more (free)**

- [Client entry points](https://nextjs.org/docs/app/api-reference/directives/use-client) (read · 517 words · about 3 min)

## 2. Pass only the roster

**In simple words**

A coach hands the referee a team sheet. The referee needs player names and numbers for this match. The club’s filing cabinet stays in the office.

**The technical way**

The Server Component resolves the class, subject, part and roster from the address. Pass plain values such as IDs and names into the client sheet. An unknown part should return 404.

**See it**

A page can render `<EntrySheet roster={[{id: 1, name: "G. Asante"}]} part="group" />`. The component receives only the rows it needs.

**Learn more (free)**

- [Pass data to Client Components](https://react.dev/reference/rsc/use-client) (read · 2087 words · about 11 min)

## 3. Remember a change

**In simple words**

Imagine turning the counters on a scoreboard. Each counter keeps its place when you step away. A printed total beside it would go stale unless someone updated both.

**The technical way**

React state stores a value across renders of the mounted component. useState returns the current value and its setter. Derive totals and error counts from the current entries.

**See it**

`const [text, setText] = useState("");` keeps the text. Compute the error from text on each render so clearing a field also clears its error.

**Learn more (free)**

- [Store component state with useState](https://react.dev/reference/react/useState) (read · 3411 words · about 18 min)

## 4. Keep the typed text

**In simple words**

A cashier writes a price one character at a time. Halfway through writing 12.50, the paper shows 12. Erasing the dot as soon as it appears makes the amount hard to finish.

**The technical way**

A **controlled input** receives its value from state and writes changes through onChange. Keep the raw string while editing. Parse a separate value for validation and the draft.

**See it**

Number("12.") gives 12. A text input can keep "12." until another digit arrives. Clearing the field produces an empty string.

**Learn more (free)**

- [Control a text input](https://react.dev/reference/react-dom/components/input) (read · 2784 words · about 14 min)

## 5. Attach the error to the field

**In simple words**

A teacher puts a correction beside the exact line of an exercise. The learner can see which line needs attention. A single red circle on the front cover cannot tell them enough.

**The technical way**

Keep the invalid text visible. Attach aria-invalid to the refused input. Connect aria-describedby to a nearby message so assistive technology can announce the reason.

**See it**

For 16 on a 15-mark part, show “Max 15”. Text such as abc gets “Numbers only”. A third fractional digit gets “2 decimals max”.

**Learn more (free)**

- [Identify invalid fields](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-invalid) (read · 871 words · about 5 min)

## 6. Restore a local draft

**In simple words**

Put each class register in its own labelled drawer. Reopening the maths drawer should bring back maths marks. A formula scribbled on a loose scrap should never replace the signed mark.

**The technical way**

localStorage keeps strings for an origin in that browser. Serialize accepted marks as JSON under a class-and-subject key. Read and validate stored data after mounting. The server cannot read a browser’s storage.

**See it**

A first render can show blank boxes on both server and browser. An effect then restores 12. Reading storage during the first browser render can cause a **hydration mismatch**.

**Learn more (free)**

- [Persist a local draft](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) (read · 540 words · about 3 min)

## 7. Earn the saved tick

**In simple words**

Picture a clerk stamping a receipt after putting it in the drawer. Seeing the stamp tells you the filing happened. Stamping a rejected slip would give false reassurance.

**The technical way**

GPIS D-257 specifies “✓ Saved” after a successful write. The status never says “Saving…”. This exercise persists a browser draft. A failed write cannot earn the tick.

**See it**

After a valid 12, the draft contains the number 12. Typing 150 leaves the stored 12 alone. Keep the new raw text visible with its error.

**Learn more (free)**

- [Announce a status update](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Roles/status_role) (read · 356 words · about 2 min)

## 8. Choose the bottom action

**In simple words**

In a queue, a missing signature has to be fixed before the form goes upstairs. Once every signature is there, the clerk sends it on. The final desk can submit it.

**The technical way**

D-257 gives the bottom action an order of priority. This local practice screen implements fix, next part and submit. A pure function chooses from its inputs without touching a browser.

**See it**

Two invalid marks on Individual Test give “2 marks to fix ↑”. With none, show “Next: Group Work ›”. On Exam show “Submit Mathematics”.

**Learn more (free)**

- [Choose output from state](https://react.dev/learn/conditional-rendering) (read · 1619 words · about 9 min)

## 9. Warn only about unsaved work

**In simple words**

A librarian reminds you about the page you have not marked. If every page already has a bookmark, the reminder wastes your time. Soon you might ignore the reminder that matters.

**The technical way**

Attach a beforeunload handler while invalid unsaved entries exist. Remove it when all edits are safe. Browsers control the wording and may require a user interaction.

**See it**

Type 16, then try reloading. Cancel the navigation and type 12. Reloading now should restore the saved value without asking.

**Learn more (free)**

- [Warn before leaving a document](https://developer.mozilla.org/en-US/docs/Web/API/Window/beforeunload_event) (read · 793 words · about 4 min)

## 10. Move between pupils on a phone

**In simple words**

A teacher runs a finger down a register to keep their place. A small box can send that finger to the wrong row. A predictable next row speeds up a long list.

**The technical way**

Use inputMode="decimal" as a keyboard hint. The validator still decides which text is valid. Make each target at least 44px high. Enter moves focus to the next pupil.

**See it**

In a 360px viewport, type a mark for Godfred and press Enter. Focus should move to Adwoa’s box. Check that the bottom action stays reachable.

**Learn more (free)**

- [Choose the phone keyboard with inputmode](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/inputmode) (read · 394 words · about 2 min)

## 11. Keep blank, zero and absence distinct

**In simple words**

A blank square in a register leaves a question unanswered. A written zero answers the question. A teacher can also record that the pupil was absent.

**The technical way**

GPIS D-162 distinguishes zero, blank and ABS. D-257 shows Class test auto as locked because Monthly tests supply that value. Before submit, show blank counts and explain how blanks are treated.

**See it**

Store 0 as a number, ABS as a string and a cleared mark as null. Show “Blank marks stay blank. They are not counted as 0.”

**Learn more (free)**

- [Distinguish null from zero](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing) (read · 779 words · about 4 min)

**Screen at 360px**

```text
Mathematics                      ✓ Saved
Basic 3 · Draft
Ind Test 15   Group Work 15   Project Work 15
Exam 100      Class test auto
Godfred Kofi Asante           [ 12 ]
Adwoa Baah                    [    ]
             Next: Group Work ›
```

**Planning practice**

Put the user’s need in requirements.md, the test case in spec.md and the storage choice in decisions.md. For example, start with 12, type 16, then reload. Predict which value will return before writing the form.

**Words to remember**

[Controlled input](/glossary#controlled-input) · [Hydration mismatch](/glossary#hydration-mismatch)
