---
id: slope
module: 07-coordinate-geometry
title: 'Slope: rise over run'
summary: One number tells you how steep a line is, which way it tilts, and how fast it climbs.
level: intermediate
minutes: 8
requires: [the-cartesian-plane, rates-and-speed]
curricula: [CBSE 11, ICSE 10, IGCSE, IB MYP 3, Common Core 8.EE.B.5, Common Core 8.EE.B.6]
---

# Slope: rise over run

## Why this matters

Two ramps lead up to a stage. One is taller, one is longer. Which is harder to push a wheelchair up? Height alone cannot tell you. Steepness is a rate: how much you go up for every step across. That one number, called slope, appears in roads, roofs, speeds and every straight-line graph.

## Goals

1. Describe steepness as rise ÷ run, "up per one across" (ticks at step 3)
2. Find the slope between two points using coordinates (ticks at step 5)
3. Tell positive, negative, zero and undefined slopes apart (ticks at step 8)

## Misconceptions this lesson fixes

- **"Slope = run ÷ rise"** → upside down, a gentler ramp gets a bigger number (step 4).
- **"The taller ramp is the steeper one"** → steepness depends on rise and run together (step 3).
- **"Slope changes depending on which two points you pick"** → on a straight line it is the same everywhere (step 6).

## Metrics (HUD)

| key   | label | meaning                        |
| ----- | ----- | ------------------------------ |
| rise  | Rise  | vertical change (up is +)      |
| run   | Run   | horizontal change (right is +) |
| slope | Slope | rise ÷ run                     |

## Storyboard

### Step 1 · The question · problem

**Title:** Which ramp is steeper?

**Scene:** Two right-triangle ramps side by side (`polygon`s). Ramp A (left): run 6 m, rise 2 m, labelled. Ramp B (right): run 12 m, rise 3 m, labelled. `text` id `q`: "Which is steeper?" Each ramp has a "?" steepness tag, tone `unknown`.

**Body:**

Ramp A rises 2 m over 6 m of ground. Ramp B rises 3 m over 12 m of ground.

Ramp B is taller. Is it steeper? Make a guess before we measure.

**Changes:** `+ ramp A` · `+ ramp B` · `+ question`

**Metrics:** rise = ? · run = ? · slope = ?

### Step 2 · Rise and run · explore

**Title:** Two numbers describe a tilt

**Scene:** On ramp A, a vertical arrow labelled "rise = 2 m" and a horizontal arrow labelled "run = 6 m". Same on ramp B: "rise = 3 m", "run = 12 m".

**Body:**

The <b>rise</b> is how far the ramp goes up. The <b>run</b> is how far it goes across.

A tall rise feels steep, but a long run makes it gentle again. To compare, we need <b>both</b>.

**Changes:** `+ rise and run arrows on both ramps`

**Metrics:** rise = 2 · run = 6 · slope = ?

### Step 3 · Up per one across · derive

**Title:** How much do you rise for every 1 m across?

**Scene:** Each ramp gets a staircase drawn under it in 1 m steps across (`segment`s). Ramp A: 6 steps, each rising 2 ÷ 6 = ⅓ m. Ramp B: 12 steps, each rising 3 ÷ 12 = ¼ m. `panel`:

1. "A: 2 ÷ 6 = 1/3 m up per 1 m across"
2. "B: 3 ÷ 12 = 1/4 m up per 1 m across"
3. "1/3 > 1/4, so A is steeper"

**Body:**

A fair comparison asks: <b>how far up for every 1 m across?</b> Share the rise equally across the run, the same way speed shares distance over time.

Ramp A: 2 ÷ 6 = ⅓ m up per metre. Ramp B: 3 ÷ 12 = ¼ m up per metre. Ramp A is steeper, even though it is lower.

**Callout (concept):** <b>Slope = rise ÷ run.</b> It is a rate: the rise for each 1 unit of run.

**Changes:** `+ 1 m staircases under both ramps` · `+ working panel`

**Metrics:** rise = 2 · run = 6 · slope = ⅓

### Step 4 · Upside down · insight

**Title:** Why not run ÷ rise?

**Scene:** Beside the panel, a crossed-out card: "run ÷ rise: A = 6 ÷ 2 = 3, B = 12 ÷ 3 = 4 → says B is steeper ✗". A flat ramp (run 10, rise 1) appears briefly with "run ÷ rise = 10".

**Body:**

If you divide the other way, run ÷ rise, ramp A gets 3 and ramp B gets 4. That would call B steeper, which is wrong.

Worse, a nearly flat road would get a huge number. Rise ÷ run behaves the way steepness should: <b>steeper means bigger</b>.

**Callout (warn):** Rise goes on top. Say it as "rise over run": up first, across second.

**Changes:** `+ crossed-out run ÷ rise card` · `+ flat-road example`

**Metrics:** rise = 2 · run = 6 · slope = ⅓

### Step 5 · On the plane · technique

**Title:** Slope from two points

**Scene:** Ramps fade. `axes` id `ax`, x from −1 to 6, y from −1 to 8. `line` id `L` through P (1, 1) and Q (4, 7). A right triangle under PQ: run arrow from (1, 1) to (4, 1) "run = 4 − 1 = 3", rise arrow from (4, 1) to (4, 7) "rise = 7 − 1 = 6". Panel: "slope = 6 ÷ 3 = 2". `text`: "m = (y₂ − y₁) ÷ (x₂ − x₁)".

**Body:**

With coordinates, the run is the change in x and the rise is the change in y. From P (1, 1) to Q (4, 7): run = 3, rise = 6, so the slope is <b>2</b>.

In letters: $m = \frac{y_2 − y_1}{x_2 − x_1}$. The letter <b>m</b> is the usual name for slope. Take both differences in the same order: Q minus P on top and on the bottom.

**Changes:** `− ramps` · `+ axes and line through P, Q` · `+ rise/run triangle` · `+ slope formula`

**Metrics:** rise = 6 · run = 3 · slope = 2

### Step 6 · Anywhere on the line · prove

**Title:** The same slope wherever you measure

**Scene:** A staircase of unit steps (right 1, up 2) climbs the line from (1, 1) through (2, 3), (3, 5), (4, 7). Then a second triangle is highlighted between (2, 3) and (4, 7): run 2, rise 4. Panel: "4 ÷ 2 = 2", "3 steps: 6 ÷ 3 = 2", "1 step: 2 ÷ 1 = 2". Both points draggable along the line.

**Body:**

A straight line climbs by the same amount for every step across. Here it is always <b>up 2 for every 1 across</b>.

So any two points give the same answer. From (2, 3) to (4, 7): 2 steps across, 4 up, 4 ÷ 2 = 2. One step: 2 ÷ 1 = 2. That steady climb is what makes the line straight.

**Changes:** `+ unit staircase on the line` · `+ second triangle`

**Metrics:** rise = 4 · run = 2 · slope = 2

**Interaction:** `drag`: the two measuring points slide along the line; the triangle resizes, rise and run change, slope stays 2.

### Step 7 · Going down · predict

**Title:** What if the line falls?

**Scene:** A new `line` through (0, 4) and (2, 0). Run arrow "+2" to the right, rise arrow pointing down "−4". "?" slope until reveal; then panel "slope = −4 ÷ 2 = −2".

**Body:**

This line goes <b>down</b> as you move right. From (0, 4) to (2, 0), the run is 2 and the rise is 0 − 4 = −4.

Predict the slope. After the reveal: −4 ÷ 2 = <b>−2</b>. A negative slope means the line falls as you read left to right.

**Changes:** `− line PQ` · `+ falling line` · `+ rise/run arrows`

**Metrics:** rise = −4 · run = 2 · slope = −2

**Interaction:** `predict`: "What is the slope from (0, 4) to (2, 0)?" Choices: "2" (hint: "The line goes down. Is the rise positive?"), "−2" (correct), "−1/2" (hint: "Rise goes on top: −4 over 2.").

### Step 8 · Four kinds · explore

**Title:** Up, down, flat and straight up

**Scene:** A `toggle` with four cases, each showing one line on the axes with its rise/run triangle:

1. "positive": through (0, 0) and (3, 3), slope 1.
2. "negative": through (0, 4) and (2, 0), slope −2.
3. "zero": horizontal through (0, 2) and (4, 2): rise 0, slope 0 ÷ 4 = 0.
4. "undefined": vertical through (3, 0) and (3, 5): run 0, "5 ÷ 0 = no answer".

**Body:**

Uphill lines have a <b>positive</b> slope. Downhill lines have a <b>negative</b> slope. A flat line has rise 0, so its slope is <b>0</b>.

A vertical line has run 0. Dividing by 0 has no answer, so a vertical line's slope is <b>undefined</b>: it is too steep for any number.

**Changes:** `+ four-way toggle` · `~ line changes per case`

**Metrics:** rise = 3 · run = 3 · slope = 1 (the toggle starts on "positive")

**Interaction:** `toggle`: positive / negative / zero / undefined; the line, triangle and metrics switch.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Ramp A and ramp B back on stage with their slopes ⅓ and ¼, and the slope formula.

**Body:**

- <b>Slope</b> measures steepness: rise ÷ run, the rise for every 1 across.
- From two points: $m = \frac{y_2 − y_1}{x_2 − x_1}$, subtracting in the same order.
- A straight line has the same slope everywhere.
- Positive = uphill, negative = downhill, 0 = flat, vertical = undefined.
- Run ÷ rise is upside down and gives wrong comparisons.

**Callout (next):** Next: if you know a line's slope and where it crosses the y-axis, you can write the whole line as one equation.

**Changes:** `− toggle` · `+ ramps with slopes`

**Metrics:** rise = 2 · run = 6 · slope = ⅓

## Recap

- Slope $m = \dfrac{\text{rise}}{\text{run}} = \dfrac{y_2 − y_1}{x_2 − x_1}$.
- Steeper line, bigger slope (in size).
- Same slope anywhere on a straight line.
- Uphill $m > 0$, downhill $m < 0$, flat $m = 0$, vertical: undefined.

## Practice

1. A line rises 6 for a run of 2. What is its slope? — **Answer:** 3 — _Why:_ $6 ÷ 2 = 3$.
2. Find the slope from $(0, 0)$ to $(4, 2)$. — **Answer:** $\tfrac{1}{2}$ — _Why:_ rise 2, run 4, $2 ÷ 4 = \tfrac12$.
3. Find the slope from $(1, 5)$ to $(3, 1)$. — **Answer:** $−2$ — _Why:_ rise $1 − 5 = −4$, run $3 − 1 = 2$.
4. Find the slope from $(2, 3)$ to $(7, 3)$. — **Answer:** 0 — _Why:_ rise is 0, so the line is flat.
5. A road climbs 15 m while going 300 m across. What is its slope, and how is it written on a "1 in …" road sign? — **Answer:** $0.05$, or 1 in 20 — _Why:_ $15 ÷ 300 = \tfrac{1}{20} = 0.05$: up 1 m for every 20 m across.

## Visuals needed

- `polygon`: right-triangle ramps with rise/run arrows and labels in metres.
- Staircase overlay under a slanted segment (reuse `segment`s at 1-unit steps).
- `axes`: −1..6 by −1..8.
- `line`: through two points, extended to the axes edges.
- `point`: draggable along a line (constrained to the line).
- `panel`, `toggle` with four cases.

## Next up

`equation-of-a-line`: slope plus one point gives a rule, $y = mx + c$, for every point on the line.
