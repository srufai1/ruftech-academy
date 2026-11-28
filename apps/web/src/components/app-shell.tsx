"use client";

import { usePathname } from "next/navigation";
import { ShellView } from "@/components/views/shell-view";

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return <ShellView pathname={pathname}>{children}</ShellView>;
}
