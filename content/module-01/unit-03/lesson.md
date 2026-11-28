# Processes, signals and ports

## 1. A program that is running

**In simple words**

A recipe can sit on a shelf all year. When someone cooks it, the kitchen fills with bowls and ingredients. Two cooks can use the same recipe and still make two separate meals.

**The technical way**

A file such as `server.mjs` is a program on disk. When you run it, Linux makes a [process](/glossary#process):
the program plus its memory, its open files and a number, the **PID** (process ID).

Every process was started by another process, its **parent**. The parent's number is the
**PPID**. Your terminal runs `bash`; when you type `node server.mjs`, `bash` is the parent.

- `ps -ef` lists every process: user, PID, PPID, start time, command.
- `ps -ef --forest` draws the family tree with `\_`.
- `pstree -p` draws the same tree in a shorter form.

```text
bash (4100)
 ├─ start.sh (4120)  ── ended; its children were adopted
 ├─ node server.mjs (4122)
 └─ leaky.sh (4121)
     ├─ sleep 6001 (4130)
     ├─ sleep 6001 (4135)
     └─ sleep 6001 (4140)
```

**See it**

```bash
ps -o pid,ppid,comm -p "$$"
```

**Learn more (free)**

[Inspecting process IDs](https://man7.org/linux/man-pages/man1/ps.1.html#EXAMPLES) (read · 154 words · about 1 min)

## 2. Foreground and background

**In simple words**

Think of waiting at a counter while a clerk fills in a form. Sometimes the clerk asks you to stay. Sometimes you can leave a request and carry on with another errand.

**The technical way**

A command in the **foreground** holds your terminal until it ends. Add `&` to run it in the
**background**: you get the prompt back at once.

- `jobs` lists the background jobs of this terminal. `fg` brings one back to the foreground.
- **Ctrl+C** asks the foreground program to stop. **Ctrl+Z** pauses it.
- Closing the terminal usually ends its children too. `nohup` starts a program that keeps
  running after the terminal closes. That is useful, and it is also how forgotten servers
  pile up.

**See it**

```bash
sleep 3 &
jobs
```

**Learn more (free)**

[Foreground and background jobs](https://man7.org/linux/man-pages/man1/bash.1.html#JOB_CONTROL) (read · 1002 words · about 6 min)

## 3. Signals

**In simple words**

A referee blows a whistle to stop a game. Players can put the ball away and walk off. Cutting the lights gives them no time to finish.

**The technical way**

You stop a process by sending it a [signal](/glossary#signal), a small numbered message.

| Signal | Number | Meaning |
| :--- | :--- | :--- |
| `TERM` | 15 | "Please stop." The program can save its work and close its files first |
| `INT` | 2 | What Ctrl+C sends. Most programs treat it like `TERM` |
| `KILL` | 9 | "Stop now." The program cannot catch it and cannot clean up |
| `STOP` | 19 | Pause. The program does not end |

- `kill PID` sends `TERM`. `kill -KILL PID` (or `kill -9`) sends `KILL`.
- `pkill -f 'text'` sends `TERM` to every process whose command line contains the text.
  `pgrep -f 'text'` shows which PIDs that would be. Run `pgrep` first.

Always `TERM` first, wait a few seconds, check, and use `KILL` only if the program does not
end. A program killed with `KILL` while it writes a file can leave the file half written.

**See it**

```bash
sleep 60 &
pid=$!
kill -TERM "$pid"
```

**Learn more (free)**

[Sending a signal to a process](https://man7.org/linux/man-pages/man1/kill.1.html#DESCRIPTION) (read · 170 words · about 1 min)

## 4. Children that are never collected

**In simple words**

A teacher keeps sending pupils to fetch more chairs. Sending the pupils back will never empty the hall while the teacher keeps asking. Find the person who starts each trip.

**The technical way**

When a parent ends before its children, the children do not end. They are **adopted** by
PID 1, the first process of the system (on WSL, a small `init` process).

A badly written script can start children in a loop and never wait for them. Each one is
small, but the number grows every few seconds, and the laptop gets slower every hour.

If you kill only the children, the parent makes new ones. Find the **parent** in the tree and
stop it first. Then stop the children it left behind.

**See it**

```bash
ps -o pid,ppid,comm --ppid "$$"
```

**Learn more (free)**

[When a child changes state](https://man7.org/linux/man-pages/man2/wait.2.html#DESCRIPTION) (read · 1145 words · about 6 min)

## 5. Ports and addresses

**In simple words**

A school office has a street address and a numbered desk. You need both to reach the right clerk. A clerk sitting at the next desk cannot hear the queue at yours.

**The technical way**

A server **listens** on an **address** and a [port](/glossary#port). The port is a number from 1 to 65535.
Only one process can listen on the same address and port. A second one fails with
`EADDRINUSE` — "address already in use".

| Address | Who can connect |
| :--- | :--- |
| `127.0.0.1` | This machine only (the **loopback** address) |
| `127.0.0.2` | Also this machine only, but a **different** address from `127.0.0.1` |
| `0.0.0.0` | Every address this machine has, so other machines too |

`ss -ltnp` lists listening sockets: `-l` listening, `-t` TCP, `-n` numbers instead of names,
`-p` the process. Read the address column **and** the port column.

```text
LISTEN 0 511 127.0.0.2:8081 0.0.0.0:* users:(("node",pid=4122,fd=21))
             ─────────┬────            ──────┬────────────────────────
             address and port            which process holds it
```

**See it**

```bash
ss -ltn
```

**Learn more (free)**

[Listening sockets with ss](https://man7.org/linux/man-pages/man8/ss.8.html#OPTIONS) (read · 1348 words · about 7 min)

## 6. Asking a server

**In simple words**

Knock on a classroom door and listen. An immediate reply tells you someone heard you. A silent wait and an immediate refusal are different clues.

**The technical way**

`curl` sends a request and prints the answer.

- `curl -s URL` prints only the body. `curl -i URL` adds the status line and headers.
- `--max-time 3` gives up after three seconds.

Two errors that look alike, but mean different things:

| Message | Exit code | Meaning |
| :--- | :--- | :--- |
| `Failed to connect … Couldn't connect to server` ("connection refused") | 7 | Nothing listens on that address and port |
| `Operation timed out` | 28 | Something may be there, but nothing answered in time |

**See it**

```text
curl: (7) Failed to connect to 127.0.0.1 port 8086
```

**Learn more (free)**

[Time limits and connection errors](https://man7.org/linux/man-pages/man1/curl.1.html#EXIT_CODES) (read · 1024 words · about 6 min)

## 7. In GPIS

**In simple words**

Suppose a library desk is already occupied. Opening another desk may help the queue today. It leaves the first desk occupied until someone finds out why.

**The technical way**

`npm run dev` starts the GPIS development server, which listens on port 3000. If an old copy
still holds 3000, Next.js says so and offers another port. Taking the other port hides the old
copy; it does not remove it. Stop the server with Ctrl+C in its own terminal, not by closing
the window. GPIS AGENTS.md, “Engineering discipline”, gives this rule. "Never change working code merely to make an error
message disappear."

**See it**

```bash
ss -ltnp | grep :3000
```

**Learn more (free)**

[Finding a process by its command](https://man7.org/linux/man-pages/man1/pgrep.1.html#EXAMPLES) (read · 68 words · about 1 min)
