---
id: limits-and-continuity
module: 10-calculus
title: 'Limits: zooming in on a hole'
summary: A formula breaks at one point, yet its graph still heads somewhere. That "somewhere" is a limit.
level: advanced
minutes: 10
requires: [other-graph-shapes, factorisation]
curricula:
  [
    CBSE 11,
    ICSE 11,
    A-level Maths (Year 2,
    informal),
    IB DP Maths AA/AI SL,
    AP Calculus AB (Unit 1),
    Common Core (HS,
    + standards)
  ]
---

# Limits: zooming in on a hole

## Why this matters

All of calculus rests on one question: "What value is this heading towards?" Sometimes a formula cannot be worked out at a point, yet the graph near that point heads to one value. Limits let us talk about that value, and they are the key to speed at an instant and area under a curve.

## Goals

1. Find a limit from a table and a zoomed graph, approaching from both sides (ticks at step 4)
2. Say what a limit means in words, and write lim notation (ticks at step 5)
3. Tell when a graph is continuous, and spot holes, jumps and blow-ups (ticks at step 8)

## Misconceptions this lesson fixes

- **The limit is f(a): plug the number in** → at x = 1 the formula gives 0 ÷ 0, yet the limit is 2; the limit only looks near the point (step 5, warn).
- **If f(a) has no value, there is no limit** → the hole at x = 1 still has a limit (steps 4–5).
- **A limit exists if you approach from one side** → the parking-price jump has different left and right values, so no limit (step 6).

## Metrics (HUD)

| key   | label | meaning                            |
| ----- | ----- | ---------------------------------- |
| x     | x     | the input we are moving towards 1  |
| fx    | f(x)  | the output there                   |
| limit | Limit | the value the outputs head towards |

## Storyboard

Coordinates: `axes` x from −1 to 4, y from −1 to 5, 100 px per unit, origin at stage (180, 420). For zoomed views the axes rescale around (1, 2).

### Step 1 · A broken formula · problem

**Title:** What happens at x = 1?

**Scene:** `machine` f with rule "$f(x) = \dfrac{x^2 - 1}{x - 1}$". `table` vals: x | 0 | 2 | 3 | 1 with f(x) | 1 | 3 | 4 | "?". The x = 1 cell flashes "0 ÷ 0: error" (tone wrong).

**Body:**

Here is a function machine: $f(x) = \dfrac{x^2 - 1}{x - 1}$. Put in 0 and you get 1. Put in 2 and you get 3. Put in 3 and you get 4.

Put in 1, and the top is 0 and the bottom is 0. Dividing 0 by 0 has <b>no answer</b>. So what is going on near x = 1?

**Changes:** `+ function machine` · `+ table with x = 1 unknown`

**Metrics:** x = 1 · fx = ? · limit = ?

### Step 2 · Plot it · explore

**Title:** A line with a hole in it

**Scene:** `axes` appear. Points from the table plotted as `dot`s: (0, 1), (2, 3), (3, 4); more appear at x = −0.5, 0.5, 1.5, 2.5. They lie on a straight line. `plot` y = f(x) draws through them, with an open (hollow) `dot` at (1, 2): the hole.

**Body:**

Plot more points and they all sit on one straight line. Everywhere except x = 1, where the formula has no value.

So the graph is a line with a tiny <b>hole</b> in it at x = 1. We draw the hole as an open circle. It looks as if the hole should be at height 2.

**Changes:** `+ axes` · `+ plotted points` · `+ line with hole at (1, 2)`

**Metrics:** x = 1 · fx = no value · limit = ?

### Step 3 · Why a line? · derive

**Title:** Factorise the top

**Scene:** `panel` at right, lines revealed one at a time: "x² − 1 = (x + 1)(x − 1)", "$\dfrac{(x + 1)(x - 1)}{x - 1}$", "cancel (x − 1): f(x) = x + 1", "only when x ≠ 1". The matching (x − 1) on top and bottom glow, then fade together. The line y = x + 1 on the graph glows.

**Body:**

The top is a difference of two squares, which you have factorised before: $x^2 - 1 = (x + 1)(x - 1)$.

So $f(x) = \dfrac{(x + 1)(x - 1)}{x - 1}$. When $x \ne 1$, the bottom is not 0, so we can cancel the $(x - 1)$ and get $f(x) = x + 1$. That is the straight line.

**Callout (insight):** At x = 1 we would be dividing by 0, and cancelling is not allowed. That is why the hole is there.

**Changes:** `+ factorising panel` · `~ line y = x + 1 glows`

**Metrics:** x = 1 · fx = no value · limit = ?

### Step 4 · Zoom in · explore

**Title:** Creep up on x = 1 from both sides

**Scene:** Panel removed. `table` near: left columns x = 0.9, 0.99, 0.999 with f(x) = 1.9, 1.99, 1.999; right columns x = 1.1, 1.01, 1.001 with f(x) = 2.1, 2.01, 2.001. Matching `dot`s slide along the line towards the hole from both sides. The axes zoom in 10× around (1, 2) three times; the dots keep closing in on the hole.

**Body:**

Try x values closer and closer to 1, from the left and from the right. From the left (0.9, 0.99, 0.999) the outputs are 1.9, 1.99, 1.999. From the right (1.1, 1.01, 1.001) they are 2.1, 2.01, 2.001.

Zoom in again and again. From both sides, the outputs crowd in on <b>2</b>.

**Changes:** `− panel` · `+ approach table` · `~ axes zoom 10×, 100×, 1000× around (1, 2)`

**Metrics:** x = 0.999 or 1.001 · fx = 1.999 or 2.001 · limit = 2

**Interaction:** `slider` bound to x from 0.5 to 1.5, excluding exactly 1 (it skips over it). The dot rides the line; metrics show x and f(x) to 4 d.p. A zoom toggle (1×, 10×, 100×) rescales the axes around (1, 2).

### Step 5 · Name it · insight

**Title:** The limit is 2

**Scene:** `text` big: "$\displaystyle\lim_{x \to 1} \frac{x^2 - 1}{x - 1} = 2$". Read-aloud label beneath: "the limit, as x approaches 1, is 2". The open dot at (1, 2) pulses; arrows on the line point into it from both sides.

**Body:**

We say: "the <b>limit</b> of f(x) as x approaches 1 is 2." It means we can make f(x) as close to 2 as we like by taking x close enough to 1, but not equal to 1.

We write $\displaystyle\lim_{x \to 1} f(x) = 2$. The limit is about the journey towards x = 1, not about what happens exactly there.

**Callout (warn):** The limit is not "put x = 1 into the formula". Here f(1) has no value at all, and the limit is still 2.

**Changes:** `− table` · `+ limit notation` · `+ arrows into the hole`

**Metrics:** x → 1 · fx → 2 · limit = 2

### Step 6 · A jump · predict

**Title:** Parking price at exactly 1 hour

**Scene:** New `axes`: x "hours" 0 to 3, y "₹" 0 to 50. `plot` step function: y = 20 for 0 < x ≤ 1 (closed dot at (1, 20)), y = 30 for 1 < x ≤ 2 (open dot at (1, 30), closed at (2, 30)), y = 40 for 2 < x ≤ 3. Two dots approach x = 1: one from the left along y = 20, one from the right along y = 30.

**Body:**

A car park charges ₹20 for up to 1 hour, ₹30 for up to 2 hours, and ₹40 for up to 3 hours. Its graph is a step graph. What is the limit of the price as the time approaches 1 hour?

After the reveal: from the left, the price heads to 20. From the right, it heads to 30. They <b>disagree</b>, so there is no limit at x = 1. The values from each side are called the <b>left-hand limit</b> (20) and the <b>right-hand limit</b> (30).

**Changes:** `− line with hole` · `+ parking step graph` · `+ two approaching dots`

**Metrics:** x → 1 · fx → 20 (left), 30 (right) · limit = none

**Interaction:** `predict`: Choices: "There is no limit" (correct) · "20" (hint: "That is where you head from the left. Where do you head from the right?") · "30" (hint: "That is the right side only. A limit needs both sides to agree.") · "25" (hint: "No value near x = 1 is ever ₹25. A limit is where the outputs actually head.")

### Step 7 · A blow-up · explore

**Title:** 1 ÷ x near 0

**Scene:** New `axes` x from −2 to 2, y from −120 to 120 (scale squashed). `plot` y = 1 ÷ x (the reciprocal graph). `table`: x = 0.1 → 10, 0.01 → 100; x = −0.1 → −10, −0.01 → −100. Dots climb up and dive down beside the y-axis.

**Body:**

Now try $y = \dfrac{1}{x}$ as x approaches 0. From the right, the outputs grow: 10, 100, 1000, … From the left, they plunge: −10, −100, …

The outputs never settle near any number. So $\displaystyle\lim_{x \to 0} \frac{1}{x}$ <b>does not exist</b>.

**Changes:** `− step graph` · `+ reciprocal graph` · `+ table near 0`

**Metrics:** x → 0 · fx → runs off · limit = none

### Step 8 · Continuity · insight

**Title:** Draw it without lifting your pen

**Scene:** Three small graphs in a row: the line with a hole, the parking step, and 1 ÷ x, each labelled "hole", "jump", "blow-up" with a red mark at the break. Then the hole graph gets a filled `dot` at (1, 2) and becomes a smooth unbroken line, labelled "continuous".

**Body:**

A graph is <b>continuous</b> at a point if you can draw through it without lifting your pen. In limit language: f(a) has a value, the limit as x → a exists, and the two are equal.

Holes, jumps and blow-ups all break this. Fill our hole by declaring f(1) = 2, and the graph becomes continuous.

**Callout (concept):** Continuous at a: $\displaystyle\lim_{x \to a} f(x) = f(a)$.

**Changes:** `+ three break types` · `~ hole filled at (1, 2)`

**Metrics:** x = 1 · fx = 2 · limit = 2

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The line with its hole, arrows from both sides pointing into (1, 2), and the limit notation above.

**Body:**

- A limit is the value f(x) heads towards as x gets close to a, from both sides, without ever equalling a.
- Find it with a table, a zoomed graph, or by rewriting the formula.
- f(a) does not need a value for the limit to exist.
- If left and right disagree (a jump) or outputs run off (a blow-up), there is no limit.
- Continuous at a: the limit exists and equals f(a).

**Callout (next):** Next: use limits to find the steepness of a curve at a single point.

**Changes:** `− three break types` · `+ summary`

**Metrics:** x → 1 · fx → 2 · limit = 2

## Recap

- A limit is the value f(x) heads towards as x gets close to a, from both sides, without ever equalling a.
- Find it with a table, a zoomed graph, or by rewriting the formula.
- f(a) does not need a value for the limit to exist.
- If left and right disagree (a jump) or outputs run off (a blow-up), there is no limit.
- Continuous at a: the limit exists and equals f(a).

## Practice

1. Find $\lim_{x \to 3} (2x + 1)$. — **Answer:** 7 — _Why:_ the line has no break, so the outputs head to 2 × 3 + 1 = 7.
2. Find $\lim_{x \to 2} \dfrac{x^2 - 4}{x - 2}$. — **Answer:** 4 — _Why:_ x² − 4 = (x + 2)(x − 2), so for x ≠ 2 the function is x + 2, which heads to 4.
3. Find $\lim_{x \to 0} \dfrac{x^2 + x}{x}$. — **Answer:** 1 — _Why:_ for x ≠ 0 it equals x + 1, which heads to 1.
4. Is y = 1 ÷ x continuous at x = 0? — **Answer:** no — _Why:_ it has no value at 0 and blows up on both sides, so there is no limit.
5. f(x) = x + k for x < 2 and f(x) = x² for x ≥ 2. What k makes f continuous at 2? — **Answer:** k = 2 — _Why:_ the left side heads to 2 + k, the right side and f(2) are 4, so 2 + k = 4.

## Visuals needed

- `plot`: curves with open (hole) and closed dots; step functions; reciprocal graph; arrows along a curve pointing into a point.
- `axes`: repeated 10× zoom around a chosen point with smooth rescale and tick relabelling.
- `table`: two-sided approach table (left values, right values).
- `panel`: factorising and cancelling lines, with matching factors that glow and fade together.
- `machine`: function machine with an error output.
- `slider` on x that skips the excluded value.

## Next up

`derivative-as-slope`: zoom in on a curve until it looks straight, and use a limit to find its slope at a point.
