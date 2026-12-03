# Predict, then run

**Function:** `seatStatus(seats)`  
**File:** `CatalogViewModel.js`

The function converts the number of remaining seats into the availability label shown on a workshop card.

## Predictions recorded before running

| Input | Predicted output | Actual output |
| --- | --- | --- |
| `0` | `"Sold out"` | |
| `1` | `"Low stock"` | |
| `2` | `"Available"` | |

## Observed output and explanation

0 → Sold out
1 → Low stock
2 → Available

All three outputs matched my predictions. I tested zero seats, one seat, and two seats to check the exact points where the availability label changes.