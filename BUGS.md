# BUGS.md – Task 4

| # | Function | What the user sees | Cause in the code | Fix | How I found it |
|---|---|---|---|---|---|
| 1 | addToCart | Product lookup can match incorrectly and mutate IDs | `item.id = product.id` assigns instead of compares | Use `item.id === product.id` | Inspect callback; test different products |
| 2 | addToCart | Re-adding a product does not increase quantity | `existing.qty + 1` discards the result | Use `existing.qty += 1` | Add the same product twice |
| 3 | removeFromCart | Removing an item can remove later items; an unknown ID can remove the last item | `splice(index)` removes the tail, and index `-1` is valid for `splice` | Check index and use `splice(index, 1)` | Remove P04, then try P99 |
| 4 | removeFromCart | Header does not refresh after removal | Function changes the array but never calls `renderCart()` | Call `renderCart()` after removal | Remove P04 and inspect header |
| 5 | getCartTotal | Total loop accesses beyond the last array item | Loop uses `i <= cart.length` | Use `i < cart.length` | Inspect Console during total calculation |
| 6 | renderCart | Header count shows distinct product lines, not total units | Uses `cart.length` instead of summing quantities | Sum all `item.qty` values | Add Foxtail twice and two other products |

## Verification status
- All 10 products loaded in the browser.
- Oils returned 3 products.
- Search "millet" returned 4 products.
- Snacks plus "MILLET" returned 1 product.
- Search "paneer" showed the no-match message.
- Kodo Millet and Coconut Oil were disabled because they are out of stock.
- Adding and deselecting Foxtail Millet updated the cart count and ₹ total.

Note: The PDF's text-price/₹NaN line is explicitly an example format, not one of the six seeded bugs. This implementation also converts prices to numbers defensively.
