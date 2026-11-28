import { ThemeSwitch } from "@/components/theme-switch";
import Link from "next/link";
import { SITE } from "@/config/site";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-sm flex-col px-4">
      <header className="flex items-center justify-between border-b"><Link href="/" className="flex min-h-12 items-center font-semibold">{SITE.name}</Link><ThemeSwitch /></header>
      <main className="flex flex-1 flex-col justify-center py-8">{children}</main>
    </div>
  );
}
