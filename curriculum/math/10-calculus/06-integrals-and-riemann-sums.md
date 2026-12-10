---
id: integrals-and-riemann-sums
module: 10-calculus
title: Area under a curve with rectangles
summary: No formula gives the area of a curved shape, so trap it between rectangles and squeeze.
level: advanced
minutes: 10
requires: [limits-and-continuity, perimeter-and-area]
curricula:
  [
    CBSE 12,
    ICSE 12,
    A-level Maths (Year 2),
    IB DP Maths AA/AI SL,
    AP Calculus AB (Unit 6),
    Common Core (HS,
    + standards)
  ]
---

# Area under a curve with rectangles

## Why this matters

You can find the area of rectangles, triangles and circles. But what about a shape with a curved edge, like the region under a curve? The same question gives the distance travelled from a speed graph, or the water collected from a flow rate. The trick is to fill the shape with thin rectangles.

## Goals

1. Estimate an area with rectangles, from above and below (ticks at step 3)
2. Watch the estimates squeeze to one number as the rectangles get thinner, and prove why (ticks at step 6)
3. Read the integral sign ∫ as the limit of a sum of rectangles (ticks at step 7)

## Misconceptions this lesson fixes

- **Rectangles can only ever give an estimate** → the gap between upper and lower sums is exactly 8 ÷ n, which shrinks to 0, so the limit is exact (step 6).
- **More rectangles make the error bigger, because there are more pieces** → the table shows both sums closing in (steps 4–5).
- **An integral is always a positive area** → parts below the x-axis count as negative (step 8, warn).

## Metrics (HUD)

| key   | label      | meaning                             |
| ----- | ---------- | ----------------------------------- |
| n     | Rectangles | how many strips                     |
| lower | Lower sum  | rectangles that fit under the curve |
| upper | Upper sum  | rectangles that poke above          |

## Storyboard

Coordinates: `axes` x from 0 to 2.2 (250 px per unit, origin stage (100, 440)), y from 0 to 4.5 (90 px per unit). `plot` y = x² from x = 0 to 2, region underneath shaded light blue.

### Step 1 · A curved shape · problem

**Title:** What is the area under y = x²?

**Scene:** `plot` y = x² from 0 to 2. Region under it, down to the x-axis and between x = 0 and x = 2, shaded blue. `text` q inside: "area = ?" (tone unknown). A faded `grid` of unit squares behind.

**Body:**

Here is the region under the curve $y = x^2$, from x = 0 to x = 2. It has a flat bottom, one straight side at x = 2, and one curved edge.

There is no school formula for this shape. Counting grid squares gives a rough answer, but the curve cuts through squares. How can we find the area <b>exactly</b>?

**Changes:** `+ curve y = x²` · `+ shaded region` · `+ area ?`

**Metrics:** n = ? · lower = ? · upper = ?

### Step 2 · Rectangles from above · explore

**Title:** Four rectangles that poke above

**Scene:** Grid fades. 4 `grid` bars (rectangles) of width 0.5 on [0, 0.5], [0.5, 1], [1, 1.5], [1.5, 2]. Each takes its height from the curve at its right edge: 0.25, 1, 2.25, 4 (orange, semi-transparent). The bits poking above the curve are hatched. `panel`: "0.5 × (0.25 + 1 + 2.25 + 4)", "= 0.5 × 7.5 = 3.75".

**Body:**

Cut the region into 4 strips, each 0.5 wide. Over each strip, stand a rectangle as tall as the curve at the strip's <b>right</b> edge.

Each rectangle's area is width × height. Together: $0.5 \times (0.25 + 1 + 2.25 + 4) = 3.75$. Since every rectangle pokes above the curve, the true area is <b>less than 3.75</b>.

**Changes:** `− grid` · `+ 4 upper rectangles` · `+ panel`

**Metrics:** n = 4 · lower = ? · upper = 3.75

### Step 3 · Rectangles from below · explore

**Title:** Four rectangles that fit underneath

**Scene:** Upper rectangles fade to outlines. 4 green rectangles take their height from the curve at each strip's <b>left</b> edge: 0, 0.25, 1, 2.25. They sit fully under the curve. `panel`: "0.5 × (0 + 0.25 + 1 + 2.25) = 1.75", "1.75 < area < 3.75".

**Body:**

Now use each strip's <b>left</b> edge for the height. The curve is rising, so these rectangles fit entirely under it: $0.5 \times (0 + 0.25 + 1 + 2.25) = 1.75$.

So the true area is trapped: <b>more than 1.75 and less than 3.75</b>. These totals of rectangles are called <b>Riemann sums</b> (after the mathematician Bernhard Riemann).

**Changes:** `~ upper rectangles → outlines` · `+ 4 lower rectangles` · `~ panel shows the trap`

**Metrics:** n = 4 · lower = 1.75 · upper = 3.75

### Step 4 · Thinner strips · predict

**Title:** What happens with 10 strips?

**Scene:** Choice cards. After reveal, the rectangles redraw with n = 10 (width 0.2): lower sum 2.28, upper 3.08. The hatched excess pieces are visibly smaller.

**Body:**

Use 10 thinner strips instead of 4. Will the gap between the lower and upper sums get bigger or smaller?

After the reveal: <b>smaller</b>. The lower sum rises to 2.28 and the upper sum falls to 3.08. Thinner rectangles hug the curve more closely.

**Changes:** `~ n 4 → 10`

**Metrics:** n = 10 · lower = 2.28 · upper = 3.08

**Interaction:** `predict`: Choices: "The gap shrinks" (correct) · "The gap grows, because there are more pieces" (hint: "There are more pieces, but each poking-out bit is much smaller. Look at the hatched parts.") · "The gap stays the same" (hint: "Compare the hatched parts for 4 and for 10 strips.")

### Step 5 · Squeeze · explore

**Title:** A table that closes in

**Scene:** `table` sums with columns n | lower | upper | gap: 4 | 1.75 | 3.75 | 2 · 10 | 2.28 | 3.08 | 0.8 · 100 | 2.6268 | 2.7068 | 0.08 · 1000 | 2.662668 | 2.670668 | 0.008. Rows fill as n grows; the rectangles on the graph get so thin they look like a solid fill.

**Body:**

Keep making the strips thinner: 100 strips, then 1000. The lower sums climb and the upper sums fall.

Both are closing in on the same number: <b>2.666…</b> The gap gets 10 times smaller each time n gets 10 times bigger.

**Changes:** `+ squeeze table` · `~ n → 100 → 1000`

**Metrics:** n = 1000 · lower = 2.6627 · upper = 2.6707

**Interaction:** `slider` bound to n (values 4, 10, 20, 50, 100, 1000). Rectangles redraw; metrics show lower and upper sums to 4 d.p.; a "gap" readout shows upper − lower.

### Step 6 · Why the gap vanishes · prove

**Title:** Stack the extra bits into one column

**Scene:** Back to n = 4. Only the hatched differences between upper and lower rectangles remain: four small blocks of width 0.5 and heights 0.25, 0.75, 1.25, 1.75. They slide to the right and stack on top of each other into one column at x = 2 of width 0.5 and total height 4 = f(2) − f(0). `panel`: "gap = width × (f(2) − f(0))", "= (2 ÷ n) × 4 = 8 ÷ n", "n = 4: 2 · n = 1000: 0.008", "n → ∞: gap → 0".

**Body:**

The difference between the upper and lower sums is the set of thin blocks between them. Slide them all into one column: they stack <b>exactly</b>, up to the full height of the curve at x = 2, which is 4.

That column is one strip wide, $\frac{2}{n}$, and 4 tall. So the gap is $\frac{8}{n}$. As n grows without end, the gap shrinks to 0. The upper and lower sums are squeezed onto <b>one exact number</b>.

**Callout (insight):** The true area is always between the two sums, and the gap goes to 0. So the limit is not an estimate. It is the area.

**Changes:** `~ n → 4` · `+ excess blocks slide into one column` · `+ gap panel`

**Metrics:** n = 4 · lower = 1.75 · upper = 3.75

### Step 7 · The integral sign · insight

**Title:** Name it: the definite integral

**Scene:** `text` large: "$\displaystyle\int_0^2 x^2\,dx = \frac{8}{3} \approx 2.667$". Arrows label its parts: "∫ a stretched S, for Sum", "0 and 2: where to start and stop", "x²: the height of each strip", "dx: the width of a very thin strip". Beside it: "sum of (height × width) → $\int f(x)\,dx$".

**Body:**

The limit of the Riemann sums is called the <b>definite integral</b>. We write $\int_0^2 x^2\,dx$. The ∫ sign is a tall S, for "sum". The $x^2\,dx$ is one thin rectangle: height $x^2$ times a tiny width $dx$.

Here, $\int_0^2 x^2\,dx = \frac{8}{3} \approx 2.667$. The table already showed 2.666… In the next lesson, you will see where $\frac{8}{3}$ comes from.

**Changes:** `− gap panel` · `+ integral notation with labels`

**Metrics:** n → ∞ · lower → 8⁄3 · upper → 8⁄3

### Step 8 · Below the axis · insight

**Title:** What if the curve dips below zero?

**Scene:** New `axes` x from −1.2 to 1.2, y from −1.2 to 1.2. `plot` y = x. Rectangles on [0, 1] above the axis (orange, positive), on [−1, 0] below it (purple, negative heights). `panel`: "right part: +0.5", "left part: −0.5", "$\int_{-1}^{1} x\,dx = 0$".

**Body:**

A rectangle's height is the value of the function. Where the curve is below the x-axis, the height is <b>negative</b>, so those rectangles subtract.

For $y = x$ from −1 to 1, the triangle above the axis gives +0.5, the triangle below gives −0.5, and the integral is 0, even though the shaded shapes cover 1 square unit.

**Callout (warn):** An integral adds up signed heights × widths. If you want the total area, find the parts above and below the axis separately and add their sizes.

**Changes:** `− x² graph` · `+ y = x with positive and negative rectangles`

**Metrics:** n = 10 · lower = – · upper = –

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** y = x² from 0 to 2 with 1000 thin rectangles (looking solid), the squeeze table, and the integral notation.

**Body:**

- Fill the region with rectangles: width × height of the curve, then add them up (a Riemann sum).
- Upper sums are too big, lower sums too small; the true area is trapped between them.
- Thinner strips squeeze the two together; for x² on [0, 2] the gap is 8 ÷ n, which goes to 0.
- The limit is the definite integral: $\int_0^2 x^2\,dx = \frac{8}{3}$.
- Parts below the x-axis count as negative.

**Callout (next):** Next: the Fundamental Theorem of Calculus, the surprising link between areas and slopes.

**Changes:** `+ summary picture`

**Metrics:** n = 1000 · lower = 2.6627 · upper = 2.6707

## Recap

- Fill the region with rectangles: width × height of the curve, then add them up (a Riemann sum).
- Upper sums are too big, lower sums too small; the true area is trapped between them.
- Thinner strips squeeze the two together; for x² on [0, 2] the gap is 8 ÷ n, which goes to 0.
- The limit is the definite integral: ∫₀² x² dx = 8⁄3.
- Parts below the x-axis count as negative.

## Practice

1. Estimate the area under y = x from 0 to 4 with 4 rectangles of width 1, using right edges. — **Answer:** 10 — _Why:_ 1 × (1 + 2 + 3 + 4) = 10 (the true area, a triangle, is 8).
2. For a rising curve, are right-edge rectangles an overestimate or an underestimate? — **Answer:** overestimate — _Why:_ the right edge is the tallest point of each strip, so each rectangle pokes above the curve.
3. Estimate the area under y = x² from 0 to 3 with 3 right-edge rectangles of width 1. — **Answer:** 14 — _Why:_ 1 × (1 + 4 + 9) = 14 (the true value is 9).
4. For y = x² on [0, 2] with n = 50 strips, how far apart are the upper and lower sums? — **Answer:** 0.16 — _Why:_ gap = 8 ÷ n = 8 ÷ 50.
5. Water flows into a tank at r = 2t + 1 litres per minute. How much flows in from t = 1 to t = 3 minutes? — **Answer:** 10 litres — _Why:_ the area under the line is a trapezium (trapezoid) with parallel sides 3 and 7 and width 2: ½ × (3 + 7) × 2 = 10.

## Visuals needed

- `plot` with shaded region under a curve between two x-values.
- Riemann rectangles (new behaviour for `plot` or a `grid` of bars): n rectangles of equal width using left or right edge heights, upper/lower colouring, hatched excess, smooth redraw as n changes (up to 1000).
- Animation: excess blocks slide right and stack into one column.
- `table`: squeeze table (n, lower, upper, gap) filling in row by row.
- `text`: integral notation with labelled arrows to each part.
- Negative rectangles below the axis in a different colour.

## Next up

`fundamental-theorem-of-calculus`: the area under a curve grows at a rate equal to the curve's height, so areas can be found by undoing derivatives.
