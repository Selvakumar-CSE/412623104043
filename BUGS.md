# BUGS.md – Task 4

| # | Function | What the user sees | Cause in the code | Fix | How I found it |
|---|---|---|---|---|---|
| 1 | addToCart | Product lookup can match incorrectly and mutate IDs | `item.id = product.id` assigns instead of compares | Use `item.id === product.id` | Inspect callback; test different products |
| 2 | addToCart | Re-adding a product does not increase quantity | `existing.qty + 1` discards the result | Use `existing.qty += 1` | Add the same product twice |
| 3 | removeFromCart | Removing one item also removes later entries | `splice(index)` has no delete count | Use `splice(index, 1)` | Remove P04 and check remaining entries |
| 4 | removeFromCart | Removing a missing ID can remove the last item | `findIndex` returns -1; `splice(-1)` removes last item | Check `index !== -1` first | Run `removeFromCart("P99")` |
| 5 | getCartTotal | Total calculation accesses beyond the last array item | Loop uses `i <= cart.length` | Use `i < cart.length` | Inspect Console while calculating total |
| 6 | renderCart | Header count shows product lines, not total units | Uses `cart.length` instead of summing quantities | Sum all `item.qty` values | Add Foxtail twice and two other products |

Note: The PDF's text-price/₹NaN line is an example format, explicitly not one of the six bugs. This version defensively converts prices to numbers, but does not count that as a separate starter-code defect.
