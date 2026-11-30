# Guided example — Compare two ways to render thumbnails

Work in a scratch folder with Python active. Both paths render the same 50 synthetic cover thumbnails. One uses a second local Python process.

1. Save the script as `thumbnails.py`. Run `python thumbnails.py`.

   **Hint.** Both paths render the same small grey image for each input ID.

2. Check that the output count and content digest agree.

   **Hint.** The worker receives one line of input each time. It prints the count and digest.

3. Read the cold and warm timings separately.

   **Hint.** The first worker measurement includes its startup. The warmed comparison measures later work with the process open.

4. Name an extra operating duty and a threshold for reconsideration (self-review).

   **Hint.** The extra process must be started and supervised. Decide which repeated workload would justify that.

```python
import hashlib
import json
import subprocess
import sys
from statistics import median
from time import perf_counter

def make(ids):
    images = [f"P2\n2 2\n255\n{i} {i} {i} {i}\n".encode() for i in ids]
    return [len(images), hashlib.sha256(b"".join(images)).hexdigest()]

if len(sys.argv) > 1 and sys.argv[1] == "worker":
    for line in sys.stdin:
        print(json.dumps(make(json.loads(line))), flush=True)
    raise SystemExit(0)

ids = list(range(50))
start = perf_counter()
expected = make(ids)
local_cold = (perf_counter() - start) * 1000

start = perf_counter()
with subprocess.Popen([sys.executable, __file__, "worker"],
                      stdin=subprocess.PIPE, stdout=subprocess.PIPE, text=True) as child:
    def request():
        child.stdin.write(json.dumps(ids) + "\n")
        child.stdin.flush()
        return json.loads(child.stdout.readline())

    assert request() == expected
    remote_cold = (perf_counter() - start) * 1000
    local = []
    remote = []
    for _ in range(5):
        start = perf_counter()
        assert make(ids) == expected
        local.append((perf_counter() - start) * 1000)
        start = perf_counter()
        assert request() == expected
        remote.append((perf_counter() - start) * 1000)
    child.stdin.close()

print(f"{expected[0]} equal thumbnails")
print(f"Cold milliseconds {local_cold:.2f} {remote_cold:.2f}")
print(f"Warm medians {median(local):.2f} {median(remote):.2f}")
```

The first line is `50 equal thumbnails`. The two timing lines give separate cold and warm values for your machine.
