import type { Metadata } from "next";
import { SetupView } from "@/components/views/setup-view";
import { SITE } from "@/config/site";

export const metadata: Metadata = { title: SITE.setup.title };

export default function SetupPage() {
  return <SetupView />;
}
