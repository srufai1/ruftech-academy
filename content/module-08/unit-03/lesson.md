# Lesson — Oldest debt first

## 1. Compare original periods

**In simple words**

A clerk stacks bills in folders by school term. A late bill can arrive for an older term. It goes into its original folder. Within one folder, the clerk handles the earliest posted bill first.

**The technical way**

GPIS D-124 orders new cash by original academic year and term, then original posting time, then ID. Use those comparison keys in order. The posting date can be newer for an older bill. A lower ID breaks a tie.

**See it**

Term 1 owes GHS 4 and term 2 owes GHS 5. A GHS 6 payment applies 4 then 2, even if the term 1 charge was posted later.

**Learn more (free)**

- [Sort records with a comparator](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/sort) (read · 2086 words · about 11 min)

## 2. Preserve exact money

**In simple words**

A pupil counts coins into two piles. One has ten pesewas and the other has twenty. Counting all the coins gives thirty. The pupil can split the pile again without losing a coin.

**The technical way**

Parse decimal input into integer pesewas. Reject invalid precision before doing arithmetic. Integer addition conserves exact values. BigInt can represent balances beyond the safe integer range. Format each amount as a decimal string with two digits after the point.

**See it**

GHS 0.10 plus GHS 0.20 is 30 pesewas. Apply 10 and 20, then format the two lines as 0.10 and 0.20.

**Learn more (free)**

- [Exact integer values with BigInt](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/BigInt) (read · 1754 words · about 9 min)

## 3. Reconcile allocations

**In simple words**

A librarian records how one delivery covers several orders. Each line names the order and how much arrived. A later delivery adds its own lines. The old record stays available to check.

**The technical way**

GPIS D-90 allows part payment and refuses overpayment or credit. GPIS D-124 keeps allocation lines immutable. Verify the payment fits before allocating. Sum the new lines and subtract them from the corresponding opening balances.

**See it**

GHS 10.01 against GHS 10.00 is refused in full. A valid GHS 6 payment against GHS 9 leaves GHS 3. A later allocation leaves the previous result intact.

**Learn more (free)**

- [Reduce allocation lines to a total](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce) (read · 2317 words · about 12 min)

Payment → sorted original debt → new allocation lines → remaining balance.
