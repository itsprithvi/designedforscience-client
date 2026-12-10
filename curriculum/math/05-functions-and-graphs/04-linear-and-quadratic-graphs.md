---
id: linear-and-quadratic-graphs
module: 05-functions-and-graphs
title: Straight lines and parabolas
summary: Steady steps make a straight line; growing steps make a U-shaped parabola. See why, and what each number in the rule controls.
level: intermediate
minutes: 9
requires: [plotting-graphs, slope]
curricula: [CBSE 10, ICSE 10, IGCSE, IB MYP 4, Common Core 8.F.A.3, Common Core HSF-IF.C.7a]
---

# Straight lines and parabolas

## Why this matters

Plot $y = 2x + 1$ and you get a straight line. Plot $y = x^2$ and you get a U. Both rules look short and simple, so why are their shapes so different? The answer is in how much y changes at each step. Once you see it, you can sketch either kind of graph from its rule, without a table.

## Goals

1. Explain why equal steps in y give a straight line (ticks at step 3)
2. Read the slope and y-intercept of a linear graph from its rule (ticks at step 4)
3. Describe a parabola: vertex, symmetry, opening up or down, and where it crosses the x-axis (ticks at step 8)

## Misconceptions this lesson fixes

- **"y = −x² is y = x² moved down"** → the minus sign flips it upside down (step 7).
- **"The bottom of a parabola is a sharp V"** → it is rounded, because the steps shrink smoothly to 0 (step 5).
- **"Any graph through the plotted points can be drawn with a ruler"** → only constant steps give a line (step 5).

## Metrics (HUD)

| key   | label     | meaning                                   |
| ----- | --------- | ----------------------------------------- |
| step  | y-step    | change in y when x goes up by 1           |
| shape | Shape     | line or parabola                          |
| point | Key point | y-intercept (lines) or vertex (parabolas) |

## Storyboard

### Step 1 · The question · problem

**Title:** Why is one straight and one curved?

**Scene:** `axes` id `ax`, x from −4 to 4, y from −5 to 10. `plot` id `lin`: y = 2x + 1 (blue). `plot` id `quad`: y = x² (orange). Both labelled. `text` id `q`: "Why so different?", tone `unknown`.

**Body:**

Here are two graphs you can already plot: $y = 2x + 1$ and $y = x^2$. One is a perfect straight line. The other is a U-shaped curve.

Both rules are short. What makes one straight and the other bend?

**Changes:** `+ axes` · `+ two graphs` · `+ question`

**Metrics:** step = ? · shape = ? · point = ?

### Step 2 · Steady steps · explore

**Title:** Look at how y changes

**Scene:** `quad` dims. `table` id `t1` for y = 2x + 1: x = 0, 1, 2, 3, 4 → y = 1, 3, 5, 7, 9. Between rows, little `jump` labels "+2", "+2", "+2", "+2". On the graph, a staircase of steps (right 1, up 2) climbs the line.

**Body:**

In the table for $y = 2x + 1$, every time x goes up by 1, y goes up by <b>exactly 2</b>. The same step, every time.

On the graph, that is a staircase with identical steps: right 1, up 2.

**Changes:** `+ table with +2 steps` · `+ staircase on the line`

**Metrics:** step = +2 · shape = ? · point = ?

### Step 3 · Why it is straight · derive

**Title:** Why equal steps make a straight line

**Scene:** The staircase is highlighted. A rise/run triangle on any step reads "slope = 2 ÷ 1 = 2". A second, bigger triangle across three steps reads "6 ÷ 3 = 2".

**Body:**

Every step has the same rise (2) for the same run (1), so the <b>slope</b> is 2 everywhere. A path that keeps exactly the same steepness never bends, so it is a straight line.

A rule like $y = mx + c$, where x is only multiplied by a number and then has a number added, always gives equal steps of m. Its graph is a straight line, and it is called a <b>linear</b> function.

**Changes:** `+ slope triangles`

**Metrics:** step = +2 · shape = line · point = ?

### Step 4 · What the numbers do · explore

**Title:** Slide m and c

**Scene:** Two sliders: m from −3 to 3 (step 0.5), c from −4 to 4 (step 1). `lin` becomes y = mx + c, live. The point where it crosses the y-axis is marked (0, c), labelled "y-intercept".

**Body:**

Change m: the line turns. m is the <b>slope</b>, the y-step for each 1 across. Negative m tilts it downhill.

Change c: the line slides up or down. c is where the line crosses the y-axis, the <b>y-intercept</b>, because at x = 0 the rule gives y = c. For $y = 2x + 1$: slope 2, y-intercept 1.

**Changes:** `+ m and c sliders` · `+ y-intercept marker`

**Metrics:** step = m · shape = line · point = (0, c)

**Interaction:** `slider`: two sliders bound to m and c; the line, intercept marker, equation label and metrics update live.

### Step 5 · Growing steps · explore

**Title:** For y = x², the steps keep changing

**Scene:** Sliders removed; `lin` dims, `quad` returns. `table` id `t2` for y = x²: x = 0, 1, 2, 3, 4 → 0, 1, 4, 9, 16 with steps "+1", "+3", "+5", "+7". On the graph, the staircase has taller and taller steps. Negative side: x = 0, −1, −2, −3 → 0, 1, 4, 9 mirrored.

**Body:**

For $y = x^2$, the steps are +1, +3, +5, +7: each one <b>bigger than the last</b>. The steepness keeps growing, so the graph keeps bending upward.

Near x = 0 the steps get small, so the bottom is <b>rounded</b>, not a sharp point. This U-shaped curve is called a <b>parabola</b>.

**Changes:** `− sliders` · `+ table for y = x² with growing steps` · `+ growing staircase`

**Metrics:** step = +1, +3, +5, +7 · shape = parabola · point = ?

### Step 6 · The turning point · predict

**Title:** Where is the lowest point?

**Scene:** The parabola with a "?" at its bottom. A dashed vertical `line` (x = 0) appears after the reveal, with matching points (−3, 9) and (3, 9), (−2, 4) and (2, 4) joined by horizontal dashed segments. The bottom point (0, 0) is labelled "vertex".

**Body:**

Predict the lowest point of $y = x^2$. Then look at pairs like x = 3 and x = −3.

The lowest point is <b>(0, 0)</b>, because no number times itself is less than 0. And $3^2 = 9$ and $(−3)^2 = 9$, so the two sides are <b>mirror images</b> across the line x = 0. The lowest point is the <b>vertex</b>; the mirror line is the <b>axis of symmetry</b>.

**Changes:** `+ vertex label` · `+ mirror line x = 0` · `+ matching pairs`

**Metrics:** step = — · shape = parabola · point = vertex (0, 0)

**Interaction:** `predict`: "What is the lowest point of y = x²?" Choices: "(0, 0)" (correct), "(−1, 1)" (hint: "What is 0 × 0? Is it smaller than 1?"), "There is no lowest point" (hint: "Can x × x ever be negative?").

### Step 7 · Narrow, wide, flipped · explore

**Title:** The number in front of x²

**Scene:** `quad` becomes y = a·x², with a slider for a from −3 to 3 (step 0.5). At a = 0 the curve becomes the flat line y = 0, with the note "a = 0: no x² term, so this is not a parabola". Ghost outline of y = x² stays for comparison. At a = −1 the curve is a ∩ with vertex (0, 0).

**Body:**

Multiply $x^2$ by a number a. Bigger a (like 2 or 3) makes a <b>narrower</b> parabola; a between 0 and 1 makes it wider.

A <b>negative</b> a flips it upside down: $y = −x^2$ is a ∩ shape with its <b>highest</b> point at (0, 0). Any rule whose biggest power of x is $x^2$ is called <b>quadratic</b>, and its graph is a parabola.

**Callout (warn):** $y = −x^2$ is not $y = x^2$ moved down. Every output changes sign, so the whole curve flips over the x-axis.

**Changes:** `~ y = x² → y = a x²` · `+ slider a` · `+ ghost of y = x²`

**Metrics:** step = — · shape = parabola · point = vertex (0, 0)

**Interaction:** `slider`: a from −3 to 3; curve and label update live; shape metric says "opens up" or "opens down" (at a = 0: "flat line", no vertex).

### Step 8 · Crossing the x-axis · technique

**Title:** Where y = x² − 4 meets the x-axis

**Scene:** Slider removed. `quad` becomes y = x² − 4 (the y = x² curve lowered by 4), vertex (0, −4). Points (−2, 0) and (2, 0) highlighted as "roots". `panel`: "y = 0 when x² = 4", "2 × 2 = 4 and (−2) × (−2) = 4", "roots: x = −2 and x = 2".

**Body:**

Subtracting 4 from every output moves $y = x^2$ down 4. Now the vertex is (0, −4), and the curve crosses the x-axis twice.

A crossing point has y = 0, so $x^2 − 4 = 0$, meaning $x^2 = 4$. Both 2 and −2 work. These x-values, where the graph meets the x-axis, are called the <b>roots</b> (or zeros) of the function.

**Changes:** `− slider` · `~ y = a x² → y = x² − 4` · `+ roots marked`

**Metrics:** step = — · shape = parabola · point = vertex (0, −4)

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Left: line y = 2x + 1 with its staircase and y-intercept. Right: parabola y = x² − 4 with vertex, axis of symmetry and two roots.

**Body:**

- Equal y-steps → constant slope → <b>straight line</b>. $y = mx + c$: slope m, y-intercept c.
- Growing y-steps → bending curve. $y = x^2$ makes a <b>parabola</b>.
- A parabola has a <b>vertex</b> and an <b>axis of symmetry</b>.
- $y = ax^2$: a > 0 opens up, a < 0 opens down; bigger size of a, narrower curve.
- <b>Roots</b> are where the graph crosses the x-axis (y = 0).

**Callout (next):** Next: more shapes, like the S-curve of $x^3$, the split curve of $1 ÷ x$, the V of a distance, and a staircase.

**Changes:** `+ side-by-side summary`

**Metrics:** step = — · shape = line, parabola · point = —

## Recap

- Linear: $y = mx + c$, equal steps, straight line; slope $m$, y-intercept $c$.
- Quadratic: biggest power $x^2$; graph is a parabola.
- $y = ax^2$: $a > 0$ ∪ (opens up), $a < 0$ ∩ (opens down); vertex at $(0, 0)$, symmetric about $x = 0$.
- Roots: x-values where $y = 0$.

## Practice

1. Give the slope and y-intercept of $y = 3x + 2$. — **Answer:** slope 3, y-intercept 2 — _Why:_ y goes up 3 for each 1 across; at x = 0, y = 2.
2. Make a table for $y = x^2 + 1$ at $x = −2, −1, 0, 1, 2$. Where is the vertex? — **Answer:** 5, 2, 1, 2, 5; vertex $(0, 1)$ — _Why:_ add 1 to each square; the smallest output is at x = 0.
3. Does $y = −2x^2$ open up or down? — **Answer:** down — _Why:_ a = −2 is negative.
4. Where does $y = x^2 − 9$ cross the x-axis? — **Answer:** $x = −3$ and $x = 3$ — _Why:_ $x^2 = 9$ for $3$ and $−3$.
5. Compare $y = 2x + 1$ and $y = x^2$ at $x = 1, 2, 3, 4$. At which whole number does $x^2$ first beat $2x + 1$? — **Answer:** $x = 3$ — _Why:_ at 2: $4 < 5$; at 3: $9 > 7$; the growing steps overtake the fixed step of 2.

## Visuals needed

- `axes`: −4..4 by −5..10 (both graphs fit).
- `plot`: y = mx + c (sliders m, c) and y = a·x² + k (slider a; k fixed per step); ghost outline mode.
- `table` with step labels between rows (`jump`-style "+2" tags).
- Staircase overlay on a plot (unit runs with labelled rises).
- Slope triangles (`polygon`).
- Dashed axis-of-symmetry `line`, horizontal pairing segments, root markers.
- `panel`.

## Next up

`other-graph-shapes`: four more families of graphs (cubic, reciprocal, modulus and step) and what makes each shape.
