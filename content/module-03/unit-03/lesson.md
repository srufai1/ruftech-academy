# Lesson — A register you can bookmark

## 1. Where code runs

**In simple words**

A clerk prepares a register before handing it to a teacher. The teacher can read it straight away. A ticking timer on the desk still needs someone in the room to operate it.

**The technical way**

A **Server Component** runs on the server and reads data before the browser receives the page. A Client Component can also run in the browser and handle events. Start with a Server Component for a read-only list.

**See it**

```tsx
export default async function Register() {
  const rows = await readStudents();
  return <p>{rows.length} students</p>;
}
```

**Learn more (free)**

- [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components) (read · 2496 words · about 13 min)

## 2. Keep the list in the address

**In simple words**

Imagine putting a slip inside a register. It names the class and the page you were reading. Hand it to a colleague and they can open the same place.

**The technical way**

The **query string** follows the question mark in a URL. It can hold a name search, class, status and page. Reloading or sharing the address then restores the same list. Avoid private or sensitive values in shareable addresses.

**See it**

```text
/students?q=ama&class=basic-3&page=2
```

**Learn more (free)**

- [URL search parameters](https://developer.mozilla.org/en-US/docs/Web/API/URL/searchParams) (read · 304 words · about 2 min)

## 3. Parse before looking up records

**In simple words**

A form arrives with “two” written in the box for a page number. Another copy has the same box filled twice. The clerk needs a consistent rule for both.

**The technical way**

An App Router page receives searchParams asynchronously. Each key may be missing, a string or an array. Select one value and validate it. A page number must be a positive whole number. Use known class and status values.

**See it**

```ts
const raw = Array.isArray(params.page) ? params.page[0] : params.page;
const n = Number(raw);
const page = Number.isInteger(n) && n >= 1 ? n : 1;
```

**Learn more (free)**

- [App Router page parameters](https://nextjs.org/docs/app/api-reference/file-conventions/page) (read · 1036 words · about 6 min)

## 4. Write links and search forms

**In simple words**

Picture a return ticket that shows only the seat number. Without the route, the number has little use. Keep the whole journey on the ticket.

**The technical way**

Build paging links from the current filters. Use URLSearchParams to encode their values. Reset page when a filter changes. A GET form places its successful named fields in the address without JavaScript. Keep other active filters in the form.

**See it**

```html
<form method="get"><label for="name">Name</label><input id="name" name="q">
<input type="hidden" name="class" value="basic-3"><button>Search</button></form>
```

**Learn more (free)**

- [Sending form data with GET](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Forms/Sending_and_retrieving_form_data) (read · 3043 words · about 16 min)

## 5. Filter, order, then take a page

**In simple words**

Imagine putting appointment cards on a table. Set aside the wrong clinic before sorting the remaining names. Only then take the first ten cards.

**The technical way**

Use a pure function for the list. Filter first, sort a copy, then take a slice. Return both the rows and the total before paging. Reuse the name-matching function you tested in unit 2.4.

**See it**

```ts
const matches = people.filter(person => matchesName(person.name, query));
const rows = [...matches].sort((a,b) => a.name.localeCompare(b.name));
```

**Learn more (free)**

- [Filter a collection without changing it](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter) (read · 959 words · about 5 min)

## 6. Choose the right population

**In simple words**

A current class register sits beside last year’s yearbook. A pupil who moved away stays in the yearbook. The current teacher needs the names in class now.

**The technical way**

GPIS decision D-19 records membership as a period. D-04 excludes non-active pupils from the current on-roll count. For the current list require an open membership and active status. D-76 keeps historical members regardless of their status today.

**See it**

```text
Active + open membership      → current roll
Withdrawn + past membership   → that period’s historical roster
```

**Learn more (free)**

- [Select related records with a predicate](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/some) (read · 927 words · about 5 min)

## 7. Show the same facts on both screens

**In simple words**

A teacher can read a wide register on a desk. In the corridor a stack of small cards is easier to hold. The same facts must appear on each card.

**The technical way**

Render computer table rows and phone cards from the same result array. GPIS AGENTS.md, Interface rules, requires a mobile-first view that retains the information. Put a real heading or label beside each card value.

**See it**

```tsx
<div className="hidden md:block"><StudentTable rows={rows}/></div>
<div className="md:hidden"><StudentCards rows={rows}/></div>
```

**Learn more (free)**

- [Tables with one header row](https://www.w3.org/WAI/tutorials/tables/one-header/) (read · 231 words · about 2 min)

## 8. Calculate page boundaries

**In simple words**

Imagine carrying ten books in each box. Twenty-one books need three boxes. Asking for a fourth box should guide you to the last available one.

**The technical way**

Divide the total by the page size and round up. Clamp the requested page to the available range. Keep page numbers one-based for people and slice offsets zero-based for arrays. A narrower filter resets the page.

**See it**

```ts
const pageCount = Math.max(1, Math.ceil(total / 10));
const page = Math.min(requestedPage, pageCount);
const rows = sorted.slice((page - 1) * 10, page * 10);
```

**Learn more (free)**

- [Select one page with slice](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/slice) (read · 1124 words · about 6 min)

## 9. Explain empty, loading and error states

**In simple words**

A library desk can be waiting for a delivery, out of a title, or closed for repairs. A blank sign leaves visitors guessing. Each situation deserves its own answer.

**The technical way**

A loading view tells the reader that work is in progress. An empty result is a successful query with zero matches. Offer a clear-filters link. An error boundary handles an unexpected failure and offers a retry.

**See it**

```tsx
if (rows.length === 0) return <p>No students match. <a href="/students">Clear filters</a></p>;
```

**Learn more (free)**

- [Loading UI and Streaming](https://nextjs.org/docs/app/api-reference/file-conventions/loading) (read · 1212 words · about 7 min)

## 10. Search the way people type names

**In simple words**

Someone asks for a friend by the family name first. Another person supplies a middle initial. Both might be asking for the same pupil.

**The technical way**

Under GPIS decision D-247, every typed word must occur in a first, middle or last name. Word order does not matter. Ignore a full stop after an initial. Read the comparison in GPIS src/lib/students/name-class-search.ts.

**See it**

```text
Pupil: Ama Serwaa Birikran
Search: birikran ama → match
Search: birikran yaw → no match
```

**Learn more (free)**

- [Check every query word](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every) (read · 717 words · about 4 min)

**Words to remember**

[Server Component](/glossary#server-component) · [Query string](/glossary#query-string)
