# Dates, time zones and text

## 1. Two different things

**In simple words**

Two grandparents watch the same football goal on television. One is having breakfast while the other is getting ready for bed. The goal happened once even if their calendars show different days.

**The technical way**

A **moment** is one point in time, the same everywhere: "the bell rang". A [calendar date](/glossary#calendar-date)
is a day on a calendar, and which day it is depends on where you are. One moment:

```text
moment 2026-12-14T23:30:00Z
  Los Angeles  14 December, 15:30
  Accra        14 December, 23:30
  Tokyo        15 December, 08:30   ← already the next day
```

A birthday, a term's first day and an exam day are **calendar dates**.

**See it**

```text
2026-12-14 23:30 UTC = 2026-12-15 08:30 in Tokyo
```

**Learn more (free)**

[Date components and time zones](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date#date_components_and_time_zones) (read · 648 words · about 4 min)

## 2. `Date`

**In simple words**

A clock counts ticks from a starting point. Reading the number tells you which moment you mean. A wall calendar gives that moment a name people can read.

**The technical way**

A JavaScript `Date` holds a **moment**. `new Date()` is "now". `toISOString()` writes it in
UTC: `2026-12-14T23:30:00.000Z`. The trap: `getDate()`, `getMonth()` and `getFullYear()` use
the time zone of **the computer the code runs on**. A server in Virginia gives a different
day from a laptop in Kumasi.

**See it**

```js
console.log(new Date(0).toISOString());
```

**Learn more (free)**

[Constructing a date from a timestamp](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/Date#time_value_or_timestamp_number) (read · 31 words · about 1 min)

## 3. The school's zone

**In simple words**

Picture a school bell in Accra. The person checking the bell online may be visiting Tokyo. The opening date on the school notice must still be the date at school.

**The technical way**

GPIS uses whole calendar days in Accra to decide whether a term is active, including its final day (GPIS decision D-143).

GPIS is in `Africa/Accra`. Name the zone every time:

```ts
now.toLocaleDateString("en-CA", { timeZone: "Africa/Accra" });   // "2026-12-14"
```

`en-CA` happens to write dates as `YYYY-MM-DD`. Ghana is UTC+0 all year, so UTC gives the same
day here — by luck. The server may be anywhere, and another school may not be at UTC+0.

**See it**

```js
console.log(new Date(0).toLocaleDateString("en-CA",{timeZone:"Africa/Accra"}));
```

**Learn more (free)**

[Formatting in a named time zone](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat#using_options) (read · 297 words · about 2 min)

## 4. Dates as text

**In simple words**

Write a year, month and day on three cards in that order. Give each month and day two spaces on its card. Now the cards line up properly when you sort whole dates.

**The technical way**

GPIS keeps calendar dates as text, `YYYY-MM-DD`. In that form, text order is date order, so
`"2026-09-14" < "2026-12-18"` is a correct date comparison.

**See it**

```text
2027-01-02 sorts before 2027-10-02.
```

**Learn more (free)**

[ISO date and time text](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/toISOString#using_toisostring) (read · 16 words · about 1 min)

## 5. Real dates

**In simple words**

A diary might have a blank box labelled 30 February by mistake. Four digits, a dash and two more numbers can still name a day that never happened. Check the month’s real pages.

**The technical way**

`new Date("2026-02-30")` does not refuse: it quietly becomes 2 March. To check a date, build
it with `Date.UTC(year, month - 1, day)`, read the year, month and day back with
`getUTCFullYear()` and friends, and compare with what you were given. (Months count from 0
in `Date`.) 2028 is a leap year; 1900 was not; 2000 was.

**See it**

```js
console.log(new Date(Date.UTC(2026,1,30)).toISOString());
```

**Learn more (free)**

[Checking normalised date components](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/UTC#description) (read · 149 words · about 1 min)

## 6. Day arithmetic

**In simple words**

A library book is due fourteen pages ahead on the calendar. Turn one page for each day. Crossing into January does not change how many pages you turn.

**The technical way**

Count whole days in UTC: `Date.UTC(…)` plus `days × 24 × 60 × 60 × 1000`, then
`toISOString().slice(0, 10)`. Never add hours to a local time: in countries with summer time,
some days have 23 or 25 hours.

**See it**

```text
2028-02-28 + 1 day = 2028-02-29
```

**Learn more (free)**

[Changing the UTC day](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setUTCDate#description) (read · 116 words · about 1 min)

## 7. Periods

**In simple words**

A school trip lasts from Monday through Friday. Friday afternoon still counts as part of the trip. The weekend after it belongs to neither this trip nor the next one.

**The technical way**

A term has `startsOn` and `endsOn`, and **both days are included**. "Which term is this date
in?" can have the answer "none": the holidays. Compare calendar dates as text with `<=` on
both ends. Do not turn `endsOn` into a moment: midnight at the **start** of the last day
would leave the rest of that day out.

**See it**

```text
First: 2026-09-14; last: 2026-12-18. The 18th is inside.
```

**Learn more (free)**

[Comparing strings at an inclusive boundary](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Less_than_or_equal#string_to_string_comparison) (read · 14 words · about 1 min)

## 8. Text

**In simple words**

People sometimes leave extra spaces around a name on a form. A clerk can copy the words without those spaces. The original spelling on the form stays available.

**The technical way**

| Tool | Does |
| :--- | :--- |
| `trim()` | Removes spaces at both ends |
| `toLocaleLowerCase()` | Lower case |
| `split(/\s+/)` | Cuts at runs of spaces |
| `filter(Boolean)` | Drops empty pieces |
| `includes(x)` | Is `x` inside? |
| `replaceAll(".", " ")` | Replaces every full stop |

`"  Ama   Birikran ".trim().split(" ")` gives four pieces, two of them empty. Split on
`/\s+/`, or filter the empty ones out.

**See it**

```js
console.log("  Ama   Adu ".trim().split(/\s+/));
```

**Learn more (free)**

[Trimming outside whitespace](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/trim#using_trim) (read · 21 words · about 1 min)

## 9. A little pattern language

**In simple words**

A stencil tells you which shapes can fit. One slot might hold any digit while another accepts one exact dot. A pattern works only as well as the slots you cut.

**The technical way**

`/\./g` is "every full stop". `\s+` is "one or more spaces". `^…$` is "the whole text".
`pattern.test(text)` asks whether it matches; `text.replace(pattern, "")` removes matches.

**See it**

```js
console.log("A.B.".replace(/\./g," "));
```

**Learn more (free)**

[Splitting on runs of whitespace](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Regular_expressions/Character_class_escape#splitting_by_whitespace) (read · 49 words · about 1 min)

## 10. Matching names

**In simple words**

On a long class list, a parent remembers a surname and an initial. The surname might be typed first. Look for both pieces anywhere in the name before returning the row.

**The technical way**

A name search matches when **every typed word** appears somewhere in the first, middle
or last name, **in any order**; full stops are ignored (GPIS decision D-247). So `o. adu` finds "Godfred O. Adu",
and `asante g.` finds "Godfred Kofi Asante". A plain `name.includes(query)` fails both.

**See it**

```text
“adu g.” → “Godfred Adu” (name search, GPIS decision D-247).
```

**Learn more (free)**

[Checking every query word](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every#check_if_one_array_is_a_subset_of_another_array) (read · 65 words · about 1 min)

## 11. Clocks in tests

**In simple words**

Imagine testing the lunch bell by moving its clock to noon. You can try the same moment again without waiting until tomorrow. Give a test its own time to read.

**The technical way**

A function that reads the clock gives a different answer each day, so it cannot be tested.
Give it the moment as a parameter with a default: `schoolToday(now: Date = new Date())`. The
app calls it without an argument; the test passes a fixed moment.

**See it**

```js
const now = new Date("2026-12-14T23:59:59Z");
```

**Learn more (free)**

[Providing a fixed date for a test](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/Date#date_string) (read · 31 words · about 1 min)

## 12. In GPIS

**In simple words**

A shared wall calendar lets the whole office agree when a term starts. If each clerk uses a different watch, midnight can fall on different dates. Use one calendar rule for the school.

**The technical way**

`src/lib/school-date.ts` holds `SCHOOL_TIME_ZONE = "Africa/Accra"` and does day arithmetic on
whole calendar days in UTC. `nameSearchWords` in `name-class-search.ts` carries out D-247.

**See it**

```text
23:59:59 in Accra: last second of this school day.
```

**Learn more (free)**

[Reading named date parts](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatToParts#using_formattoparts) (read · 237 words · about 2 min)
