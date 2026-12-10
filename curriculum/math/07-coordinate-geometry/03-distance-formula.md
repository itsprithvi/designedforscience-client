---
id: distance-formula
module: 07-coordinate-geometry
title: Distance between two points
summary: Every pair of points hides a right-angled triangle, and Pythagoras gives you the straight-line distance.
level: intermediate
minutes: 8
requires: [the-cartesian-plane, pythagoras-theorem]
curricula: [CBSE 10, ICSE 9, IGCSE, IB MYP 4, Common Core 8.G.B.8]
---

# Distance between two points

## Why this matters

A drone flies in a straight line from one point on a map to another. A walker has to follow the streets. Who travels further, and by how much? Coordinates plus one old theorem answer this for any two points, without a ruler.

## Goals

1. See the right-angled triangle hidden between any two points (ticks at step 3)
2. Use Pythagoras to find the straight-line distance (ticks at step 4)
3. Use the distance formula, including with negative coordinates (ticks at step 7)

## Misconceptions this lesson fixes

- **"Distance = across + up"** → that is the walking route along the grid; the straight line is shorter (step 4).
- **"Negative differences give a negative distance"** → squaring makes them positive, so the order of the points does not matter (step 6).

## Metrics (HUD)

| key  | label    | meaning                              |
| ---- | -------- | ------------------------------------ |
| run  | Across   | horizontal difference between points |
| rise | Up       | vertical difference between points   |
| d    | Distance | straight-line distance               |

## Storyboard

### Step 1 · The question · problem

**Title:** How far does the drone fly?

**Scene:** `axes` id `ax`, x from −3 to 7, y from −6 to 7, each square labelled "1 km". `point` A at (1, 1), `point` B at (4, 5), both tone `given`. A `segment` id `AB` from A to B with label "? km", tone `unknown`. A small drone icon sits at A.

**Body:**

A drone takes off at A (1, 1) and flies in a straight line to B (4, 5). Each grid square is 1 km.

How far does it fly? The line goes slanting across squares, so you cannot count them.

**Changes:** `+ axes` · `+ A and B` · `+ straight path, length ?`

**Metrics:** run = ? · rise = ? · d = ?

### Step 2 · The walker · explore

**Title:** Walking along the streets

**Scene:** A walker path (thick `segment`s) goes from A (1, 1) right to C (4, 1), then up to B (4, 5). Labels: "3 km" on AC, "4 km" on CB. `text`: "walk: 3 + 4 = 7 km".

**Body:**

A walker must follow the grid lines. From A, walk 3 km across to (4, 1), then 4 km up to B. That is 7 km.

The drone cuts the corner, so its trip must be <b>shorter than 7 km</b>. But how much shorter?

**Changes:** `+ walking path A → C → B` · `+ labels 3 km and 4 km`

**Metrics:** run = 3 · rise = 4 · d = ?

### Step 3 · The hidden triangle · explore

**Title:** A right-angled triangle appears

**Scene:** The walker path and AB together become a `polygon` id `tri` with vertices A (1, 1), C (4, 1), B (4, 5), lightly filled. A right-angle mark at C. AB is labelled "d".

**Body:**

Look at the three points A, C and B together. They make a triangle with a <b>right angle</b> (a square corner) at C, because across and up are at right angles.

The drone's path is the <b>hypotenuse</b>: the longest side, opposite the right angle.

**Changes:** `+ triangle ACB` · `+ right-angle mark at C`

**Metrics:** run = 3 · rise = 4 · d = ?

### Step 4 · Pythagoras · derive

**Title:** Squares on the sides give the answer

**Scene:** Squares grow outward on each side of `tri`: a 3 × 3 `grid` (9 cells) on AC, a 4 × 4 `grid` (16 cells) on CB, and a tilted square on AB labelled "d²". `panel` id `calc`:

1. "d² = 3² + 4²"
2. "d² = 9 + 16 = 25"
3. "d = √25 = 5"
   The segment AB label changes to "5 km", tone `result`.

**Body:**

Pythagoras' theorem says: in a right-angled triangle, the square on the hypotenuse equals the two other squares added together.

So $d^2 = 3^2 + 4^2 = 9 + 16 = 25$. The number that squares to 25 is 5, so the drone flies <b>5 km</b>.

**Callout (warn):** Adding the sides (3 + 4 = 7) gives the walking route, not the straight line. For a straight line, <b>square, add, then square-root</b>.

**Changes:** `+ squares on the three sides` · `+ working panel` · `~ AB = 5 km`

**Metrics:** run = 3 · rise = 4 · d = 5

### Step 5 · Any two points · derive

**Title:** Turning the picture into a formula

**Scene:** The squares fade. Labels change to letters: A $(x_1, y_1)$, B $(x_2, y_2)$, C $(x_2, y_1)$. AC labelled "$x_2 − x_1$", CB labelled "$y_2 − y_1$". `text` id `formula` appears: "d = √((x₂ − x₁)² + (y₂ − y₁)²)". The panel shows it filled in: "√((4 − 1)² + (5 − 1)²) = √(9 + 16) = 5".

**Body:**

For any two points, the across side is the difference in x, $x_2 − x_1$. The up side is the difference in y, $y_2 − y_1$.

Pythagoras then gives the <b>distance formula</b>:
$d = \sqrt{(x_2 − x_1)^2 + (y_2 − y_1)^2}$.
It is the same triangle every time, written with letters.

**Changes:** `− squares` · `~ side labels become differences` · `+ distance formula`

**Metrics:** run = 3 · rise = 4 · d = 5

### Step 6 · Backwards · predict

**Title:** What if you go from B to A?

**Scene:** The labels swap: B is now "first point". The panel shows "across: 1 − 4 = −3", "up: 1 − 5 = −4", then after the reveal: "(−3)² = 9, (−4)² = 16", "d = √(9 + 16) = 5".

**Body:**

Start from B instead. Now the differences are 1 − 4 = −3 and 1 − 5 = −4. Will the distance come out negative?

No. A negative number times itself is positive: (−3) × (−3) = 9. Squaring wipes out the sign, so <b>the order of the points does not matter</b>. Distance is never negative.

**Changes:** `~ start point is B` · `~ differences −3 and −4`

**Metrics:** run = −3 · rise = −4 · d = 5

**Interaction:** `predict`: "From B to A the differences are −3 and −4. What is the distance?" Choices: "−5" (hint: "What is (−3) × (−3)?"), "5" (correct), "1" (hint: "Square each difference first, then add.").

### Step 7 · Across the axes · technique

**Title:** A worked example with negatives

**Scene:** A and B move to P (−2, 3) and Q (4, −5). The right-angle triangle redraws with corner at (4, 3): across side "6", down side "8". Panel:

1. "x₂ − x₁ = 4 − (−2) = 6"
2. "y₂ − y₁ = −5 − 3 = −8"
3. "d² = 6² + (−8)² = 36 + 64 = 100"
4. "d = √100 = 10"

**Body:**

P is at (−2, 3) and Q is at (4, −5). The x's differ by 4 − (−2) = 6. The y's differ by −5 − 3 = −8.

Square and add: 36 + 64 = 100. The distance is <b>√100 = 10</b>.

**Changes:** `~ points to P (−2, 3) and Q (4, −5)` · `~ triangle and panel`

**Metrics:** run = 6 · rise = −8 · d = 10

### Step 8 · Not always whole · explore

**Title:** Most distances are not whole numbers

**Scene:** Points move to (1, 2) and (3, 3). Triangle sides "2" and "1". Panel: "d² = 2² + 1² = 5", "d = √5 ≈ 2.24". Both points become draggable on whole-number positions; the metrics update.

**Body:**

From (1, 2) to (3, 3): across 2, up 1. So $d^2 = 4 + 1 = 5$ and $d = \sqrt{5}$, about 2.24.

That is fine. The formula still gives the exact answer, $\sqrt{5}$. Drag the points and watch the triangle and distance change.

**Changes:** `~ points to (1, 2) and (3, 3)` · `~ panel shows √5`

**Metrics:** run = 2 · rise = 1 · d = √5 ≈ 2.24

**Interaction:** `drag`: both points snap to whole numbers; the triangle, panel and metrics update live.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The original A (1, 1), B (4, 5) triangle with sides 3, 4, 5 and the formula text.

**Body:**

- Between any two points sits a right-angled triangle: across side and up side.
- Across = difference in x. Up = difference in y.
- Pythagoras gives $d = \sqrt{(x_2 − x_1)^2 + (y_2 − y_1)^2}$.
- Squaring removes minus signs, so the order of the points does not matter.
- Across + up is the walking distance, not the straight line.

**Callout (next):** Later: every point at the same distance from a centre makes a circle, and this formula gives the circle's equation.

**Changes:** `~ back to A, B, 3-4-5 triangle`

**Metrics:** run = 3 · rise = 4 · d = 5

## Recap

- Distance between $(x_1, y_1)$ and $(x_2, y_2)$: $d = \sqrt{(x_2 − x_1)^2 + (y_2 − y_1)^2}$.
- It comes straight from Pythagoras on the across-and-up triangle.
- Square, add, then take the square root. Never add the sides directly.
- The answer is never negative, and order does not matter.

## Practice

1. Find the distance from $(0, 0)$ to $(6, 8)$. — **Answer:** 10 — _Why:_ $\sqrt{36 + 64} = \sqrt{100} = 10$.
2. Find the distance from $(2, 3)$ to $(2, 10)$. — **Answer:** 7 — _Why:_ the x's match, so it is a straight vertical line: $10 − 3 = 7$.
3. Find the distance from $(−1, −1)$ to $(2, 3)$. — **Answer:** 5 — _Why:_ across 3, up 4: $\sqrt{9 + 16} = 5$.
4. Find the distance from $(1, 1)$ to $(4, 3)$. — **Answer:** $\sqrt{13} ≈ 3.61$ — _Why:_ $\sqrt{3^2 + 2^2} = \sqrt{13}$.
5. A shop is at $(−2, 1)$. One house is at $(4, 9)$ and another at $(6, −5)$ (units in km). Which house is closer to the shop? — **Answer:** neither; both are 10 km — _Why:_ $\sqrt{6^2 + 8^2} = 10$ and $\sqrt{8^2 + (−6)^2} = 10$.

## Visuals needed

- `axes`: −3..7 by −6..7, unit squares labelled "1 km" in step 1.
- `polygon`: right triangle with right-angle mark; side labels that can switch between numbers and algebra.
- `grid`: squares attached to the triangle's sides (3 × 3, 4 × 4), plus a tilted square on the hypotenuse labelled "d²".
- `point`: draggable, snap to whole numbers.
- `panel`: line-by-line working.
- Small drone icon (decorative `counter` with a drone glyph) on A.

## Next up

`equation-of-a-circle`: uses the distance formula to describe every point that is the same distance from a centre.
