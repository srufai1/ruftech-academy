# Guided example — A class notice page

Use a throwaway project for a reading-club notice. The portfolio is your own exercise afterward.

## 1. Start an app

In a scratch folder run:

```bash
npx --yes create-next-app@16.2.0 notice --ts --tailwind --eslint --app --src-dir --use-npm --yes --no-react-compiler --disable-git
```

```bash
cd notice
```

The generator creates the app folder, configuration and npm scripts.

## 2. Give both pages the same frame

In `src/app/layout.tsx`, enter:

```tsx
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata = { title: "Reading club notices" };

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en"><body>
      <a href="#main">Skip to content</a>
      <header><nav><Link href="/">Notices</Link> <Link href="/contact">Contact</Link></nav></header>
      <main id="main">{children}</main>
      <footer>Class reading club</footer>
    </body></html>
  );
}
```

## 3. Make a notice card and three examples

In `src/components/NoticeCard.tsx`, enter:

```tsx
export function NoticeCard({ day, event }: { day: string; event: string }) {
  return <li><strong>{day}</strong><p>{event}</p></li>;
}
```

In `src/app/page.tsx`, enter:

```tsx
import { NoticeCard } from "@/components/NoticeCard";

const notices = [
  ["Monday", "Bring a book"],
  ["Wednesday", "Read in pairs"],
  ["Friday", "Tell your favourite story"],
];

export default function Notices() {
  return <><h1>Reading club</h1><p>Everyone can join.</p><p>Here is this week’s plan.</p>
    <ul className="notices">{notices.map(([day, event]) =>
      <NoticeCard key={day} day={day} event={event} />)}</ul></>;
}
```

In `src/app/contact/page.tsx`, enter:

```tsx
export default function Contact() {
  return <><h1>Contact the club</h1><p>Find the organiser in the library after lunch.</p></>;
}
```

## 4. Reproduce a laptop-only layout

Temporarily replace `src/app/globals.css` with this rule.

```css
.notices { width: 960px; }
```

Run the app and leave the terminal open:

```bash
npm run dev -- --port 3091
```

Open `http://localhost:3091`. In the device toolbar choose a width of 360px. In the Console, evaluate `document.documentElement.scrollWidth > innerWidth`. The answer is `true`. Inspect the list to find the fixed width.

## 5. Let the list fit the available space

In `src/app/globals.css`, enter:

```css
@import "tailwindcss";
* { box-sizing: border-box; }
body { max-width: 65ch; margin: auto; padding: 1rem; }
nav, .notices { display: flex; gap: 1rem; }
.notices { flex-direction: column; }
a { display: inline-flex; min-height: 44px; min-width: 44px; align-items: center; }
a:focus-visible { outline: 2px solid royalblue; }
@media (min-width: 48rem) { .notices { flex-direction: row; } }
```

The same comparison is now `false` at 360px. At 1024px the three notices sit beside one another. Press Tab from the address bar. Skip to content comes first. On the next pass activate Contact with Enter and check its heading.

## 6. Check the production build

Stop the development server with Ctrl+C. Run:

```bash
npm run build
```

The route table includes `/` and `/contact`. A successful build verifies these routes compile. Repeat the phone and keyboard checks when you add another notice.
