import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

/** A raised, whole-row link with a title, one short line and a chevron. */
export function RaisedRow({ href, title, line, icon, children, className, wrap = false }: {
  href: string; title: string; line?: string; icon?: React.ReactNode; children?: React.ReactNode; className?: string; wrap?: boolean;
}) {
  return (
    <Link href={href} className={cn("flex min-h-16 min-w-0 items-center gap-3 rounded-xl border bg-card px-4 py-3 outline-none transition-colors hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/40", className)}>
      {icon ? <span aria-hidden="true" className="shrink-0">{icon}</span> : null}
      <span className="min-w-0 flex-1">
        <span className={cn("block font-medium", wrap ? "wrap-anywhere" : "truncate")}>{title}</span>
        {line ? <span className={cn("block text-sm text-muted-foreground", wrap ? "wrap-anywhere" : "truncate")}>{line}</span> : null}
        {children}
      </span>
      <ChevronRight aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
    </Link>
  );
}
