# Lab — Project 1.3: Processes and ports

**Level:** guided. **Time:** about 240 minutes.

## What you are building and why

The office status server "is running", but nobody can open it. And the office laptop gets
slower every hour. Find out what is running, collect the evidence, then fix it — in that
order.

## Start

The checker uses `m1-p3` as this project’s code.

```bash
npx academy init m1-p3
```

This creates the folder `~/academy-labs/m1-p3/office-server`. Work inside it.

```bash
cd ~/academy-labs/m1-p3/office-server
```

`init` starts nothing. You start the programs yourself:

```bash
./start.sh
```

Expected: `started`. To start the lab again, stop the programs you started, then run the
`init` command again with `--reset`.

What is in the folder:

| Name | What it is |
| :--- | :--- |
| `server.mjs` | The status server. It reads `server.conf` and writes its PID to `server.pid` |
| `server.conf` | The address (`host=`) and port (`port=`) the server listens on |
| `leaky.sh` | A helper that `start.sh` also starts |
| `start.sh` | Starts `leaky.sh` and the server in the background |
| `README.txt` | What the server should do |
| `evidence.md` | Four headings for your evidence |
| `debug/` | For the debugging lab; leave it for now |

## What "done" means

| # | Requirement |
| :--- | :--- |
| 1 | `evidence.md` shows the process tree **before** you stopped anything |
| 2 | `leaky.sh` is not running, and none of its `sleep 6001` children are |
| 3 | You stopped them with `TERM`, and wrote the commands down |
| 4 | `server.conf` holds `host=127.0.0.1` and `port=8080`, and nothing else changed |
| 5 | The server answers `ok` at `http://127.0.0.1:8080/health` |
| 6 | Nothing listens on the old address and port |
| 7 | `server.mjs`, `leaky.sh` and `start.sh` are unchanged |

## Steps (guided)

1. Run `./start.sh`.

   **Hint.** Run from the seeded office directory.

2. Read `README.txt`. Try `curl` on the address it gives. Write down the exact error.

   **Hint.** Copy the address from the README exactly.

3. Save the process tree into `evidence.md`, under `## Process tree`. You can append command
   output to the file: `ps -ef --forest >> evidence.md`, then tidy it in `nano`.

   **Hint.** Match each child with the parent ID shown beside it.

4. Save the listening sockets under `## Listening sockets` (`ss -ltnp`).

   **Hint.** Read both the local address and port.

5. Find the parent of the `sleep 6001` processes. Its PID is in the PPID column.

   **Hint.** Follow the PPID back to the script that starts each child.

6. Stop the parent with `TERM`. Then stop the children it left, with `TERM`. Prove with
   `pgrep` that none is left. Write every command under `## Signals I sent`.

   **Hint.** Record the PIDs before stopping the parent.

7. Read `server.conf`. Edit it with `nano`.

   **Hint.** Compare the two configuration lines with the README.

8. Stop the server with the PID in `server.pid`. Start it again with `node server.mjs &`.

   **Hint.** Check the saved PID still identifies this lab’s Node process.

9. `curl` again. Check the old address and port too.

   **Hint.** Give each request a short time limit.

10. Finish `evidence.md`: under `## What was wrong`, explain each fault in your own words.

   **Hint.** Separate your observations from your explanation.

## Compare with GPIS

In your read-only copy of GPIS, open `package.json`. Find the `dev` script. Which command
starts the development server? Which port does it use when nothing else is set? Add two
sentences at the end of `evidence.md`.

## How to check your work

Leave the fixed server running, then:

```bash
npx academy check m1-p3
```

Fix what fails and run it again. Every run is recorded; a failed run costs nothing. A pass confirms every required line in the project check.
