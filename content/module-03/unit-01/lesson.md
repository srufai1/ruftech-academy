# Lesson — Your first portfolio

## 1. HTML says what things are

**In simple words**

Imagine entering a new school. A sign marks the office and another marks the library. You can choose where to go without guessing what each room contains.

**The technical way**

Semantic HTML gives regions and controls names browsers understand. A **landmark** identifies a region for assistive technology. Use one main heading, then subheadings in order. Group navigation links in `nav` and the page’s main work in `main`. A link takes you somewhere. A button performs an action. Alternative text describes what an informative image adds.

**See it**

```html
<nav aria-label="Portfolio"><a href="/writing">Writing</a></nav>
<main><h1>About Esi</h1><p>I build school software.</p></main>
```

**Learn more (free)**

- [HTML landmarks and page regions](https://www.w3.org/WAI/tutorials/page-structure/regions/) (read · 292 words · about 2 min)

## 2. CSS and the box model

**In simple words**

Picture a photo in a frame. The gap inside its frame protects the picture. A separate gap on the wall keeps frames apart.

**The technical way**

A **selector** chooses elements to style. Content, padding and border form a box. Margin separates neighbouring boxes. With `border-box`, the declared width includes padding and border. A `rem` follows the root font size. Dark text on pale paper provides contrast.

**See it**

```css
article { box-sizing: border-box; padding: 1rem; margin: 1rem auto; color: #171717; background: white; }
```

**Learn more (free)**

- [The CSS box model](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Box_model/Introduction) (read · 508 words · about 3 min)

## 3. Layout that can shrink

**In simple words**

Picture a shelf of exercise books. A narrow shelf needs a second row. A single wide board poking out would block the aisle.

**The technical way**

Normal flow stacks blocks. **Flexbox** arranges items along one axis. Grid arranges rows and columns. Use a gap between items. A maximum width caps long lines while allowing the container to shrink. A fixed width can push the page sideways.

**See it**

```css
.cards { display: flex; flex-wrap: wrap; gap: 1rem; max-width: 65ch; }
```

**Learn more (free)**

- [Basic concepts of flexbox](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Flexible_box_layout/Basic_concepts) (read · 3422 words · about 18 min)

## 4. Phone first

**In simple words**

Imagine arranging chairs in the smallest classroom first. Every pupil needs a usable place there. A bigger room lets you spread the same chairs out.

**The technical way**

Start with a single column at 360 pixels. Add columns when there is enough room. A **breakpoint** is a width where layout rules change. Tailwind breakpoint prefixes apply at that width and above. Compare the document’s width with the viewport in the browser’s device toolbar.

**See it**

```html
<div class="grid grid-cols-1 md:grid-cols-3">…</div>
<!-- One column on a 360px phone. -->
```

**Learn more (free)**

- [Responsive design with breakpoints](https://tailwindcss.com/docs/responsive-design) (read · 1646 words · about 9 min)

## 5. Tailwind utilities

**In simple words**

Think of the labels on measuring spoons. Each label stands for a known size. Two cooks using the same spoon measure the same amount.

**The technical way**

A utility class applies a small styling rule. In JSX write `className`. Tailwind’s default spacing unit is four pixels at the usual root size. Eleven units make a 44px target. GPIS AGENTS.md, Interface rules, requires a 44×44px touch target.

**See it**

```tsx
<a href="/projects" className="inline-flex min-h-11 min-w-11 items-center px-3">Projects</a>
```

**Learn more (free)**

- [Styling with utility classes](https://tailwindcss.com/docs/styling-with-utility-classes) (read · 3209 words · about 17 min)

## 6. Create a Next.js project

**In simple words**

Imagine opening a new exercise book for each subject. You put the timetable inside the cover. Work for another subject stays in its own book.

**The technical way**

A Next.js project has a package manifest, application source and public assets. The App Router reads routes from the app folder. Create the portfolio separately from your School Management System. TypeScript checks types and Tailwind supplies the utilities.

**See it**

```text
portfolio/
  package.json       commands and packages
  src/app/           pages and layouts
  public/            images served as files
```

**Learn more (free)**

- [Install and run a Next.js app](https://nextjs.org/docs/app/getting-started/installation) (read · 1839 words · about 10 min)

## 7. Routes and shared layouts

**In simple words**

Imagine three rooms opening onto one corridor. Each room has its own work. Everyone passes the same signs on the way in.

**The technical way**

A route segment is a folder. A page file provides that address’s content. A layout wraps the pages inside its folder. Next’s Link component changes pages using an ordinary accessible link. A small Client Component can read the current path with usePathname.

**See it**

```text
src/app/layout.tsx          shared header and footer
src/app/page.tsx            /
src/app/projects/page.tsx   /projects
```

**Learn more (free)**

- [Layouts and pages](https://nextjs.org/docs/app/getting-started/layouts-and-pages) (read · 1524 words · about 8 min)

## 8. Components and props

**In simple words**

Imagine writing name cards for a meeting. The card has the same shape for each visitor. Only the name and role change.

**The technical way**

A **component** is a function returning JSX. **Props** supply its inputs. Braces insert JavaScript values. Render an array with map and give each item a stable key. Keep a reusable project card in its own file.

**See it**

```tsx
function Card({ name }: { name: string }) { return <li>{name}</li>; }
const cards = ["School register", "Library"].map(name => <Card key={name} name={name} />);
```

**Learn more (free)**

- [Passing props to a component](https://react.dev/learn/passing-props-to-a-component) (read · 1520 words · about 8 min)

## 9. Metadata and language

**In simple words**

Imagine two closed folders on a desk. Their outside labels help you choose one. The first heading inside tells you which document you opened.

**The technical way**

The document title labels the browser tab. The page heading introduces the visible content. Set the language on the root html element so assistive technology can choose pronunciation. Export metadata from a server page or layout.

**See it**

```tsx
export const metadata = { title: "Esi’s learning journal" };
// In the root layout return <html lang="en"> with a body.
```

**Learn more (free)**

- [Page titles and metadata](https://nextjs.org/docs/app/getting-started/metadata-and-og-images) (read · 1450 words · about 8 min)

## 10. Keyboard navigation

**In simple words**

Picture reaching a counter with both hands full. A clear route helps you get there without moving obstacles. Each stop on the route must be visible.

**The technical way**

Tab moves between interactive controls. Shift+Tab goes backwards. Keep a visible focus indicator. A skip link lets a keyboard user jump past repeated navigation. A clickable div lacks the native keyboard behaviour of a link.

**See it**

```html
<a href="#main">Skip to content</a>
<nav>…</nav>
<main id="main"><h1>Projects</h1></main>
```

**Learn more (free)**

- [Bypass repeated blocks](https://www.w3.org/WAI/WCAG22/Understanding/bypass-blocks.html) (read · 1544 words · about 8 min)

## 11. Deploying from Git

**In simple words**

Imagine checking a proof before printing a school newsletter. Staff can read that copy while the public still sees the current edition. Publishing makes the approved edition available to everyone.

**The technical way**

A **deployment** builds a particular revision and serves it at an address. Vercel can build Git branches as previews. A push to the production branch updates the production deployment after a successful build. Keep credentials and private school data out of the portfolio.

**See it**

```text
feature branch → preview deployment → review
main branch    → production deployment → check the public address
```

**Learn more (free)**

- [Deploy from Git](https://vercel.com/docs/deployments/git) (read · 2331 words · about 12 min)

**Words to remember**

[Landmark](/glossary#landmark) · [Selector](/glossary#selector) · [Flexbox](/glossary#flexbox) · [Breakpoint](/glossary#breakpoint) · [Component](/glossary#component) · [Props](/glossary#props) · [Deployment](/glossary#deployment)
