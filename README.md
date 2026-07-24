# relay-pr-review-demo

A tiny cart-pricing module, used to try out Relay's PR review.

## Intended behavior (the spec a reviewer should check against)

- **`subtotal(items)`** — the sum of `unitPrice × quantity` across every line item.
- **`checkout(items, discountPercent, taxRate)`** — apply a **percentage** discount
  to the subtotal (e.g. `discountPercent = 10` means 10% off), then apply `taxRate`
  (e.g. `0.08` for 8%), and return the amount **rounded to cents** (2 decimals).
- **`averageItemPrice(items)`** — the average line total, and **safe on an empty cart**
  (an empty cart should be `0`, never `NaN`/`Infinity`).

Money is in dollars. Round only the **final** amount, to 2 decimal places.
