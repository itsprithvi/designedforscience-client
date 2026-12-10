---
id: power-rule
module: 10-calculus
title: The power rule and basic rules
summary: Grow a square and a cube by a sliver, and the slope of x² and x³ falls out of the picture.
level: advanced
minutes: 10
requires: [derivative-as-slope, laws-of-exponents]
curricula:
  [
    CBSE 11,
    ICSE 11,
    A-level Maths (Year 1),
    IB DP Maths AA/AI SL,
    AP Calculus AB (Unit 2),
    Common Core (HS,
    + standards)
  ]
---

# The power rule and basic rules

## Why this matters

Finding a slope with a table of shrinking gaps works, but it is slow. You would need a new table for every point. A short rule gives the slope at every point at once, and you can see why it is true by growing a square and a cube.

## Goals

1. Derive the slope of x² as 2x from a growing square (ticks at step 3)
2. Derive the slope of x³ as 3x² from a growing cube, and state the power rule (ticks at steps 5–6)
3. Use the constant-multiple, sum and constant rules (ticks at step 8)

## Misconceptions this lesson fixes

- **The slope of x³ is 3x³ (or x²)** → the cube picture shows exactly 3 slabs of x² each; the power goes down by one (step 5, step 8 warn).
- **The slope of a constant like 7 is 7** → a flat line has slope 0 (step 7).
- **The rule is a trick to memorise** → it is read off a growing shape, then checked against a table (steps 3, 5, 6).

## Metrics (HUD)

| key  | label | meaning                     |
| ---- | ----- | --------------------------- |
| x    | x     | where we measure the slope  |
| fx   | f(x)  | the function                |
| dfdx | f′(x) | the slope (derivative) at x |

## Storyboard

Coordinates: stage 800 × 500 px. Graph `axes` on the left (x from −3 to 3, y from −8 to 10, 50 px per unit horizontally, 20 px vertically, origin stage (200, 300)). Shape pictures on the right half, 50 px per unit.

### Step 1 · Too many tables · problem

**Title:** A slope for every point at once?

**Scene:** `plot` y = x³ on the axes. `dot` P at (2, 8) with a tangent `line`, slope label "?" (tone unknown). In the corner, a faded stack of `table`s from the last lesson, labelled "one table per point".

**Body:**

Last lesson, a table of shrinking gaps gave the slope of $y = x^2$ at one point. To get another point, you need another table.

What is the slope of $y = x^3$ at x = 2? Is there a rule that gives the slope at <b>every</b> point at once?

**Changes:** `+ graph of y = x³` · `+ tangent at x = 2 with slope ?` · `+ faded table stack`

**Metrics:** x = 2 · fx = x³ · dfdx = ?

### Step 2 · A pattern in the slopes · explore

**Title:** The slopes of x² make a pattern

**Scene:** Graph switches to y = x². `table` slopes: x | −2 | −1 | 0 | 1 | 2 | 3 against slope | −4 | −2 | 0 | 2 | 4 | 6 (values from last lesson). Below, a second `plot` (smaller, its own axes) where each slope is plotted as a `dot` at (x, slope); the dots line up on y = 2x.

**Body:**

Collect the slopes of $y = x^2$ that you found by dragging the tangent: −4, −2, 0, 2, 4, 6.

Every slope is <b>double the x-value</b>. Plot them, and they form the line y = 2x. This new graph, the slope at every x, is called the <b>derivative</b> of x².

**Changes:** `~ graph y = x³ → y = x²` · `+ slope table` · `+ slope graph`

**Metrics:** x = 3 · fx = x² · dfdx = 6

### Step 3 · Grow a square · derive

**Title:** Why the slope of x² is 2x

**Scene:** Right half: `grid` square side x (labelled "x"), area x² (blue). It grows by a thin h on two sides: two strips "x by h" (orange) and a tiny corner "h by h" (red). `panel` lines: "new area = x² + 2xh + h²", "growth = 2xh + h²", "growth ÷ h = 2x + h", "h → 0: slope = 2x".

**Body:**

Think of x² as the area of a square with side x. Make the side a tiny bit longer, by h. The area grows by <b>two thin strips</b> (each x by h) and one tiny corner (h by h).

Growth ÷ h $= \dfrac{2xh + h^2}{h} = 2x + h$. As h shrinks to 0, the corner vanishes and the slope is exactly $2x$.

**Callout (insight):** The two strips are the "2" in 2x. The corner is too small to matter.

**Changes:** `+ growing square with two strips and a corner` · `+ derivation panel`

**Metrics:** x = 3 · fx = x² · dfdx = 2x

**Interaction:** `slider` bound to h from 1 to 0.01. The strips and corner shrink; the panel shows growth ÷ h for x = 3 (h = 1 → 7, 0.1 → 6.1, 0.01 → 6.01).

### Step 4 · Guess for a cube · predict

**Title:** What is the slope of x³?

**Scene:** Square fades; an `isoCube` with edge x appears, labelled "volume x³". Three choice cards.

**Body:**

Now x³ is the volume of a cube with edge x. If the edge grows by a tiny h, how fast does the volume grow?

After the reveal: <b>3x²</b>. Watch the cube grow in the next step to see why.

**Changes:** `− square` · `+ cube`

**Metrics:** x = 2 · fx = x³ · dfdx = ?

**Interaction:** `predict`: Choices: "3x²" (correct) · "3x³" (hint: "The growth comes from thin slabs stuck on the faces. Each slab is x by x by h, not x by x by x.") · "x²" (hint: "How many faces does the cube grow out of when the edge gets longer? Count the slabs in the next step.")

### Step 5 · Grow a cube · derive

**Title:** Three slabs: why it is 3x²

**Scene:** `isoCube` grows by h along three directions. New pieces appear one type at a time: 3 slabs "x by x by h" (orange), 3 rods "x by h by h" (red), 1 tiny cube "h by h by h" (dark red). `panel`: "growth = 3x²h + 3xh² + h³", "growth ÷ h = 3x² + 3xh + h²", "h → 0: slope = 3x²". Then a `table` check at x = 2: h = 0.1 → 12.61, 0.01 → 12.0601, 0.001 → 12.006001.

**Body:**

When the edge grows by h, the cube gains <b>three slabs</b> (each x × x × h), three thin rods (x × h × h), and one tiny cube (h × h × h).

Growth ÷ h $= 3x^2 + 3xh + h^2$. As h → 0, the rods and tiny cube vanish, leaving $3x^2$. At x = 2: 3 × 4 = <b>12</b>, and the table of shrinking gaps agrees: 12.61, 12.06, 12.006.

**Changes:** `+ 3 slabs, 3 rods, 1 tiny cube` · `+ panel` · `+ check table at x = 2`

**Metrics:** x = 2 · fx = x³ · dfdx = 12

### Step 6 · The pattern · insight

**Title:** The power rule

**Scene:** `table` rule: f(x) | x⁰ = 1 | x¹ | x² | x³ | xⁿ, against f′(x) | 0 | 1 | 2x | 3x² | nxⁿ⁻¹. Small sketches: a flat line (slope 0), the line y = x (slope 1). Arrows show "power comes down in front, power drops by one". Then two check rows: "x⁻¹ = 1⁄x → −x⁻² ; at x = 2: −0.25 (table: −0.24988)" and "x^½ = √x → ½x^−½ ; at x = 4: 0.25 (table: 0.24998)".

**Body:**

Line up the results. A flat line (x⁰ = 1) has slope 0. The line y = x has slope 1. Then 2x, then 3x². Each time, the power <b>comes down in front</b> and the power <b>drops by one</b>.

This is the <b>power rule</b>: the derivative of $x^n$ is $nx^{n-1}$. It also works for negative and fractional powers. Check $\frac{1}{x} = x^{-1}$ at x = 2: the rule gives $-x^{-2} = -0.25$, and a table of shrinking gaps gives −0.24988.

**Callout (concept):** $\dfrac{d}{dx}x^n = nx^{n-1}$. Here $\frac{d}{dx}$ means "the derivative of".

**Changes:** `− cube` · `+ power rule table` · `+ two check rows`

**Metrics:** x = 2 · fx = xⁿ · dfdx = nxⁿ⁻¹

### Step 7 · Stretch, add, shift · derive

**Title:** Three more rules from the graph

**Scene:** Three mini graphs in a row. (a) y = x² and y = 5x² with tangents at x = 1: rise/run triangles "rise 2, run 1" and "rise 10, run 1". (b) y = x², y = x³ and y = x² + x³ stacked: rises add. (c) y = x² and y = x² + 7: the second is the first slid up 7; tangents at x = 1 are parallel.

**Body:**

<b>Stretch:</b> 5x² is x² stretched up by 5. Every rise is 5 times bigger, the runs stay the same, so slopes are 5 times bigger: $10x$. <b>Add:</b> the rise of x² + x³ is the rise of x² plus the rise of x³, so its slope is $2x + 3x^2$.

<b>Shift:</b> x² + 7 is x² slid up by 7. Sliding does not tilt anything, so the slope is unchanged. A constant on its own, like 7, is a flat line: slope 0.

**Changes:** `− table` · `+ three mini graphs: stretch, add, shift`

**Metrics:** x = 1 · fx = 5x² · dfdx = 10x

### Step 8 · Put it together · technique

**Title:** Differentiate a whole expression

**Scene:** `panel` lines revealed one per tap: "y = 4x³ − 5x² + 7", "4x³ → 4 × 3x² = 12x²", "−5x² → −5 × 2x = −10x", "+7 → 0", "dy/dx = 12x² − 10x", "at x = 2: 48 − 20 = 28". A `plot` of y = 4x³ − 5x² + 7 (axes rescaled: x from −1 to 3, y from −5 to 40) with the point (2, 19) and its tangent (slope 28) drawn.

**Body:**

To differentiate (find the derivative of) $y = 4x^3 - 5x^2 + 7$, take each term on its own. $4x^3$ gives $12x^2$, $-5x^2$ gives $-10x$, and the 7 gives 0.

So $\frac{dy}{dx} = 12x^2 - 10x$. At x = 2, the slope is 48 − 20 = <b>28</b>.

**Callout (warn):** Two moves, both needed: bring the power down in front, then lower the power by one. The derivative of x³ is 3x², not 3x³ and not x².

**Changes:** `− mini graphs` · `+ worked panel` · `+ graph with tangent at x = 2`

**Metrics:** x = 2 · fx = 4x³ − 5x² + 7 · dfdx = 28

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Growing square and growing cube side by side; the power rule written large between them.

**Body:**

- The derivative of x² is 2x: a growing square gains two strips.
- The derivative of x³ is 3x²: a growing cube gains three slabs.
- Power rule: the derivative of xⁿ is nxⁿ⁻¹, for any power n.
- Constant multiple: the derivative of 5x² is 5 × 2x. Sum: differentiate term by term.
- A constant on its own has derivative 0.

**Callout (next):** Next: products, quotients and functions inside functions, with a growing rectangle and linked gears.

**Changes:** `+ summary`

**Metrics:** x = 2 · fx = xⁿ · dfdx = nxⁿ⁻¹

## Recap

- The derivative of x² is 2x: a growing square gains two strips.
- The derivative of x³ is 3x²: a growing cube gains three slabs.
- Power rule: the derivative of xⁿ is nxⁿ⁻¹, for any power n.
- Constant multiple: the derivative of 5x² is 5 × 2x. Sum: differentiate term by term.
- A constant on its own has derivative 0.

## Practice

1. Differentiate x⁴. — **Answer:** 4x³ — _Why:_ power 4 comes down, power drops to 3.
2. Differentiate 3x². — **Answer:** 6x — _Why:_ 3 × 2x.
3. Differentiate x³ + 2x − 9. — **Answer:** 3x² + 2 — _Why:_ term by term: 3x², then 2, then 0.
4. What is the slope of y = x³ at x = −1? — **Answer:** 3 — _Why:_ 3x² = 3 × (−1)² = 3.
5. A stone falls d = 4.9t² metres in t seconds. How fast is it falling after 2 s? — **Answer:** 19.6 m/s — _Why:_ speed is the derivative of 4.9t², which is 4.9 × 2t = 9.8t, and 9.8 × 2 = 19.6.

## Visuals needed

- `grid`/`tile`: growing square with two strips (x × h) and a corner (h × h), linked to an h slider.
- `isoCube` (grows): cube that gains 3 slabs, 3 rods and 1 tiny cube in different colours, each type appearing in turn.
- `plot` of a function plus a second "slope graph" plotted from dots.
- `table`: power-rule table with animated "power comes down, power drops by one" arrows.
- Three mini `plot`s showing stretch (rise ×5), add (rises stack), shift (parallel tangents).
- `panel`: term-by-term differentiation.

## Next up

`product-quotient-chain-rules`: the slope of a product (a growing rectangle) and of a function inside a function (linked gears).
