# Lesson — One student, several views

## 1. A folder with a name in brackets

**In simple words**

A library has one arrangement for all its numbered drawers. The number on a request tells the clerk which drawer to open. A smudged number needs checking before anyone opens a drawer.

**The technical way**

A **dynamic segment** accepts part of a URL as text. Await params in students/[id]/page.tsx. Match the whole value to a canonical ID. Send an unknown student to notFound(). A streamed response may already have sent HTTP 200. Verify the status before calling the route finished.

**See it**

For ID 7, accept "7". Reject "07", "7a" and "abc". Number("abc") yields NaN. parseInt("7a", 10) returns 7, which opens the wrong drawer.

**Learn more (free)**

- [Dynamic route segments](https://nextjs.org/docs/app/api-reference/file-conventions/dynamic-routes) (read · 1869 words · about 10 min)

## 2. Tabs that travel with a link

**In simple words**

A coloured slip marks one divider in a pupil’s folder. Hand the marked folder to your colleague. They can open the same divider without asking where to look.

**The technical way**

Make each profile section a link in a labelled navigation region. The selected link gets aria-current="page". Links already support keyboards and opening another tab. A tablist widget would require additional keyboard behaviour.

**See it**

Open /students/2?tab=history, then reload. History stays selected. Overview uses /students/2. Map an unfamiliar tab to Overview.

**Learn more (free)**

- [Mark the current page with aria-current](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-current) (read · 642 words · about 4 min)

## 3. Rebuild a timeline

**In simple words**

Think of the dates on a bus ticket for each leg of a journey. The latest ticket tells you where that leg ends. To retrace the journey, line up all the tickets by date.

**The technical way**

GPIS D-19 records membership as a period with its own class and year. D-21 ties each score to its original membership. Derive the current class from the open period. Sort a copy of the periods by start date to display history.

**See it**

Ama’s earlier record says Basic 2 in 2025/2026. Her open record says Basic 3 in 2026/2027. Reading today’s class twice would rewrite last year.

**Learn more (free)**

- [Sort a copy with toSorted](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toSorted) (read · 418 words · about 3 min)

## 4. Explain a withdrawal

**In simple words**

An empty hook by the door could mean a coat is missing. A note saying the owner collected it yesterday settles the question. You can still look up when the coat arrived.

**The technical way**

GPIS D-23 separates a student’s status from a membership’s open or ended state. Withdrawal closes the active membership. Keep the dated history and explain the missing current class in words.

**See it**

Kofi Mensah has status Withdrawn. Show “No current class (withdrawn 6 November 2026)”. The history still lists JHS 2 and its end date.

**Learn more (free)**

- [Write meaningful headings](https://www.w3.org/WAI/tutorials/page-structure/headings/) (read · 318 words · about 2 min)

## 5. Keep a label beside its value

**In simple words**

A luggage tag has a space for the owner and another for the destination. Each label explains a different value. Folding the tag should leave both pairs readable.

**The technical way**

A **definition list** uses dl around terms and descriptions. Each dt names a field and each dd gives its value. Change the columns with CSS. Retain every field at phone width.

**See it**

`<dl><dt>Date of birth</dt><dd>14 March 2017</dd></dl>` pairs a readable label and a formatted date. A missing guardian phone can read “Not supplied”.

**Learn more (free)**

- [Description lists](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dl) (read · 764 words · about 4 min)

## 6. Describe an unavailable document

**In simple words**

At the stationery counter, a sign lists a form arriving next week. You can see what to expect and when. A bell that rings at an empty counter would waste your time.

**The technical way**

Show unavailable document actions as text with a reason or a disabled control with visible explanatory text. D-33 defines the document set. D-27 and D-81 define the JHS 3 mock results slip.

**See it**

In the Documents section, list “Admission letter · Not built yet”. A JHS 3 student sees “Results slip”. Avoid href="#" for a document nobody can open.

**Learn more (free)**

- [Disabled controls](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/disabled) (read · 893 words · about 5 min)

## 7. Read the profile as a staff member

**In simple words**

A school office keeps an index card and the forms that refer to it together. The person answering an enquiry can find the right card. Signing an official form is a separate responsibility.

**The technical way**

GPIS D-54 puts admission, ID and testimonial actions on the profile. Withdrawal belongs to an administrator. D-287 gives finance roles a narrower read-only profile. The course fixture demonstrates layout using fictional records.

**See it**

Compare Overview and Class history with the Documents area. A finance reader under D-287 sees the first two. Changing an address must never grant permission to issue a document.

**Learn more (free)**

- [Group related page regions](https://www.w3.org/WAI/tutorials/page-structure/regions/) (read · 292 words · about 2 min)

**Words to remember**

[Dynamic segment](/glossary#dynamic-segment) · [Definition list](/glossary#definition-list)
