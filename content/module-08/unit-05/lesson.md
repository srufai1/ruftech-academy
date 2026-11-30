# Lesson — Number puzzle

## 1. Bound the problem

**In simple words**

A teacher tips a bucket of counters onto a table. Each counter makes a whole piece. The class agrees on how many counters the table can hold. They check the count before starting.

**The technical way**

This practice function accepts whole integers from 2 through 1,000,000,000. A prime has exactly two positive divisors. Reject an invalid input before looking for factors. One has only one positive divisor.

**See it**

The input 2 yields [2]. The input 1 is outside the practice range. The number 97 yields [97] because it is prime.

**Learn more (free)**

- [Check exact integers in JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isSafeInteger) (read · 394 words · about 2 min)

## 2. Reduce the remainder

**In simple words**

A gardener tries to arrange tiles into rectangles. Every side has a whole number of tiles. A narrow side pairs with a wider one until the sides meet. After that, checking the same pair reversed repeats work.

**The technical way**

Try candidate divisors in ascending order. Divide out the same prime while the remainder is divisible by it. Test equality at the square-root boundary. A composite remainder must have a divisor no greater than its square root.

**See it**

At candidate 7, the remainder 49 is exactly 7 × 7. Process the candidate to get [7, 7]. If a remainder greater than one survives the search, it is prime.

**Learn more (free)**

- [Find integer remainders](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Remainder) (read · 601 words · about 4 min)

## 3. Verify reconstruction

**In simple words**

A pupil checks the contents of several equal packs. They multiply the pack sizes to confirm the original count. Two packs of the same size still count separately. The total alone does not show whether a pack can be split.

**The technical way**

Assert that each factor is prime, the factors are sorted and the product equals the input. Count repeated factors. Equality also matters in GPIS ranking, where tied values share position under D-02. A toy timing describes only the bounded fixture.

**See it**

For 36 the factors are [2, 2, 3, 3]. That is four factors and two distinct values. For 90, 90, 80, the shared-place rule gives 1, 1, 3.

**Learn more (free)**

- [Assert the returned factor array](https://nodejs.org/api/assert.html#assertdeepstrictequalactual-expected-message) (read · 213 words · about 2 min)

Candidate → repeated division → smaller remainder → final prime.
