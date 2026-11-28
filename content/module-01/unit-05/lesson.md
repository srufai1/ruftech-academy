# How the web works: one request's journey

## 1. Clients and servers

**In simple words**

In a school office, a pupil asks for a form. A clerk finds the form and hands it over. The person asking and the person answering have different jobs.

**The technical way**

A [client](/glossary#client) (your browser, or `curl`) sends a **request**. A **server** sends back a
**response**. Every page you see is the end of this conversation, often repeated many times.

A URL has parts:

```text
https://ruftech-academy.vercel.app:443/sign-in?next=/learn
└─┬──┘   └──────────┬────────────┘ └┬┘ └──┬──┘ └───┬────┘
scheme            host            port  path    query
```

The port is usually not written: `https` means 443, `http` means 80.

**See it**

```text
GET /sign-in → server → 200 OK
```

**Learn more (free)**

[Who sends and receives HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview#components_of_http-based_systems) (read · 627 words · about 4 min)

## 2. Finding the server: DNS

**In simple words**

Think of looking up a friend in your address book. The name helps you find the house number. If the family moves, an old address can lead you to the wrong door.

**The technical way**

Computers connect to **addresses** such as `76.76.21.21`, not to names. [DNS](/glossary#dns) turns a name
into an address. Your laptop asks a **resolver** (usually your internet provider's), which
finds the answer and remembers it.

- An **A** record gives an IPv4 address; **AAAA** an IPv6 address; **CNAME** says "this
  name is another name, ask for that one".
- Every answer has a [TTL](/glossary#ttl) (time to live): how many seconds it may be remembered.

`dig +short host` prints only the addresses. `dig host` prints the whole answer, with the
`ANSWER SECTION` and the TTL.

**See it**

```bash
dig +short example.com
```

**Learn more (free)**

[Looking up a hostname](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work#dns_lookup) (read · 201 words · about 2 min)

## 3. Connecting: TCP

**In simple words**

At the start of a phone call you say hello. Your friend replies and you let them know you can hear them. Now both sides are ready to talk.

**The technical way**

With the address, your laptop opens a **TCP connection** to the address and port. The two
sides exchange three small packets (the handshake) to agree to talk. If nothing listens on
that port, the connection is refused, as you saw in unit 1.3.

**See it**

```text
Client → SYN
Server → SYN-ACK
Client → ACK
```

**Learn more (free)**

[The TCP handshake](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work#tcp_handshake) (read · 93 words · about 1 min)

## 4. Trusting: TLS

**In simple words**

Suppose the school sends a driver to collect you. You check their school badge before handing over your note. Then you put the note in a sealed envelope.

**The technical way**

On `https`, the next step is **TLS**. The server shows a **certificate**: which names it
covers, who signed it (the **issuer**), and when it is valid (`notBefore`, `notAfter`). Your
laptop checks all three. Then both sides agree on keys, and everything after is encrypted.

What HTTPS protects: the path, the headers, the body — so passwords and cookies. What it does
**not** hide: which address you connect to, and the host name (DNS and TLS both show it).

```bash
openssl s_client -connect host:443 -servername host </dev/null
```

prints the certificate. `openssl x509 -noout -subject -issuer -dates` keeps the four lines
that matter.

**See it**

```bash
curl -Iv https://example.com
```

**Learn more (free)**

[Authenticating the server](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Transport_Layer_Security#server_authentication) (read · 105 words · about 1 min)

## 5. Speaking: HTTP

**In simple words**

A request slip has a destination, a question and sometimes an attachment. The reply has a short result at the top. You read that before deciding what to do with the pages inside.

**The technical way**

Inside the connection the client sends a request: a **method** (`GET` to read, `POST` to
send a form), a path, and **headers**. The server answers with a **status**, headers and a
body.

| Status | Meaning | Example |
| :--- | :--- | :--- |
| 2xx | It worked | `200 OK` |
| 3xx | Go elsewhere; the `location` header says where | `302` to `/sign-in` |
| 4xx | The request was wrong | `401` not signed in, `404` not found |
| 5xx | The server failed | `500` the app failed, `502` the app gave no valid answer |

Headers to know: `content-type` (what the body is), `set-cookie` (store this), `cache-control`
(how long it may be kept), `location` (where to go). `curl -sI url` prints only the status and
headers. `curl -v url` prints the whole conversation.

**See it**

```text
GET /sign-in HTTP/1.1
Host: ruftech-academy.vercel.app
```

**Learn more (free)**

[Parts of an HTTP message](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Messages#anatomy_of_an_http_message) (read · 192 words · about 1 min)

## 6. The edge

**In simple words**

A local book depot keeps copies of popular textbooks. A pupil nearby gets a copy without waiting for the main warehouse. A book the depot lacks must come from farther away.

**The technical way**

A hosting platform such as Vercel answers first, from a server near you: the **edge**. TLS
ends there. Files that are the same for everyone (images, CSS, some pages) come from its cache.
Everything else is passed to a **function** that runs the app.

**See it**

```text
Cache hit: browser → edge → browser
```

**Learn more (free)**

[Managed caches at the edge](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching#managed_caches) (read · 288 words · about 2 min)

## 7. The app

**In simple words**

A clerk reads your request and prepares a letter for you. A visitor slip tells the clerk which visit this belongs to. Someone arriving with a different slip may receive a different letter.

**The technical way**

The Next.js server builds the page or runs an action. It reads the session **cookie** to know
who you are.

**See it**

```text
Session cookie → server checks session → page
```

**Learn more (free)**

[How requests carry session state](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview#http_is_stateless_but_not_sessionless) (read · 90 words · about 1 min)

## 8. The database

**In simple words**

A records room has shelves of class lists. A clerk asks for the entries needed for a particular job. The keeper checks which entries the clerk may take.

**The technical way**

The app asks Supabase (PostgreSQL) for the data over the network. The browser never talks to
it in this design. The database decides which rows this user may see.

**See it**

```text
Class register request → authorised rows → page
```

**Learn more (free)**

[How row security limits returned rows](https://www.postgresql.org/docs/current/ddl-rowsecurity.html#DDL-ROWSECURITY) (read · 2372 words · about 12 min)

## 9. Back to the browser

**In simple words**

A stage crew gets a script first. Then it fetches the costumes, scenery and props named in the script. Seeing the script arrive does not mean the stage is ready.

**The technical way**

The browser receives HTML, then asks for the CSS, JavaScript and images it names — more
requests, each with the same journey. It stores cookies, draws the page, and keeps a copy in
its own cache.

```text
Browser ──1 DNS──▶ resolver           cache? DNS answers are kept for the TTL
Browser ──2 TCP + 3 TLS──▶ edge       cache? the edge may answer from its cache
edge ──4──▶ app function              cache? the app may keep data it fetched
app ──5──▶ database                   (no cache: the source of truth)
database ──6──▶ app ──7──▶ edge ──▶ browser   cache? the browser keeps a copy
```

**See it**

```text
Read HTML → request linked stylesheet → draw page
```

**Learn more (free)**

[Parsing the response](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/How_browsers_work#parsing) (read · 867 words · about 5 min)

## 10. Caches at every hop

**In simple words**

Two classrooms copy the same timetable onto their walls. When the office changes the timetable, an old copy can remain in one room. Ask which copy someone read.

**The technical way**

A cache saves time, and a stale cache hides a change. When "nothing changed", ask which cache
answered.

| Cache | How you see it |
| :--- | :--- |
| Browser | `curl` shows the new page, the browser the old one |
| DNS | The TTL in `dig` |
| Edge | Headers such as `age`, `cache-control`, `x-vercel-cache: HIT` |
| App data | Only the developer sees it, in the code and logs |

**See it**

```text
Cache-Control: max-age=60
```

**Learn more (free)**

[When a cached response becomes stale](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching#fresh_and_stale_based_on_age) (read · 295 words · about 2 min)

## 11. In GPIS

**In simple words**

A receptionist can leave a blank form on a public shelf. A completed form with a child’s details must go straight to the family. The next visitor should only see the blank form.

**The technical way**

GPIS signs in with a `POST` handled on the server. The session lives in a cookie. Pages with
a student's private data are built for each request and never stored in a shared edge cache:
the next visitor must never receive someone else's page.

**See it**

```text
Cache-Control: private, no-store
```

**Learn more (free)**

[Keeping personalised responses private](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching#do_not_share_with_others) (read · 59 words · about 1 min)
