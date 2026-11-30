# Lesson — Keep slow work in a queue

## 1. Separate the request from the worker

**In simple words**

A school office accepts a print request and gives it a ticket number. The printer finishes later. The caller can check the ticket without waiting by the machine.

**The technical way**

An authorised request validates input and durably enqueues a job. A worker claims it using a lease. The caller receives a job ID and can read its current state.

**See it**

For a PDF reprint, enqueue the issued snapshot ID under D-218. The worker can render it later while the request returns promptly.

**Learn more (free)**

- [Queue-based load levelling](https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling) (read · 1862 words · about 10 min)

## 2. Give retries one logical identity

**In simple words**

A printer finishes a label, but nobody hears its bell. Sending another new request may print a second label. Asking the printer about the same ticket can confirm what already happened.

**The technical way**

An **idempotency key** identifies one logical action across repeated attempts. Store it with the job. If the provider may have accepted a request, check its receipt or documented idempotency behaviour before retrying.

**See it**

The first SMS attempt is accepted but the response is lost. The worker checks the stable request key. A matching receipt resolves the job to sent.

**Learn more (free)**

- [Deduplicate a queue message](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/using-messagededuplicationid-property.html) (read · 256 words · about 2 min)

## 3. Record a useful recovery state

**In simple words**

A clerk writes what happened beside each ticket. “Waiting for confirmation” is different from “printer out of paper”. The next worker can read the note and decide what to do.

**The technical way**

Bound retries and distinguish temporary errors, uncertain outcomes and terminal failure. An expired lease can allow another worker to resume. Tell a user what the recorded outcome supports.

**See it**

Three failed PDF attempts can become terminal under a stated case limit. A lost SMS acknowledgement remains reconciling when the provider’s outcome is still unknown.

**Learn more (free)**

- [Retry and record transient failures](https://learn.microsoft.com/en-us/azure/architecture/patterns/retry) (read · 1834 words · about 10 min)

**Background work**

```text
Request → Durable job → Worker → Receipt → Ready
                              └→ Reconcile if the outcome is uncertain
```
