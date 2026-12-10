---
id: other-graph-shapes
module: 05-functions-and-graphs
title: Cubic, reciprocal, modulus and step graphs
summary: An S-curve, a curve that never touches its axes, a V and a staircase, each explained by what its rule does to negative numbers, zero and big numbers.
level: intermediate
minutes: 10
requires: [linear-and-quadratic-graphs]
curricula: [CBSE 11, ICSE 11, IGCSE Extended, IB MYP 5, Common Core HSF-IF.C.7b]
---

# Cubic, reciprocal, modulus and step graphs

## Why this matters

Not every graph is a line or a U. Cubing a number makes an S-shaped curve, sharing a pizza between more people gives a curve that never reaches zero, distance from home makes a V, and your age in whole years climbs like a staircase. Each shape comes straight from its rule, and you can predict it by asking three questions: what happens to negatives, to zero, and to big numbers?

## Goals

1. Sketch $y = x^3$ and explain why it keeps its sign (ticks at step 2)
2. Sketch $y = \frac{1}{x}$ and explain why it never touches the axes (ticks at step 5)
3. Sketch $y = |x|$ and a step graph $y = \lfloor x \rfloor$, with correct open and closed dots (ticks at step 8)

## Misconceptions this lesson fixes

- **"The graph of 1/x eventually touches the axes"** → $\frac{1}{x}$ is never 0 and x = 0 is not allowed (step 5).
- **"x³ looks like x², a U"** → negatives stay negative, so it is an S (step 3).
- **"⌊−1.5⌋ = −1"** → the floor goes down to the integer at or below: −2 (step 8).

## Metrics (HUD)

| key  | label | meaning              |
| ---- | ----- | -------------------- |
| rule | Rule  | the current function |
| x    | x     | sample input         |
| y    | y     | its output           |

## Storyboard

### Step 1 · The question · problem

**Title:** Which rule drew which graph?

**Scene:** Four small `axes` tiles in a 2 × 2 layout, each with a silhouette graph and a "?" label (tone `unknown`): an S-curve, a two-piece curve hugging the axes, a V, a staircase. Below: four rule cards "y = x³", "y = 1 ÷ x", "y = |x|", "y = ⌊x⌋" (the last two symbols explained later in the lesson).

**Body:**

Here are four graphs and four rules. Each rule drew exactly one graph.

By the end, you will be able to match them, and more importantly, explain <b>why</b> each rule makes its shape.

**Changes:** `+ four mystery graphs` · `+ four rule cards`

**Metrics:** rule = ? · x = ? · y = ?

### Step 2 · Cubes · explore

**Title:** y = x³, the S-curve

**Scene:** Tiles shrink to the top. Main `axes` id `ax`, x from −3 to 3, y from −10 to 10. `table` for y = x³: −2 → −8, −1 → −1, 0 → 0, 1 → 1, 2 → 8. Points plotted, then a smooth `plot` y = x³. A faint ghost of y = x² for comparison.

**Body:**

$x^3$ (said "x cubed") means x × x × x. So $2^3 = 8$ and $(−2)^3 = (−2) × (−2) × (−2) = 4 × (−2) = −8$.

Negative inputs give <b>negative</b> outputs, unlike $x^2$. So the left side goes down instead of up, and the curve makes an <b>S</b> shape through (0, 0). It is called a <b>cubic</b> graph.

**Changes:** `+ main axes` · `+ table and points` · `+ cubic curve` · `+ ghost of x²`

**Metrics:** rule = y = x³ · x = −2 · y = −8

### Step 3 · Predict a cube · predict

**Title:** What is (−3)³?

**Scene:** A dashed vertical `line` at x = −3 meets the curve at "?" (axes extend to y = −30 for this step). After the reveal, the point (−3, −27) appears.

**Body:**

Predict the output of $y = x^3$ when x = −3.

$(−3) × (−3) = 9$, and $9 × (−3) = −27$. The point is <b>(−3, −27)</b>, far down on the left. A cube keeps the sign of what you put in.

**Changes:** `~ axes extend to −30` · `+ point (−3, −27)`

**Metrics:** rule = y = x³ · x = −3 · y = −27

**Interaction:** `predict`: "What is (−3)³?" Choices: "27" (hint: "Count the minus signs: three negatives multiplied together."), "−27" (correct), "−9" (hint: "That is −3 × 3. Cubing means three factors of −3.").

### Step 4 · Sharing · explore

**Title:** y = 1 ÷ x, the reciprocal

**Scene:** Axes reset: x from −5 to 5, y from −5 to 5. `table`: 0.25 → 4, 0.5 → 2, 1 → 1, 2 → 0.5, 4 → 0.25, and the negatives −0.25 → −4, −0.5 → −2, −1 → −1, −2 → −0.5, −4 → −0.25. Points, then a smooth `plot` of y = 1/x in two separate pieces (top-right and bottom-left).

**Body:**

Share 1 whole pizza between x people: each gets $\frac{1}{x}$. Twice as many people, half as much each. So 2 gives 0.5 and 4 gives 0.25. Dividing by a number less than 1 gives a bigger answer: $1 ÷ 0.5 = 2$, because two halves make 1.

This is the <b>reciprocal</b> graph. It comes in <b>two separate pieces</b>: one for positive x, one for negative x.

**Changes:** `− cubic` · `~ axes reset` · `+ reciprocal table, points and two-piece curve`

**Metrics:** rule = y = 1 ÷ x · x = 4 · y = 0.25

### Step 5 · Never touching · prove

**Title:** Why the curve never reaches the axes

**Scene:** The x-axis and y-axis are drawn as dashed overlays labelled "asymptote". A slider pushes a point along the curve toward x = 100 (shown in an inset: y = 0.01), and toward x = 0.01 (y = 100). `panel`:

1. "1 ÷ x = 0? Then 0 × x = 1. Impossible."
2. "x = 0? 1 ÷ 0 has no answer."

**Body:**

Can $\frac{1}{x}$ ever be 0? That would need 0 × x = 1, but 0 times anything is 0. So the curve <b>never touches the x-axis</b>; it only gets closer as x grows.

And x = 0 is not allowed, because 1 ÷ 0 has no answer. So the curve <b>never touches the y-axis</b> either. A line that a curve gets closer and closer to but never reaches is called an <b>asymptote</b>.

**Callout (warn):** However far you zoom, $y = \frac{1}{x}$ never meets its asymptotes. At x = 1000, y is 0.001: tiny, but not 0.

**Changes:** `+ asymptote overlays` · `+ slider toward large and small x` · `+ proof panel`

**Metrics:** rule = y = 1 ÷ x · x = 100 · y = 0.01

**Interaction:** `slider`: x from 0.01 to 100 on a log-spaced track; point moves along the curve; inset zoom and metrics update.

### Step 6 · Distance from zero · explore

**Title:** y = |x|, the V

**Scene:** Axes reset to x −5..5, y −1..5. A small `numberLine` under the axes shows −3 and 3, each with a bracket "3 steps from 0". `table`: −3 → 3, −2 → 2, −1 → 1, 0 → 0, 1 → 1, 2 → 2, 3 → 3. `plot` y = |x|: a V with a sharp corner at (0, 0).

**Body:**

$|x|$, said "the <b>modulus</b> of x" or "absolute value of x", means <b>how far x is from 0</b>, ignoring direction. Both 3 and −3 are 3 steps from 0, so $|3| = 3$ and $|−3| = 3$.

Distances are never negative, so the graph never goes below the x-axis.

**Changes:** `− reciprocal` · `+ number line with distances` · `+ modulus table and V`

**Metrics:** rule = y = |x| · x = −3 · y = 3

### Step 7 · Why a V · derive

**Title:** Two straight lines meeting at a corner

**Scene:** The right arm is coloured as part of y = x; the left arm as part of y = −x. Ghost dashed extensions show the full lines y = x and y = −x; the part of y = x below the axis is folded up onto y = −x (animated flip).

**Body:**

For x of 0 or more, $|x|$ is x itself: the right arm is the line y = x. For negative x, $|x|$ is −x (for example, −(−3) = 3): the left arm is the line y = −x.

So the modulus <b>folds</b> the part of y = x that was below the axis up above it. Two straight pieces meet at a <b>sharp corner</b>. Compare $x^2$, whose bottom is rounded.

**Changes:** `+ arm colours` · `+ fold animation of y = x`

**Metrics:** rule = y = |x| · x = −3 · y = 3

### Step 8 · Staircase · explore

**Title:** y = ⌊x⌋, the floor

**Scene:** Axes x −3..4, y −3..4. `plot` of the floor function as horizontal segments: each from (n, n) with a closed dot to (n + 1, n) with an open dot, for n = −3 … 3. A `numberLine` inset shows 2.7 rounding down to 2 and −1.5 rounding down to −2.

**Body:**

$\lfloor x \rfloor$, the <b>floor</b> of x (also called the greatest integer function, sometimes written [x]), is the biggest integer (a whole number or its negative) at or below x. Your age in whole years works like this: at 12.75 years you say "12".

So $\lfloor 2.7 \rfloor = 2$ and $\lfloor 3 \rfloor = 3$. Each step has a <b>closed dot</b> (included) at its left end and an <b>open dot</b> (not included) at its right end, where the graph jumps up.

**Callout (tip):** For negatives, "down" means left on the number line: $\lfloor −1.5 \rfloor = −2$, not −1.

**Changes:** `− modulus` · `+ step graph with open and closed dots` · `+ number-line inset`

**Metrics:** rule = y = ⌊x⌋ · x = −1.5 · y = −2

**Interaction:** `drag`: a point slides along the x-axis; the matching point on the staircase and the metrics update; at a whole number it jumps to the next step.

### Step 9 · Match them · recap

**Title:** Recap

**Scene:** The four tiles from step 1, now with their rules attached and short labels: "S: keeps sign", "two pieces, asymptotes", "V: distance", "steps: round down".

**Body:**

- <b>Cubic</b> $y = x^3$: negatives stay negative, so an S-curve through (0, 0).
- <b>Reciprocal</b> $y = \frac{1}{x}$: two pieces; never touches the axes, which are its asymptotes.
- <b>Modulus</b> $y = |x|$: distance from 0, a V with a sharp corner.
- <b>Floor</b> $y = \lfloor x \rfloor$: round down; steps with a closed dot on the left and an open dot on the right.

**Callout (next):** Next: take any of these graphs and shift, stretch or flip it, by changing the rule.

**Changes:** `+ matched tiles`

**Metrics:** rule = all four · x = — · y = —

## Recap

- $x^3$ keeps the sign of x: S-shape.
- $\frac{1}{x}$: never 0, undefined at 0; asymptotes $x = 0$ and $y = 0$.
- $|x|$ = distance from 0: V-shape, never negative.
- $\lfloor x \rfloor$ = greatest integer ≤ x: step graph, closed left ends, open right ends.

## Practice

1. Find $y = x^3$ at $x = 2$ and $x = −2$. — **Answer:** 8 and −8 — _Why:_ $2 × 2 × 2 = 8$; three negatives multiply to a negative.
2. Find $|−7|$ and $|4 − 9|$. — **Answer:** 7 and 5 — _Why:_ −7 is 7 from 0; $4 − 9 = −5$, which is 5 from 0.
3. Find $y = \frac{1}{x}$ at $x = 0.25$. — **Answer:** 4 — _Why:_ $1 ÷ 0.25 = 4$, since four quarters make 1.
4. Find $\lfloor 3.9 \rfloor$ and $\lfloor −0.5 \rfloor$. — **Answer:** 3 and −1 — _Why:_ round down to the integer at or below: 3, and −1 (which is below −0.5).
5. Riya is exactly 12.75 years old. Her age in whole years is $\lfloor 12.75 \rfloor$. What is it, and how many months until the graph steps up? — **Answer:** 12; 3 months — _Why:_ the next step is at 13, and $0.25$ of a year is 3 months.

## Visuals needed

- Four small `axes` tiles with silhouette graphs (2 × 2 layout), later labelled.
- `axes` that rescale per step.
- `plot`: $x^3$; $\frac{1}{x}$ as two separate branches (no line drawn across x = 0); $|x|$ with a sharp corner; floor as horizontal segments with closed (filled) and open (hollow) end dots.
- Dashed asymptote overlays on the axes.
- Slider on a log-spaced track (0.01 to 100) with an inset zoom.
- Fold animation: the negative part of a line reflected up across the x-axis.
- `numberLine` insets, `table`, `panel`.

## Next up

`graph-transformations`: moves, stretches and flips any graph by changing its rule, using sliders.
