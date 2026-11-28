# Guided example — A printed notice

Continue the app in `~/academy-labs/scratch/u3-1/notice/`. Keep the original weekly notices.

1. Start `npm run dev -- -p 3097`. Open http://localhost:3097. Use the browser’s Print command and inspect the preview. Write down the navigation, margins and colours you see before editing.

2. Add this to `src/app/globals.css`. Give the skip link, header navigation and footer in the layout the class screen-only. Leave the document header visible.

```css
@page { size: A4 portrait; margin: 15mm; }
@media print {
  .screen-only { display: none !important; }
  body { color: black; background: white; }
}
```

3. Create `src/config/club.ts` and `src/components/PrintSheet.tsx` with these contents.

```ts
export const club = {name: "Reading club", address: "Community library"};
```

```tsx
import type {ReactNode} from "react";
import {club} from "../config/club";
export function PrintSheet({title,children}:{title:string;children:ReactNode}){
  return <article><header><strong>{club.name}</strong><p>{club.address}</p></header>
    <h1>{title}</h1>{children}</article>;
}
```

4. In the notice page, import PrintSheet. Replace the outer fragment and old heading with `<PrintSheet title="Weekly notices">`. Keep the list as its children. Check that Community library appears in preview and the navigation has gone.

5. Create an Events page. Pass a 60-row table to the same component. Give the columns the headings “Event number” and “Reading activity”.

   **Hint.** Number the rows so you can detect a missing or duplicated item across a page break.

6. Keep rows intact on paper and repeat the table headings. Inspect page two of the PDF and count to row 60.

   **Hint.** Use a real thead, a tbody and a print rule for break-inside.

7. Add a Print button on Events. It should open the browser’s print dialog and disappear from the printed page.

   **Hint.** Only the button needs a client directive. In preview, compare the first and last page and confirm portrait orientation.
