---
id: equation-of-a-line
module: 07-coordinate-geometry
title: The equation of a line, y = mx + c
summary: A starting height and a steady climb are all you need to write down every point on a line at once.
level: intermediate
minutes: 9
requires: [slope, substitution]
curricula: [CBSE 11, ICSE 10, IGCSE, IB MYP 4, Common Core 8.EE.B.6, Common Core 8.F.A.3]
---

# The equation of a line, y = mx + c

## Why this matters

A line goes on forever, so you can never draw all of it. Is the point (50, 101) on it? You would need a very big sheet of paper. Instead, a short rule like $y = 2x + 1$ holds every point of the line, and you can test any point in seconds.

## Goals

1. Derive $y = mx + c$ from a starting point on the y-axis and a slope (ticks at step 3)
2. Read the slope and y-intercept from an equation, wherever the terms are written (ticks at step 5)
3. Find the equation of a line through two points, and through one point with a known slope (ticks at step 8)

## Misconceptions this lesson fixes

- **"In y = 3 − x, the slope is 3"** → the slope is the number multiplying x, here −1 (step 5).
- **"c is where the line crosses the x-axis"** → c is the y-value when x = 0, on the y-axis (step 4).
- **"Every line can be written as y = mx + c"** → vertical lines cannot (step 9).

## Metrics (HUD)

| key | label       | meaning                           |
| --- | ----------- | --------------------------------- |
| m   | Slope       | rise for every 1 across           |
| c   | y-intercept | where the line crosses the y-axis |
| eq  | Equation    | the line's rule                   |

## Storyboard

### Step 1 · The question · problem

**Title:** Is (50, 101) on this line?

**Scene:** `axes` id `ax`, x from −3 to 6, y from −4 to 12. `line` id `L` through (0, 1) with slope 2, tone `given`. `point` S at (0, 1) labelled "start (0, 1)". `text` id `q` at top right: "Is (50, 101) on the line?" An arrow off the right edge of the stage points to "(50, 101)?", tone `unknown`.

**Body:**

This line crosses the y-axis at (0, 1) and climbs with slope 2: up 2 for every 1 across.

Does it pass through (50, 101)? That point is far off the page. We need a <b>rule</b> that every point on the line obeys.

**Changes:** `+ axes` · `+ line` · `+ start point (0, 1)` · `+ question`

**Metrics:** m = 2 · c = ? · eq = ?

### Step 2 · Climbing the stairs · explore

**Title:** Walk along the line, one step at a time

**Scene:** From (0, 1) a staircase of `jump`s: right 1, up 2, reaching (1, 3), (2, 5), (3, 7), (4, 9), each `point` labelled. A `table` id `t` builds beside the axes: x = 0, 1, 2, 3, 4; y = 1, 3, 5, 7, 9.

**Body:**

Start at (0, 1). Each step right by 1 lifts you up by 2. You pass (1, 3), (2, 5), (3, 7), (4, 9).

Look at the table. Every y is <b>1 plus two lots of x</b>. At x = 3: 1 + 2 × 3 = 7.

**Changes:** `+ staircase` · `+ points (1, 3) … (4, 9)` · `+ table`

**Metrics:** m = 2 · c = ? · eq = ?

### Step 3 · The rule appears · derive

**Title:** Why y = mx + c

**Scene:** A single big staircase from S (0, c) to a general point P (x, y): run arrow "x", rise arrow "m × x". `panel` id `calc`:

1. "start height: c"
2. "x steps across, each rising m: climb = m × x"
3. "height at x: y = c + mx"
4. "usually written y = mx + c"
5. "here: y = 2x + 1"

**Body:**

Start at the y-axis, at height c. Walk x steps to the right. Each step rises m, so altogether you climb <b>m × x</b>. Your height is c + mx.

So every point on the line obeys $y = mx + c$. Here $m = 2$ and $c = 1$, so the line is $y = 2x + 1$.

**Callout (concept):** An <b>equation of a line</b> is a rule that the coordinates of every point on the line make true, and no other points do.

**Changes:** `+ general staircase S → P` · `+ derivation panel` · `− small staircase`

**Metrics:** m = 2 · c = 1 · eq = y = 2x + 1

### Step 4 · Test a point · technique

**Title:** Substitute to check

**Scene:** Panel adds: "x = 50: y = 2 × 50 + 1 = 101 ✓ on the line". A second check: "(3, 8)? 2 × 3 + 1 = 7 ≠ 8 ✗". The point (3, 8) appears slightly above the line with a cross; (3, 7) on the line is ticked. `c` on the y-axis is highlighted with label "y-intercept".

**Body:**

To test a point, put its x into the rule. For (50, 101): 2 × 50 + 1 = 101. It matches, so <b>yes, it is on the line</b>.

For (3, 8): 2 × 3 + 1 = 7, not 8. So (3, 8) sits slightly above the line. The number c, here 1, is the <b>y-intercept</b>: the y-value where the line crosses the y-axis, because x = 0 there.

**Changes:** `+ two point checks` · `+ y-intercept label`

**Metrics:** m = 2 · c = 1 · eq = y = 2x + 1

### Step 5 · Reading an equation · predict

**Title:** Which number is the slope?

**Scene:** `text` shows "y = 3 − x". After the reveal, a `line` through (0, 3) falling 1 for each 1 across is drawn, passing (3, 0). The "−x" term is highlighted as "m = −1", the "3" as "c = 3".

**Body:**

Here is a line written as $y = 3 − x$. What are its slope and y-intercept?

The slope is the number <b>multiplying x</b>, wherever it sits. "−x" means −1 × x, so m = −1. The number on its own is c = 3. It is the same as $y = −x + 3$.

**Callout (warn):** Don't take the first number as the slope. Find the x, and read its multiplier, including its sign.

**Changes:** `− line y = 2x + 1` · `+ line y = 3 − x` · `+ term highlights`

**Metrics:** m = −1 · c = 3 · eq = y = 3 − x

**Interaction:** `predict`: "For y = 3 − x, what are the slope and y-intercept?" Choices: "slope 3, y-intercept −1" (hint: "The slope multiplies x. What multiplies x here?"), "slope −1, y-intercept 3" (correct), "slope 1, y-intercept 3" (hint: "Look at the sign in front of x.").

### Step 6 · Play with m and c · explore

**Title:** Two sliders, every line

**Scene:** Two sliders: m from −3 to 3 (step 0.5), c from −4 to 4 (step 1). The line, its y-intercept point and a small rise/run triangle update live. The equation text updates, e.g. "y = 0.5x − 2".

**Body:**

Drag m: the line <b>turns</b> around its y-intercept. Bigger m is steeper; negative m tilts downhill; m = 0 is flat.

Drag c: the line <b>slides</b> up and down without turning. Every non-vertical line is one of these.

**Changes:** `+ m slider` · `+ c slider` · `~ line and equation are live`

**Metrics:** m = 2 · c = 1 · eq = y = 2x + 1

**Interaction:** `slider`: two sliders bound to m and c; line, intercept point, triangle, equation text and metrics update live.

### Step 7 · Line through two points · technique

**Title:** Find the rule from two points

**Scene:** Points A (1, 4) and B (3, 8). Rise/run triangle: run 2, rise 4. Panel:

1. "m = (8 − 4) ÷ (3 − 1) = 4 ÷ 2 = 2"
2. "y = 2x + c; put in A (1, 4): 4 = 2 × 1 + c"
3. "4 = 2 + c, so c = 2"
4. "y = 2x + 2"
5. "check B: 2 × 3 + 2 = 8 ✓"
   The line through A and B is drawn and crosses the y-axis at (0, 2).

**Body:**

A line passes through A (1, 4) and B (3, 8). First the slope: m = 4 ÷ 2 = 2. So the line is y = 2x + c for some c.

Point A must obey it: 4 = 2 × 1 + c. What number added to 2 makes 4? <b>c = 2</b>. The line is $y = 2x + 2$, and B checks out: 2 × 3 + 2 = 8.

**Changes:** `− sliders` · `+ A and B` · `+ triangle` · `+ working panel` · `+ line`

**Metrics:** m = 2 · c = 2 · eq = y = 2x + 2

### Step 8 · Start anywhere · derive

**Title:** Climbing from any point

**Scene:** The staircase now starts from B (3, 8) instead of the y-axis. Run arrow "x − 3", rise arrow "2 × (x − 3)". Panel:

1. "start at (x₁, y₁) = (3, 8)"
2. "steps across: x − 3, climb: 2(x − 3)"
3. "y = 8 + 2(x − 3) = 8 + 2x − 6 = 2x + 2 ✓"
4. "in general: y − y₁ = m(x − x₁)"

**Body:**

You do not have to start at the y-axis. Start at any known point $(x_1, y_1)$. To reach x you take $x − x_1$ steps, climbing $m(x − x_1)$.

So $y = y_1 + m(x − x_1)$, often written $y − y_1 = m(x − x_1)$ (the <b>point-slope form</b>). From B: y = 8 + 2(x − 3) = 2x + 2. Same line, same rule.

**Changes:** `~ staircase starts at B` · `+ point-slope derivation`

**Metrics:** m = 2 · c = 2 · eq = y = 2x + 2

### Step 9 · Flat and upright · insight

**Title:** Horizontal and vertical lines

**Scene:** A `toggle` with two cases. "Horizontal": line y = 3, points (−2, 3), (1, 3), (4, 3) labelled. "Vertical": line x = 2, points (2, −1), (2, 4), (2, 8) labelled, with a note "slope undefined".

**Body:**

A flat line has m = 0, so $y = 0x + c$ becomes <b>y = c</b>. Every point on y = 3 has y-coordinate 3.

A vertical line has undefined slope, so it cannot be written as y = mx + c. Every point on it shares the same x, so its equation is <b>x = 2</b> (or whatever that x is).

**Changes:** `+ toggle horizontal / vertical`

**Metrics:** m = 0 · c = 3 · eq = y = 3

**Interaction:** `toggle`: horizontal / vertical; line, points and metrics switch (vertical: m = undefined, c = none, eq = x = 2).

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The line y = 2x + 1 with its y-intercept marked and one staircase step, plus `text`: "y = mx + c".

**Body:**

- Every point on a line obeys one rule: $y = mx + c$.
- <b>m</b> is the slope (the number multiplying x); <b>c</b> is the y-intercept.
- Test a point by substituting its x and comparing with its y.
- Two points → find m, then find c by substituting one point.
- From a point and a slope: $y − y_1 = m(x − x_1)$.
- Horizontal: y = c. Vertical: x = a number.

**Callout (next):** Next: what do the slopes of two lines tell you about whether they ever meet, or cross at a right angle?

**Changes:** `− toggle` · `+ line y = 2x + 1`

**Metrics:** m = 2 · c = 1 · eq = y = 2x + 1

## Recap

- $y = mx + c$: start at height $c$ on the y-axis, climb $m$ for every 1 across.
- Slope = the multiplier of $x$, sign included.
- Point-slope form: $y − y_1 = m(x − x_1)$.
- Horizontal lines: $y = c$; vertical lines: $x = a$ (no slope).

## Practice

1. Give the slope and y-intercept of $y = 4x − 3$. — **Answer:** slope 4, y-intercept −3 — _Why:_ 4 multiplies x; −3 stands alone.
2. Write the equation of the line with slope 2 and y-intercept 5. — **Answer:** $y = 2x + 5$ — _Why:_ put m = 2 and c = 5 into $y = mx + c$.
3. Is $(2, 7)$ on $y = 3x + 1$? — **Answer:** yes — _Why:_ $3 × 2 + 1 = 7$.
4. Find the equation of the line through $(0, −2)$ and $(4, 6)$. — **Answer:** $y = 2x − 2$ — _Why:_ slope $8 ÷ 4 = 2$; it crosses the y-axis at −2.
5. A taxi charges ₹110 for a 3 km ride and ₹190 for a 7 km ride. Write fare $y$ in terms of distance $x$. What is the fixed starting charge? — **Answer:** $y = 20x + 50$; ₹50 — _Why:_ slope $(190 − 110) ÷ (7 − 3) = 20$; then $110 = 20 × 3 + c$ gives $c = 50$.

## Visuals needed

- `axes`: −3..6 by −4..12.
- `line`: defined by m and c (live), or by two points, or vertical x = a.
- `jump`: staircase steps (right then up) with labels.
- Two linked sliders (m, c) driving one `line` and an equation `text`.
- `table`, `panel`, `toggle`.
- Off-stage pointer arrow for "(50, 101)" (`text` with an arrow glyph).

## Next up

`parallel-and-perpendicular-lines`: compares the slopes of two lines to tell when they never meet and when they cross at a right angle.
