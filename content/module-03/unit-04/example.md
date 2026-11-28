# Guided example — A book page with tabs

Continue the book catalogue from unit 3.3 in `~/academy-labs/scratch/u3-3/books/`. Use the existing array order as a stable ID for this small exercise.

1. Keep the catalogue’s loading display on the list alone. Create `app/(catalog)/`, move the root page and loading file into it, and add one extra `../` to the page’s imports from books.mjs and query.mjs. Keep the root layout in place. This route group keeps the list at the same address.

2. Create `app/books/[id]/page.jsx` with the following two working tabs. The regular expression requires a positive whole ID with no leading zero. Await both request values in the page.

```jsx
import {notFound} from "next/navigation";
import {books} from "../../../books.mjs";

export default async function Book({params,searchParams}) {
  const {id}=await params;
  if (!/^[1-9]\d*$/.test(id)) notFound();
  const book=books[Number(id)-1];
  if (!book) notFound();
  const tab=(await searchParams).tab==="loans"?"loans":"about";
  const base="/books/"+id;
  return <><h1>{book.title}</h1>
    <nav aria-label="Book sections">
      <a href={base} aria-current={tab==="about"?"page":undefined}>About</a>
      <a href={base+"?tab=loans"} aria-current={tab==="loans"?"page":undefined}>Loans</a>
    </nav>{tab==="about"?<p>{book.genre}</p>:<p>No loans recorded</p>}</>;
}
```

3. Create `app/books/[id]/not-found.jsx` so an unknown book has a useful return path.

```jsx
export default function MissingBook(){
  return <><h1>Book not found</h1><a href="/">Books</a></>;
}
```

4. Run `npm run dev`. Open /books/1 on the address printed by the server. Click Loans, copy the address and reload. Verify that Loans stays selected. Open /books/01 and /books/999. Inspect the document request in the Network panel. Both should return 404.

5. Add a Reviews link following the same pattern. Show “No reviews yet” until you have records. Decide what an unknown tab should show.

   **Hint.** Test direct links as well as clicks.

6. Give book 1 two dated loans. One ends on 4 March 2026 and one is still out. Display the oldest first and label an open loan “still out”.

   **Hint.** Deliberately supply the loans in reverse order to exercise the sort.

7. Use a definition list for the title and genre. Put them in one column on a phone. Check at 360px with the keyboard, then compare a desktop window.

   **Hint.** Both widths need the same text. The two labels and values belong in the same order.
