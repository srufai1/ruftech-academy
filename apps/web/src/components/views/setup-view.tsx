import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/config/site";

const copy = SITE.setup;

function Commands({ children }: { children: string }) {
  return <pre className="rounded-lg border bg-muted p-3 text-sm whitespace-pre-wrap wrap-anywhere"><code>{children}</code></pre>;
}

function Step({ title, open, children }: { title: string; open?: boolean; children: React.ReactNode }) {
  return (
    <details open={open} className="rounded-xl border bg-card px-4">
      <summary className="flex min-h-11 cursor-pointer items-center justify-between gap-2 py-2 font-medium">
        {title}<ChevronDown aria-hidden="true" className="size-4 shrink-0" />
      </summary>
      <div className="space-y-3 pb-4">{children}</div>
    </details>
  );
}

function GuideLink({ href, children }: { href: string; children: string }) {
  return <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={href} target="_blank" rel="noreferrer">{children}</a>;
}

export function SetupView() {
  return (
    <article className="mx-auto max-w-3xl space-y-4">
      <Link href="/map" className="inline-flex min-h-11 items-center text-sm text-muted-foreground underline underline-offset-4">{SITE.nav[0].label}</Link>
      <h1 className="text-xl font-semibold">{copy.title}</h1>
      <p className="text-muted-foreground">{copy.intro}</p>
      <Step title={`1. ${copy.windows.title}`} open>
        <p>{copy.windows.intro}</p>
        <GuideLink href="https://learn.microsoft.com/en-us/windows/wsl/install">{copy.windows.link}</GuideLink>
        <p>{copy.windows.next}</p>
      </Step>
      <Step title={`2. ${copy.tools.title}`}>
        <p>{copy.tools.intro}</p>
        <Commands>{"sudo apt update\nsudo apt install git"}</Commands>
        <GuideLink href="https://code.visualstudio.com/docs/remote/wsl">{copy.tools.editor}</GuideLink>
        <GuideLink href="https://learn.microsoft.com/en-us/windows/dev-environment/javascript/nodejs-on-wsl">{copy.tools.node}</GuideLink>
        <p>{copy.tools.verify}</p>
        <Commands>{"git --version\nnode --version"}</Commands>
        <p>{copy.tools.project}</p>
        <Commands>{"mkdir -p ~/projects/school-system\ncd ~/projects/school-system\ncode ."}</Commands>
      </Step>
      <Step title={`3. ${copy.checker.title}`}>
        <p>{copy.checker.intro}</p>
        <Commands>{"npm init -y"}</Commands>
        <p>{copy.checker.release}</p>
        <Commands>{"npm install -D https://github.com/srufai1/ruftech-academy/releases/download/checker-v0.1.0/ruftech-academy-checker-0.1.0.tgz"}</Commands>
        <Step title={copy.checker.fallback}>
          <p>{copy.checker.fallbackDetail}</p>
          <Commands>{"git clone https://github.com/srufai1/ruftech-academy.git ~/projects/academy-course\ncd ~/projects/academy-course\nnpm ci\nnpm run pack:checker"}</Commands>
          <p>{copy.checker.fallbackInstall}</p>
          <Commands>{"cd ~/projects/school-system\nnpm install -D ~/projects/academy-course/packages/checker/release/ruftech-academy-checker-0.1.0.tgz"}</Commands>
        </Step>
        <Commands>{"npx academy doctor"}</Commands>
        <p>{copy.checker.ready}</p>
        <p>{copy.checker.connect}</p>
        <Commands>{"npx academy login --url=https://YOUR-ACADEMY-ADDRESS"}</Commands>
        <p>{copy.checker.lab}</p>
      </Step>
      <section id="browser" tabIndex={-1} aria-labelledby="browser-setup" className="scroll-mt-4 space-y-3 rounded-xl border bg-card p-4">
        <h2 id="browser-setup" className="font-semibold">{copy.browser.title}</h2>
        <p>{copy.browser.intro}</p>
        <Commands>{"npm install -D playwright\nnpx playwright install chromium\nnpx academy doctor"}</Commands>
        <p>{copy.browser.ready}</p>
      </section>
      <Button asChild size="lg" className="w-full sm:w-auto"><Link href="/learn/m1-u1">{copy.firstLesson}</Link></Button>
    </article>
  );
}
