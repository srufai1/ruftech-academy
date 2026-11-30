# Lesson — Design review

## 1. Connect assumptions to decisions

**In simple words**

A builder marks how many pupils need a seat before ordering desks. If a second class joins, the order and the delivery plan change. The room itself may still have the same size. A reviewer needs to see which part of the plan used the first head count.

**The technical way**

An assumption is an input you have yet to confirm. A design decision record links the input, decision, and consequence. A change from 50 to 100 fictional schools affects capacity, storage and the queue. Recompute those estimates with units and a time window. Measure latency under load before you make a claim about it.

**See it**

At 400 pupils per school, 50 schools give 20,000 pupils. Doubling that case gives 40,000 pupils. With four report pages each, a full run goes from 80,000 to 160,000 pages. The average render time stays unknown until you measure it.

**Learn more (free)**

- [Architecture decision records](https://learn.microsoft.com/en-us/azure/well-architected/architect-role/architecture-decision-record) (read · 602 words · about 4 min)

## 2. Defend a trade-off

**In simple words**

A school has one cupboard for exercise books. A second cupboard in each class makes daily access easier. It takes more work to check and restock every cupboard. The head teacher can choose by asking how quickly each class needs a book.

**The technical way**

A measurable constraint gives the reviewer a way to compare designs. State the workload and what each alternative costs. A one-school restore should show that other schools remain intact. GPIS D-218 says “Existing issued snapshots and verification identities remain immutable.” A course design must preserve this boundary during reprint, even after a live preview changes.

**See it**

Case assumption dated 1 November 2026: all ten fictional kiosks should show a new closure within one minute. A local cache keeps the catalogue available during outages. A kiosk with a one-hour network gap misses the notice and needs a separate route.

**Learn more (free)**

- [Compare trade-offs in an architecture decision](https://docs.aws.amazon.com/wellarchitected/latest/framework/design-principles.html) (read · 473 words · about 3 min)

## 3. Revise after evidence

**In simple words**

A canteen keeps spare trays near the door. After three busy Fridays, the trays have piled up at one other station. The supervisor has a count for each Friday. That count helps decide whether an extra trolley is worth buying.

**The technical way**

Write a measurable reversal condition and name who will act. Describe the sample and time window. If the status of a sent SMS is unknown, reconcile it with a receipt or a staff review before retrying. A graph labelled “fast” gives no basis for revising a design.

**See it**

For three simulated report weeks, measure the oldest queued export each minute. The queue owner reopens the decision if authorised exports wait more than 15 minutes in two runs. Include failure and recovery in the comparison.

**Learn more (free)**

- [Improve from incident evidence](https://sre.google/sre-book/postmortem-culture/) (read · 2372 words · about 12 min)

Assumption → decision → consequence → evidence → revision.
