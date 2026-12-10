---
id: scatter-plots-and-correlation
module: 11-statistics-and-probability
title: Scatter plots, correlation, best-fit lines
summary: Plot two measurements at once, find the line that balances them, and learn why "goes together" is not "causes".
level: advanced
minutes: 10
requires: [equation-of-a-line, mean-median-mode]
curricula:
  [
    IGCSE 0580 (scatter diagrams),
    GCSE Foundation/Higher,
    ICSE 9–10,
    IB MYP 3–5,
    IB DP AI SL,
    Common Core 8.SP.A.1–3,
    HSS-ID.B.6,
    HSS-ID.C.8–9
  ]
---

# Scatter plots, correlation, best-fit lines

## Why this matters

An ice-cream seller wrote down the temperature and her sales for 8 days. Tomorrow's forecast is 27 °C. How many ice creams should she bring? If two measurements move together, a picture and a line can help you predict. But it can also fool you into thinking one thing causes the other.

## Goals

1. Plot paired data as a scatter plot (ticks at step 2)
2. Describe correlation: positive, negative or none, strong or weak (ticks at step 4)
3. Show that a line through the mean point balances the gaps, and draw a best-fit line (ticks at step 5)
4. Use the line to predict, and know when not to (ticks at step 6)
5. Know that correlation does not prove causation (ticks at step 7)

## Misconceptions this lesson fixes

- **If two things are correlated, one causes the other** → ice-cream sales and sunburn cases rise together, but neither causes the other; hot sunny weather drives both (step 7).
- **A best-fit line must go through as many points as possible** → the best line may touch almost no points; it balances the gaps above and below and keeps them small (step 5).
- **The line works for any input** → predicting at 45 °C goes far outside the data, where the pattern may break (step 6).

## Metrics (HUD)

| key  | label            | meaning                               |
| ---- | ---------------- | ------------------------------------- |
| mean | Mean point       | (mean temperature, mean sales)        |
| r    | r                | correlation coefficient, from −1 to 1 |
| line | Best-fit line    | equation $y = mx + c$                 |
| pred | Prediction 27 °C | predicted sales at 27 °C              |

## Storyboard

### Step 1 · Eight days · problem

**Title:** How many ice creams for a 27 °C day?

**Scene:** A `table` at left with two rows, 8 columns: Temperature (°C): 18, 20, 22, 24, 26, 28, 30, 32 · Ice creams sold: 12, 18, 17, 25, 30, 30, 33, 43. `text` q at right: "27 °C → ? ice creams" tone `unknown`.

**Body:**

An ice-cream seller wrote down the temperature at noon and how many ice creams she sold, for 8 days.

Tomorrow will be 27 °C, a temperature that is not in her table. How many ice creams should she bring?

**Changes:** `+ table of 8 days (temperature, sales)`

**Metrics:** mean = ? · r = ? · line = ? · pred = ?

### Step 2 · Plot the pairs · explore

**Title:** Each day becomes one point

**Scene:** `axes`: x "Temperature (°C)" from 15 to 35, ticks every 5; y "Ice creams sold" from 0 to 50, ticks every 10. Each table column flies to its `point`, one at a time: (18, 12), (20, 18), (22, 17), (24, 25), (26, 30), (28, 30), (30, 33), (32, 43). The table shrinks to the corner.

**Body:**

Each day gives a <b>pair</b> of numbers: a temperature and a number of sales. Plot each pair as one point, with temperature across and sales up.

A graph of paired data plotted as points is called a <b>scatter plot</b> (or scatter graph). The points rise from left to right.

**Changes:** `+ axes` · `+ 8 points` · `~ table shrinks to the corner`

**Metrics:** mean = ? · r = ? · line = ? · pred = ?

### Step 3 · Moving together · explore

**Title:** What the pattern says

**Scene:** A soft shaded band (ellipse) appears around the 8 points, tilted upward. A small `text` label: "hotter → more sales".

**Body:**

On hotter days, she tends to sell more. When two measurements tend to change together like this, we say they are <b>correlated</b>.

Here, as one goes up, the other tends to go up too. That is a <b>positive correlation</b>. The points sit close to a straight path, so it is <b>strong</b>.

**Changes:** `+ tilted band around the points`

**Metrics:** mean = ? · r = ? · line = ? · pred = ?

### Step 4 · Kinds of correlation · explore

**Title:** Positive, negative or none

**Scene:** The same `axes` frame, with a `toggle` above it switching between four data sets (all at temperatures 18, 20, 22, 24, 26, 28, 30, 32):

- "Ice creams" (positive, strong): 12, 18, 17, 25, 30, 30, 33, 43 → label "r = 0.97".
- "Cups of hot chai" (negative, strong): 40, 35, 37, 30, 27, 26, 20, 19 → label "r = −0.98".
- "Goals in the football match" (none): 2, 0, 3, 1, 1, 3, 0, 2 → label "r = 0".
- "Bottles of water, noisy" (positive, weaker): 10, 22, 14, 30, 18, 34, 24, 30 → label "r = 0.69".
  The y-axis label changes with each set.

**Body:**

Switch between the four data sets. When one measurement goes up as the other goes <b>down</b>, that is a <b>negative correlation</b>. When there is no pattern, there is <b>no correlation</b>.

A calculator can measure how close the points are to a straight line with the <b>correlation coefficient</b>, $r$. It runs from $−1$ (a perfect falling line) through $0$ (no straight-line pattern) to $1$ (a perfect rising line).

**Callout (tip):** The closer $r$ is to $1$ or $−1$, the stronger the correlation. Its sign tells you the direction, not the strength: $r = −0.98$ is stronger than $r = 0.69$.

**Changes:** `+ toggle between 4 data sets with r labels`

**Metrics:** mean = ? · r = 0.97 (ice creams) · line = ? · pred = ?

**Interaction:** `toggle`: Ice creams / Hot chai / Football goals / Water bottles; points animate to the new set and the r metric updates (0.97, −0.98, 0, 0.69).

### Step 5 · The balancing line · derive

**Title:** A line that balances the gaps

**Scene:** Back to the ice-cream points. A big `dot` at the mean point (25, 26), labelled "mean point". `panel`: "Mean temperature: $(18 + 20 + … + 32) ÷ 8 = 200 ÷ 8 = 25$" · "Mean sales: $(12 + 18 + … + 43) ÷ 8 = 208 ÷ 8 = 26$". A `line` pivots around the mean point (draggable slope). From each point a vertical `segment` (gap) runs to the line; gaps above the line in blue, below in orange. A running label: "Above: total ? · Below: total ?". At the final slope $m = 2$ the line is $y = 2x − 24$; gaps above: 2, 1, 2, 3 (total 8); gaps below: 3, 2, 3 (total 8); the point (18, 12) sits on the line.

**Body:**

Find the <b>mean point</b>: the mean temperature, 25, and the mean sales, 26. Now pivot a line around it and measure each point's vertical gap to the line.

Turn it any way you like: the gaps above always add up to the same as the gaps below. That is the balance idea from the mean, now in two directions. Any line through the mean point balances. The <b>line of best fit</b> is the turn that also makes the gaps as small as possible overall.

**Callout (insight):** Why does it always balance? The sales above the mean (26) balance the sales below it, and the temperatures balance around 25 too. A line through (25, 26) splits both balances evenly.

**Callout (tip):** The best-fit line does not need to pass through any data point. Here it goes through the mean point and close to all the points, which is what matters. Calculators find it by making the squared gaps as small as possible.

**Changes:** `+ mean point (25, 26)` · `+ line pivoting around it, with gap segments`

**Metrics:** mean = (25, 26) · r = 0.97 · line = $y = 2x − 24$ · pred = ?

**Interaction:** `drag`: the learner rotates the line around the mean point; the "above" and "below" totals stay equal at every angle, and the total gap length is smallest near $m = 2$.

### Step 6 · Predict · predict

**Title:** Use the line for 27 °C

**Scene:** The best-fit line $y = 2x − 24$ stays; gaps fade. A dashed vertical `segment` from x = 27 up to the line, then a dashed horizontal one across to the y-axis at 30. A `dot` at (27, 30) labelled "prediction". A red faded zone right of 32 °C labelled "no data here".

**Body:**

Go up from 27 °C to the line, then across to the sales axis. Or use the equation: $y = 2 × 27 − 24 = 54 − 24 = 30$.

She should bring about <b>30 ice creams</b>. Predicting inside the range of your data like this is called <b>interpolation</b>.

**Callout (warn):** Be careful predicting far outside your data, called <b>extrapolation</b>. At 45 °C the line says 66, but people may stay indoors in such heat. The line only knows about 18 °C to 32 °C.

**Changes:** `+ prediction lines and point at (27, 30)` · `+ "no data" zone beyond 32 °C`

**Metrics:** mean = (25, 26) · r = 0.97 · line = $y = 2x − 24$ · pred = 30

**Interaction:** `predict` first: "Using the line, about how many ice creams at 27 °C?" Choices: 30 (correct) · 27 · 54. Hints: 27 → "27 is the temperature. Go up to the line, then across." · 54 → "$2 × 27 = 54$, but the line also subtracts 24."

### Step 7 · Not a cause · insight

**Title:** Does eating ice cream cause sunburn?

**Scene:** A second scatter plot appears beside the first: x "Ice creams sold", y "Sunburn cases at the clinic", with 8 points rising together. Above both plots, a `text` node "Hot sunny weather" with two arrows (`ray`s) pointing down: one to "ice-cream sales", one to "sunburn cases". The direct arrow between "ice cream" and "sunburn" is drawn and crossed out.

**Body:**

On days when more ice cream is sold, the clinic also sees more sunburn. The two are strongly correlated. Does ice cream cause sunburn?

No. Hot, sunny weather causes <b>both</b>. A hidden third factor like this can make two things move together even though neither causes the other.

**Callout (warn):** <b>Correlation is not causation.</b> A scatter plot can show that two things move together. It cannot show that one makes the other happen. To show cause, you need an experiment that changes one thing and keeps everything else the same.

**Changes:** `+ second scatter plot (ice cream vs sunburn)` · `+ "hot sunny weather" causing both`

**Metrics:** mean = (25, 26) · r = 0.97 · line = $y = 2x − 24$ · pred = 30

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The ice-cream scatter plot with the mean point, the line $y = 2x − 24$ and the prediction at (27, 30). `text` tone `result`: "27 °C → about 30 ice creams".

**Body:**

- A <b>scatter plot</b> shows paired data as points.
- <b>Positive</b> correlation rises, <b>negative</b> falls, <b>none</b> has no pattern. $r$ runs from $−1$ to $1$.
- A line through the <b>mean point</b> balances the gaps above and below; the best-fit line also keeps them small.
- Predict inside your data (interpolation); be wary outside it (extrapolation).
- Correlation is not causation.

**Callout (next):** Next: a new kind of question. Not "what happened?" but "how likely is it to happen?" Probability.

**Changes:** `− sunburn plot and cause arrows`

**Metrics:** mean = (25, 26) · r = 0.97 · line = $y = 2x − 24$ · pred = 30

## Recap

- Scatter plot: one point per pair of measurements.
- Correlation: positive, negative or none; strong when points hug a straight line.
- The correlation coefficient $r$ is between $−1$ and $1$; its size gives strength, its sign gives direction.
- The line of best fit passes through the mean point and balances the gaps.
- Interpolate with care; extrapolate with great care.
- Correlation does not prove causation; look for a hidden third factor.

## Practice

1. On a scatter plot, the points go down from left to right. What type of correlation is this? — **Answer:** negative — _Why:_ as one measurement increases, the other tends to decrease.
2. Using the line $y = 2x − 24$, predict ice-cream sales at 29 °C. — **Answer:** 34 — _Why:_ $2 × 29 − 24 = 58 − 24 = 34$.
3. Find the mean point of (1, 3), (2, 5), (3, 4), (6, 8). — **Answer:** (3, 5) — _Why:_ $x$: $(1 + 2 + 3 + 6) ÷ 4 = 3$; $y$: $(3 + 5 + 4 + 8) ÷ 4 = 5$.
4. Which shows the stronger correlation: $r = 0.4$ or $r = −0.9$? — **Answer:** $r = −0.9$ — _Why:_ $−0.9$ is much closer to $−1$ than $0.4$ is to $1$; the sign only shows direction.
5. Towns with more libraries also have more crimes. Does building libraries cause crime? — **Answer:** no — _Why:_ bigger towns have more people, so they have both more libraries and more crimes; population is the hidden third factor.

## Visuals needed

- `axes` with `point`s that fly in from a `table`.
- `line`: draggable slope, pivoting about a fixed point (the mean point).
- `segment`: vertical gaps (residuals) from each point to the line, coloured by above/below, with running totals of each side.
- `dot`: mean point and prediction point.
- `toggle` across 4 data sets; points animate between positions; axis label and r label change.
- Shaded tilted ellipse band around points; faded "no data" region beyond the data range.
- `text` + `ray`: simple cause diagram with a crossed-out arrow.

## Next up

`probability-basics`: statistics describes what did happen; probability measures how likely something is to happen.
