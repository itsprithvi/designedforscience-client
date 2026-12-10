---
id: derivative-as-slope
module: 10-calculus
title: From secant to tangent
summary: Speed at one instant sounds impossible to measure. Shrink the gap, watch a table of slopes, and it appears.
level: advanced
minutes: 10
requires: [limits-and-continuity, slope]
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

# From secant to tangent

## Why this matters

A speedometer shows your speed right now, at one instant. But speed is distance ÷ time, and in one instant you travel no distance in no time. Calculus solves this puzzle by shrinking the time gap and seeing what the speeds head towards.

## Goals

1. See average speed as the slope of a line through two points on a curve (a secant) (ticks at step 2)
2. Shrink the gap and read the limit from a table of slopes (ticks at step 4)
3. Define the derivative as the slope of the tangent, and find it with a limit (ticks at step 7)

## Misconceptions this lesson fixes

- **You can find the slope at a point by putting h = 0** → that gives 0 ÷ 0; the limit is needed (step 6, tip).
- **The derivative at x = 3 is the height of the curve there** → f(3) = 9 m but f′(3) = 6 m/s; one is a position, the other a slope (step 7, warn).
- **A curve has no slope, only lines do** → zooming in on the curve makes it look like a straight line with slope 6 (step 5).

## Metrics (HUD)

| key   | label          | meaning                           |
| ----- | -------------- | --------------------------------- |
| h     | Gap h          | the time between the two points   |
| slope | Secant slope   | rise ÷ run between the two points |
| deriv | Slope at t = 3 | the speed at exactly 3 seconds    |

## Storyboard

Coordinates: `axes` t (x-axis) from 0 to 5, d (y-axis) from 0 to 25. x: 120 px per unit, origin stage (80, 440); y: 16 px per unit. Curve `plot` d = t².

### Step 1 · The rolling ball · problem

**Title:** How fast is the ball at exactly 3 seconds?

**Scene:** Top strip: a `numberLine` "ramp" from 0 to 25 m, with a `counter` ball. The ball rolls; markers show its position at t = 1, 2, 3, 4 s: 1, 4, 9, 16 m. Below: `axes` with `plot` d = t² and `dot` P at (3, 9). `text` q: "speed at t = 3 = ?" (tone unknown).

**Body:**

A ball rolls down a ramp, speeding up. After t seconds it has rolled $d = t^2$ metres: 1 m after 1 s, 4 m after 2 s, 9 m after 3 s.

How fast is it going at <b>exactly</b> 3 seconds? Speed is distance ÷ time, but in one instant there is no distance and no time.

**Changes:** `+ ramp with ball` · `+ distance-time graph d = t²` · `+ point at t = 3`

**Metrics:** h = ? · slope = ? · deriv = ?

### Step 2 · Average speed · explore

**Title:** Between 3 s and 4 s

**Scene:** `dot` Q at (4, 16). `line` secant through P and Q, extended a little beyond both. A rise/run triangle: run "1 s" along the bottom, rise "7 m" up the side. `panel`: "average speed = (16 − 9) ÷ (4 − 3)", "= 7 ÷ 1 = 7 m/s".

**Body:**

We can find the <b>average</b> speed between 3 s and 4 s. The ball goes from 9 m to 16 m: 7 m in 1 s, so 7 m/s.

On the graph, that is the slope (rise ÷ run) of the line through P and Q. A line through two points on a curve is called a <b>secant</b>.

**Changes:** `+ point Q at t = 4` · `+ secant line` · `+ rise/run triangle`

**Metrics:** h = 1 · slope = 7 · deriv = ?

### Step 3 · Shrink the gap · explore

**Title:** Move Q closer to P

**Scene:** `table` gap with columns h | from t = 3 to | secant slope: rows 1 → 7, 0.1 → 6.1, 0.01 → 6.01, 0.001 → 6.001, filling in one by one as Q slides along the curve towards P. The secant pivots about P. The rise/run triangle shrinks (an inset magnifier shows it when tiny).

**Body:**

Call the gap between the two times h. Make it smaller: 0.1 s, then 0.01 s, then 0.001 s. Each time, work out the average speed over that tiny gap.

The secant line swings round as Q slides towards P. The slopes in the table get closer and closer to one number.

**Changes:** `+ gap table` · `~ Q slides towards P` · `~ secant pivots`

**Metrics:** h = 0.001 · slope = 6.001 · deriv = ?

**Interaction:** `slider` bound to h from 1 down to 0.001 (log scale), never reaching 0. Q, the secant and the rise/run triangle update; metric slope = ((3 + h)² − 9) ÷ h shown to 4 d.p.

### Step 4 · Where is it heading? · predict

**Title:** What number are the slopes heading towards?

**Scene:** The table from step 3, with a blank last row "h → 0 | ?". The secant almost touches the curve at P only.

**Body:**

The slopes go 7, 6.1, 6.01, 6.001, … What number are they heading towards?

After the reveal: <b>6</b>. As the gap shrinks to nothing, the average speeds head to 6 m/s. That is the speed at exactly 3 seconds.

**Changes:** `+ last table row h → 0`

**Metrics:** h → 0 · slope → 6 · deriv = 6 m/s

**Interaction:** `predict`: Choices: "6" (correct) · "6.001" (hint: "That is for h = 0.001. Make h even smaller: what happens to the last digit?") · "0" (hint: "The rise shrinks, but so does the run. Their ratio does not shrink to 0. Look at the table.")

### Step 5 · Zoom in on the curve · insight

**Title:** Up close, a curve looks straight

**Scene:** `axes` zoom in around P = (3, 9): 10×, 100×, 1000×. At each zoom the curve looks straighter, until it is indistinguishable from a straight `line` tangent with slope 6, drawn in orange. Zoom back out: the orange line touches the curve at P and runs alongside it.

**Body:**

Zoom in on the curve at P. Zoom again. And again. The curve looks <b>straighter and straighter</b>, until it looks like a straight line with slope 6.

That line is called the <b>tangent</b> at P: the line that touches the curve there and points the way the curve is going. The secants turned into the tangent as h shrank.

**Changes:** `~ zoom 10×, 100×, 1000× around P, then back` · `+ tangent line slope 6`

**Metrics:** h → 0 · slope → 6 · deriv = 6 m/s

### Step 6 · Why exactly 6 · derive

**Title:** Work it out for any gap h

**Scene:** Area picture at right: a square of side 3 + h split into a 3 × 3 square (9), two 3 × h strips (3h each), and a tiny h × h square (h²). `panel` lines: "(3 + h)² = 9 + 6h + h²", "rise = (3 + h)² − 9 = 6h + h²", "slope = (6h + h²) ÷ h = 6 + h", "as h → 0, slope → 6".

**Body:**

At time 3 + h, the distance is $(3 + h)^2$. Expanding the brackets (the square picture shows each part) gives $9 + 6h + h^2$. So the rise is $6h + h^2$, and the run is h.

Slope $= \dfrac{6h + h^2}{h} = 6 + h$. Now let h shrink to 0: the slope heads to exactly <b>6</b>. That matches the table: 6 + 0.001 = 6.001.

**Callout (tip):** Why not put h = 0 at the start? Then rise ÷ run is 0 ÷ 0, which has no answer. Simplify first, then let h → 0.

**Changes:** `+ area picture of (3 + h)²` · `+ algebra panel`

**Metrics:** h → 0 · slope = 6 + h · deriv = 6 m/s

### Step 7 · The derivative · insight

**Title:** Name it: the derivative

**Scene:** `text` big: "$f'(3) = \displaystyle\lim_{h \to 0} \frac{f(3 + h) - f(3)}{h} = 6$". Below it, the graph with P marked "height f(3) = 9" (vertical blue segment from axis to P) and the tangent marked "slope f′(3) = 6" (orange).

**Body:**

The slope of the tangent at a point is called the <b>derivative</b> at that point. For a function f, we write it $f'(3)$, said "f dash of 3" or "f prime of 3". Another way to write it is $\frac{dy}{dx}$, "the rate y changes compared with x".

In words: the derivative is the limit of rise ÷ run as the run shrinks to 0.

**Callout (warn):** f(3) = 9 is where the ball is (9 m). f′(3) = 6 is how fast it is going (6 m/s). The derivative is a slope, not a height.

**Changes:** `+ definition` · `+ height vs slope labels`

**Metrics:** h → 0 · slope → 6 · deriv = 6 m/s

### Step 8 · Slide the point · explore

**Title:** Every point has its own slope

**Scene:** `axes` widen: x from −3 to 3, y from −1 to 9, y = x². `dot` P draggable along the curve; the tangent follows. Labels show the tangent's slope (computed with h = 0.0001, shown to 2 d.p.). Tangent turns red for negative slope, grey for zero, orange for positive.

**Body:**

Drag P along the curve $y = x^2$. On the left the tangent slopes downwards (negative). At the bottom, x = 0, it is flat (slope 0). On the right it slopes upwards, steeper and steeper.

Each point has its own slope. Notice the slope at x = 1, 2 and 3. Is there a pattern? You will find out next lesson.

**Changes:** `~ axes widened to x from −3 to 3` · `+ draggable tangent point`

**Metrics:** h → 0 · slope = live · deriv = live

**Interaction:** `drag` P along y = x², x from −3 to 3, snapping at whole numbers. The deriv metric shows the slope: −3 → −6, −2 → −4, −1 → −2, 0 → 0, 1 → 2, 2 → 4, 3 → 6.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** y = x² with P at (3, 9), one faded secant and the orange tangent, and the gap table.

**Body:**

- A secant joins two points on a curve. Its slope is the average rate of change.
- Shrink the gap h: secants turn into the tangent, and their slopes head to a limit.
- The derivative $f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$ is the slope of the tangent at x = a.
- Up close, a smooth curve looks like a straight line: its tangent.
- The derivative is a rate (like speed), not a height.

**Callout (next):** Next: find the pattern in the slopes, and get the power rule.

**Changes:** `+ summary picture`

**Metrics:** h → 0 · slope → 6 · deriv = 6 m/s

## Recap

- A secant joins two points on a curve. Its slope is the average rate of change.
- Shrink the gap h: secants turn into the tangent, and their slopes head to a limit.
- The derivative f′(a) = lim (h → 0) of [f(a + h) − f(a)] ÷ h is the slope of the tangent at x = a.
- Up close, a smooth curve looks like a straight line: its tangent.
- The derivative is a rate (like speed), not a height.

## Practice

1. For d = t², what is the average speed from t = 1 s to t = 2 s? — **Answer:** 3 m/s — _Why:_ (4 − 1) ÷ (2 − 1) = 3.
2. Find the slope of the secant of y = x² from x = 2 to x = 2.1. — **Answer:** 4.1 — _Why:_ (4.41 − 4) ÷ 0.1 = 4.1.
3. Use a limit to find the slope of y = x² at x = 2. — **Answer:** 4 — _Why:_ ((2 + h)² − 4) ÷ h = (4h + h²) ÷ h = 4 + h → 4.
4. What is the slope of y = 5x + 1 at x = 7? — **Answer:** 5 — _Why:_ it is a straight line, so every secant and the tangent have slope 5.
5. Use a limit to find the slope of y = x² at x = −1. What does the sign tell you? — **Answer:** −2; the curve is going down there — _Why:_ ((−1 + h)² − 1) ÷ h = (−2h + h²) ÷ h = −2 + h → −2.

## Visuals needed

- `plot` with two `dot`s on the curve, a secant `line` through them, and a rise/run triangle (with magnifier inset when small).
- `axes` deep zoom (to 1000×) around a point, showing a curve becoming indistinguishable from its tangent.
- `table` of gap h vs secant slope that fills row by row, with a final "h → 0" row.
- Area picture of (3 + h)²: `grid`/`tile` pieces 9, 3h, 3h, h².
- Draggable tangent point: tangent `line` coloured by slope sign.
- `numberLine` ramp with a rolling `counter` ball synced to time.

## Next up

`power-rule`: find the slope of x², x³ and xⁿ at every point at once, from growing squares and cubes.
