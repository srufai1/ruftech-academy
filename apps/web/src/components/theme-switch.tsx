"use client";

import { Moon, Sun } from "lucide-react";
import { SITE } from "@/config/site";
import { Button } from "@/components/ui/button";

export function ThemeSwitch() {
  function toggle() {
    const mode = document.documentElement.dataset.mode === "dark" ? "light" : "dark";
    document.documentElement.dataset.mode = mode;
    try { localStorage.setItem("academy-theme", mode); } catch { /* Session-only choice. */ }
  }
  return (
    <Button type="button" variant="ghost" size="icon" onClick={toggle}>
      <span className="light-choice"><Moon aria-hidden="true" /><span className="sr-only">{SITE.theme.dark}</span></span>
      <span className="dark-choice"><Sun aria-hidden="true" /><span className="sr-only">{SITE.theme.light}</span></span>
    </Button>
  );
}
