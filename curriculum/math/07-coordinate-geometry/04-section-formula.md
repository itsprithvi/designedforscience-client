---
id: section-formula
module: 07-coordinate-geometry
title: Dividing a segment in a ratio
summary: Cut a path into equal pieces and you can land a point anywhere along it, one-third, three-quarters, or any ratio you like.
level: intermediate
minutes: 9
requires: [midpoint, ratios, simplifying-expressions]
curricula: [CBSE 10, ICSE 10, IB MYP 5, Common Core HSG-GPE.B.6]
---

# Dividing a segment in a ratio

## Why this matters

A zip line runs from a low post to a high post. You want to hang a flag one-third of the way along, measured from the low end. The midpoint rule only finds halfway. This lesson finds a point at any fraction of the way, and it turns out to be the same idea: count equal pieces.

## Goals

1. Explain what "divides AB in the ratio m : n" means (ticks at step 2)
2. Find the point by splitting the path into m + n equal pieces, for x and y separately (ticks at step 4)
3. Use the section formula and see the midpoint formula as the 1 : 1 case (ticks at step 8)

## Misconceptions this lesson fixes

- **"In the formula, m goes with the first point A"** → m goes with B; swapping gives the wrong point (step 7).
- **"Ratio 1 : 2 means the point is halfway, or one-half of the way"** → 1 : 2 means 3 equal pieces, 1 on A's side (step 2).

## Metrics (HUD)

| key   | label  | meaning                                    |
| ----- | ------ | ------------------------------------------ |
| ratio | Ratio  | m : n, the split from A's side to B's      |
| piece | Pieces | how many equal pieces the path is cut into |
| P     | Point  | coordinates of the dividing point P        |

## Storyboard

### Step 1 · The question · problem

**Title:** Where does the flag go?

**Scene:** `axes` id `ax`, x from 0 to 10, y from 0 to 12. `point` A at (1, 2) labelled "A (1, 2)", `point` B at (7, 11) labelled "B (7, 11)", both tone `given`. `segment` id `rope` from A to B. A small flag `point` id `P` labelled "?" (tone `unknown`) sits on the rope, roughly a third of the way up.

**Body:**

A zip line runs from post A (1, 2) to post B (7, 11). You want a flag exactly <b>one-third of the way</b> from A to B.

Where is the flag? Halving will not help this time, because one-third is not one-half.

**Changes:** `+ axes` · `+ A and B` · `+ rope AB` · `+ flag ?`

**Metrics:** ratio = ? · piece = ? · P = ?

### Step 2 · What a ratio split means · explore

**Title:** "In the ratio 1 : 2"

**Scene:** The rope is cut into 3 equal pieces by two small tick marks. The first piece (from A) is coloured, labelled "1"; the other two pieces are a second colour, labelled "2". The flag sits at the first tick.

**Body:**

The flag splits the rope into two parts: the part from A to the flag, and the part from the flag to B. The second part is twice as long as the first.

We say P <b>divides AB in the ratio 1 : 2</b>. That means: cut the rope into 1 + 2 = <b>3 equal pieces</b>, and P is 1 piece from A.

**Callout (concept):** "P divides AB in the ratio m : n" means AP : PB = m : n. Cut AB into m + n equal pieces; P is m pieces from A.

**Changes:** `+ tick marks cutting AB into 3 equal pieces` · `+ colours for 1 and 2`

**Metrics:** ratio = 1 : 2 · piece = 3 · P = ?

### Step 3 · Count pieces on a line · derive

**Title:** One number line at a time

**Scene:** Below the axes, a `numberLine` id `nx` from 0 to 8 with `dot`s at 1 and 7 (the x's of A and B). The gap is cut into 3 equal `jump`s of 2: 1 → 3 → 5 → 7. A `dot` at 3, tone `result`. `panel` id `calc`:

1. "gap = 7 − 1 = 6"
2. "one piece = 6 ÷ 3 = 2"
3. "x = 1 + 1 × 2 = 3"

**Body:**

Like the midpoint, do x first. A's x is 1 and B's x is 7. The gap is 6.

Cut it into 3 equal pieces: each is 6 ÷ 3 = 2. The flag is 1 piece along from A: 1 + 2 = <b>3</b>. That is the flag's x-coordinate.

**Changes:** `+ x number line` · `+ three equal jumps` · `+ working panel`

**Metrics:** ratio = 1 : 2 · piece = 3 · P = (3, ?)

### Step 4 · Same again for y · explore

**Title:** Now the y-coordinate

**Scene:** The x line fades. An upright `numberLine` id `ny` from 0 to 12 appears beside the y-axis with `dot`s at 2 and 11, cut into 3 jumps of 3: 2 → 5 → 8 → 11. Panel adds: 4. "gap = 11 − 2 = 9" 5. "one piece = 9 ÷ 3 = 3" 6. "y = 2 + 1 × 3 = 5"
The flag `P` turns tone `result`, label "P (3, 5)".

**Body:**

Now y. A's y is 2 and B's y is 11. The gap is 9, so each piece is 9 ÷ 3 = 3. The flag is 1 piece up from A: 2 + 3 = 5.

So the flag goes at <b>P (3, 5)</b>. Because x and y both moved one-third of their gap, P lands exactly on the rope.

**Changes:** `+ y number line` · `~ P revealed at (3, 5)`

**Metrics:** ratio = 1 : 2 · piece = 3 · P = (3, 5)

### Step 5 · Change the ratio · predict

**Title:** What about 2 : 1?

**Scene:** The ratio label changes to "2 : 1". The tick marks stay (still 3 pieces), but now the first two pieces are coloured. A "?" flag waits. After the reveal, P slides to (5, 8); the panel shows "x = 1 + 2 × 2 = 5", "y = 2 + 2 × 3 = 8".

**Body:**

Now the ratio is 2 : 1. Still 3 equal pieces, but P is <b>2 pieces</b> from A. Where does it land?

x: 1 + 2 × 2 = 5. y: 2 + 2 × 3 = 8. So <b>P = (5, 8)</b>, two-thirds of the way from A.

**Changes:** `~ ratio 1 : 2 → 2 : 1` · `~ P to (5, 8)`

**Metrics:** ratio = 2 : 1 · piece = 3 · P = (5, 8)

**Interaction:** `predict`: "Where is the point dividing A (1, 2) to B (7, 11) in the ratio 2 : 1?" Choices: "(5, 8)" (correct), "(3, 5)" (hint: "That one is 1 piece from A. Here P is 2 pieces from A."), "(4, 6.5)" (hint: "That is the midpoint, which is the ratio 1 : 1.").

### Step 6 · The general rule · derive

**Title:** From counting pieces to a formula

**Scene:** Labels switch to letters: A $(x_1, y_1)$, B $(x_2, y_2)$, ratio $m : n$. Panel, one line per reveal:

1. "one piece = (x₂ − x₁) ÷ (m + n)"
2. "x = x₁ + m × (x₂ − x₁) ÷ (m + n)"
3. "write x₁ as (m + n) × x₁ ÷ (m + n)"
4. "x = ( (m + n)x₁ + m x₂ − m x₁ ) ÷ (m + n)"
5. "x = (m x₂ + n x₁) ÷ (m + n)"
6. "check 2 : 1 → (2 × 7 + 1 × 1) ÷ 3 = 15 ÷ 3 = 5 ✓"
   `text` id `formula`: "P = ( (m x₂ + n x₁) / (m + n) , (m y₂ + n y₁) / (m + n) )".

**Body:**

In general there are m + n pieces, and P is m pieces from A. So $x = x_1 + \frac{m(x_2 − x_1)}{m + n}$.

Tidying it up (panel) gives the <b>section formula</b>:
$P = \left(\frac{m x_2 + n x_1}{m + n}, \frac{m y_2 + n y_1}{m + n}\right)$.
Check it with 2 : 1: x = 15 ÷ 3 = 5 and y = (22 + 2) ÷ 3 = 8. It matches.

**Callout (insight):** Both forms always give the same point. Use whichever feels clearer: "start at A and add m pieces" or the tidy formula.

**Changes:** `~ labels become letters` · `+ derivation in panel` · `+ section formula`

**Metrics:** ratio = m : n · piece = m + n · P = formula

### Step 7 · The swap trap · insight

**Title:** m goes with B, n goes with A

**Scene:** Back to numbers with ratio 1 : 2. Two flags: the correct `P` (3, 5), tone `result`, from "(1 × 7 + 2 × 1) ÷ 3 = 3"; and a wrong flag at (5, 8) with a red cross, labelled "(1 × 1 + 2 × 7) ÷ 3 = 5". Crossing arrows connect m to x₂ and n to x₁ in the formula.

**Body:**

In the formula, <b>m multiplies B's coordinates</b>, and n multiplies A's. It feels backwards, but think about it: a bigger m means P is further from A, so it is closer to B, and B should get the bigger say.

If you pair m with A by mistake, you land at the 2 : 1 point instead of the 1 : 2 point.

**Callout (warn):** Always sanity-check: a ratio 1 : 2 point must be <b>closer to A</b>. If your answer is closer to B, the m and n are swapped.

**Changes:** `+ wrong flag at (5, 8), crossed out` · `+ cross-over arrows in formula`

**Metrics:** ratio = 1 : 2 · piece = 3 · P = (3, 5)

### Step 8 · Midpoint as 1 : 1 · insight

**Title:** Ratio 1 : 1 is the midpoint

**Scene:** A `slider` controls the ratio, stepping through 1 : 3, 1 : 2, 1 : 1, 2 : 1, 3 : 1. The tick marks re-cut the rope and P slides along. At 1 : 1, P sits at (4, 6.5), with a badge "midpoint".

**Body:**

Set the ratio to 1 : 1. The formula gives $\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)$, exactly the midpoint rule.

Here that is ((1 + 7) ÷ 2, (2 + 11) ÷ 2) = <b>(4, 6.5)</b>. The midpoint was the section formula all along.

**Changes:** `+ ratio slider` · `~ P moves with the ratio`

**Metrics:** ratio = 1 : 1 · piece = 2 · P = (4, 6.5)

**Interaction:** `slider`: ratio steps 1 : 3, 1 : 2, 1 : 1, 2 : 1, 3 : 1; the tick marks, P, the panel line "x = …, y = …" and all metrics update live. Values: 1 : 3 → (2.5, 4.25); 1 : 2 → (3, 5); 1 : 1 → (4, 6.5); 2 : 1 → (5, 8); 3 : 1 → (5.5, 8.75).

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Rope from A (1, 2) to B (7, 11) cut into 3 pieces, flag at P (3, 5), section formula text.

**Body:**

- "P divides AB in the ratio m : n" means AP : PB = m : n.
- Cut the path into <b>m + n equal pieces</b>; P is m pieces from A.
- Do x and y separately.
- Section formula: $P = \left(\frac{m x_2 + n x_1}{m + n}, \frac{m y_2 + n y_1}{m + n}\right)$; m pairs with B.
- Ratio 1 : 1 gives the midpoint.

**Callout (next):** Next: how steep is the zip line? That number is called slope.

**Changes:** `− slider` · `~ ratio back to 1 : 2`

**Metrics:** ratio = 1 : 2 · piece = 3 · P = (3, 5)

## Recap

- $AP : PB = m : n$ means $m + n$ equal pieces, $m$ of them from A.
- $P = \left(\frac{m x_2 + n x_1}{m + n}, \frac{m y_2 + n y_1}{m + n}\right)$.
- Equivalent: start at A and add $\frac{m}{m+n}$ of the gap in x and in y.
- $m$ multiplies B's coordinates; check that a small $m$ puts P near A.
- $m = n$ gives the midpoint.

## Practice

1. On a number line, which point divides 0 to 12 in the ratio 1 : 2? — **Answer:** 4 — _Why:_ 3 pieces of 4; one piece from 0.
2. Find the point dividing A $(0, 0)$ to B $(9, 6)$ in the ratio 1 : 2. — **Answer:** $(3, 2)$ — _Why:_ pieces of $9 ÷ 3 = 3$ and $6 ÷ 3 = 2$; one piece from A.
3. Find the point dividing A $(2, 1)$ to B $(10, 5)$ in the ratio 3 : 1. — **Answer:** $(8, 4)$ — _Why:_ $(3 × 10 + 1 × 2) ÷ 4 = 8$ and $(3 × 5 + 1 × 1) ÷ 4 = 4$.
4. Find the point dividing A $(−4, 3)$ to B $(6, −2)$ in the ratio 2 : 3. — **Answer:** $(0, 1)$ — _Why:_ $(2 × 6 + 3 × (−4)) ÷ 5 = 0$ and $(2 × (−2) + 3 × 3) ÷ 5 = 1$.
5. Two posts are at A $(1, 1)$ and B $(7, 4)$. Two lamps split the cable into three equal parts. Where are the lamps? — **Answer:** $(3, 2)$ and $(5, 3)$ — _Why:_ ratios 1 : 2 and 2 : 1; each piece is 2 across and 1 up.

## Visuals needed

- `axes`: 0..10 by 0..12.
- `segment`: can show k evenly spaced tick marks dividing it into equal pieces, with the first m pieces coloured differently.
- `point`: flag-shaped marker variant.
- `numberLine`: horizontal and vertical, with `jump`s of equal length.
- `panel`: multi-line derivation, plus one live line during the slider step.
- Slider for a ratio (discrete steps, label "m : n").

## Next up

`slope`: from points on a line to how steep that line is.
