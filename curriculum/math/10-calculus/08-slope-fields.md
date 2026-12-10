---
id: slope-fields
module: 10-calculus
title: Differential equations as slope fields
summary: Know only the slope at every point? Drop a particle, let it follow the arrows, and the curve draws itself.
level: advanced
minutes: 10
requires: [fundamental-theorem-of-calculus]
curricula:
  [
    CBSE 12 (differential equations),
    ICSE 12,
    A-level Further Maths,
    IB DP Maths AA HL,
    AP Calculus AB/BC (Unit 7),
    Common Core (HS,
    + standards)
  ]
---

# Differential equations as slope fields

## Why this matters

Nature rarely tells us a formula. It tells us how things change: bacteria multiply faster when there are more of them, and hot tea cools faster when it is much hotter than the room. Rules like these are differential equations. A slope field lets you see their solutions before you can write them down.

## Goals

1. Read a differential equation as a rule giving the slope at every point, and draw its slope field (ticks at step 2)
2. Follow the arrows (by hand and with Euler's steps) to sketch a solution curve (ticks at step 5)
3. Know that a starting point picks one solution from a whole family (ticks at step 6)

## Misconceptions this lesson fixes

- **A differential equation has one answer** → every starting point gives a different curve; the starting value picks one (step 6, warn).
- **The answer to a differential equation is a number** → the answer is a whole curve (a function) (step 3).
- **Euler's steps give the exact answer** → the table shows big steps undershoot; smaller steps get closer to 2.718 (step 5).

## Metrics (HUD)

| key   | label      | meaning                        |
| ----- | ---------- | ------------------------------ |
| point | Particle   | where the particle is (x, y)   |
| slope | Slope here | dy/dx at the particle          |
| y1    | y at x = 1 | the value we want after 1 hour |

## Storyboard

Coordinates: `axes` x from −1 to 2 (200 px per unit, origin stage (300, 330)), y from −1.5 to 3 (90 px per unit). Slope-field arrows on a grid every 0.25 in x and 0.25 in y, each a short segment 18 px long with a small arrowhead pointing right.

### Step 1 · Growing bacteria · problem

**Title:** How many bacteria after 1 hour?

**Scene:** `counter` dish with a cluster of bacteria dots, label "1 thousand". `text` rule: "growth rate = current amount". `axes` empty (x "hours", y "thousands"). `text` q: "after 1 hour = ?" (tone unknown).

**Body:**

A dish starts with 1 thousand bacteria. The more bacteria there are, the faster they multiply: at every moment, the number grows (in thousands per hour) at a rate <b>equal to</b> how many there are (in thousands).

Nobody gave you a formula, only this rule about the rate. How many bacteria are there after 1 hour?

**Changes:** `+ dish` · `+ the rule` · `+ empty axes` · `+ after 1 hour ?`

**Metrics:** point = (0, 1) · slope = ? · y1 = ?

### Step 2 · A slope at every point · explore

**Title:** Draw the rule as arrows

**Scene:** `text` equation: "$\dfrac{dy}{dx} = y$". `slopeField` fills the axes: at each grid point (x, y) a short arrow with slope y. Rows light up one at a time: y = 0 flat (grey), y = 1 slope 1, y = 2 slope 2 (steep), y = −1 slope −1 (pointing down). Every arrow in a row is identical.

**Body:**

The rule says: the slope $\frac{dy}{dx}$ equals y. An equation about a slope like this is called a <b>differential equation</b>.

It does not tell us the curve, but it tells us the slope <b>at every point</b>. Draw a short arrow with that slope at each point: flat where y = 0, slope 1 where y = 1, slope 2 where y = 2. This picture is a <b>slope field</b>.

**Changes:** `+ differential equation` · `+ slope field arrows, row by row`

**Metrics:** point = (0, 1) · slope = 1 · y1 = ?

### Step 3 · Follow the arrows · explore

**Title:** Drop a particle and let it flow

**Scene:** A `dot` particle placed at (0, 1). It moves to the right, always heading along the local arrows, leaving a `plot` trail. The trail bends upward more and more steeply, passing about (1, 2.72) and leaving the top of the view near x = 1.1. Arrows near the particle glow as it passes.

**Body:**

Put a particle at the start: x = 0, y = 1. Let it drift along the arrows, always going the way the arrow under it points.

It traces a curve that climbs faster and faster, exactly as the rule says. That curve is a <b>solution</b>: the answer to a differential equation is a whole curve, not one number.

**Changes:** `+ particle at (0, 1)` · `+ trail curve`

**Metrics:** point = (1, 2.72) · slope = 2.72 · y1 = about 2.7

**Interaction:** `drag` the particle to any start point on the left edge (x = −1 to 0); release to let it flow right until it reaches x = 2 or leaves the view. Metrics show its position and slope to 2 d.p.

### Step 4 · Start at zero · predict

**Title:** What if there are no bacteria?

**Scene:** Trail kept, faded. A new particle placed at (0, 0). Choice cards.

**Body:**

Drop a particle at (0, 0): zero bacteria. Which way will it go?

After the reveal: it moves <b>straight along the x-axis</b>. Every arrow on y = 0 is flat, so the particle never rises. Zero bacteria cannot multiply.

**Changes:** `+ particle at (0, 0)` · `+ flat trail along y = 0`

**Metrics:** point = (1, 0) · slope = 0 · y1 = about 2.7

**Interaction:** `predict`: Choices: "Stays flat at 0" (correct) · "Rises slowly" (hint: "Look at the arrows on the x-axis. What slope does y = 0 give?") · "Falls below 0" (hint: "To fall, the particle would need a downward arrow. Is there one at y = 0?")

### Step 5 · Small steps · technique

**Title:** Euler's method: walk the arrows in steps

**Scene:** Second particle removed. From (0, 1), a straight `segment` of x-length 0.5 along the arrow (slope 1) to (0.5, 1.5); then a second segment with slope 1.5 to (1, 2.25). `panel`: "new y = y + slope × step", "1 + 1 × 0.5 = 1.5", "1.5 + 1.5 × 0.5 = 2.25". `table` euler: step | y at x = 1: 0.5 | 2.25 · 0.25 | 2.441 · 0.1 | 2.594 · 0.01 | 2.705 · 0.001 | 2.717. The smooth trail from step 3 sits a little above the step path.

**Body:**

To calculate, walk in straight steps. At each point, read the slope, then move along it: <b>new y = y + slope × step</b>. With steps of 0.5: 1 → 1.5 → 2.25.

Straight steps cut the corner of a bending curve, so they fall a little short. Make the steps smaller and the answer climbs: 2.25, 2.441, 2.594, 2.705, 2.717. It is heading towards about <b>2.718</b>.

**Callout (tip):** This is Euler's method. It is how computers solve differential equations that have no neat formula.

**Changes:** `+ two Euler steps` · `+ step table`

**Metrics:** point = (1, 2.25) · slope = 2.25 · y1 = 2.718

**Interaction:** `slider` bound to step size (0.5, 0.25, 0.1, 0.01). The step path redraws; y1 shows the Euler value at x = 1 to 3 d.p.

### Step 6 · A family of answers · insight

**Title:** Every start gives its own curve

**Scene:** Particles drop from (0, 2), (0, 0.5), (0, −0.5), (0, −1) and trace their curves: those above 0 rise ever faster, those below 0 fall ever faster, and the one at 0 stays flat. The curve from (0, 1) is highlighted orange with label "y(1) ≈ 2.718 (the number e)". No two trails cross.

**Body:**

Different starting points give different curves, all following the same arrows. A differential equation has a whole <b>family</b> of solutions.

To pick one, you need a starting value, called an <b>initial condition</b>: here, y = 1 when x = 0. That gives the answer: after 1 hour, about <b>2.718 thousand</b> bacteria. This special number is called e, and the curve is the exponential curve.

**Callout (warn):** The rule alone does not give one answer. Always use the starting value to choose the right curve.

**Changes:** `+ four more trails` · `~ highlight the y(0) = 1 curve`

**Metrics:** point = (1, 2.718) · slope = 2.718 · y1 = 2.718

### Step 7 · Arrows set by x alone · derive

**Title:** When the field is an antiderivative

**Scene:** Field changes to $\frac{dy}{dx} = x$: arrows depend only on x, so each column is identical (flat at x = 0, slope 1 at x = 1, slope −1 at x = −1). Particles from (0, −1), (0, 0), (0, 1) trace parabolas $y = \frac{x^2}{2} + C$ with C = −1, 0, 1; each is the one above slid vertically. `panel`: "need y with y′ = x", "antiderivative: y = x²⁄2 + C", "check: d/dx (x²⁄2 + C) = x ✓".

**Body:**

Now try $\frac{dy}{dx} = x$. The slope depends only on x, so every arrow in a column is the same. Sliding a solution up or down keeps it on the arrows.

You already know how to solve this: find a function whose derivative is x. That is an antiderivative, $y = \frac{x^2}{2} + C$. The <b>+ C</b> is exactly the family of slid-up and slid-down curves.

**Changes:** `~ field dy/dx = y → dy/dx = x` · `+ three parabola trails` · `+ panel`

**Metrics:** point = (0, 1) · slope = 0 · y1 = 1.5

### Step 8 · Cooling tea · explore

**Title:** A field that levels off

**Scene:** New `axes`: t from 0 to 40 min, T from 0 to 100 °C. Field $\frac{dT}{dt} = -0.1(T - 20)$: arrows slope down above 20, are flat at 20, slope up below 20. Particle from (0, 90) traces a curve that falls quickly, then more slowly, levelling towards the dashed `line` T = 20. Another particle from (0, 5) (a cold drink) rises towards 20. Label at start: "slope = −0.1 × 70 = −7 °C/min".

**Body:**

Hot tea at 90 °C in a 20 °C room cools at a rate of 0.1 × (how much hotter it is than the room), in °C per minute: $\frac{dT}{dt} = -0.1(T - 20)$. At the start, it cools at 7 °C per minute.

Follow the arrows: the tea cools fast at first, then slower and slower, levelling off at <b>20 °C</b>. A cold drink warms up towards 20 °C too. The arrows on T = 20 are flat, so curves level off there.

**Changes:** `− x-field` · `+ cooling field` · `+ two trails levelling at 20 °C`

**Metrics:** point = (0, 90) · slope = −7 · y1 = –

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The bacteria slope field with the highlighted solution through (0, 1), and the Euler step table beside it.

**Body:**

- A differential equation gives the slope dy/dx at every point, not the curve itself.
- Draw a short arrow of that slope at each point: a slope field.
- A solution is a curve that follows the arrows; drop a particle and let it flow.
- Euler's method: new y = y + slope × step. Smaller steps, better answers.
- There is a family of solutions; a starting value (initial condition) picks one.

**Callout (next):** You have built calculus from zooming, slopes, areas and arrows. Every rate and every total you meet from now on uses these ideas.

**Changes:** `+ summary`

**Metrics:** point = (1, 2.718) · slope = 2.718 · y1 = 2.718

## Recap

- A differential equation gives the slope dy/dx at every point, not the curve itself.
- Draw a short arrow of that slope at each point: a slope field.
- A solution is a curve that follows the arrows; drop a particle and let it flow.
- Euler's method: new y = y + slope × step. Smaller steps, better answers.
- There is a family of solutions; a starting value (initial condition) picks one.

## Practice

1. For $\frac{dy}{dx} = x + y$, what is the slope of the arrow at (1, 2)? — **Answer:** 3 — _Why:_ x + y = 1 + 2.
2. Solve $\frac{dy}{dx} = 2x$ with y = 3 when x = 0. — **Answer:** y = x² + 3 — _Why:_ an antiderivative of 2x is x² + C, and y(0) = 3 gives C = 3.
3. For $\frac{dy}{dx} = y$, take one Euler step of 0.5 from (0, 2). Where do you land? — **Answer:** (0.5, 3) — _Why:_ slope is 2, so new y = 2 + 2 × 0.5 = 3.
4. For $\frac{dy}{dx} = y$, where are all the arrows flat? — **Answer:** along the x-axis (y = 0) — _Why:_ the slope is y, which is 0 only when y = 0.
5. Tea cools by $\frac{dT}{dt} = -0.1(T - 20)$, starting at 90 °C. Use one Euler step of 1 minute to estimate the temperature after 1 minute. — **Answer:** 83 °C — _Why:_ slope = −0.1 × (90 − 20) = −7, so new T = 90 − 7 × 1 = 83.

## Visuals needed

- `slopeField` (new): a grid of short arrows over `axes`, each with slope f(x, y) from a given rule; rows or columns can be highlighted; arrows glow when a particle passes.
- `particle` (new): a `dot` that flows along a slope field (numerical integration with small steps), leaving a trail; draggable start point; several at once.
- Euler step path: straight `segment`s from point to point with the step size set by a slider.
- `table`: Euler step size vs value at x = 1.
- Second field (dT/dt = −0.1(T − 20)) with a dashed equilibrium `line` at 20.
- `counter`: dish of bacteria dots.

## Next up

`data-and-charts`: this completes the Calculus module; Module 11 (Statistics & Probability) starts next in course order. Areas under curves return in the normal distribution.
