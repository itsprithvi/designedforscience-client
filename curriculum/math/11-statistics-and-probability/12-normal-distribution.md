---
id: normal-distribution
module: 11-statistics-and-probability
title: The Galton board and the bell curve
summary: Drop a thousand balls through a board of pegs and watch the most famous shape in statistics build itself.
level: advanced
minutes: 10
requires: [binomial-distribution, standard-deviation, histograms]
curricula:
  [
    ISC 12,
    IB DP AA/AI SL (normal distribution),
    A-level Maths (Statistics),
    AP Statistics,
    GCSE Statistics,
    Common Core HSS-ID.A.4
  ]
---

# The Galton board and the bell curve

## Why this matters

Heights of people, weights of rotis from a machine, errors in measurements: when you draw a histogram of them, the same hump-shaped curve keeps appearing. Why? A board full of pegs, where each ball bounces left or right at random, shows where that shape comes from.

## Goals

1. Model a ball's path as a series of left/right bounces (ticks at step 2)
2. Count paths to explain why the middle bins fill most (ticks at step 4)
3. See the bars become a smooth bell curve as rows increase (ticks at step 5)
4. Describe a normal distribution by its mean and standard deviation (ticks at step 6)
5. Use the 68–95–99.7 rule, with probability as area (ticks at step 8)

## Misconceptions this lesson fixes

- **Every bin is equally likely, since each bounce is 50–50** → each single path is equally likely, but the middle bin can be reached by many more paths (6 of 16 on a 4-row board, versus 1 for each edge) (step 4).
- **The height of the curve is the probability** → probability is the area under the curve between two values; the chance of a roti being exactly 50.000… g is 0 (step 8).
- **All data is normally distributed** → some data, like incomes, are lopsided (step 7).

## Metrics (HUD)

| key   | label | meaning                                   |
| ----- | ----- | ----------------------------------------- |
| rows  | Rows  | number of rows of pegs (bounces)          |
| mean  | Mean  | centre of the distribution                |
| sd    | SD    | standard deviation (spread)               |
| share | Share | percentage of values in the shaded region |

## Storyboard

### Step 1 · The board · problem

**Title:** Where will 1000 balls land?

**Scene:** A `galton` board: a funnel at the top, 10 rows of pegs arranged in a triangle, and 11 bins (numbered 0 to 10) at the bottom. A counter "balls: 0 / 1000". Above the bins, a faint `text` "?" over each bin. `text` q: "Which bins fill up? What shape?" tone `unknown`.

**Body:**

Balls drop into the top of this board. At every peg, a ball bounces either left or right, then falls to the next row. After 10 rows, it lands in one of 11 bins.

If you drop 1000 balls, how will they pile up in the bins? Evenly? Or in some shape?

**Changes:** `+ Galton board with 10 rows of pegs and 11 bins`

**Metrics:** rows = 10 · mean = ? · sd = ? · share = ?

### Step 2 · One ball · explore

**Title:** One ball, ten coin flips

**Scene:** A single ball falls, highlighted path drawn as it goes. At each peg a small label "L" or "R" appears: R, L, R, R, L, L, R, L, R, R. The ball lands in bin 6. A `text` tally: "rights: 6 → bin 6".

**Body:**

At each peg, the ball is equally likely to go left or right, like flipping a fair coin. Each bounce does not depend on the one before.

The bin a ball ends in is the <b>number of times it bounced right</b>. This ball went right 6 times out of 10, so it landed in bin 6. That is a binomial count, with $n = 10$ and $p = \frac{1}{2}$.

**Changes:** `+ one ball with its L/R path, landing in bin 6`

**Metrics:** rows = 10 · mean = ? · sd = ? · share = ?

### Step 3 · Guess the pile · predict

**Title:** Which bins get the most balls?

**Scene:** The single ball fades. Three small sketch thumbnails beside the board: "flat (all bins equal)", "hump in the middle", "piles at both edges".

**Body:**

Before any balls drop: which picture will the 1000 balls make?

Think about bin 0. To land there, a ball must go left at <b>every single</b> peg.

**Changes:** `+ three shape thumbnails to choose from`

**Metrics:** rows = 10 · mean = ? · sd = ? · share = ?

**Interaction:** `predict`: "Which shape will the balls make?" Choices: "A hump in the middle" (correct) · "Flat: all bins equal" · "Piles at both edges". Hints: "Flat" → "Each bounce is 50–50, but are there as many ways to reach bin 0 as bin 5?" · "Both edges" → "Reaching an edge needs every bounce to go the same way. How likely is that?"

### Step 4 · Count the paths · derive

**Title:** The middle has the most routes

**Scene:** The board is temporarily cut down to 4 rows (5 bins, 0 to 4). Every route is drawn faintly; the number of routes reaching each peg is written on it (1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1). Bins labelled "1 route", "4 routes", "6 routes", "4 routes", "1 route". `panel`: "Total routes: $2^4 = 16$, each equally likely" · "P(bin 2) $= \frac{6}{16} = \frac{3}{8}$" · "Routes to bin k $= \binom{4}{k}$".

**Body:**

Shrink the board to 4 rows. Every complete route, such as RLRL, has the same chance, $\left(\frac{1}{2}\right)^4 = \frac{1}{16}$. So count routes.

Only 1 route reaches bin 0 (all left). But <b>6</b> routes reach the middle bin, because there are $\binom{4}{2} = 6$ ways to choose which 2 of the 4 bounces go right. Middle bins win because there are <b>more ways</b> to get there.

**Callout (insight):** The number on each peg is the sum of the two numbers above it, because a ball can arrive from the upper left or upper right.

**Changes:** `~ board reduced to 4 rows` · `+ route counts on pegs and bins` · `+ panel`

**Metrics:** rows = 4 · mean = 2 · sd = 1 · share = ?

### Step 5 · More rows · explore

**Title:** Add rows and drop 1000 balls

**Scene:** A `slider` "rows" with stops 4, 10, 30. At 10 rows, balls stream down and pile up as a `chart` (kind: histogram) in the bins: expected counts for 1000 balls, bins 0 to 10: 1, 10, 44, 117, 205, 246, 205, 117, 44, 10, 1. At 30 rows, the bins are narrower and many more; the outline is smooth. A smooth `plot` curve fades in over the outline.

**Body:**

Go back to 10 rows and drop 1000 balls. The piles grow into a hump, a <b>histogram</b> with touching bars: about 246 balls in the middle bin, about 1 in each edge bin.

Add more rows and the bins get narrower. The jagged top of the piles smooths out into a curve that is shaped like a bell.

**Changes:** `+ slider for rows (4, 10, 30)` · `+ balls piling into a histogram` · `+ smooth curve over the outline`

**Metrics:** rows = 10 · mean = 5 · sd = 1.58 · share = ?

**Interaction:** `slider` (4 / 10 / 30 rows): board redraws, balls drop, histogram and curve update; mean = rows ÷ 2.

### Step 6 · The bell curve · explore

**Title:** The normal distribution

**Scene:** The board fades; only the smooth curve on `axes` remains. A vertical line at the centre labelled "mean = median = mode". Two `slider`s: "mean" moves the whole curve left and right; "SD" makes it wider and flatter or narrower and taller. Shaded area under the curve labelled "total area = 1".

**Body:**

This smooth bell shape is called the <b>normal distribution</b>. It is symmetrical: the left half is a mirror of the right. So the mean, median and mode are all in the centre.

Two numbers describe it completely: the <b>mean</b> (where the centre is) and the <b>standard deviation</b> (how wide it spreads). A bigger SD gives a wider, flatter bell. The total area under it is always 1, the whole of the probability.

**Changes:** `− board` · `+ bell curve with mean and SD sliders`

**Metrics:** rows = — · mean = 0 · sd = 1 · share = 100%

**Interaction:** `slider` on mean and SD: the curve moves and stretches; the area label stays 1.

### Step 7 · Real data · insight

**Title:** Roti weights from a machine

**Scene:** A `chart` (kind: histogram) of 1000 roti weights in grams, classes 1 g wide from 43 to 57, bell-shaped, peaking at 50. The normal curve with mean 50 g, SD 2 g is drawn over it. A small inset: a lopsided histogram "monthly incomes", long tail to the right, with a crossed-out bell over it.

**Body:**

A machine makes rotis that aim for 50 g. Small random effects push each roti a little heavier or lighter, like the bounces on the board. Their weights form a bell: mean <b>50 g</b>, standard deviation <b>2 g</b>.

Many measurements made of lots of small random pushes come out close to normal.

**Callout (warn):** Not everything is normal. Incomes, for example, have a long tail of very high values on one side, so a bell curve does not fit them.

**Changes:** `+ roti-weight histogram with a normal curve, mean 50 g, SD 2 g` · `+ inset of a lopsided income histogram`

**Metrics:** rows = — · mean = 50 g · sd = 2 g · share = ?

### Step 8 · 68–95–99.7 · explore

**Title:** How much lies within 1, 2 and 3 SDs?

**Scene:** Roti curve only (inset gone). A `toggle` shades the area under the curve: "1 SD": 48 to 52 g, label "≈ 68%"; "2 SD": 46 to 54 g, "≈ 95%"; "3 SD": 44 to 56 g, "≈ 99.7%". A thin vertical line at exactly 50 g, label "area of a line = 0".

**Body:**

For a normal curve, the <b>area</b> under the curve between two weights is the chance a roti falls between them. Measure it, and you always get the same shares:

about <b>68%</b> lie within 1 SD of the mean (48 g to 52 g), about <b>95%</b> within 2 SDs (46 g to 54 g), and about <b>99.7%</b> within 3 SDs (44 g to 56 g). This is the <b>68–95–99.7 rule</b>.

**Callout (warn):** Probability is <b>area</b>, not height. The chance of a roti weighing exactly 50.000… g is 0, because a single line has no width. Always ask about a range: "between 48 g and 52 g".

**Callout (tip):** These percentages are measured from the shape of the normal curve, and they hold for every normal curve, whatever its mean and SD.

**Changes:** `− income inset` · `+ shaded areas within 1, 2, 3 SD with percentages`

**Metrics:** rows = — · mean = 50 g · sd = 2 g · share = 68% / 95% / 99.7%

**Interaction:** `toggle`: 1 SD / 2 SD / 3 SD; the shaded region and share metric change.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Small Galton board on the left with its 10-row histogram; on the right the roti bell curve with bands at 48–52, 46–54, 44–56 g. `text` tone `result`: "68 – 95 – 99.7".

**Body:**

- A Galton board ball's bin = number of right bounces: a binomial count.
- Middle bins fill most because <b>more routes</b> lead there.
- With many rows, the histogram smooths into the bell-shaped <b>normal distribution</b>.
- A normal curve is set by its mean (centre) and SD (spread); mean = median = mode.
- Probability is area: about 68%, 95% and 99.7% lie within 1, 2 and 3 SDs.

**Callout (next):** You have finished Statistics & Probability. You can now describe data, measure chance, and see where the bell curve comes from.

**Changes:** `− toggle` · `+ Galton board beside the curve`

**Metrics:** rows = 10 · mean = 50 g · sd = 2 g · share = 68% / 95% / 99.7%

## Recap

- Each ball's path is a series of 50–50 bounces; its bin counts the rights (binomial, $p = \frac{1}{2}$).
- Routes to bin $k$ on an $n$-row board: $\binom{n}{k}$; the middle has the most.
- Many rows → a smooth, symmetric bell: the normal distribution.
- A normal distribution is fixed by its mean and standard deviation.
- Probability = area under the curve; within 1, 2, 3 SDs: about 68%, 95%, 99.7%.

## Practice

1. Roti weights are normal with mean 50 g and SD 2 g. About what percentage weigh between 48 g and 52 g? — **Answer:** about 68% — _Why:_ 48 to 52 is 1 SD either side of the mean.
2. Same rotis: about what percentage weigh more than 52 g? — **Answer:** about 16% — _Why:_ 32% lie outside 48–52, split equally between the two sides: $32 ÷ 2 = 16$.
3. Heights of a group are normal with mean 160 cm and SD 5 cm. About what percentage are between 150 cm and 170 cm? — **Answer:** about 95% — _Why:_ 150 and 170 are $2 × 5 = 10$ cm from the mean, which is 2 SDs.
4. On a 4-row Galton board, what is the probability that a ball lands in the middle bin? — **Answer:** $\frac{3}{8}$ — _Why:_ 6 of the 16 equally likely routes lead there; $\frac{6}{16} = \frac{3}{8}$.
5. A machine makes 1000 rotis with mean 50 g and SD 2 g. About how many weigh less than 46 g? — **Answer:** about 25 — _Why:_ 95% lie in 46–54 g, so 5% lie outside, half of it below 46 g: 2.5% of 1000 = 25.

## Visuals needed

- `galton` (**new**): a Galton board with funnel, `rows` rows of pegs in a triangle and `rows + 1` bins; animates single balls (with an optional highlighted L/R path) or a stream of many balls piling into bins; optional route-count labels on pegs; props `rows`, `balls`, `seed`, `showRoutes`.
- `chart` (kind: histogram): bin piles that build up live; can morph to finer bins.
- `plot`: smooth normal curve on `axes` with mean and SD sliders, area shading between two x-values with a percentage label, a zero-width line marker.
- `panel`: route counting and $\binom{n}{k}$.
- `toggle` for 1/2/3 SD bands.
- Small inset histogram (skewed data) with a crossed-out curve.

## Next up

`integrals-and-riemann-sums`: this is the last lesson of Module 11; if you have not yet done calculus, "probability is area under a curve" leads straight into finding areas under curves with thin rectangles, like the bins of the Galton board.
