# Lesson — Ranking at scale

## 1. Preserve competition positions

**In simple words**

Two runners finish together. Both stand on the first step of the podium. The next runner took longer than two runners. A steward calls that runner third.

**The technical way**

GPIS D-02 says “Ties share a position; the next position skips ahead by the number of tied students.” Sort totals descending and walk the tied groups. A group’s position is one plus the number strictly above it.

**See it**

Scores 90, 90 and 80 give positions 1, 1 and 3. In a room of 100,000 equal scores, everyone has position 1.

**Learn more (free)**

- [Sorting with a numerical comparator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort) (read · 2086 words · about 11 min)

## 2. Return in input order

**In simple words**

A teacher sorts a copy of a class list by story length. The original list still has the pupils’ seat numbers. The teacher writes each result beside the right seat. The outcome list uses the original order.

**The technical way**

Carry original indices through sorting and write each result back at its index. GPIS D-03 ranks a class by total subject score. GPIS D-04 excludes inactive pupils. GPIS D-10 keeps missing marks blank and pupils eligible for position.

**See it**

Totals [80, 90, 90] return [3, 1, 1]. A pupil with subject results null and 60 has total 60 in the course model. Exclude the withdrawn pupil before ranking.

**Learn more (free)**

- [Sort a copied array with toSorted](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/toSorted) (read · 418 words · about 3 min)

## 3. Measure growth

**In simple words**

A pupil counts faster runners for each person on a list. A friend sorts the list once and counts groups as they pass. The first method repeats the same work many times. The two methods look similar on a tiny list.

**The technical way**

Counting higher totals separately for each pupil takes quadratic comparisons. A typical comparison sort costs O(n log n), followed by an O(n) scan. Record the extra copy and result space. Warm the process and measure computation separately from setup.

**See it**

Compare repeated and distinct totals at two input sizes. Record the runtime and machine. A timer estimates performance in that run. Read the loops to explain how work grows.

**Learn more (free)**

- [Measure a function with performance.now](https://developer.mozilla.org/en-US/docs/Web/API/Performance/now) (read · 602 words · about 4 min)

Original indices → sort → group scan → input order.
