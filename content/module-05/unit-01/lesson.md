# Lesson — A staff badge with two clocks

## 1. Resolve the school username

**In simple words**

A staff member tells the receptionist their short name. The receptionist checks a private list before handing out a badge. The visitor hears the same response if the name or the check fails.

**The technical way**

Resolve the normalised username on the server. Use the account identity to sign in through Supabase Auth. The caller sees the same safe failure for an unknown name and a wrong password (D-13, D-170).

**See it**

A submitted school username can resolve to an Auth identity in a private server step. A password stays exactly as typed. A failed response does not expose the lookup result.

**Learn more (free)**

- [Password-based login](https://supabase.com/docs/guides/auth/passwords) (read · 3822 words · about 20 min)

## 2. Authorise each private request

**In simple words**

A staff badge names its owner. A door attendant also checks whether that staff member is still assigned to the room. A printed label alone cannot open a door.

**The technical way**

Verify the session before querying protected data (GPIS AGENTS.md, security rule 8). Check active staff and the role in app_metadata. Missing, unknown and profile-only roles give no access.

**See it**

roleFor returns admin for a verified, active administrator. It returns null for the same claims after the staff member is made inactive. An ordinary form cannot choose the request’s role.

**Learn more (free)**

- [Verify sessions in server code](https://supabase.com/docs/guides/auth/server-side/nextjs) (read · 4888 words · about 25 min)

## 3. Keep two clocks separate

**In simple words**

A school office waits before trying a combination lock again. The break starts when the final wrong try happens. A different clock says how long a signed-in desk has been left alone.

**The technical way**

D-170 starts a fixed 30-minute **lockout** after five failures. A successful login before the lock resets the count. The **idle timeout** in D-177 warns after 58 minutes and expires at 60. D-204 shows time left from the server deadline.

**See it**

For a fifth failure at 09:00, retries at 09:10 and 09:29 keep 09:30 as the deadline. At 09:30 a valid request can succeed. A browser countdown can display zero without changing the stored lock.

**Learn more (free)**

- [Session lifetime and inactivity](https://supabase.com/docs/guides/auth/sessions) (read · 1886 words · about 10 min)

**One protected request**

```text
School username → verified session → active staff role → permitted action
```

**Words to remember**

[Lockout](/glossary#lockout) · [Idle timeout](/glossary#idle-timeout)
