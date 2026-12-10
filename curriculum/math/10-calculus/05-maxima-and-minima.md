---
id: maxima-and-minima
module: 10-calculus
title: Peaks, valleys and optimisation
summary: At the very top of a hill the ground is flat. Use that to find the biggest garden a fence can hold.
level: advanced
minutes: 10
requires: [power-rule]
curricula:
  [
    CBSE 12 (applications of derivatives),
    ICSE 12,
    A-level Maths (Year 1),
    IB DP Maths AA/AI SL,
    AP Calculus AB (Unit 5),
    Common Core (HS,
    + standards)
  ]
---

# Peaks, valleys and optimisation

## Why this matters

Engineers want the strongest beam, shops the biggest profit, and packaging designers the most volume from the least card. These are all "best possible" questions. Calculus answers them with one idea: at a peak or a valley, the slope is zero.

## Goals

1. See that the tangent is flat (slope 0) at a peak or valley (ticks at step 3)
2. Find a maximum or minimum by solving f′(x) = 0 and checking signs (ticks at step 5)
3. Solve a real optimisation problem from start to finish (ticks at step 8)

## Misconceptions this lesson fixes

- **Slope 0 always means a peak or a valley** → y = x³ is flat at x = 0 but keeps climbing (step 7, warn).
- **A peak is the highest point of the whole graph** → the cubic's local peak at (−1, 2) is beaten by the graph further right (step 6).
- **Solving f′(x) = 0 is the answer** → it gives an x; you still need to check what kind of point it is and answer the real question (steps 5 and 8).

## Metrics (HUD)

| key   | label   | meaning                      |
| ----- | ------- | ---------------------------- |
| x     | Width x | the choice we can make       |
| value | Area    | what we want to make biggest |
| slope | Slope   | the derivative at x          |

## Storyboard

Coordinates: stage 800 × 500 px. Garden picture top-left (10 px per m, corner at stage (60, 60)). Graph `axes` on the right: x from 0 to 10 (40 px per unit, origin stage (380, 440)), area from 0 to 30 (12 px per unit).

### Step 1 · The fence · problem

**Title:** What shape holds the most garden?

**Scene:** `counter` fence roll labelled "20 m". `polygon` rectangle garden 2 m × 8 m (green), labelled "2 m" and "8 m", area "16 m²". `text` q: "biggest area = ?" (tone unknown).

**Body:**

You have 20 m of fence to make a rectangular garden. A long thin garden, 2 m by 8 m, uses all 20 m and holds 16 m².

Can a different shape hold more? Which rectangle gives the <b>biggest</b> area?

**Changes:** `+ fence roll` · `+ 2 m × 8 m garden` · `+ biggest area ?`

**Metrics:** x = 2 m · value = 16 m² · slope = ?

### Step 2 · Try every shape · explore

**Title:** Area as a function of the width

**Scene:** The garden is resizable: width x, length 10 − x. `panel`: "2x + 2 × length = 20", "length = 10 − x", "A = x(10 − x) = 10x − x²". On the axes, each tried shape leaves a `dot` (x, A); the `plot` A = 10x − x² draws through them: a hill from (0, 0) up to (5, 25) and down to (10, 0).

**Body:**

If the width is x, the two widths use 2x metres, so the two lengths share the rest: each length is 10 − x. The area is $A = x(10 - x) = 10x - x^2$.

Try widths from 0 to 10. The area rises, then falls: the graph is a <b>hill</b>. The best garden is at the top.

**Changes:** `+ resizable garden` · `+ area formula` · `+ area graph`

**Metrics:** x = live · value = live · slope = ?

**Interaction:** `slider` bound to x from 0 to 10, step 0.5. The garden reshapes; a dot rides the curve; area metric: 1 → 9, 2 → 16, 3 → 21, 4 → 24, 5 → 25, 6 → 24, 8 → 16.

### Step 3 · Flat at the top · predict

**Title:** What is the slope at the very top?

**Scene:** Tangent `line` at the dot on the curve, coloured by slope sign (orange up, red down, grey flat). The dot is parked at x = 3 (tangent going up). Choice cards.

**Body:**

Think of walking over the hill. On the way up, the ground slopes up. On the way down, it slopes down. What is the slope exactly at the top?

After the reveal: the slope is <b>0</b>. Between going up and going down, a smooth curve must pass through flat. The tangent at the top is horizontal.

**Changes:** `+ tangent line on the dot` · `~ tangent turns grey and flat at x = 5`

**Metrics:** x = 5 m · value = 25 m² · slope = 0

**Interaction:** `predict`: Choices: "0, it is flat" (correct) · "The biggest slope" (hint: "Imagine standing at the summit. Is the ground under your feet steep?") · "It has no slope" (hint: "The curve is smooth there, so it has a tangent. Look at which way it points.")

### Step 4 · Find the top exactly · derive

**Title:** Solve slope = 0

**Scene:** `panel`: "A = 10x − x²", "A′ = 10 − 2x", "top: A′ = 0", "10 − 2x = 0 → x = 5", "length = 10 − 5 = 5", "A = 5 × 5 = 25 m²". The garden becomes a 5 m × 5 m square.

**Body:**

The top is where the slope is 0. By the power rule, $A' = 10 - 2x$. Set it to 0: $10 - 2x = 0$, so $x = 5$.

Width 5 m and length 10 − 5 = 5 m. The best garden is a <b>5 m × 5 m square</b>, holding 25 m².

**Changes:** `+ derivative panel` · `~ garden → 5 × 5 square`

**Metrics:** x = 5 m · value = 25 m² · slope = 0

### Step 5 · Peak or valley? · insight

**Title:** Check the signs on each side

**Scene:** `table` signs: x | 4 | 5 | 6 with A′ | +2 | 0 | −2 and arrows ↗ → ↘. A second mini graph: a valley y = (x − 5)² with signs − 0 + and arrows ↘ → ↗.

**Body:**

A flat point could be a peak or a valley. Check the slope a little before and a little after. Here $A'(4) = 2$ (going up) and $A'(6) = -2$ (going down). Up, flat, down: a <b>maximum</b> (a peak).

For a valley it is the other way round: down, flat, up: a <b>minimum</b>. Points where the slope is 0 are called <b>stationary points</b>.

**Callout (tip):** Another check: find the slope of the slope, f″(x). If it is negative, the slope is falling, so it is a peak. Here A″ = −2.

**Changes:** `+ sign table` · `+ valley mini graph`

**Metrics:** x = 5 m · value = 25 m² · slope = 0

### Step 6 · Hills and valleys · explore

**Title:** A curve with both

**Scene:** Garden and area graph removed. New `axes` x from −3 to 3, y from −20 to 20. `plot` y = x³ − 3x. `panel`: "y′ = 3x² − 3", "3x² − 3 = 0 → x² = 1 → x = −1 or 1", "x = −1: y = 2 (peak)", "x = 1: y = −2 (valley)". Flat grey tangents at both points. The curve continues to (3, 18), higher than the peak.

**Body:**

Try $y = x^3 - 3x$. Its slope is $3x^2 - 3$, which is 0 when $x^2 = 1$: at x = −1 and x = 1. Signs show a peak at (−1, 2) and a valley at (1, −2).

But at x = 3 the curve reaches 18, far above the peak. The peak is only the highest point <b>nearby</b>, so it is called a <b>local maximum</b>.

**Changes:** `− garden and area graph` · `+ cubic with a peak and a valley`

**Metrics:** x = −1 and 1 · value = 2 and −2 · slope = 0

### Step 7 · A flat that is not a top · insight

**Title:** Slope 0 is not always a peak or valley

**Scene:** `plot` y = x³ on the same axes. Grey flat tangent at (0, 0). `table`: x | −0.5 | 0 | 0.5 with y′ | +0.75 | 0 | +0.75 and arrows ↗ → ↗.

**Body:**

The slope of $y = x^3$ is $3x^2$, which is 0 at x = 0. But a little before and a little after, the slope is positive. The curve <b>pauses</b> and then keeps climbing.

It is a stationary point, but neither a peak nor a valley. It is called a <b>point of inflection</b>.

**Callout (warn):** Solving f′(x) = 0 only finds candidates. Always check the signs on both sides before calling it a maximum or minimum.

**Changes:** `~ cubic → y = x³` · `+ sign table`

**Metrics:** x = 0 · value = 0 · slope = 0

### Step 8 · A thrown ball · technique

**Title:** How high does the ball go?

**Scene:** New `axes` t from 0 to 4 s, h from 0 to 25 m. `plot` h = 20t − 5t². A `counter` ball rises and falls along a vertical `numberLine` at the left, synced. `panel` lines: "1. h = 20t − 5t²", "2. h′ = 20 − 10t", "3. 20 − 10t = 0 → t = 2", "4. h′(1) = 10 > 0, h′(3) = −10 < 0 → peak", "5. h(2) = 40 − 20 = 20 m".

**Body:**

A ball is thrown straight up. Its height after t seconds is $h = 20t - 5t^2$ metres. How high does it go?

Differentiate: $h' = 20 - 10t$. Flat when t = 2. The slope goes from + to −, so it is a peak. Height: $h(2) = 40 - 20 =$ <b>20 m</b>.

**Callout (concept):** Recipe: write the quantity as a function of one variable, differentiate, set the derivative to 0, check the signs, then answer the question asked.

**Changes:** `− cubic` · `+ ball graph and recipe panel`

**Metrics:** x = 2 s · value = 20 m · slope = 0

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The garden hill graph with its flat tangent at (5, 25), and the recipe panel beside it.

**Body:**

- At a smooth peak or valley, the tangent is flat: f′(x) = 0.
- Solve f′(x) = 0 to find stationary points.
- Check signs: + then − is a maximum; − then + is a minimum; same sign both sides is neither.
- A local maximum is highest only nearby; the graph may go higher elsewhere.
- Optimise: write a function of one variable, differentiate, set to 0, check, answer.

**Callout (next):** Next: flip the question. Instead of slopes, find the area under a curve using thinner and thinner rectangles.

**Changes:** `+ summary`

**Metrics:** x = 5 m · value = 25 m² · slope = 0

## Recap

- At a smooth peak or valley, the tangent is flat: f′(x) = 0.
- Solve f′(x) = 0 to find stationary points.
- Check signs: + then − is a maximum; − then + is a minimum; same sign both sides is neither.
- A local maximum is highest only nearby; the graph may go higher elsewhere.
- Optimise: write a function of one variable, differentiate, set to 0, check, answer.

## Practice

1. Find the stationary point of y = x² − 6x + 1. Is it a maximum or a minimum? — **Answer:** (3, −8), minimum — _Why:_ y′ = 2x − 6 = 0 at x = 3; y′ goes from − to +.
2. Find the maximum of y = −x² + 4x. — **Answer:** 4, at x = 2 — _Why:_ y′ = −2x + 4 = 0 at x = 2, and y(2) = −4 + 8 = 4.
3. Find and classify the stationary points of y = x³ − 12x. — **Answer:** max (−2, 16), min (2, −16) — _Why:_ y′ = 3x² − 12 = 0 at x = ±2; signs + − + around them.
4. Two numbers add up to 12. What is the largest possible product? — **Answer:** 36 — _Why:_ P = x(12 − x) = 12x − x², P′ = 12 − 2x = 0 at x = 6, so 6 × 6.
5. Cut equal squares of side x from the corners of a 12 cm × 12 cm card and fold up the sides to make an open box. What x gives the biggest volume? — **Answer:** x = 2 cm, volume 128 cm³ — _Why:_ V = x(12 − 2x)², V′ = 12x² − 96x + 144 = 12(x − 2)(x − 6), which is 0 only when x = 2 or x = 6 (a product is 0 only if a factor is 0); x = 6 gives no box, so x = 2 and V = 2 × 8 × 8.

## Visuals needed

- Resizable `polygon` rectangle linked to a slider, with perimeter fixed and area label live.
- `plot` with a dot riding the curve and a tangent `line` coloured by slope sign (up / flat / down).
- `table`: sign tables with arrows (↗ → ↘).
- `counter` ball moving along a vertical `numberLine`, synced to a height-time `plot`.
- `panel`: optimisation recipe.

## Next up

`integrals-and-riemann-sums`: find the area under a curve by adding up thinner and thinner rectangles.
