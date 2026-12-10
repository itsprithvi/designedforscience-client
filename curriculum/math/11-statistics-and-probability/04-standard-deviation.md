---
id: standard-deviation
module: 11-statistics-and-probability
title: Standard deviation
summary: Build the standard deviation out of real squares, and see it as the side of the "average square".
level: advanced
minutes: 10
requires: [spread-and-box-plots, squares-cubes-and-roots]
curricula:
  [
    CBSE 11 Statistics,
    ICSE/ISC 11,
    IGCSE Additional Maths,
    GCSE Statistics,
    IB MYP 5,
    IB DP AA/AI SL,
    A-level Maths,
    Common Core HSS-ID.A.2
  ]
---

# Standard deviation

## Why this matters

Two trays of seedlings have the same mean height. In one tray, every seedling is almost the same. In the other, some are tiny and some are tall. Scientists, factories and coaches all need one number that says how consistent something is, using every single value. That number is the standard deviation.

## Goals

1. Measure each value's distance from the mean (ticks at step 2)
2. Square the distances and find the average square, the variance (ticks at step 4)
3. Take the square root to get the standard deviation (ticks at step 5)
4. Know that standard deviation measures spread, not size (ticks at step 7)
5. Know the difference between population and sample standard deviation (ticks at step 8)

## Misconceptions this lesson fixes

- **A bigger standard deviation means bigger values** → adding 10 cm to every seedling moves the mean from 5 to 15 but the standard deviation stays 2 (step 7).
- **Standard deviation is the average distance from the mean** → the average distance here is 1.5 cm, but the standard deviation is 2 cm, because far values count extra once squared (step 5).

## Metrics (HUD)

| key      | label    | meaning                                |
| -------- | -------- | -------------------------------------- |
| mean     | Mean     | mean height (cm)                       |
| variance | Variance | average of the squared distances (cm²) |
| sd       | SD       | standard deviation, √variance (cm)     |

## Storyboard

### Step 1 · Two trays · problem

**Title:** Which tray grew more evenly?

**Scene:** Two `chart`s (kind: dotPlot) on a shared scale 0 to 10 cm. Tray A (top, green): dots at 2, 4, 4, 4, 5, 5, 7, 9. Tray B (bottom, teal): dots at 4, 5, 5, 5, 5, 5, 5, 6. A vertical dashed `line` at 5 through both, labelled "mean 5 cm". `text` q: "How spread out? ?" tone `unknown`.

**Body:**

Each tray has 8 seedlings. Their heights, in centimetres, are shown as dots. Both trays have a mean height of 5 cm.

Tray B looks more even. But <b>how much</b> more? You want one number that measures spread and uses every seedling, not only the middle half.

**Changes:** `+ two dot plots with mean line at 5`

**Metrics:** mean = 5 · variance = ? · sd = ?

### Step 2 · Distances · explore

**Title:** How far is each seedling from the mean?

**Scene:** Tray B fades to faint. In Tray A, each dot spreads out into its own row (a vertical stack of 8 rows, one dot per row, on the same 0–10 scale) so no two overlap. A `segment` joins each dot to the mean line, labelled with its length: 2 → 3, 4 → 1, 4 → 1, 4 → 1, 5 → 0, 5 → 0, 7 → 2, 9 → 4.

**Body:**

Spread is about how far values are from the centre. So measure each seedling's <b>distance from the mean</b>.

The seedling at 2 cm is 3 cm from the mean. The one at 9 cm is 4 cm away. Distances are always 0 or more, whichever side of the mean the value is on.

**Changes:** `~ Tray A dots spread into 8 rows` · `+ distance segments 3, 1, 1, 1, 0, 0, 2, 4` · `~ Tray B faded`

**Metrics:** mean = 5 · variance = ? · sd = ?

### Step 3 · Square them · derive

**Title:** Turn each distance into a square

**Scene:** On each distance segment a `polygon` square grows, with side equal to the distance (drawn on a unit `grid`): areas 9, 1, 1, 1, 0, 0, 4, 16. Labels: "$3^2 = 9$", "$1^2 = 1$" (×3), "$0$" (×2), "$2^2 = 4$", "$4^2 = 16$". The 16-square is by far the largest.

**Body:**

Now build a square on each distance. A distance of 3 cm gives a square of area $3^2 = 9$. A distance of 4 cm gives $4^2 = 16$.

Notice what squaring does: the far-away seedling at 9 cm makes a square of 16, while the close ones make squares of 1. Squaring makes <b>far values count extra</b>.

**Callout (insight):** Why squares and not plain distances? Both are real measures of spread. Squares became the standard because far-away values then matter more, and because squares have neat properties that a lot of later maths relies on.

**Changes:** `+ a square on each distance: areas 9, 1, 1, 1, 0, 0, 4, 16`

**Metrics:** mean = 5 · variance = ? · sd = ?

### Step 4 · Average square · derive

**Title:** Level the squares: the variance

**Scene:** The 8 squares slide off the dot plot and their unit cells pour into one tray-shaped `grid` area of 32 cells (labelled "total 32"). The 32 cells then split into 8 equal piles of 4, each pile rearranging into a 2 × 2 square. `panel`: "Total area: $9 + 1 + 1 + 1 + 0 + 0 + 4 + 16 = 32$" · "Shared between 8 seedlings: $32 ÷ 8 = 4$" · "Variance = 4 cm²".

**Body:**

Add up the areas of all the squares: $9 + 1 + 1 + 1 + 0 + 0 + 4 + 16 = 32$. Now share that area equally between the 8 seedlings, exactly as you found a mean by levelling: $32 ÷ 8 = 4$.

This "average square" is called the <b>variance</b>. Tray A has a variance of 4. Its units are square centimetres, because it is an area.

**Changes:** `~ squares merge into 32 cells, then split into 8 squares of area 4` · `+ panel`

**Metrics:** mean = 5 · variance = 4 cm² · sd = ?

### Step 5 · Square root · derive

**Title:** The side of the average square

**Scene:** One 2 × 2 square is highlighted; its side gets a bracket labelled "2 cm". The square slides back onto the dot plot and its side lays along the scale from 5 to 7, and a copy from 3 to 5: shaded band 3 to 7 labelled "1 SD either side". `panel` adds: "SD = $\sqrt{4} = 2$ cm" · "$\sigma = \sqrt{\dfrac{\text{sum of (distance from mean)}^2}{n}}$".

**Body:**

The variance is in cm², but heights are in cm. To get back to centimetres, take the side of the average square: $\sqrt{4} = 2$. This is the <b>standard deviation</b>, or <b>SD</b>.

Tray A's standard deviation is <b>2 cm</b>. Roughly speaking, it is a typical distance from the mean, with far-away seedlings counting extra.

**Callout (concept):** Recipe: find the mean; find each distance from it; square each distance; find the mean of the squares (variance); take the square root (standard deviation). The symbol is $\sigma$, the Greek letter "sigma".

**Callout (warn):** The SD is not the plain average distance. The average distance here is $(3 + 1 + 1 + 1 + 0 + 0 + 2 + 4) ÷ 8 = 1.5$ cm. The SD is larger, 2 cm, because squaring made the far seedlings count extra.

**Changes:** `+ side of average square marked 2 cm; band from 3 to 7 shaded`

**Metrics:** mean = 5 · variance = 4 cm² · sd = 2 cm

### Step 6 · Tray B · predict

**Title:** What is Tray B's standard deviation?

**Scene:** Tray A shrinks to the top. Tray B's dots (4, 5, 5, 5, 5, 5, 5, 6) spread into rows; distance segments appear: 1, 0, 0, 0, 0, 0, 0, 1; squares of area 1 and 1. `panel` (after reveal): "Total area: $1 + 1 = 2$" · "Variance: $2 ÷ 8 = 0.25$" · "SD: $\sqrt{0.25} = 0.5$ cm".

**Body:**

Tray B's seedlings are 4, 5, 5, 5, 5, 5, 5 and 6 cm. Only two are away from the mean, each by 1 cm.

Follow the same recipe. Two squares of area 1 give a total of 2. Shared between 8: $2 ÷ 8 = 0.25$. The side of that square is $\sqrt{0.25} = 0.5$ cm, because $0.5 × 0.5 = 0.25$.

**Changes:** `+ Tray B distances and squares` · `~ Tray A moved to the top`

**Metrics:** mean = 5 · variance = A 4, B 0.25 · sd = A 2, B 0.5

**Interaction:** `predict`: "Is Tray B's SD bigger or smaller than Tray A's 2 cm?" Choices: "Much smaller" (correct) · "The same, because the means are equal" · "Bigger". Hints: "The same" → "Equal means say nothing about spread. Look how close the dots are." · "Bigger" → "Tray B's distances are tiny, so its squares are tiny." Reveal: the panel lines appear and the SD metric fills with 0.5 cm.

### Step 7 · Shift everything · insight

**Title:** Does taller mean more spread out?

**Scene:** Back to Tray A only, on a scale 0 to 25 cm. A `slider` "add to every seedling" from 0 to 10 cm. As it moves, all 8 dots, the mean line, the distance segments and the squares slide right together. At +10: dots at 12, 14, 14, 14, 15, 15, 17, 19; mean line at 15; squares unchanged.

**Body:**

A month later, every seedling in Tray A has grown exactly 10 cm. Will the standard deviation grow too?

Slide and watch. The mean moves from 5 to 15. But every seedling moved by the same amount, so every <b>distance from the mean</b> is unchanged. The squares are the same, so the SD stays <b>2 cm</b>.

**Callout (warn):** Standard deviation measures <b>spread</b>, not size. Tall plants can have a small SD; short plants can have a big one.

**Changes:** `+ slider adding the same amount to every seedling` · `− Tray B`

**Metrics:** mean = 15 · variance = 4 cm² · sd = 2 cm

**Interaction:** `slider` (0 to 10 cm): the mean metric updates to 5 + slider; variance and SD stay fixed.

### Step 8 · Population or sample · technique

**Title:** Dividing by 8, or by 7?

**Scene:** Slider resets to 0. `panel` with two columns. Left, "Population SD ($\sigma$)": "$32 ÷ 8 = 4$, $\sqrt{4} = 2$". Right, "Sample SD ($s$)": "$32 ÷ 7 ≈ 4.57$, $\sqrt{4.57} ≈ 2.14$". A `toggle` above switches the highlight between the columns.

**Body:**

So far the 8 seedlings were the <b>whole group</b> you care about. That whole group is called the <b>population</b>, and you divide by 8. This gives the <b>population standard deviation</b>, $\sigma$.

Sometimes your values are only a <b>sample</b>: a few seedlings picked to stand for a whole field. Then statisticians divide by one less, 7, which gives the <b>sample standard deviation</b>, $s ≈ 2.14$ cm. Dividing by a slightly smaller number corrects for a small sample usually looking a little less spread out than the whole field.

**Callout (tip):** Calculators often have two buttons: $\sigma_n$ or $\sigma_x$ (divide by $n$) and $s_x$ or $\sigma_{n−1}$ (divide by $n − 1$). Check which one a question asks for. In this course, "SD" means population SD unless it says "sample".

**Changes:** `+ panel comparing population (÷ 8) and sample (÷ 7) SD`

**Metrics:** mean = 5 · variance = 4 cm² · sd = 2 cm (sample: 2.14 cm)

**Interaction:** `toggle`: "Population (÷ n)" / "Sample (÷ (n − 1))"; the SD metric switches between 2 and 2.14.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Tray A's dot plot with its eight squares, the levelled 2 × 2 average square, and the band from 3 to 7 cm. `text` tone `result`: "A: SD 2 cm · B: SD 0.5 cm".

**Body:**

- Find each value's <b>distance from the mean</b>.
- <b>Square</b> each distance, then find the mean of the squares: the <b>variance</b>.
- Take the <b>square root</b>: the standard deviation, back in the original units.
- SD measures spread, not size. Adding the same amount to every value does not change it.
- Population SD divides by $n$; sample SD divides by $n − 1$.

**Callout (next):** Later, the standard deviation measures the width of the famous bell curve.

**Changes:** `− panel and slider` · `+ summary`

**Metrics:** mean = 5 · variance = 4 cm² · sd = 2 cm

## Recap

- Standard deviation = side of the average square of distances from the mean.
- $\sigma = \sqrt{\dfrac{\text{sum of (distance from mean)}^2}{n}}$; the part under the root is the variance.
- Squaring makes values far from the mean count extra.
- Shifting every value by the same amount does not change the SD.
- Divide by $n$ for a whole population ($\sigma$), by $n − 1$ for a sample ($s$).

## Practice

1. What is the standard deviation of 3, 3, 3, 3? — **Answer:** 0 — _Why:_ every value equals the mean 3, so every distance is 0.
2. Find the population SD of 3, 7, 3, 7. — **Answer:** 2 — _Why:_ mean 5; every distance is 2; squares 4, 4, 4, 4; variance $16 ÷ 4 = 4$; $\sqrt{4} = 2$.
3. A data set has a variance of 9 cm². What is its standard deviation? — **Answer:** 3 cm — _Why:_ $\sqrt{9} = 3$.
4. A set of values has SD 2. Every value is doubled. What is the new SD? — **Answer:** 4 — _Why:_ every distance from the mean doubles, so the side of the average square doubles too.
5. A bus was late by 6, 8, 10, 12 and 14 minutes on five days. Find the population SD, to 2 decimal places. — **Answer:** 2.83 minutes — _Why:_ mean 10; squares $16 + 4 + 0 + 4 + 16 = 40$; variance $40 ÷ 5 = 8$; $\sqrt{8} ≈ 2.83$.

## Visuals needed

- `chart` (kind: dotPlot): with an option to "unstack" dots into one row per value so each gets its own distance segment.
- `segment`: distance from each dot to the mean line, labelled.
- `polygon` (square) on a unit `grid`: a square of side = distance grows on each segment; squares can dissolve into unit cells, pour into one pile, and re-form into $n$ equal squares (levelling animation).
- `panel`: recipe lines and the population vs sample comparison.
- `interval`: band of one SD either side of the mean.
- Slider that adds a constant to all values (everything translates together).

## Next up

`normal-distribution`: the bell curve, where the mean sets the centre and the standard deviation sets how wide the bell is (it also needs `histograms` and `binomial-distribution`).
