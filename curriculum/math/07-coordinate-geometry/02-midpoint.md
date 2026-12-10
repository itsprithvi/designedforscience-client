---
id: midpoint
module: 07-coordinate-geometry
title: Midpoints
summary: Find the exact halfway spot between any two points by halving one line at a time.
level: intermediate
minutes: 7
requires: [the-cartesian-plane, fractions-as-parts]
curricula: [CBSE 10, ICSE 10, IGCSE, IB MYP 4, Common Core HSG-GPE.B.6]
---

# Midpoints

## Why this matters

Two friends live at different spots in town and want to meet exactly halfway, so each walks the same distance. Where should they meet? The answer is a single, tidy calculation, and it works for any two points, even ones far apart or below zero.

## Goals

1. Find the halfway point between two numbers on a number line by adding and halving (ticks at step 3)
2. Find the midpoint of two points by doing x and y separately (ticks at step 5)
3. Use the midpoint formula, including with negative coordinates (ticks at step 7)

## Misconceptions this lesson fixes

- **"Halfway between 2 and 8 is (8 − 2) ÷ 2 = 3"** → 3 is half the gap (how far to walk), not the meeting spot (step 4).
- **"The midpoint needs a ruler on the diagonal"** → x and y can be halved separately (step 5).

## Metrics (HUD)

| key | label        | meaning                       |
| --- | ------------ | ----------------------------- |
| A   | Friend A     | coordinates of A              |
| B   | Friend B     | coordinates of B              |
| M   | Meeting spot | coordinates of the midpoint M |

## Storyboard

### Step 1 · The question · problem

**Title:** Where is exactly halfway?

**Scene:** `axes` id `ax`, x from −5 to 10, y from −3 to 7. `point` id `A` at (2, 1) labelled "A (2, 1)", tone `given`; `point` id `B` at (8, 5) labelled "B (8, 5)", tone `given`. A `segment` id `AB` joins them. A `point` id `M` labelled "?" (tone `unknown`) floats near the segment's middle.

**Body:**

Asha stands at A (2, 1). Ben stands at B (8, 5). They want to meet at the spot where <b>each walks the same distance</b> along the straight path.

Where is that spot? We will find its coordinates without measuring anything.

**Changes:** `+ axes` · `+ A and B` · `+ path AB` · `+ unknown meeting point`

**Metrics:** A = (2, 1) · B = (8, 5) · M = ?

### Step 2 · One line first · explore

**Title:** Halfway on a number line

**Scene:** The axes dim. A `numberLine` id `nl` from 0 to 10 appears below. `dot`s at 2 and 8. Two `jump`s, one from each end, step inward one unit at a time (2→3→4→5 and 8→7→6→5) and meet at 5. A `dot` at 5, tone `result`.

**Body:**

Start with something simpler: two numbers on a line, 2 and 8.

Step inward from both ends at the same time, one step each. You meet at <b>5</b>. Each of you took 3 steps, so 5 is the <b>midpoint</b>: the point exactly halfway between two others.

**Changes:** `+ number line` · `+ dots at 2 and 8` · `+ inward steps meeting at 5`

**Metrics:** A = (2, 1) · B = (8, 5) · M = ?

### Step 3 · Add, then halve · derive

**Title:** Why "add and halve" finds the middle

**Scene:** `panel` id `calc` on the right reveals lines one at a time:

1. "gap = 8 − 2 = 6"
2. "half the gap = 6 ÷ 2 = 3"
3. "midpoint = 2 + 3 = 5"
4. "shortcut: (2 + 8) ÷ 2 = 10 ÷ 2 = 5"
   On the number line, a bracket shows the gap 6 split into 3 + 3.

**Body:**

The gap from 2 to 8 is 6. Halfway means half of that gap, 3, added to the start: 2 + 3 = 5.

There is a shortcut. <b>Add the two numbers and halve the total</b>: (2 + 8) ÷ 2 = 5. It works because the midpoint is as far above 2 as it is below 8, so it sits at their average (the total shared equally between them).

**Callout (insight):** Both ways always agree. The shortcut is quicker, and it still works when numbers are negative.

**Changes:** `+ working panel` · `+ gap bracket 3 + 3`

**Metrics:** A = (2, 1) · B = (8, 5) · M = ?

### Step 4 · The trap · insight

**Title:** Half the gap is not the meeting spot

**Scene:** On the number line, a `dot` at 3 appears with a red cross over it, labelled "(8 − 2) ÷ 2 = 3". The correct `dot` at 5 stays, tone `result`.

**Body:**

A very common slip is to subtract: (8 − 2) ÷ 2 = 3. But 3 is <b>how far</b> each person walks, not <b>where</b> they meet.

Check it: 3 is only 1 step from 2 but 5 steps from 8. That is not halfway.

**Callout (warn):** Midpoint: <b>add</b> then halve. Subtracting gives half the distance, which is a length, not a position.

**Changes:** `+ wrong dot at 3, crossed out`

**Metrics:** A = (2, 1) · B = (8, 5) · M = ?

### Step 5 · Two directions · explore

**Title:** Halve the x's, then halve the y's

**Scene:** The number line fades; the axes come back to full strength. Dashed `segment`s drop from A and B to the x-axis (at 2 and 8) and across to the y-axis (at 1 and 5). A `dot` appears at 5 on the x-axis and at 3 on the y-axis. Guides from those two dots meet at `M` (5, 3), which turns tone `result`, label "M (5, 3)".

**Body:**

On the plane, do the same thing <b>twice</b>. The x-coordinates are 2 and 8, and halfway is 5. The y-coordinates are 1 and 5, and halfway is 3.

So the meeting spot is <b>M (5, 3)</b>. Because it is halfway across and halfway up, it lands exactly in the middle of the path.

**Changes:** `+ shadows of A and B on both axes` · `~ M revealed at (5, 3)`

**Metrics:** A = (2, 1) · B = (8, 5) · M = (5, 3)

### Step 6 · The formula · technique

**Title:** Writing it for any two points

**Scene:** `text` id `formula` at the top: "M = ( (x₁ + x₂) ÷ 2 , (y₁ + y₂) ÷ 2 )". A and B labels change to "A (x₁, y₁)" and "B (x₂, y₂)" for a moment, then back. The `panel` shows: "x: (2 + 8) ÷ 2 = 5", "y: (1 + 5) ÷ 2 = 3".

**Body:**

To talk about any two points, call them $(x_1, y_1)$ and $(x_2, y_2)$. The small 1 and 2 are labels (say "x one", "x two"), not powers or multiplication.

The midpoint is $\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)$. It is the add-and-halve rule, used once for x and once for y.

**Changes:** `+ formula` · `~ panel shows both coordinates`

**Metrics:** A = (2, 1) · B = (8, 5) · M = (5, 3)

### Step 7 · Below zero · predict

**Title:** What if the points are negative?

**Scene:** A and B move to A (−4, 3) and B (2, −1). The segment follows. M shows "?". After the reveal, M appears at (−1, 1) with the panel: "x: (−4 + 2) ÷ 2 = −2 ÷ 2 = −1", "y: (3 + (−1)) ÷ 2 = 2 ÷ 2 = 1".

**Body:**

Now A is at (−4, 3) and B is at (2, −1). Predict the midpoint before you look.

Adding and halving works with negatives too: x is (−4 + 2) ÷ 2 = −1, and y is (3 − 1) ÷ 2 = 1. So <b>M = (−1, 1)</b>.

**Changes:** `~ A to (−4, 3)` · `~ B to (2, −1)` · `~ M to (−1, 1)`

**Metrics:** A = (−4, 3) · B = (2, −1) · M = (−1, 1)

**Interaction:** `predict`: "What is the midpoint of (−4, 3) and (2, −1)?" Choices: "(−1, 1)" (correct), "(3, −2)" (hint: "That is half of each gap. Add the coordinates instead of subtracting."), "(−2, 2)" (hint: "You added, but did you halve both totals?").

### Step 8 · Try it · explore

**Title:** Drag the ends, watch the middle

**Scene:** A and B become draggable (snap to whole and half units). M follows live. Two equal-length tick marks appear on AM and MB to show they match. The panel updates the add-and-halve lines as you drag.

**Body:**

Drag A or B anywhere. M always stays exactly in the middle, and the two halves of the path stay equal.

Notice that M moves only <b>half as far</b> as the point you drag. That is the "halve" part of the rule at work.

**Changes:** `~ A and B draggable` · `+ equal-length tick marks`

**Metrics:** A = (−4, 3) · B = (2, −1) · M = (−1, 1)

**Interaction:** `drag`: A and B on a half-unit grid; M, the panel and all three metrics update live.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Axes with A (2, 1), B (8, 5), M (5, 3), and the formula text.

**Body:**

- The <b>midpoint</b> is the point exactly halfway between two points.
- On a line: <b>add, then halve</b>. (2 + 8) ÷ 2 = 5.
- On a plane: do it for x, then for y: $\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)$.
- Subtracting then halving gives half the distance, not the midpoint.

**Callout (next):** Next: halfway is one way to split a path. What if you need a spot one-third of the way along?

**Changes:** `~ back to A (2, 1), B (8, 5), M (5, 3)`

**Metrics:** A = (2, 1) · B = (8, 5) · M = (5, 3)

## Recap

- Midpoint of two numbers $a$ and $b$ is $\frac{a + b}{2}$.
- Midpoint of $(x_1, y_1)$ and $(x_2, y_2)$ is $\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)$.
- Do x and y separately; negatives work the same way.
- $\frac{b − a}{2}$ is half the distance, not the midpoint.

## Practice

1. What number is halfway between 4 and 10? — **Answer:** 7 — _Why:_ $(4 + 10) ÷ 2 = 14 ÷ 2 = 7$.
2. Find the midpoint of $(0, 0)$ and $(6, 8)$. — **Answer:** $(3, 4)$ — _Why:_ $6 ÷ 2 = 3$ and $8 ÷ 2 = 4$.
3. Find the midpoint of $(−3, 5)$ and $(7, −1)$. — **Answer:** $(2, 2)$ — _Why:_ $(−3 + 7) ÷ 2 = 2$ and $(5 − 1) ÷ 2 = 2$.
4. Find the midpoint of $(1, 2)$ and $(4, 7)$. — **Answer:** $(2\tfrac{1}{2}, 4\tfrac{1}{2})$ — _Why:_ $5 ÷ 2 = 2\tfrac{1}{2}$ and $9 ÷ 2 = 4\tfrac{1}{2}$.
5. M $(3, 4)$ is the midpoint of A $(1, 1)$ and B. Where is B? — **Answer:** $(5, 7)$ — _Why:_ from A to M is 2 across and 3 up, so go the same again: $(3 + 2, 4 + 3)$.

## Visuals needed

- `axes`: −5..10 by −3..7, unit grid.
- `point`: draggable with snap to 0.5; live "(x, y)" label.
- `segment`: with optional equal-length tick marks (one dash on each half).
- `numberLine` + `dot` + `jump`: synchronised inward steps from both ends.
- `panel`: line-by-line working, live-updating during drag.
- Dashed projection guides from a point to each axis (reuse `segment`, style dashed).

## Next up

`section-formula`: the same idea, but splitting a path in any ratio, not only half and half.
