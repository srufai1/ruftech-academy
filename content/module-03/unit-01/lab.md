# Project 3.1 — Portfolio site

## What you are building and why

Make a public portfolio in `~/projects/portfolio` so a visitor can find your School Management System project and read your writing on a phone. Use public examples only.

## Steps (guided)

1. From `~/projects`, create a Next.js app named `portfolio`. Select TypeScript, ESLint, Tailwind, App Router and a `src/` directory. Choose npm. In `package.json`, set the dev command to `next dev -p 3001`. Commit your setup.

   **Hint.** The portfolio uses a different port from the school app.

2. In `src/app/layout.tsx`, set the site title and English language. Put a skip link first, followed by a header, navigation, `<main id="main">` and footer. Render `children` inside main.

   **Hint.** Check that the fragment on the skip link matches the main element’s ID.

3. Write the home page in `src/app/page.tsx`. Give it one heading and a short introduction. Describe informative images. For a purely decorative image use empty alternative text and `role="presentation"`.

   **Hint.** Say what someone learns from the image.

4. Start at 360px with a single column. Add space and columns on larger screens. Give every interactive target at least 44px in each direction.

   **Hint.** Inspect the box around the link, including its padding.

5. Build `src/app/projects/page.tsx`. Use a ProjectCard component and an array. Include the project name `school-system` and a paragraph explaining what it does.

   **Hint.** Use a stable name or ID as the key for each card.

6. Add `src/app/writing/page.tsx`. Include a list with at least one entry. Link Home, Projects and Writing from the shared navigation.

   **Hint.** The navigation belongs in the layout so it stays in the same place.

7. Move the navigation into a small Client Component. Use `usePathname()` and set `aria-current="page"` on the matching link.

   **Hint.** Inspect the link attributes on all three routes.

8. Test the three pages with the keyboard and check them at 360px. Fix missing focus, clipped text or sideways scrolling. Make at least six focused commits with messages that describe their purpose.

   **Hint.** Begin each keyboard walk in the address bar.

9. Push the portfolio to your GitHub account. Import it into Vercel. Save the public HTTPS address alone, on one line, in `deploy-url.txt`. Submit the address and a short note on the Academy project page.

   **Hint.** The owner will open your submitted site for the deployment review.

10. In `README.md`, add `## How to run` and `## Where it is deployed`. Explain each in at least 15 words. Include the local port and the public address. Commit the finished files.

    **Hint.** Ask whether a visitor could follow the instructions from a fresh checkout.

## Compare with GPIS

Read GPIS AGENTS.md, Interface rules. Inspect a labelled field on its login page. Explain how a keyboard user would reach the same control on your site.

## How to check your work

In a second terminal in `~/projects/portfolio`, run `npm run dev`. Leave it running. Install the browser once with `npm install -D playwright` and `npx playwright install chromium`. Run `npx academy doctor`.

```bash
npx academy check m3-p1
```

A pass covers the portfolio files, instructions, history, build, server HTML and mobile pages. Review the accuracy of your writing, image descriptions and keyboard experience yourself. The owner reviews the live deployment separately.
