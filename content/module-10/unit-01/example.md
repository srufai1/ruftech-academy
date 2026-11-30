# Guided example — Price a library fine

Work in a scratch folder with the Python environment active. Save the code as `fine.py`.

1. Run `python fine.py`. Read the exact sum of two decimal strings.

   **Hint.** The two charges have values 0.10 and 0.20.

2. Compare the displayed labels for None and zero.

   **Hint.** None means there is no price yet. Zero here means the library waived the charge.

3. Run `python -m mypy --strict fine.py`.

   **Hint.** The function returns a Decimal. The type check can confirm this shape.

4. Compute the expected total independently and compare it (self-review).

   **Hint.** Ten and twenty hundredths add up to thirty hundredths.

```python
from decimal import Decimal

def total(left: str, right: str) -> Decimal:
    return Decimal(left) + Decimal(right)

def label(price: Decimal | None) -> str:
    if price is None:
        return "not recorded"
    if price == Decimal(0):
        return "waived"
    return str(price)

print(total("0.10", "0.20"))
print(label(None))
print(label(Decimal("0.00")))
```

The output lines are `0.30`, `not recorded` and `waived`. Strict mypy reports no issues.
