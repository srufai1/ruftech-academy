# Guided example — A club site with two menus

Build this example in a separate scratch folder. A club has six destinations. On phones the first four and More fit in the bar.

## 1. Create the club

```bash
npx --yes create-next-app@16.2.0 club --ts --tailwind --eslint --app --src-dir --use-npm --yes --no-react-compiler --disable-git
```

```bash
cd club
```

```bash
npx --yes shadcn@latest init --defaults --yes
```

```bash
npx --yes shadcn@latest add button --yes
```

The installer writes components.json and the Button source into your project. Leave the generated global stylesheet in place.

## 2. Record the destinations once

Write `src/lib/nav.ts`:

```ts
export const places = [
  ["Home", "/"], ["Books", "/books"], ["Events", "/events"], ["People", "/people"],
  ["Contact", "/contact"], ["News", "/news"],
];
export const bar = [...places.slice(0, 4), ["More", "/more"]];
```

## 3. Draw both shapes from the list

Write `src/components/ClubNav.tsx`:

```tsx
"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { bar, places } from "@/lib/nav";

export function ClubNav() {
  const path = usePathname();
  function links(items: string[][]) {
    return items.map(([name, href]) =>
      <Link key={href} href={href} aria-current={path === href ? "page" : undefined}
        className="inline-flex min-h-11 min-w-11 items-center px-1 aria-[current=page]:underline">
        {name}
      </Link>);
  }
  return <>
    <nav aria-label="Club" className="hidden gap-4 md:flex">{links(places)}</nav>
    <nav aria-label="Club" className="fixed inset-x-0 bottom-0 flex justify-around bg-white md:hidden">
      {links(bar)}
    </nav>
  </>;
}
```

Write `src/app/layout.tsx`:

```tsx
import type { ReactNode } from "react";
import { ClubNav } from "@/components/ClubNav";
import "./globals.css";

export default function Layout({ children }: { children: ReactNode }) {
  return <html lang="en"><body><ClubNav /><main className="p-4 pb-20 md:pb-4">{children}</main></body></html>;
}
```

## 4. Link the full menu and add a form

Write `src/app/page.tsx`:

```tsx
export default function Home() { return <h1>Reading club</h1>; }
```

Write `src/app/[place]/page.tsx`:

```tsx
import Link from "next/link";
import { notFound } from "next/navigation";
import { places } from "@/lib/nav";

export default async function Place({ params }: { params: Promise<{ place: string }> }) {
  const { place } = await params;
  if (place === "more") return <><h1>More</h1><ul>{places.map(([name, href]) =>
    <li key={href}><Link className="inline-flex min-h-11 items-center" href={href}>{name}</Link></li>)}</ul></>;
  const entry = places.find(([, href]) => href === "/" + place);
  if (!entry) notFound();
  return <h1>{entry[0]}</h1>;
}
```

Write `src/app/contact/page.tsx`:

```tsx
import { Button } from "@/components/ui/button";

export default function Contact() {
  return <><h1>Contact the club</h1><form>
    <label htmlFor="reader">Name</label><input id="reader" name="reader" autoComplete="name" />
    <label htmlFor="mail">Email</label><input id="mail" name="mail" type="email" autoComplete="email" />
    <label htmlFor="topic">Topic</label><input id="topic" name="topic" required />
    <Button type="submit">Send practice request</Button>
  </form></>;
}
```

## 5. Test each route into Contact

```bash
npm run dev -- --port 3092
```

Open `http://localhost:3092` at 360px. The bar has five entries. Open More, then Contact. Tab through Name, Email, Topic and the submit button. Use invented values only. No message is sent.

At 1024px you can open Contact directly in the top menu. Inspect the current link and its `aria-current` value. Measure the visible navigation links in the inspector. Each target is at least 44px tall. Add a seventh destination to the array. Predict which menus gain it, then check your prediction.
