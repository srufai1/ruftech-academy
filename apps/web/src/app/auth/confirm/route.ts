import { redirect } from "next/navigation";
import { confirmEmailLink } from "@/lib/auth/confirm";
import { createClient } from "@/lib/supabase/server";

/**
 * GET /auth/confirm — where Supabase's email links land (password reset).
 * Two link styles are accepted:
 *   ?token_hash=…&type=recovery   (the recommended email template; works on any device)
 *   ?code=…                       (Supabase's default template; works in the browser that asked)
 * On success the learner is signed in and sent to `next`, a path on this site only.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const supabase = await createClient();
  redirect(await confirmEmailLink(url.searchParams, supabase?.auth));
}
