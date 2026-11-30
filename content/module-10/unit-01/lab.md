# Project — Port the typed results core

Continue in `~/projects/school-system` with the existing TypeScript calculations. Build the same public results in Python 3.11 or newer.

1. Create a local Python virtual environment and activate it before running Python and the checker. Record the installed versions of FastAPI, uvicorn, psycopg, pytest, httpx and mypy in `services/results/requirements.txt`.

   **Hint.** Use a project-specific .venv and add it to .gitignore. Use the bracketed binary extra when installing psycopg.

2. In `services/results/results_core.py` export `grade(score)`, `competition_ranks(totals)`, `calculate_total(marks,exam_max)` and `aggregate(offerings)`. Use the exact interfaces below.

   **Hint.** Port one case at a time. Start with the remark bands from unit 2.1 and a shared position from unit 2.2.

3. Write `services/results/tests/test_core.py`. Include the module 2 grade, tie and mark fixtures and the unit 8.2 incomplete and cutoff-tie cases.

   **Hint.** Compare exact outputs. Use Decimal values made from strings and verify that a missing part differs from ABS and a real zero.

4. Run pytest and strict mypy inside `services/results`, then commit the source, tests and requirements.

   **Hint.** Ensure the virtual environment is active when running the checker from the school project.

### Create and activate the environment

```sh
cd ~/projects/school-system
python3 -m venv .venv
. .venv/bin/activate
python -m pip install fastapi uvicorn 'psycopg[binary]' pytest httpx mypy
mkdir -p services/results
python -m pip freeze > services/results/requirements.txt
```

### Calculation interface

- `grade(Decimal)` returns the report-card remark from unit 2.1. The inclusive bands 80, 70, 65, 60, 55, 50, 45, 40 and 0 give Highest, Higher, High, High Average, Average, Low Average, Low, Lower and Lowest (GPIS D-01).
- `competition_ranks` takes Decimal totals and returns integer positions in the original order. The list [80, 90, 90] returns [3, 1, 1] under GPIS D-02.
- `calculate_total` takes a dictionary with `individual`, `classTest`, `group`, `project`, `exam`, and a Decimal maximum as its second argument. Each mark is Decimal, None or ABS. Return `caRaw`, `caScaled`, `examScaled` and `total` as Decimal or None, with boolean `complete` and `hasAbsence`. Complete records each part as a number or ABS. A numeric total needs all parts to be numeric. Use the scaling from GPIS D-162 and D-171.
- `aggregate` follows the unit 8.2 contract with string IDs, Decimal or None for each `final`, and the same `kind`, `displayOrder` and `state` fields. Return `complete`, Decimal or None for `raw`, integer or None for `aggregate` and `countedIds`. The course case uses every final before returning totals. The checker converts Decimal outputs to two-decimal strings.

### Run the Python checks

```sh
cd ~/projects/school-system/services/results
python -m pytest -q tests/test_core.py
python -m mypy --strict results_core.py
```

## How to check your work

```sh
cd ~/projects/school-system
npx academy check py-p1
```

A pass compares the shared outputs and runs pytest and strict mypy in the active environment.
