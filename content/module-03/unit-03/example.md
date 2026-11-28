# Guided example — A book list in the address

Start an empty practice folder named `books`. Build its query parser before the page. This catalogue uses 30 fictional titles.

## 1. Install the app and define the book file

```bash
npm init -y
```

```bash
npm install next@16 react@19 react-dom@19
```

```bash
npm pkg set type=module 'scripts.dev=next dev -p 3093' 'scripts.test=node --test'
```

Write `books.mjs`.

```js
const shelves = ["River stories", "School plays", "Night journeys"];
export const books = Array.from({length:30}, (_,i) => ({
  title: shelves[i % 3] + " " + (i + 1), genre: i % 2 ? "story" : "play",
}));
```

## 2. Write a failing test first

Write `query.test.mjs`.

```js
import test from "node:test";
import assert from "node:assert/strict";
import { parseBookQuery, booksHref } from "./query.mjs";

test("missing, blank, repeated and invalid values", () => {
  assert.deepEqual(parseBookQuery({}), {q:"",genre:"",page:1});
  assert.equal(parseBookQuery({q:"",page:"bad"}).page,1);
  assert.equal(parseBookQuery({q:["River","School"]}).q,"River");
});
test("narrowing a search resets the page", () => {
  assert.equal(booksHref({q:"",genre:"",page:3},{q:"River"}),"/?q=River");
});
```

Before creating query.mjs run:

```bash
npm test
```

Node reports that query.mjs is missing. Add the following implementation. First omit the line resetting next.page and run the tests again. The second test now fails for the reported paging bug. Restore that line and rerun the tests.

Write `query.mjs`.

```js
const first = v => Array.isArray(v) ? v[0] : v;
export function parseBookQuery(params) {
  const n = Number(first(params.page));
  return {q:first(params.q) ?? "",genre:first(params.genre) ?? "",page:Number.isInteger(n) && n>0 ? n : 1};
}
export function booksHref(query,change) {
  const next={...query,...change};
  if ("q" in change || "genre" in change) next.page=1;
  const out=new URLSearchParams();
  if (next.q) out.set("q",next.q);
  if (next.genre) out.set("genre",next.genre);
  if (next.page>1) out.set("page",String(next.page));
  return out.size ? "/?"+out : "/";
}
```

## 3. Render the same page on both screens

Write `app/layout.jsx`.

```jsx
import "./styles.css";
export default function Layout({children}) {
  return <html lang="en"><body><main>{children}</main></body></html>;
}
```

Write `app/styles.css`.

```css
body { max-width: 65ch; margin: auto; padding: 1rem; }
table { display: none; }
a, button, input { display: inline-flex; min-height: 44px; align-items: center; }
@media (min-width: 48rem) { table { display: table; } .cards { display: none; } }
```

Write `app/page.jsx`.

```jsx
import { books } from "../books.mjs";
import { parseBookQuery, booksHref } from "../query.mjs";

export default async function Page({searchParams}) {
  const query=parseBookQuery(await searchParams);
  const results=books.filter(b=>(!query.genre || b.genre===query.genre) &&
    b.title.toLowerCase().includes(query.q.toLowerCase()));
  const pageCount=Math.max(1,Math.ceil(results.length/8));
  const page=Math.min(query.page,pageCount);
  const rows=results.slice((page-1)*8,page*8);
  return <><h1>Books</h1>
    <form method="get"><label htmlFor="q">Title</label><input name="q" id="q" defaultValue={query.q}/>
      <input type="hidden" name="genre" value={query.genre}/><button>Search</button></form>
    <nav>{["story","play"].map(genre=><a key={genre} href={booksHref(query,{genre})}>{genre}</a>)}</nav>
    <p>{results.length} books · Page {page} of {pageCount}</p>
    <table><tbody>{rows.map(b=><tr key={b.title}><td>{b.title}</td><td>{b.genre}</td></tr>)}</tbody></table>
    <ul className="cards">{rows.map(b=><li key={b.title}>{b.title} · {b.genre}</li>)}</ul>
    {page>1 && <a href={booksHref(query,{page:page-1})}>Previous</a>}
    {page<pageCount && <a href={booksHref(query,{page:page+1})}>Next</a>}
    {!rows.length && <p>No books match. <a href="/">Clear search</a></p>}
  </>;
}
```

## 4. Test without client JavaScript

```bash
npm run dev
```

Open `http://localhost:3093` at 360px with JavaScript disabled. Expect 30 books and Page 1 of 4. Press Next, then select story. The URL now carries genre=story and the page resets. Search for qqq and use Clear search to recover. On a wide screen inspect the table. On the phone inspect the cards.

## 5. Observe the loading boundary

Re-enable JavaScript for this separate experiment. Add a one-second delay immediately after reading the query in the server page:

```js
await new Promise(resolve => setTimeout(resolve, 1000));
```

Write `app/loading.jsx`.

```jsx
export default function Loading() { return <p>Opening the catalogue…</p>; }
```

Reload the catalogue. The browser briefly displays “Opening the catalogue…” before the list appears. During this experiment Next streams the finished result into a hidden region and JavaScript reveals it. Disable JavaScript and repeat the slow request. The loading message can remain visible even though the document contains the results. Remove the temporary loading file and delay to return to the no-script catalogue.
