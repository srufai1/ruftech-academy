# Lesson — A document that fits the paper

## 1. Try paper as a second view

**In simple words**

A timetable pinned to a wall needs different spacing from one folded in a pocket. Both contain the same journeys. Unfolding the paper lets you read without scrolling.

**The technical way**

CSS print media rules apply when the browser prepares paper or a PDF. Preview the same HTML in screen and print media. Tailwind’s print: variant targets that media.

**See it**

Open print preview on a class list. The list should keep its names and its heading when the screen navigation disappears.

**Learn more (free)**

- [Styles for printed pages](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Printing) (read · 508 words · about 3 min)

## 2. Set the page box once

**In simple words**

Place a sheet of paper inside a picture frame. The frame covers a strip along every side. A wider frame leaves less room for the picture.

**The technical way**

The **page box** defines the printed sheet. Set size and margins with @page in the global stylesheet. D-07 specifies A4 portrait for school documents.

**See it**

`@page { size: A4 portrait; margin: 15mm; }` leaves 15 millimetres between the content area and each paper edge.

**Learn more (free)**

- [Set paper size and margins with @page](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@page) (read · 999 words · about 5 min)

## 3. Remove the controls from paper

**In simple words**

A shop receipt tells you what you bought. It does not need the checkout till’s keypad printed underneath. The keys have finished their job once the receipt is ready.

**The technical way**

Mark screen controls with print:hidden. Include buttons, navigation bars and Back links. Use print preview to catch controls from a shared layout. Keep every necessary document label visible.

**See it**

The Back link appears in the browser. Its print:hidden class sets display to none in print media. Printing does not require JavaScript for this CSS change.

**Learn more (free)**

- [Hide screen controls in print media](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media) (read · 1713 words · about 9 min)

## 4. Give documents one letterhead

**In simple words**

The office uses one stamp for all official letters. When the address changes, replacing the stamp updates every new letter. Six hand-drawn stamps would soon disagree.

**The technical way**

GPIS D-33 requires a shared print layer first. A PrintPage component takes a title and children. It reads the school configuration and formats the printed date using schoolToday.

**See it**

Put a class table and a student summary inside separate instances. Change an address line in the configuration. Both letterheads should change together.

**Learn more (free)**

- [Pass document content as children](https://react.dev/learn/passing-props-to-a-component) (read · 1520 words · about 8 min)

## 5. Keep a row together

**In simple words**

Imagine cutting a long strip of name tags into pages. Cutting through a name leaves two useless pieces. A fresh heading on the next sheet also helps you read each column.

**The technical way**

Use break-inside: avoid on rows that fit on one sheet. Use a real thead for repeating table headers. Insert a page break between complete batch items. Avoid a final empty sheet.

**See it**

Give a register 60 rows and print to PDF. Check the second page for the column headings. Count the rows and compare with the screen.

**Learn more (free)**

- [Keep rows together with break-inside](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/break-inside) (read · 889 words · about 5 min)

## 6. Make meaning survive black ink

**In simple words**

Two folders look different because one is red and one is green. A black photocopy makes their covers look alike. Written labels let anyone tell them apart.

**The technical way**

Use black text, white paper, headings, labels and borders. Browsers may suppress printed background colours. A label or shape must carry any meaning that colour carries.

**See it**

Print a status row as “Withdrawn” beside its dates. A pale red fill alone could disappear from the printout.

**Learn more (free)**

- [Use of colour in accessible documents](https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html) (read · 1692 words · about 9 min)

## 7. Leave missing values empty

**In simple words**

A teacher has not marked a pupil’s exercise yet. Writing zero would tell the family the exercise was assessed. An empty score cell leaves the question open.

**The technical way**

GPIS D-10 says a missing subject score prints blank. A recorded zero must still print as 0. This course also leaves missing contact values empty in the student summary.

**See it**

Use `score ?? ""` for a numeric score. With null it returns an empty string. With 0 it returns 0. The expression `score || ""` would erase the real zero.

**Learn more (free)**

- [Preserve a zero with nullish coalescing](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing) (read · 779 words · about 4 min)

## 8. Know which document you are printing

**In simple words**

A photographer fits several small portraits onto one sheet. Each picture still has its own size. A letter beside that sheet uses its entire page for one message.

**The technical way**

D-07 sets portrait document layout. D-33 shares the letterhead. D-34 arranges physical ID cards in a grid on portrait paper. D-190 uses a server-made PDF on phones for eligible documents.

**See it**

Here the desktop Print button calls window.print(). The school’s phone workflow reuses the print layout. A second layout would risk printing different information.

**Learn more (free)**

- [Print the current document](https://developer.mozilla.org/en-US/docs/Web/API/Window/print) (read · 125 words · about 1 min)

**A4 portrait**

```text
+-------------------------+
|       15 mm margin      |
|   School letterhead     |
|   Document title        |
|   Rows or paragraphs    |
|   Printed date          |
|       15 mm margin      |
+-------------------------+
```

**Words to remember**

[Page box](/glossary#page-box)
