# Lesson — Search

## 1. Normalise input

**In simple words**

A librarian receives a request written in capital letters. A second request has a dot after an initial. The librarian reads both by the same rule. Extra gaps on the page can be ignored.

**The technical way**

GPIS D-247 makes typed name order immaterial and ignores a full stop after an initial. Lowercase text and split on whitespace after handling full stops. Retain letters when changing case. The course list treats an empty query as all rows.

**See it**

Adu O. Godfred and Godfred O Adu give the same three search words. Both find the same name. An empty token list keeps roster order.

**Learn more (free)**

- [Split text into query tokens](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/split) (read · 1613 words · about 9 min)

## 2. Match all words

**In simple words**

A pupil asks for a book with two words in the title. One shelf has several titles with the first word. Only one also contains the second word. The pupil takes the title that meets both clues.

**The technical way**

Test every query token against the normalised name. A substring in a name part satisfies that token. Preserve roster order. Keep GPIS admission-number and Student ID search unchanged under D-247. Searching also leaves ranking unchanged, including shared places in D-02.

**See it**

Adu Kyei has no match among the example rows. The Adu rows lack Kyei, and the Kyei row lacks Adu. The substring kye still finds Kyei.

**Learn more (free)**

- [Require every query token](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/every) (read · 717 words · about 4 min)

## 3. Compare equal work

**In simple words**

Two people find items from the same school list. One rewrites the names each time. The other makes a prepared list once. They check that both return the same items before comparing times.

**The technical way**

Compare the result lists before timing. Measure setup separately from repeated queries. Warm both methods and report the median of five identical workloads. Identify the memory estimate and describe what a cold run might cost.

**See it**

With 10,000 synthetic rows and 100 fixed queries, verify ordered equality first. Count the index build time. A faster run with fewer matches measures different work.

**Learn more (free)**

- [Measure durations with performance marks](https://developer.mozilla.org/en-US/docs/Web/API/Performance/measure) (read · 1196 words · about 6 min)

Text → words → all-word match → IDs in roster order.
