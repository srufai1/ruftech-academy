import { safeNext } from "./messages.ts";

type EmailAuth = {
  exchangeCodeForSession(code: string): Promise<{ error: unknown }>;
  verifyOtp(input: { type: "recovery"; token_hash: string }): Promise<{ error: unknown }>;
};

export async function confirmEmailLink(query: URLSearchParams, auth?: EmailAuth): Promise<string> {
  const token = query.get("token_hash");
  const code = query.get("code");
  const next = safeNext(query.get("next"), "/reset-password");
  if (auth && token && token.length <= 200 && query.get("type") === "recovery") {
    if (!(await auth.verifyOtp({ type: "recovery", token_hash: token })).error) return next;
  } else if (auth && code && code.length <= 200) {
    if (!(await auth.exchangeCodeForSession(code)).error) return next;
  }
  return "/forgot-password?link=expired";
}
