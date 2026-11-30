# Project — Repair the three-layer stack

Use synthetic records. From `~/projects/school-system`, run `npx academy init m7-p5` and enter `~/academy-labs/m7-p5/stack`. Choose the written path with the supplied logs or also try the live Docker path. Try each step for 30 minutes before opening its hint.

1. Check `compose.yaml` and executable `start.sh` in the seed. Trace one health request from the proxy to the query.

   **Hint.** Only the proxy publishes a loopback port. Locate where it forwards the request, where the app reads its file and where it borrows a database connection.

2. Write `diagnosis.md` with **Observe**, **Possible causes**, **Tests**, **Cause** and **Fix**. Put 20 or more words under each heading.

   **Hint.** Read `supplied-logs.txt`. Identify evidence for all three failures and give a functional retest after a restart. You can write the report without Docker.

3. Write `repaired-map.csv` with the header `symptom,layer,fixed`. Include `404,proxy,/health`, `EACCES,config,readable` and `pool_timeout,database,released`.

   **Hint.** Explain why those results address separate layers in your diagnosis.

4. If you use Docker, start the stack, repair the three boundaries and verify a full restart using the steps below.

   **Hint.** Run only the local practice stack. A first success cannot show that the app returned the connection.

5. Run the main check from the stack folder.

   **Hint.** A pass verifies the files, written evidence and repaired outcomes. The health result belongs to the Docker check.

## Live Docker path

1. From the stack folder run `./start.sh`. Open `http://127.0.0.1:3185/health` or run `curl -i http://127.0.0.1:3185/health`.

   **Hint.** A 404 can come from the upstream path. Inspect `docker compose logs app`.

2. Correct the upstream, make the config readable by the app’s user and return the borrowed connection. Rebuild or restart the affected service after each change.

   **Hint.** The mounted config is owned by your current UID and is read-only in the container. Add the owner read bit with `chmod u+r fixture.json`. Release the client inside a cleanup path.

3. Use `node snapshot.mjs before`, `docker compose restart`, `docker compose up -d --wait`, and `node snapshot.mjs after`. Keep the stack running for the check.

   **Hint.** The two timestamps must differ for proxy, app and database. Three requests to the health route must all return HTTP 200 and `{"route":true,"config":true,"query":1}`.

4. Run `npx academy check m7-p5-docker`. After checking, stop the rehearsal using `docker compose down`.

   **Hint.** The checker compares recorded start times with Docker and runs the three sequential queries through the proxy.

## How to check your work

```sh
npx academy check m7-p5
```

A pass verifies the supplied-log diagnosis. The live Docker result verifies restarted services and three working queries.
