---
id: special-angles
module: 08-trigonometry
title: Exact values at 30°, 45°, 60°
summary: Cut a square and a triangle in half, and get exact trig values that a calculator can only round.
level: intermediate
minutes: 9
requires: [trig-ratios, irrational-numbers-and-surds]
curricula:
  [CBSE 10, ICSE 10, IGCSE Extended, IB MYP 5, A-level Maths (Year 1), Common Core HSG-SRT.C.6]
---

# Exact values at 30°, 45°, 60°

## Why this matters

A calculator says sin 45° = 0.7071067…, and the digits never stop. Rounded numbers pile up errors. For three special angles you can find the exact value yourself, with only a square, a triangle and Pythagoras.

## Goals

1. Get sin, cos and tan of 45° from half a square (ticks at step 3)
2. Get sin, cos and tan of 30° and 60° from half an equilateral triangle (ticks at step 5)
3. Read and use the table of exact values, including 0° and 90° (ticks at step 8)

## Misconceptions this lesson fixes

- **Doubling the angle doubles the sine (sin 60° = 2 × sin 30°)** → the predict step compares 0.866 with 1 (step 6).
- **The table must be memorised** → every entry is rebuilt from two shapes, and the √0, √1, √2, √3, √4 pattern is a check, not a replacement (steps 3, 5, 8).

## Metrics (HUD)

| key | label   | meaning     |
| --- | ------- | ----------- |
| s45 | sin 45° | exact value |
| s30 | sin 30° | exact value |
| s60 | sin 60° | exact value |

## Storyboard

Coordinates: stage 800 × 500 px; shapes in units, 120 px per unit, origin at stage (140, 420), y up.

### Step 1 · Never-ending digits · problem

**Title:** Can we write sin 45° exactly?

**Scene:** `text` calc at (400, 140): "sin 45° = 0.70710678118…" size 34, the digits scroll on forever to the right. `text` q below at (400, 230): "exactly = ?" size 34, tone unknown.

**Body:**

Type sin 45° into a calculator. You get 0.70710678… and the digits never repeat or end.

Is there an <b>exact</b> way to write this number? Let's build it from a shape.

**Changes:** `+ calculator value` · `+ exact = ?`

**Metrics:** s45 = ? · s30 = ? · s60 = ?

### Step 2 · Half a square · explore

**Title:** Cut a square along its diagonal

**Scene:** `polygon` square with corners (0, 0), (1, 0), (1, 1), (0, 1); sides labelled "1". A `segment` diag from (0, 0) to (1, 1) draws in. The lower triangle (0, 0), (1, 0), (1, 1) stays solid; the upper half fades. `angle` marks: 45° at (0, 0), 90° at (1, 0), 45° at (1, 1). The diagonal is labelled "?".

**Body:**

Take a square with sides of 1. Cut it along its <b>diagonal</b>, the line joining opposite corners.

The square is the same on both sides of the cut. So the cut splits each 90° corner it passes through into two equal halves of 45°. So you get a right triangle with angles 45°, 45° and 90°.

**Changes:** `+ square` · `+ diagonal` · `− top half`

**Metrics:** s45 = ? · s30 = ? · s60 = ?

### Step 3 · Find the diagonal · derive

**Title:** Pythagoras gives the diagonal, then the ratios

**Scene:** Same half-square. `panel` lines revealed one at a time: "diagonal² = 1² + 1² = 2", "diagonal = √2", "sin 45° = 1 ÷ √2 = √2⁄2", "cos 45° = 1 ÷ √2 = √2⁄2", "tan 45° = 1 ÷ 1 = 1". The diagonal label "?" becomes "√2". The value "≈ 0.7071" appears in muted text next to √2⁄2.

**Body:**

By Pythagoras, diagonal² = 1² + 1² = 2, so the diagonal is <b>√2</b>. It is the hypotenuse.

From the 45° corner, opposite = 1 and adjacent = 1. So $\sin 45^\circ = \cos 45^\circ = \dfrac{1}{\sqrt 2} = \dfrac{\sqrt 2}{2}$, and $\tan 45^\circ = 1$.

**Callout (tip):** $\dfrac{1}{\sqrt 2}$ and $\dfrac{\sqrt 2}{2}$ are the same number: multiply top and bottom by √2.

**Changes:** `~ diagonal ? → √2` · `+ panel with the 45° values`

**Metrics:** s45 = √2⁄2 · s30 = ? · s60 = ?

### Step 4 · Half an equilateral · explore

**Title:** Cut an equilateral triangle down the middle

**Scene:** The half-square slides away. `polygon` equilateral triangle with corners (0, 0), (2, 0), (1, 1.732); sides labelled "2", all three angles marked 60°. A `segment` from the top (1, 1.732) straight down to (1, 0) draws in. The left half (0, 0), (1, 0), (1, 1.732) stays; the right half fades. Labels on the left half: base "1", hypotenuse "2", height "?", angles 60° at (0, 0), 90° at (1, 0), 30° at the top.

**Body:**

An <b>equilateral</b> triangle has three equal sides and three 60° angles. Give it sides of 2.

Cut it straight down the middle. The base splits into 1 and 1, and the top angle splits into 30° and 30°. Each half is a right triangle with angles 30°, 60° and 90°.

**Changes:** `− half-square` · `+ equilateral triangle` · `+ middle cut` · `− right half`

**Metrics:** s45 = √2⁄2 · s30 = ? · s60 = ?

### Step 5 · Find the height · derive

**Title:** Pythagoras again, then six values

**Scene:** Same half-triangle. `panel` lines revealed one at a time: "height² = 2² − 1² = 3", "height = √3", "from 60°: sin = √3⁄2, cos = 1⁄2, tan = √3", "from 30°: sin = 1⁄2, cos = √3⁄2, tan = 1⁄√3 = √3⁄3". The height label "?" becomes "√3". An eye marker sits at the 60° corner for the first line, then moves to the 30° corner for the second.

**Body:**

By Pythagoras, height² + 1² = 2², so height² = 3 and the height is <b>√3</b>.

From the 60° corner: opposite = √3, adjacent = 1, hypotenuse = 2. From the 30° corner, opposite and adjacent swap: opposite = 1, adjacent = √3.

**Callout (insight):** sin 30° = cos 60° = 1⁄2. The two angles share one triangle, so the opposite side of one is the adjacent side of the other.

**Changes:** `~ height ? → √3` · `+ panel with 30° and 60° values`

**Metrics:** s45 = √2⁄2 · s30 = 1⁄2 · s60 = √3⁄2

### Step 6 · Double the angle? · predict

**Title:** Is sin 60° twice sin 30°?

**Scene:** Two right triangles side by side, both with hypotenuse 2: left with angle 30° (opposite = 1), right with angle 60° (opposite = √3 ≈ 1.73). The two opposite sides are highlighted, with a `segment` ruler beside each showing 1 and 1.73. A dashed outline shows what "twice" would need: an opposite of 2, the full hypotenuse.

**Body:**

60° is twice 30°. Is sin 60° twice sin 30°?

After the reveal: sin 30° = 0.5, so twice would be 1. But sin 60° = √3⁄2 ≈ <b>0.866</b>. Doubling the angle does not double the sine.

**Callout (warn):** sin, cos and tan are not "multiply by the angle". sin 60° ≠ 2 × sin 30°. Always work the value out from a triangle.

**Changes:** `+ 30° and 60° triangles side by side` · `+ "twice" outline`

**Metrics:** s45 = √2⁄2 · s30 = 1⁄2 · s60 = √3⁄2

**Interaction:** `predict`: "Is sin 60° = 2 × sin 30° = 1?" Choices: "No, it is less than 1" (correct) · "Yes, it is exactly 1" (hint: "sin = 1 would need the opposite side to be as long as the hypotenuse. Look at the 60° triangle.") · "No, it is more than 1" (hint: "The opposite side can never be longer than the hypotenuse, so a sine is never more than 1.")

### Step 7 · The edges: 0° and 90° · explore

**Title:** What happens at 0° and 90°?

**Scene:** One right triangle with hypotenuse fixed at 1 (drawn at 240 px), angle θ adjustable. `panel` live: "opposite = sin θ", "adjacent = cos θ". At θ → 0°, the triangle flattens to a line along the ground: opposite 0, adjacent 1. At θ → 90°, it stands up: opposite 1, adjacent 0.

**Body:**

Let the hypotenuse be 1. Then sin θ is the opposite side and cos θ is the adjacent side.

Squash the angle to 0°: the height vanishes, so sin 0° = 0 and cos 0° = 1. Stand it up to 90°: sin 90° = 1 and cos 90° = 0. Then tan 90° would be 1 ÷ 0, which has <b>no value</b>.

**Changes:** `+ slider for θ` · `~ triangles replaced by one adjustable triangle`

**Metrics:** s45 = √2⁄2 · s30 = 1⁄2 · s60 = √3⁄2

**Interaction:** `slider` bound to θ, 0° to 90°, snapping at 0°, 30°, 45°, 60°, 90°. Panel shows opposite and adjacent to 3 d.p.: 0° → 0, 1; 30° → 0.500, 0.866; 45° → 0.707, 0.707; 60° → 0.866, 0.500; 90° → 1, 0.

### Step 8 · The table · insight

**Title:** All the exact values in one table

**Scene:** `table` exact with columns θ: 0°, 30°, 45°, 60°, 90° and rows: sin: 0, 1⁄2, √2⁄2, √3⁄2, 1 · cos: 1, √3⁄2, √2⁄2, 1⁄2, 0 · tan: 0, √3⁄3, 1, √3, "no value". Then a second row of `text` under sin appears: "√0⁄2, √1⁄2, √2⁄2, √3⁄2, √4⁄2".

**Body:**

Every entry came from a square, an equilateral triangle, or a flattened triangle.

Here is a pattern to check your work: sin goes $\frac{\sqrt0}{2}, \frac{\sqrt1}{2}, \frac{\sqrt2}{2}, \frac{\sqrt3}{2}, \frac{\sqrt4}{2}$. Cos is the same list <b>backwards</b>. And tan is always sin ÷ cos.

**Callout (tip):** If you forget a value, draw the half-square or half-triangle again. It takes ten seconds.

**Changes:** `+ exact value table` · `+ √ pattern row`

**Metrics:** s45 = √2⁄2 · s30 = 1⁄2 · s60 = √3⁄2

### Step 9 · Use it · technique

**Title:** A ladder at 60°, exactly

**Scene:** `line` ground and a vertical `line` wall. `segment` ladder from (0, 0) to the wall, length label "6 m", `angle` 60° at the ground. Height up the wall labelled "?". `panel` lines: "sin 60° = h ÷ 6", "h = 6 × √3⁄2", "h = 3√3 m", "≈ 5.20 m".

**Body:**

A 6 m ladder leans against a wall at 60° to the ground. How high does it reach?

$h = 6 \times \sin 60^\circ = 6 \times \dfrac{\sqrt 3}{2} = 3\sqrt 3$ m. That is exact. Only at the very end do we round: about <b>5.20 m</b>.

**Changes:** `− table` · `+ ladder picture and panel`

**Metrics:** s45 = √2⁄2 · s30 = 1⁄2 · s60 = √3⁄2

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** Half-square and half-equilateral triangle side by side with all side lengths (1, 1, √2 and 1, √3, 2), the exact table beneath.

**Body:**

- Half a square gives 45°: sides 1, 1, √2. So sin 45° = cos 45° = √2⁄2 and tan 45° = 1.
- Half an equilateral triangle gives 30° and 60°: sides 1, √3, 2.
- sin 30° = cos 60° = 1⁄2 and sin 60° = cos 30° = √3⁄2.
- Doubling an angle does not double its sine.
- Keep values exact; round only at the end.

**Callout (next):** Next: use angles to measure the height of trees and towers you cannot climb.

**Changes:** `+ both shapes and the table together`

**Metrics:** s45 = √2⁄2 · s30 = 1⁄2 · s60 = √3⁄2

## Recap

- Half a square gives 45°: sides 1, 1, √2. So sin 45° = cos 45° = √2⁄2 and tan 45° = 1.
- Half an equilateral triangle gives 30° and 60°: sides 1, √3, 2.
- sin 30° = cos 60° = 1⁄2 and sin 60° = cos 30° = √3⁄2.
- Doubling an angle does not double its sine.
- Keep values exact; round only at the end.

## Practice

1. What is tan 45° exactly? — **Answer:** 1 — _Why:_ in half a square, opposite = adjacent = 1, and 1 ÷ 1 = 1.
2. Work out cos 60° + sin 30°. — **Answer:** 1 — _Why:_ 1⁄2 + 1⁄2 = 1.
3. Work out sin 45° × cos 45°. — **Answer:** 1⁄2 — _Why:_ (√2⁄2) × (√2⁄2) = 2⁄4 = 1⁄2.
4. A slide is 4 m long and makes 30° with the ground. How high is the top, exactly? — **Answer:** 2 m — _Why:_ 4 × sin 30° = 4 × 1⁄2 = 2.
5. A ramp rises 1 m while going √3 m along the ground. What angle does it make with the ground? — **Answer:** 30° — _Why:_ tan θ = 1⁄√3 = √3⁄3, which is tan 30° in the table.

## Visuals needed

- `polygon`: square, equilateral triangle; animated cut (`segment` drawing in) and fade of one half; side and angle labels that change from "?" to a surd.
- `panel`: surd-friendly KaTeX lines revealed one by one.
- `table`: 5-column exact-value table with an extra pattern row.
- `text`: calculator display whose digits scroll endlessly.
- `slider` on a unit-hypotenuse triangle that can flatten to 0° and stand up to 90°.

## Next up

`heights-and-distances`: use these ratios with angles of elevation and depression to measure trees, towers and cliffs.
