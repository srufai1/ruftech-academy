# Project — Serve the read-only FastAPI projection

Continue in `~/projects/school-system` with the virtual environment active. Build a reporting service for your marked practice database. Use synthetic data. Try each step for 30 minutes before opening its hint.

1. Commit `requirements.md`, `spec.md` and `decisions.md` under `docs/plans/P.4/` before the first change to any of the three implementation paths below.

   **Hint.** Plan a 401 response that leaves the reader uncalled, and distinguish a known empty class from an unknown one.

2. Write the forward results-reader migration. The login role `results_reader` has no elevated role memberships or BYPASSRLS. It can select only the published reporting view in public.

   **Hint.** Keep the view’s projected fields explicit. Grant no ability to read base tables or modify scores. Retain their row-level security policies.

3. Use ordered persistent synthetic rows for class 910001 and term 910001. Total 75.25 belongs to student 910001. Student 910002 has total null. Prepare known empty class 910003 and leave 999999 unknown.

   **Hint.** Read submitted course data for the term membership. To represent an empty recognised class in the view, the course can use a row with a null student ID and omit that row from the response.

4. Implement `app.py` and run the GET contract below. Authenticate a bearer before reading. Use only the reader connection from your local environment.

   **Hint.** Read the configured token and reader connection on the server. Use parameterised queries and a short local connection timeout.

5. In `tests/test_api.py`, prove that a denied request never reads the projection. Simulate database unavailability and check that the message has no internal detail.

   **Hint.** Inject a reader in your app factory. A storage failure gives 503 with detail Results unavailable. Use the test client in your active environment.

6. Commit the files and run the required check with the service running. Compare the optional Docker result separately.

   **Hint.** Start on 127.0.0.1 port 8000. The optional container also starts the same app with port 8001 bound only to host loopback.

### Exact milestone implementation paths

- `services/results/app.py`
- `services/results/tests/test_api.py`
- `supabase/migrations/20261004000000_results_reader.sql`

Use **Problem**, **Users**, **Must have**, **Not now** and **How we will know it works** in requirements. Use **Screens or commands**, **Data**, **Rules**, **Edge cases** and **Tests I will write** in the specification. Give at least two decisions separate level-two headings such as `## D-1: Restricted reader`, with **Context**, **Options**, **Choice** and **Why**.

### Service contract

The view is `public.published_class_results(class_id,term_id,student_id,total)`. The API is `GET /results/class/910001?term=910001`. With a valid bearer it returns:

```json
{"class_id":910001,"term_id":910001,"rows":[{"student_id":910001,"total":"75.25"},{"student_id":910002,"total":null}]}
```

Rows are sorted by student ID. A known empty class returns 200 and `rows: []`. A wrong or missing bearer gets 401. An unknown scope gets 404. An invalid integer parameter gets 422.

In your local shell set `RESULTS_SERVICE_TOKEN` and `RESULTS_READER_DSN`. Use a freshly generated random token and connect as the dedicated reader. Keep both values private. The normal checker database connection still needs the practice marker and its existing setup.

```sh
cd ~/projects/school-system/services/results
python -m pytest -q tests/test_api.py
python -m uvicorn app:app --host 127.0.0.1 --port 8000
```

## How to check your work

Run from the school project with the same service token available to the checker.

```sh
cd ~/projects/school-system
npx academy check py-p4
```

A pass verifies the plan order, running API, least-privilege projection and Python tests.

### Optional Docker check

Build the same service from your pinned requirements. Set the container process to listen on its own port 8000, and publish only `127.0.0.1:8001:8000`. Pass the two private values through the container environment. Use the correct reader host from inside the container. Keep the non-container Python service on port 8000 running for comparison.

```sh
npx academy check py-p4-docker
```

The optional check compares authorised and refused loopback responses. Stop both practice processes after checking.
