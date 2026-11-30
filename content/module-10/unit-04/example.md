# Guided example — Read a museum catalogue

Work in a scratch folder with the active Python environment. The service returns titles from one in-memory collection. A separately started local process serves the results.

1. Save the script as `museum.py`. Run `python museum.py`.

   **Hint.** The process has one collection and a fresh in-memory test token.

2. Compare the valid and missing-bearer responses.

   **Hint.** The authorised read returns the collection’s title.

3. Read the response for the unknown collection.

   **Hint.** That response has a distinct status from a denied read.

4. Explain how you would limit a real storage reader (self-review).

   **Hint.** Give it read access to the catalogue projection.

```python
from multiprocessing import Process
from secrets import token_urlsafe, compare_digest
from socket import socket
import time

from fastapi import FastAPI, Header, HTTPException
import httpx
import uvicorn

def run(port, token):
    app = FastAPI()
    stored = {1: [{"id": 7, "title": "River Atlas"}]}

    @app.get("/collections/{key}")
    def read(key: int, authorization: str = Header(default="")):
        if not compare_digest(authorization.encode(), ("Bearer " + token).encode()):
            raise HTTPException(status_code=401)
        if key not in stored:
            raise HTTPException(status_code=404)
        return stored[key]

    uvicorn.run(app, host="127.0.0.1", port=port, log_level="error")

if __name__ == "__main__":
    with socket() as sock:
        sock.bind(("127.0.0.1", 0))
        port = sock.getsockname()[1]
    token = token_urlsafe()
    service = Process(target=run, args=(port, token))
    service.start()
    url = f"http://127.0.0.1:{port}/collections/"
    headers = {"Authorization": "Bearer " + token}
    try:
        with httpx.Client(timeout=1, trust_env=False) as client:
            for attempt in range(40):
                try:
                    result = client.get(url + "1", headers=headers)
                    break
                except httpx.ConnectError:
                    time.sleep(0.1)
            else:
                raise RuntimeError("Practice server did not start")
            print(result.status_code, result.json()[0]["title"])
            print(client.get(url + "1").status_code)
            print(client.get(url + "2", headers=headers).status_code)
    finally:
        service.terminate()
        service.join(5)
```

The first line is `200 River Atlas`. The next lines are `401` and `404`.
