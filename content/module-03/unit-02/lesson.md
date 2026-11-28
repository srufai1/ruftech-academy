# Lesson — The application shell

## 1. Add a framework to a working project

**In simple words**

Think of adding a counter to a busy shop. People still need the old till while you measure the new counter. Try both before opening tomorrow.

**The technical way**

Install Next, React and React DOM in the existing project. Keep scripts for tests, lint and type checking. Add development, production build and start scripts. Keep using the TypeScript settings your domain tests need.

**See it**

```bash
npm install next react react-dom
```

**Learn more (free)**

- [Manually install Next.js](https://nextjs.org/docs/app/getting-started/installation) (read · 1839 words · about 10 min)

## 2. Put related pages in a route group

**In simple words**

A head teacher keeps staff notices in one folder. The folder name helps staff organise the papers. Parents still use the familiar room numbers.

**The technical way**

In the App Router a folder in parentheses groups routes without adding an address segment. This is a **route group**. A nested layout wraps those routes only. Keep the login page outside the group that draws the signed-in shell.

**See it**

```text
src/app/(app)/students/page.tsx → /students with the shell
src/app/login/page.tsx          → /login without the shell
```

**Learn more (free)**

- [Route groups](https://nextjs.org/docs/app/api-reference/file-conventions/route-groups) (read · 229 words · about 2 min)

## 3. Describe navigation once

**In simple words**

The school prints a wall timetable and a pocket timetable. Both use the same list of lessons. Changing the list fixes both copies.

**The technical way**

Put navigation labels, addresses and icons into one array. Map over that data when drawing links. Use a stable address as the key. Give icons a visible text label.

**See it**

```tsx
const places = [{ label: "Home", href: "/" }, { label: "Scores", href: "/scores" }];
const links = places.map(p => <a key={p.href} href={p.href}>{p.label}</a>);
```

**Learn more (free)**

- [Rendering lists in React](https://react.dev/learn/rendering-lists) (read · 1632 words · about 9 min)

## 4. Fit a sidebar or bottom bar

**In simple words**

Think of a notice beside a large door. A narrow door needs the same sign somewhere else. Nobody should lose the last line behind the sign.

**The technical way**

At 360px show the phone bar and hide the sidebar. From the medium breakpoint show the sidebar and hide the bar. A fixed bar is outside normal flow. Reserve its height in the content padding.

**See it**

```tsx
<aside className="hidden md:flex">…</aside>
<nav className="fixed inset-x-0 bottom-0 h-16 md:hidden">…</nav>
<main className="pb-16 md:pb-0">…</main>
```

**Learn more (free)**

- [Fixed and static positioning](https://tailwindcss.com/docs/position) (read · 566 words · about 3 min)

## 5. Keep every place reachable

**In simple words**

Imagine a small shelf at the office window. Four popular forms fit there. An index beside them points to all the other forms.

**The technical way**

GPIS decision D-254 gives Admin one phone bar with Home, Students, Scores, Classes and More. More lists all authorised destinations, including Settings. On a computer the full list appears in the sidebar.

**See it**

```text
Phone: Home | Students | Scores | Classes | More
More:  Home · Students · Scores · Classes · Settings
```

**Learn more (free)**

- [Navigation menus](https://www.w3.org/WAI/tutorials/menus/structure/) (read · 376 words · about 2 min)

## 6. Use shadcn/ui components

**In simple words**

Imagine a carpenter receiving a pattern for a chair. The pattern is useful even after the furniture has been delivered. The carpenter can repair a joint in the workshop.

**The technical way**

The shadcn CLI copies component source into your app. Button, Input and Label can follow one shared style. Lucide icons illustrate destinations. Text still tells learners what each control does.

**See it**

```bash
npx shadcn@latest add button input label dropdown-menu
```

**Learn more (free)**

- [Installing shadcn/ui for Next.js](https://ui.shadcn.com/docs/installation/next) (read · 952 words · about 5 min)

## 7. Mark the current place

**In simple words**

A visitor follows corridor signs toward the library. Inside the library the sign needs to say “you are here.” A pupil who cannot see the coloured arrow needs the same information.

**The technical way**

Use the **pathname** to find the current destination. Match Home exactly. For other places, match the whole path or a prefix followed by a slash. Set aria-current on one link per menu and style that link visibly.

**See it**

```ts
const current = path === href || (href !== "/" && path.startsWith(href + "/"));
```

**Learn more (free)**

- [Marking the current item with aria-current](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-current) (read · 642 words · about 4 min)

## 8. Label every field

**In simple words**

Think of two empty boxes on a paper form. A word printed inside each box disappears under the writing. A label beside each box stays readable.

**The technical way**

Connect the label to its input with htmlFor and id. The label supplies the **accessible name**. The name attribute identifies the submitted value. The type and autocomplete hint help the browser choose the right behaviour. Show validation feedback near the field. A placeholder cannot replace its label.

**See it**

```tsx
<label htmlFor="user">Username</label>
<input id="user" name="username" autoComplete="username" required />
```

**Learn more (free)**

- [Labelling form controls](https://www.w3.org/WAI/tutorials/forms/labels/) (read · 936 words · about 5 min)

## 9. Grow a shared configuration

**In simple words**

The office keeps one sheet of official contact details. Staff copy from it when printing letters. A new telephone number only needs changing on that sheet.

**The technical way**

Export the school name, short name, motto, address lines, phone and logo path from school.ts. Both the header and login page import the object. Update the existing school-info command when you rename the module.

**See it**

```ts
import { school } from "./config/school";
const pageTitle = school.shortName;
```

**Learn more (free)**

- [Exporting and importing modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) (read · 5520 words · about 28 min)

## 10. Read the real role menus

**In simple words**

Imagine handing the caretaker and the exams clerk different key lists. Each list puts the busiest places first. A hidden sign alone cannot lock a room.

**The technical way**

GPIS decision D-254 puts Account and Sign out in the photo menu and removes the phone hamburger. Assessment has Home, Scores, Students and More. GPIS AGENTS.md, Interface rules, describes the mobile constraints. A server still checks who may enter each protected page.

**See it**

```text
Admin       Home · Students · Scores · Classes · More
Assessment  Home · Scores · Students · More
```

**Learn more (free)**

- [Menu buttons and keyboard behaviour](https://www.w3.org/WAI/ARIA/apg/patterns/menu-button/) (read · 316 words · about 2 min)

**Words to remember**

[Route group](/glossary#route-group) · [Pathname](/glossary#pathname) · [Utility class](/glossary#utility-class) · [Accessible name](/glossary#accessible-name)
