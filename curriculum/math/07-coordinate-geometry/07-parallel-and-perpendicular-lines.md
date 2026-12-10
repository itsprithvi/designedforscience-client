---
id: parallel-and-perpendicular-lines
module: 07-coordinate-geometry
title: Parallel and perpendicular lines
summary: Two slopes tell you whether lines will never meet or will cross at a perfect right angle, and a quarter turn shows why.
level: intermediate
minutes: 9
requires: [equation-of-a-line]
curricula: [CBSE 11, ICSE 10, IGCSE, IB MYP 5, Common Core HSG-GPE.B.5]
---

# Parallel and perpendicular lines

## Why this matters

Railway tracks must never meet. A crossing road should cut across them at a right angle. Engineers check both with nothing but slopes. Parallel lines share a slope. Perpendicular lines have slopes that multiply to −1, and turning a staircase a quarter turn shows exactly why.

## Goals

1. Show that lines with the same slope never meet (ticks at step 3)
2. Derive that perpendicular slopes multiply to −1 by rotating a slope triangle (ticks at step 6)
3. Write the equation of a line parallel or perpendicular to a given line through a point (ticks at step 8)

## Misconceptions this lesson fixes

- **"The perpendicular slope to 2 is −2"** (or ½) → it must be −½; check the product is −1 (step 7).
- **"Parallel lines have the same equation"** → same slope, different y-intercept (step 3).
- **"m₁ × m₂ = −1 works for every right angle"** → not for a horizontal line meeting a vertical one (step 9).

## Metrics (HUD)

| key     | label   | meaning                   |
| ------- | ------- | ------------------------- |
| m1      | Slope 1 | slope of the first line   |
| m2      | Slope 2 | slope of the second line  |
| product | m₁ × m₂ | product of the two slopes |

## Storyboard

### Step 1 · The question · problem

**Title:** Will these roads ever meet?

**Scene:** `axes` id `ax`, x from −5 to 6, y from −5 to 8 (equal unit spacing on both axes so right angles look right). `line` id `L1`: y = 2x + 1, tone `given`. `line` id `L2`: y = 2x − 3, tone `given`. `text` id `q`: "Do they meet? And which line crosses L1 at a right angle?" A faint "?" line through (4, 1).

**Body:**

Two straight roads follow $y = 2x + 1$ and $y = 2x − 3$. If you extend them forever, do they ever meet?

And a third road must pass through (4, 1) and cross the first road at a <b>right angle</b>. What is its equation?

**Changes:** `+ axes` · `+ two lines` · `+ question`

**Metrics:** m1 = 2 · m2 = 2 · product = ?

### Step 2 · Same stairs · explore

**Title:** Same slope, same staircase

**Scene:** On both lines, identical unit staircases (right 1, up 2) are drawn at a few places. Vertical `segment`s connect the two lines at x = −1, 1 and 3, each labelled "4".

**Body:**

Both lines climb <b>2 for every 1 across</b>, so they tilt the same way and by the same amount.

Measure the vertical gap between them at a few places. It is always 4.

**Changes:** `+ staircases on both lines` · `+ gap markers at x = −1, 1, 3`

**Metrics:** m1 = 2 · m2 = 2 · product = ?

### Step 3 · Why they never meet · derive

**Title:** The gap can never close

**Scene:** `panel` id `calc`:

1. "gap at any x = (2x + 1) − (2x − 3)"
2. "= 2x + 1 − 2x + 3"
3. "= 4, for every x"
   A gap marker is draggable along the x-axis; it stays "4".

**Body:**

At any x, the first line is at 2x + 1 and the second at 2x − 3. The 2x parts cancel, so the gap is always <b>4</b>.

A gap that never changes can never become 0, so the lines never meet. Lines that never meet are called <b>parallel</b>. Same slope, different y-intercept: parallel.

**Callout (insight):** If the slopes differ, one line climbs faster, the gap changes, and at some point it hits 0. Different slopes always meet somewhere.

**Changes:** `+ gap derivation` · `~ gap marker draggable`

**Metrics:** m1 = 2 · m2 = 2 · product = ?

**Interaction:** `drag`: slide the gap marker along x; it always reads 4.

### Step 4 · Spot the parallel · predict

**Title:** Which line is parallel to y = 3x + 5?

**Scene:** `L1` and `L2` dim. A new `line` y = 3x + 5. Three candidate labels: "y = 5x + 3", "y = 3x − 2", "y = −3x + 5". After the reveal, y = 3x − 2 is drawn parallel to y = 3x + 5; the others are drawn crossing it.

**Body:**

Three lines are offered. Which one runs parallel to $y = 3x + 5$?

Only the slope matters. $y = 3x − 2$ has slope 3, the same, so it is <b>parallel</b>. The others have slopes 5 and −3, so they cross it.

**Changes:** `+ line y = 3x + 5` · `+ three candidates`

**Metrics:** m1 = 3 · m2 = 3 · product = ?

**Interaction:** `predict`: Choices: "y = 5x + 3" (hint: "Which number is the slope? It multiplies x."), "y = 3x − 2" (correct), "y = −3x + 5" (hint: "Slope −3 tilts downhill. Parallel lines tilt the same way.").

### Step 5 · A quarter turn · explore

**Title:** Turn the staircase by a right angle

**Scene:** Back to `L1`: y = 2x + 1. A slope `polygon` (triangle) on it at (0, 1): run 1 to (1, 1), rise 2 to (1, 3). The triangle rotates 90° anticlockwise about (0, 1). After the turn: the run arrow points up 1, the rise arrow points left 2. The new hypotenuse goes from (0, 1) to (−2, 2). A right-angle mark appears where the two hypotenuses meet at (0, 1).

**Body:**

A right angle is a quarter turn. So take the slope triangle of the first line (1 across, 2 up) and <b>turn it a quarter turn</b>.

After turning, it goes 2 to the <b>left</b> and 1 <b>up</b>. Its new slope is rise ÷ run = 1 ÷ (−2) = <b>−½</b>.

**Changes:** `+ slope triangle` · `~ triangle rotated 90°` · `+ right-angle mark`

**Metrics:** m1 = 2 · m2 = −½ · product = ?

### Step 6 · Why −1 · derive

**Title:** The slopes multiply to −1

**Scene:** The triangle is relabelled with letters: before the turn, "run a, rise b, slope b/a"; after, "run −b, rise a, slope a/(−b) = −a/b". Panel:

1. "m₁ = b ÷ a"
2. "m₂ = a ÷ (−b) = −a ÷ b"
3. "m₁ × m₂ = (b/a) × (−a/b) = −1"
4. "here: 2 × (−½) = −1 ✓"

**Body:**

Any slope triangle has a run a and a rise b, so its slope is $\frac{b}{a}$. A quarter turn swaps the two sides, and one of them now points the other way: run −b, rise a. The new slope is $−\frac{a}{b}$.

Multiply them: $\frac{b}{a} × \left(−\frac{a}{b}\right) = −1$. So <b>perpendicular lines have slopes that multiply to −1</b>. Perpendicular means meeting at a right angle.

**Changes:** `~ triangle labels become letters` · `+ derivation panel`

**Metrics:** m1 = 2 · m2 = −½ · product = −1

### Step 7 · Flip and negate · insight

**Title:** Two changes, not one

**Scene:** Three trial lines through (0, 1) with slopes −2, ½ and −½. A protractor-style `angle` mark shows the angle each makes with `L1`: about 53°, 37° and 90° (from slopes: −2 gives 53.13°, ½ gives 36.87°, −½ gives 90°). Only −½ shows a right-angle box. Panel: "2 × (−2) = −4 ✗", "2 × ½ = 1 ✗", "2 × (−½) = −1 ✓".

**Body:**

To find the perpendicular slope, do <b>two</b> things: flip the fraction upside down and change its sign. For 2 (which is $\frac{2}{1}$), that gives $−\frac{1}{2}$.

Doing only one of them fails. Slope −2 crosses at about 53°, slope ½ at about 37°. Only −½ makes 90°.

**Callout (warn):** "Negative" alone or "flip" alone is not enough. Check: the two slopes must multiply to −1.

**Changes:** `+ three trial lines with angle marks`

**Metrics:** m1 = 2 · m2 = −½ · product = −1

### Step 8 · Build the third road · technique

**Title:** A perpendicular line through (4, 1)

**Scene:** Trial lines fade. `point` T at (4, 1). Panel:

1. "perpendicular slope: −½"
2. "y = −½x + c; put in (4, 1): 1 = −2 + c"
3. "c = 3"
4. "y = −½x + 3"
   The new `line` y = −½x + 3 is drawn through (4, 1); a right-angle mark appears where it crosses `L1`.

**Body:**

The third road must be perpendicular to $y = 2x + 1$, so its slope is −½. It must pass through (4, 1): 1 = −½ × 4 + c, so 1 = −2 + c and <b>c = 3</b>.

The road is $y = −\tfrac{1}{2}x + 3$. It crosses the first road at a right angle.

**Changes:** `− trial lines` · `+ point (4, 1)` · `+ perpendicular line` · `+ working`

**Metrics:** m1 = 2 · m2 = −½ · product = −1

**Interaction:** `slider`: slope of the third line from −3 to 3 (step 0.5) while it stays pinned through (4, 1); the angle mark with `L1` updates live and turns into a right-angle box only at −½.

### Step 9 · The exception · insight

**Title:** Flat meets upright

**Scene:** A horizontal `line` y = 2 and a vertical `line` x = 3 cross at (3, 2) with a right-angle mark. Labels: "slope 0" and "slope undefined".

**Body:**

A horizontal line and a vertical line are perpendicular too. But the vertical one has no slope, so the rule "multiply to −1" cannot be used.

Treat this pair separately: <b>y = a number</b> is always perpendicular to <b>x = a number</b>.

**Changes:** `+ horizontal and vertical lines` · `+ right-angle mark`

**Metrics:** m1 = 0 · m2 = undefined · product = —

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** `L1`, `L2` (parallel) and the third road (perpendicular), with gap marker "4" and right-angle mark.

**Body:**

- <b>Parallel</b> lines have the same slope (and different y-intercepts). The gap between them never changes.
- <b>Perpendicular</b> lines have slopes that multiply to −1.
- A quarter turn swaps run and rise and flips one sign: slope $\frac{b}{a}$ becomes $−\frac{a}{b}$.
- To get the perpendicular slope: flip <b>and</b> change the sign.
- Horizontal and vertical lines are perpendicular, but the −1 rule does not apply.

**Callout (next):** Next: not every set of points makes a straight line. The distance formula turns a circle into an equation too.

**Changes:** `− exception lines` · `+ all three roads`

**Metrics:** m1 = 2 · m2 = −½ · product = −1

## Recap

- Parallel: $m_1 = m_2$.
- Perpendicular: $m_1 × m_2 = −1$, so $m_2 = −\dfrac{1}{m_1}$.
- A 90° turn sends (run $a$, rise $b$) to (run $−b$, rise $a$).
- Horizontal $y = k$ and vertical $x = h$ are perpendicular; no slope rule needed.

## Practice

1. What is the slope of any line parallel to $y = 4x − 1$? — **Answer:** 4 — _Why:_ parallel lines share the slope.
2. What slope is perpendicular to a slope of 3? — **Answer:** $−\tfrac{1}{3}$ — _Why:_ flip 3 to $\tfrac13$ and change the sign; $3 × (−\tfrac13) = −1$.
3. Are $y = 2x + 3$ and $y = −\tfrac{1}{2}x + 1$ perpendicular? — **Answer:** yes — _Why:_ $2 × (−\tfrac12) = −1$.
4. What slope is perpendicular to $−\tfrac{2}{5}$? — **Answer:** $\tfrac{5}{2}$ — _Why:_ flip to $−\tfrac52$, change sign to $\tfrac52$; product $−\tfrac25 × \tfrac52 = −1$.
5. Find the line through $(3, 2)$ perpendicular to $y = 3x + 1$. — **Answer:** $y = −\tfrac{1}{3}x + 3$ — _Why:_ slope $−\tfrac13$; $2 = −\tfrac13 × 3 + c = −1 + c$, so $c = 3$.

## Visuals needed

- `axes`: −5..6 by −5..8, **equal scale on both axes** (required for right angles to look right).
- `line`: by equation; a gap marker (`segment` between two lines at a draggable x, with live length label).
- `polygon`: slope triangle that animates a 90° rotation about a vertex; side labels switch numbers ↔ letters.
- `angle`: angle between two lines with live degree value and a right-angle box at 90°.
- Slider on a line's slope with the line pinned through a fixed point.
- `panel`.

## Next up

`equation-of-a-circle`: uses the distance formula to write a curve, not a line, as an equation.
