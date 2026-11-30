# Lesson — Join the two

## 1. Authorise before calling

**In simple words**

A school clerk checks a staff badge and a class list. The clerk then asks another office for the result. The visitor never handles the clerk’s key. Selecting a different class starts a new check.

**The technical way**

Verify session claims and class access in the Next.js server before requesting FastAPI. GPIS AGENTS.md, security rules 2 and 8, describes verified role claims before database queries. Use the service token only on the server.

**See it**

A browser loads Class results. The Next.js server asks Python for that class. The response and browser requests contain no service credential.

**Learn more (free)**

- [Prevent secrets from entering a client module](https://nextjs.org/docs/app/getting-started/server-and-client-components#preventing-environment-poisoning) (read · 350 words · about 2 min)

## 2. Render three states

**In simple words**

A classroom cupboard can hold supplies, be empty or stay locked. A teacher writes a different message for each situation. An empty shelf can be checked. A locked door gives no count.

**The technical way**

Represent ready, empty and unavailable with distinct states. Valid results can contain null and an assessed zero. Keep a missing mark blank under GPIS D-10. An eligible mock score of 70 gives grade 2 under GPIS D-80.

**See it**

A successful empty response shows No results. A failed service shows Results unavailable and Retry. A returned null stays blank, and 0.00 stays visible.

**Learn more (free)**

- [Cancel a fetch with AbortSignal](https://developer.mozilla.org/en-US/docs/Web/API/AbortSignal) (read · 1518 words · about 8 min)

## 3. Rehearse the outage

**In simple words**

Two offices share a phone line. A clerk waits briefly before saying the line is down. The main office stays open. Once the line comes back, the clerk repeats the request.

**The technical way**

Bound the service read with a two-second deadline and an abort signal. Rehearse the same signed-in route while Python stops and restarts. Keep the web process running. A local observation describes local behaviour.

**See it**

The signed-in route shows 75.25, then Results unavailable with Retry, then 75.25 after restart. Record the three responses and the deadline.

**Learn more (free)**

- [Test service recovery deliberately](https://sre.google/sre-book/testing-reliability/#testing-disaster) (read · 398 words · about 2 min)

Browser → authorised Next.js server → bounded service read → ready, empty or unavailable.
