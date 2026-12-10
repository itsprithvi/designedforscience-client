---
id: fundamental-theorem-of-calculus
module: 10-calculus
title: Rate of change ↔ accumulated area
summary: Fill a tank and watch the water pile up. The rate at which area grows is the height of the curve.
level: advanced
minutes: 10
requires: [integrals-and-riemann-sums, power-rule]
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

# Rate of change ↔ accumulated area

## Why this matters

Slopes and areas look like two different problems. Slopes are about how fast something changes. Areas are about how much piles up. The Fundamental Theorem of Calculus says they are opposites, like adding and subtracting. That turns hard areas into quick sums.

## Goals

1. See the area under a rate graph as the amount that has piled up (ticks at step 2)
2. Prove that the area function grows at a rate equal to the curve's height (ticks at step 5)
3. Find exact areas with an antiderivative: ∫ₐᵇ f(x) dx = F(b) − F(a) (ticks at step 7)

## Misconceptions this lesson fixes

- **The antiderivative of x² is x³** → differentiating x³ gives 3x², three times too big; check by differentiating (step 8, warn).
- **Slopes and areas are unrelated ideas** → the table of accumulated water is x², whose slope is the rate 2x (steps 3–4).
- **F(b) − F(a) is a trick formula** → it is "area up to b minus area up to a" (step 6).

## Metrics (HUD)

| key  | label         | meaning                              |
| ---- | ------------- | ------------------------------------ |
| x    | Time x        | minutes since the tap opened         |
| rate | Flow rate     | litres per minute right now (height) |
| amt  | Water in tank | litres so far (area)                 |

## Storyboard

Coordinates: stage 800 × 500 px. Left: rate graph `axes` t from 0 to 6 (60 px per unit, origin stage (60, 440)), rate from 0 to 12 L/min (25 px per unit). Right: a `counter` tank (rectangle that fills) at stage x 560–700.

### Step 1 · Filling a tank · problem

**Title:** How much water after 5 minutes?

**Scene:** `plot` rate r = 2t on the rate axes (a straight line from (0, 0) to (6, 12)). The tap icon above the tank; the tank empty. `text` q: "water after 5 min = ?" (tone unknown).

**Body:**

You open a tap slowly, so the water flows faster and faster. After t minutes, it flows at $2t$ litres per minute: 2 L/min after 1 minute, 10 L/min after 5 minutes.

How much water is in the tank after 5 minutes? You cannot multiply rate × time, because the rate keeps changing.

**Changes:** `+ rate graph r = 2t` · `+ empty tank` · `+ water ?`

**Metrics:** x = 5 · rate = 10 L/min · amt = ?

### Step 2 · Water is area · explore

**Title:** Each thin strip is a little water

**Scene:** A thin rectangle under the line, from t = 3 to 3.1, height 6: label "6 L/min × 0.1 min = 0.6 L". It drops into the tank as a small slice of water. Then the whole region under the line from 0 to 5 shades blue; it is a triangle with base 5 and height 10: "½ × 5 × 10 = 25 L". The tank fills to 25 L.

**Body:**

In a short time, the rate barely changes. In 0.1 minutes at 6 L/min, about 6 × 0.1 = 0.6 L flows in. That is a thin rectangle under the graph: <b>height × width = litres</b>.

Add up all the strips and you get the area under the graph. Here it is a triangle: ½ × 5 × 10 = <b>25 litres</b>.

**Changes:** `+ thin strip that drops into the tank` · `+ shaded triangle` · `~ tank fills to 25 L`

**Metrics:** x = 5 · rate = 10 L/min · amt = 25 L

### Step 3 · Track the total · explore

**Title:** The amount-so-far function

**Scene:** A vertical `line` at time x moves along the rate graph; the region from 0 to x shades. A second `axes` below-right ("amount so far", A from 0 to 36) plots a `dot` at (x, A(x)); it traces the curve A = x². `table`: x | 1 | 2 | 3 | 4 | 5 with A(x) | 1 | 4 | 9 | 16 | 25.

**Body:**

Let A(x) be the area under the rate graph from 0 up to time x: the water so far. Each area is a triangle, ½ × x × 2x.

The table gives 1, 4, 9, 16, 25. That is $A(x) = x^2$. Plot it, and you get a curve that grows faster and faster, as the tank fills faster and faster.

**Changes:** `+ moving edge x and shaded area so far` · `+ amount graph A(x)` · `+ table`

**Metrics:** x = live · rate = live · amt = live

**Interaction:** `slider` bound to x from 0 to 6, step 0.5. The shaded area, the tank level and the dot on A(x) update; metrics show rate = 2x and amt = x².

### Step 4 · Slope of the amount · predict

**Title:** How steep is the amount graph at x = 3?

**Scene:** On the amount graph, `dot` at (3, 9) with a tangent `line`, slope label "?". Choice cards.

**Body:**

The amount graph is $A(x) = x^2$. What is its slope at x = 3?

After the reveal: by the power rule, the slope is 2x = <b>6</b>. And 6 L/min is exactly the <b>flow rate</b> at 3 minutes. The slope of the amount is the rate. That makes sense: the rate is how fast the water piles up.

**Changes:** `+ tangent on the amount graph at x = 3`

**Metrics:** x = 3 · rate = 6 L/min · amt = 9 L

**Interaction:** `predict`: Choices: "6" (correct) · "9" (hint: "9 is the height, the water so far. The slope is how fast it is growing.") · "3" (hint: "Use the power rule on x².")

### Step 5 · Why it always works · prove

**Title:** Area grows at the height of the curve

**Scene:** A general curve `plot` y = f(x) (smooth, rising then falling). Area A(x) shaded up to x. The edge moves on by h: a thin sliver from x to x + h appears in orange, almost a rectangle of height f(x) and width h. `panel`: "A(x + h) − A(x) = sliver", "sliver ≈ f(x) × h", "(A(x + h) − A(x)) ÷ h ≈ f(x)", "h → 0: A′(x) = f(x)". A magnifier shows the sliver's curved top flattening as h shrinks.

**Body:**

Push the edge on by a tiny amount h. The area grows by a thin sliver. The sliver is almost a rectangle, with height f(x) and width h, so its area is about $f(x) \times h$.

Divide by h: the area grows at about f(x) per unit. As h shrinks, "about" becomes "exactly". So $A'(x) = f(x)$: <b>the rate at which area piles up is the height of the curve</b>. This is the Fundamental Theorem of Calculus.

**Callout (insight):** Differentiating and finding area are opposite processes, like adding and subtracting.

**Changes:** `− tank` · `+ general curve with growing area and sliver` · `+ proof panel`

**Metrics:** x = live · rate = f(x) · amt = A(x)

### Step 6 · From a to b · derive

**Title:** Area between two points

**Scene:** Back to y = x² on [0, 3]. Region from 0 to b = 3 shaded blue, region from 0 to a = 1 shaded darker over it. The darker part lifts away, leaving the region from 1 to 3. `panel`: "F′(x) = f(x)", "area from a to b = F(b) − F(a)", "$\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$".

**Body:**

So to find an area, look for a function F whose derivative is f. It is called an <b>antiderivative</b> of f. F(x) measures the area piled up to x (from some fixed start).

The area from a to b is the area up to b, minus the area up to a. So $\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$.

**Changes:** `− general curve` · `+ x² with area 0 to 3 minus area 0 to 1` · `+ formula`

**Metrics:** x = 3 · rate = 9 · amt = F(3) − F(1)

### Step 7 · The 8⁄3 mystery, solved · technique

**Title:** Exact area under x²

**Scene:** `panel` lines: "need F with F′(x) = x²", "try F(x) = x³ ÷ 3: F′ = 3x² ÷ 3 = x² ✓", "$\int_0^2 x^2\,dx = \frac{8}{3} - 0 = \frac{8}{3}$ ✓ (Riemann table: 2.666…)", "$\int_1^3 x^2\,dx = \frac{27}{3} - \frac{1}{3} = \frac{26}{3} \approx 8.667$". A thin-rectangle overlay with n = 1000 on [1, 3] shows lower sum 8.6587 and upper sum 8.6747, trapping 8.667.

**Body:**

Which function has derivative $x^2$? Try $F(x) = \frac{x^3}{3}$. The power rule gives $\frac{3x^2}{3} = x^2$. It works.

So $\int_0^2 x^2\,dx = \frac{2^3}{3} - 0 = \frac{8}{3}$, the number the rectangles were squeezing towards. And $\int_1^3 x^2\,dx = 9 - \frac{1}{3} = \frac{26}{3} \approx$ <b>8.667</b>, with no rectangles at all.

**Changes:** `+ worked panel` · `+ rectangle check overlay`

**Metrics:** x = 3 · rate = 9 · amt = 26⁄3

### Step 8 · Undo the power rule · insight

**Title:** Antiderivatives of powers, and + C

**Scene:** `machine` pair: forward "xⁿ⁺¹ ÷ (n + 1)" → d/dx → "xⁿ" and backward. A crossed-out attempt (tone wrong): "x² → x³? d/dx x³ = 3x² ✗". Then three graphs y = x³⁄3, y = x³⁄3 + 2, y = x³⁄3 − 1, stacked vertically, each with parallel tangents at x = 1.

**Body:**

To undo the power rule, <b>raise the power by one, then divide by the new power</b>: $x^n$ comes from $\frac{x^{n+1}}{n+1}$ (for any n except −1). Always check by differentiating back.

Adding a constant does not change slopes, so $\frac{x^3}{3} + 2$ also works. We write $+ C$ for "any constant". In $F(b) - F(a)$ the C cancels, so it never changes an area.

**Callout (warn):** The antiderivative of x² is not x³. Differentiate x³ and you get 3x², three times too much. That is why we divide by 3.

**Changes:** `− panel` · `+ reverse machine` · `+ crossed-out mistake` · `+ three shifted curves`

**Metrics:** x = 1 · rate = 1 · amt = –

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Two linked graphs: rate f(x) with shaded area (left) and amount F(x) with its tangent (right); a two-way arrow between them labelled "differentiate ↔ integrate".

**Body:**

- The area under a rate graph is the amount that has piled up.
- The area function grows at a rate equal to the curve's height: A′(x) = f(x).
- An antiderivative F has F′ = f. Then $\int_a^b f(x)\,dx = F(b) - F(a)$.
- Antiderivative of xⁿ: xⁿ⁺¹ ÷ (n + 1), plus any constant C. Check by differentiating.
- Differentiating and integrating undo each other.

**Callout (next):** Next: slope fields, where you know only the slope everywhere and must find the curve.

**Changes:** `+ two linked graphs`

**Metrics:** x = 5 · rate = 10 L/min · amt = 25 L

## Recap

- The area under a rate graph is the amount that has piled up.
- The area function grows at a rate equal to the curve's height: A′(x) = f(x).
- An antiderivative F has F′ = f. Then ∫ₐᵇ f(x) dx = F(b) − F(a).
- Antiderivative of xⁿ: xⁿ⁺¹ ÷ (n + 1), plus any constant C. Check by differentiating.
- Differentiating and integrating undo each other.

## Practice

1. Find $\int_0^3 2x\,dx$. — **Answer:** 9 — _Why:_ an antiderivative is x², and 3² − 0² = 9 (also a triangle: ½ × 3 × 6).
2. Find an antiderivative of x³. — **Answer:** x⁴⁄4 (+ C) — _Why:_ raise the power to 4, divide by 4; check: d/dx (x⁴⁄4) = x³.
3. Find $\int_1^2 3x^2\,dx$. — **Answer:** 7 — _Why:_ an antiderivative is x³, and 8 − 1 = 7.
4. Find $\int_0^1 (x^2 + 1)\,dx$. — **Answer:** 4⁄3 — _Why:_ F = x³⁄3 + x, so F(1) − F(0) = 1⁄3 + 1.
5. A car's speed is v = 3t² m/s. How far does it travel in the first 4 seconds? — **Answer:** 64 m — _Why:_ distance = ∫₀⁴ 3t² dt = [t³] from 0 to 4 = 64.

## Visuals needed

- Two linked `axes`: a rate `plot` with a moving edge and shaded area, and an amount `plot` with a tracing dot, both driven by one slider.
- `counter` tank (new behaviour: a rectangle that fills to a level, with a litre label), synced to the shaded area.
- Thin sliver at the moving edge with a magnifier inset.
- Region subtraction animation (area 0→b minus area 0→a).
- `machine` forward/back pair for differentiate ↔ antidifferentiate.
- Family of vertically shifted curves with parallel tangents (for + C).

## Next up

`slope-fields`: when you only know the slope at every point, follow the arrows to find the curve.
