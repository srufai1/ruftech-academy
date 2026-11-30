# Lesson — Python core

## 1. Port a typed boundary

**In simple words**

A teacher copies a marks sheet into a new notebook. A real zero takes a box. An empty box means the mark is missing. An absence has its own mark on the sheet.

**The technical way**

Use Decimal, None and the literal ABS in the typed input. GPIS D-10 keeps missing marks blank. This course model records absence separately. A type checker verifies the shape and still needs a runtime validator and examples.

**See it**

An entered zero is a number, None is missing, and ABS is a recorded absence. With ABS but no missing part, the course result is complete with no numeric total.

**Learn more (free)**

- [Define dictionary types with TypedDict](https://docs.python.org/3.11/library/typing.html#typing.TypedDict) (read · 875 words · about 5 min)

## 2. Prove cross-language parity

**In simple words**

Two teachers read the same list of results. They each place the pupils in order. They compare the shared places. Reading the same list helps them notice when one set of rules changed.

**The technical way**

Parity means two implementations return the same public result for the same fixture. GPIS D-02 requires shared ranks and a gap. GPIS D-81 uses one selected subject set for both sums. The mock grade of 80 is 1 under D-80.

**See it**

The inputs [80, 90, 90] return [3, 1, 1]. The six selected mock finals give raw 426 and aggregate 14. The exercise follows the complete-input contract from unit 8.2.

**Learn more (free)**

- [Compare results with pytest assertions](https://docs.pytest.org/en/stable/how-to/assert.html) (read · 2276 words · about 12 min)

## 3. Keep decimal boundaries

**In simple words**

A pupil adds prices using coins. The exact coins are written on paper first. The pupil counts them without estimating. Another pupil checks the amount from the written prices.

**The technical way**

Construct Decimal from the input text. Match the rounding stage from the TypeScript calculation. GPIS D-162 scales continuous assessment from 60 to 50 and exam to 50. GPIS D-171 gives a stored maximum of 140 for JHS Integrated Science.

**See it**

Continuous assessment 49.5 becomes 41.25, and exam 68 out of 100 becomes 34. The two scaled results sum to 75.25.

**Learn more (free)**

- [Start with decimal strings](https://docs.python.org/3.11/library/decimal.html#quick-start-tutorial) (read · 889 words · about 5 min)

Fixture → typed Python input → decimal result → parity comparison.
