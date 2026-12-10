---
id: plotting-graphs
module: 05-functions-and-graphs
title: From table to graph
summary: Turn a rule into a table, the table into points, and the points into a picture of every answer at once.
level: intermediate
minutes: 8
requires: [what-is-a-function, the-cartesian-plane, multiplying-and-dividing-integers]
curricula: [CBSE 9, ICSE 9, IGCSE, IB MYP 3, Common Core 8.F.A.1, Common Core 6.EE.C.9]
---

# From table to graph

## Why this matters

A rule like $y = 2x + 1$ has endless input–output pairs. A table can only list a few. A graph shows all of them in one picture: you can read any answer at a glance, spot patterns, and even work backwards from an output to its input.

## Goals

1. Make a table of values from a rule (ticks at step 2)
2. Plot each pair as a point (x, y) and explain why the points may be joined (ticks at step 6)
3. Draw curves smoothly and read a graph forwards and backwards (ticks at step 8)

## Misconceptions this lesson fixes

- **"Join the dots with a ruler, whatever the rule"** → for $y = x^2$ the straight join misses the real values (step 7).
- **"A graph is only the dots from the table"** → every in-between input is also on it (step 6).
- **"Plot (x, y) with y across"** → the input always goes across (step 3).

## Metrics (HUD)

| key    | label   | meaning                          |
| ------ | ------- | -------------------------------- |
| x      | Input   | current x                        |
| y      | Output  | y = f(x)                         |
| points | Plotted | how many points are on the graph |

## Storyboard

### Step 1 · The question · problem

**Title:** Can one picture show every answer?

**Scene:** `machine` id `m` with "f(x) = 2x + 1" on the left. A stream of balls (inputs 0, 1, 2, 3, 1.5, −1, …) flows in endlessly; outputs flow out. On the right, empty `axes` id `ax` (x from −3 to 5, y from −5 to 11) with "?" in the middle, tone `unknown`.

**Body:**

The rule $y = 2x + 1$ turns every input into an output. There are endless pairs: 0 gives 1, 1 gives 3, 1.5 gives 4, and so on forever.

You cannot list them all. Can you draw them all, in one picture?

**Changes:** `+ machine with stream of inputs` · `+ empty axes with ?`

**Metrics:** x = ? · y = ? · points = 0

### Step 2 · A table · technique

**Title:** Start with a table of values

**Scene:** `table` id `t` beside the axes, columns "x" and "y = 2x + 1". Rows fill one by one: (−2, −3), (−1, −1), (0, 1), (1, 3), (2, 5), (3, 7). Each row shows its working faintly, e.g. "2 × 3 + 1 = 7".

**Body:**

Pick a few friendly inputs, including some negatives, and run each through the rule. For x = 3: 2 × 3 + 1 = 7. For x = −2: 2 × (−2) + 1 = −4 + 1 = −3.

This is a <b>table of values</b>: inputs on one side, outputs on the other.

**Changes:** `+ table with six rows`

**Metrics:** x = 3 · y = 7 · points = 0

### Step 3 · One pair, one point · explore

**Title:** Each pair becomes a point

**Scene:** The row (0, 1) lifts out of the table and flies to the axes, becoming a `point` at (0, 1). Guides: 0 across, 1 up. Then (3, 7) does the same: `jump` 3 across, 7 up.

**Body:**

Each row is a pair of numbers, and a pair of numbers is a point. The input is the x-coordinate (across) and the output is the y-coordinate (up).

So the row (3, 7) becomes the point (3, 7): <b>3 across, 7 up</b>. Input across, output up, every time.

**Changes:** `+ point (0, 1)` · `+ point (3, 7)` · `+ guide arrows`

**Metrics:** x = 3 · y = 7 · points = 2

### Step 4 · All the points · explore

**Title:** Plot the whole table

**Scene:** The remaining rows fly to their points: (−2, −3), (−1, −1), (1, 3), (2, 5). All six points are on the axes. A faint straight guide shows they line up.

**Body:**

Plot every row. Look at the six points together: they sit in a perfectly <b>straight line</b>, each one 1 across and 2 up from the last.

That pattern was hidden in the table. The picture shows it at once.

**Changes:** `+ four more points`

**Metrics:** x = 2 · y = 5 · points = 6

### Step 5 · Between the dots · predict

**Title:** Where does x = 1.5 land?

**Scene:** A vertical dashed `line` at x = 1.5. A "?" marker where it might meet the graph. After the reveal, a `point` (1.5, 4) appears exactly on the straight guide, tone `result`.

**Body:**

We never put 1.5 into the table. But 1.5 is a perfectly good input. Predict its output, and where its point will land.

$2 × 1.5 + 1 = 4$. The point (1.5, 4) lands <b>exactly on the line</b> through the other points.

**Changes:** `+ dashed line x = 1.5` · `+ point (1.5, 4)`

**Metrics:** x = 1.5 · y = 4 · points = 7

**Interaction:** `predict`: "What is the output when x = 1.5?" Choices: "3.5" (hint: "Double 1.5 first. What is 2 × 1.5?"), "4" (correct), "4.5" (hint: "2 × 1.5 = 3. Then add 1.").

### Step 6 · Why we join · derive

**Title:** The graph is every pair that fits

**Scene:** A draggable input `slider` x from −2.5 to 4.5 (step 0.1). As it moves, a point slides along and leaves a trail. The trail fills in the full straight `plot` y = 2x + 1 from x = −2.5 to 4.5.

**Body:**

Every number between our table values is also an input, and each one has its own point. Slide x and watch: each new point lands on the same line, and together they fill it in.

So the <b>graph</b> of a function is the set of <b>all</b> points (x, y) where y is the output for x. Joining the dots draws the points we did not calculate.

**Callout (concept):** A point is on the graph exactly when its coordinates make the rule true. (3, 7) is on it, because 2 × 3 + 1 = 7. (3, 8) is not.

**Changes:** `+ x slider` · `+ trail filling in the full line`

**Metrics:** x = 1.5 · y = 4 · points = all

**Interaction:** `slider`: x from −2.5 to 4.5; the moving point, its guides and the metrics x, y update live and leave a trail.

### Step 7 · A curved rule · insight

**Title:** Don't use a ruler on a curve

**Scene:** A new rule `text` "y = x²" (x² means x × x). `table`: (−3, 9), (−2, 4), (−1, 1), (0, 0), (1, 1), (2, 4), (3, 9). Axes rescale (x −4..4, y −1..10). Points plotted. First they are joined with straight `segment`s (shown in red). A zoom on the segment from (0, 0) to (1, 1): at x = 0.5 the segment is at 0.5, but the real point (0.5, 0.25) is below it. The red segments fade and a smooth `plot` y = x² replaces them.

**Body:**

Try $y = x^2$, where $x^2$ (said "x squared") means x × x. Note $(−3) × (−3) = 9$: a negative times a negative is positive. Plot the table.

If you join these points with a ruler, check x = 0.5: the ruler line says 0.5, but $0.5 × 0.5 = 0.25$. The real graph <b>bends</b> between the dots. Draw it as one smooth curve.

**Callout (warn):** Only join dots with straight lines if the rule really gives a straight line. When in doubt, plot an in-between value and see where it falls.

**Changes:** `− straight-line function` · `+ y = x² table and points` · `+ straight joins, then smooth curve`

**Metrics:** x = 0.5 · y = 0.25 · points = 7

### Step 8 · Reading backwards · technique

**Title:** From an output back to its input

**Scene:** Back to y = 2x + 1. A horizontal dashed `line` at y = 9 meets the graph at (4, 9); a dashed drop to the x-axis at 4. Labels: "y = 9 → x = 4".

**Body:**

A graph works both ways. To find which input gives 9, go to 9 on the y-axis, slide across to the graph, then drop down to the x-axis: <b>x = 4</b>.

Check with the rule: 2 × 4 + 1 = 9. ✓

**Changes:** `− y = x²` · `+ y = 2x + 1 back` · `+ reading guide at y = 9`

**Metrics:** x = 4 · y = 9 · points = all

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Two small graphs side by side: the line y = 2x + 1 and the curve y = x², each with a few table points.

**Body:**

- Make a <b>table of values</b>: pick inputs, work out outputs.
- Each pair (input, output) is a point: input across, output up.
- The <b>graph</b> is every point whose coordinates fit the rule, so joining the dots is allowed.
- Join with straight lines only if the rule gives a line; otherwise draw a smooth curve.
- Read a graph forwards (x → y) or backwards (y → x).

**Callout (next):** Next: why some rules make straight lines and others make U-shaped curves.

**Changes:** `+ two side-by-side graphs`

**Metrics:** x = — · y = — · points = all

## Recap

- Rule → table → points → graph.
- Point $(x, f(x))$: input across, output up.
- A point is on the graph exactly when its coordinates satisfy the rule.
- Curves are drawn smoothly through the points, not with a ruler.

## Practice

1. On the graph of $y = x + 3$, what point has $x = 2$? — **Answer:** $(2, 5)$ — _Why:_ $2 + 3 = 5$.
2. Complete the table for $y = 3x − 1$ at $x = 0, 1, 2$. — **Answer:** $−1, 2, 5$ — _Why:_ $3 × 0 − 1 = −1$, $3 × 1 − 1 = 2$, $3 × 2 − 1 = 5$.
3. Is $(4, 10)$ on the graph of $y = 2x + 1$? — **Answer:** no — _Why:_ $2 × 4 + 1 = 9$, not 10.
4. On $y = x^2$, what point has $x = −4$? — **Answer:** $(−4, 16)$ — _Why:_ $(−4) × (−4) = 16$.
5. A taxi charges ₹50 plus ₹20 per km, so fare $y = 20x + 50$. What is the fare for 3 km? How far can you go for ₹150? — **Answer:** ₹110; 5 km — _Why:_ $20 × 3 + 50 = 110$; read backwards: $150 − 50 = 100$, $100 ÷ 20 = 5$.

## Visuals needed

- `machine` with a continuous stream of input/output balls (decorative loop).
- `table`: rows that animate out of the table and fly to their `point` on the axes.
- `axes`: rescalable between steps (−3..5 × −5..11, then −4..4 × −1..10).
- `point` trail driven by an x slider, filling in a `plot`.
- `segment`s (straight joins) and a zoom-in callout showing the gap between a segment and the curve at x = 0.5.
- `plot`: y = 2x + 1 and y = x².
- Dashed reading guides (horizontal then vertical) on a plot.

## Next up

`linear-and-quadratic-graphs`: explains why $y = 2x + 1$ is straight and $y = x^2$ is a U, and what their numbers control.
