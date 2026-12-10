---
id: histograms
module: 11-statistics-and-probability
title: Histograms and grouped data
summary: When groups have different widths, the honest picture uses area, not height.
level: advanced
minutes: 9
requires: [data-and-charts]
curricula:
  [
    CBSE 9 Statistics (histograms),
    ICSE 9–10,
    IGCSE 0580 Extended (unequal widths),
    GCSE Higher (frequency density),
    IB MYP 3–4,
    Common Core 6.SP.B.4
  ]
---

# Histograms and grouped data

## Why this matters

A cinema counts the ages of its 80 viewers, but someone writes them in groups of different sizes: 0–10, 10–20, 20–40 and 40–80 years. Draw it the usual way and the picture says the cinema is packed with older people. It isn't. The fix is one idea: in a histogram, <b>area</b> shows how many.

## Goals

1. Group numerical data into classes (ticks at step 2)
2. Draw a histogram with equal class widths (ticks at step 3)
3. See why height = frequency fails for unequal widths (ticks at step 4)
4. Use frequency density so that area = frequency (ticks at step 6)
5. Read frequencies back off a histogram (ticks at step 8)

## Misconceptions this lesson fixes

- **In a histogram, bar height always equals frequency** → with unequal widths, the 40–80 bar drawn 20 tall is 4 times the area of the 10–20 bar drawn 20 tall, though both hold 20 people (step 4).
- **A histogram is a bar chart** → histogram bars touch, sit on a number scale, and can have different widths (step 3).

## Metrics (HUD)

| key   | label             | meaning                                   |
| ----- | ----------------- | ----------------------------------------- |
| total | Total             | number of viewers (sum of frequencies)    |
| fd    | Frequency density | frequency ÷ class width (people per year) |
| area  | Bar area          | width × height of the selected bar        |

## Storyboard

### Step 1 · The cinema table · problem

**Title:** Where are the viewers crowded?

**Scene:** A `table` at centre-left: Age (years) · Frequency. Rows: "0 to 10" 10 · "10 to 20" 20 · "20 to 40" 30 · "40 to 80" 20 · "Total" 80. `text` q at right: "Which ages are most crowded? ?" tone `unknown`.

**Body:**

A cinema asked the ages of all 80 viewers at a film. The manager wrote the answers in four groups.

Notice something odd: the groups are not the same size. "10 to 20" covers 10 years. "40 to 80" covers 40 years. Which ages are really the most crowded?

**Changes:** `+ grouped frequency table with unequal groups`

**Metrics:** total = 80 · fd = ? · area = ?

### Step 2 · Classes · explore

**Title:** Grouping numbers into classes

**Scene:** A `numberLine` from 0 to 80 (ticks every 10) appears under the table. Each group becomes a bracket `interval` on it: closed dot at the left end, open dot at the right end. Above the "10 to 20" bracket: "$10 ≤ \text{age} < 20$". `text` small: "≤ means less than or equal to".

**Body:**

Age is <b>continuous data</b>: it can be any value on a scale, like 14 years and 3 months. With so many possible values, you put them into groups called <b>classes</b>.

The class "10 to 20" means from 10 up to, but not including, 20. In symbols, $10 ≤ \text{age} < 20$, where $≤$ means "less than or equal to". Someone exactly 20 goes in the next class, so nobody is counted twice.

**Callout (concept):** The <b>class width</b> is how wide a class is: for $20 ≤ \text{age} < 40$ it is $40 − 20 = 20$ years.

**Changes:** `+ number line 0–80 with each class as a bracket`

**Metrics:** total = 80 · fd = ? · area = ?

### Step 3 · Equal widths · explore

**Title:** A histogram with equal classes

**Scene:** The table is replaced by the manager's full tally, in 8 classes of 10 years: 0–10: 10, 10–20: 20, 20–30: 18, 30–40: 12, 40–50: 8, 50–60: 6, 60–70: 4, 70–80: 2. A `chart` (kind: histogram) grows on the 0–80 scale: 8 touching bars, each 10 wide, heights 10, 20, 18, 12, 8, 6, 4, 2 on a vertical axis "Frequency" 0 to 20.

**Body:**

Luckily the manager kept the full count, in classes all 10 years wide. Draw a bar for each class, touching its neighbours, on the age scale. This is a <b>histogram</b>.

All the bars are the same width, so the tallest bar has the most people. The 10–20 class is the most crowded, and the crowd thins out with age.

**Callout (tip):** Histogram bars <b>touch</b>, because the classes join up along a number scale with no gaps. A bar chart has gaps, because its categories are separate.

**Changes:** `~ table → 8 equal-width classes` · `+ histogram of 8 touching bars`

**Metrics:** total = 80 · fd = ? · area = ?

### Step 4 · The wrong picture · predict

**Title:** What goes wrong when widths differ?

**Scene:** The equal-width histogram fades to a faint ghost behind. A new `chart` (kind: histogram) for the manager's 4 groups with **height = frequency**: 0–10 height 10, 10–20 height 20, 20–40 height 30, 40–80 height 20. The 40–80 bar is a huge block. Each bar shows its area in a `grid` of shaded cells: 100, 200, 600, 800 square units. A red label: "40–80 looks 4 times as big as 10–20".

**Body:**

Now draw the manager's 4 groups the same way: height = frequency. The 40–80 bar is 20 tall and 40 wide. It looks like a huge crowd of older viewers.

Your eye judges a bar by its <b>area</b>, its whole size. The 40–80 bar has 4 times the area of the 10–20 bar, yet both hold exactly <b>20 people</b>.

**Callout (warn):** With unequal class widths, never draw bar height = frequency. Wide classes look far bigger than they really are.

**Changes:** `− equal-width histogram (ghosted)` · `+ wrong histogram, height = frequency, with areas 100, 200, 600, 800`

**Metrics:** total = 80 · fd = ? · area = 40–80 bar: 800

**Interaction:** `predict` first: "Both the 10–20 and the 40–80 groups have 20 people. If both bars are drawn 20 tall, how will they look?" Choices: "The 40–80 bar looks 4 times as big" (correct) · "They look the same" · "The 10–20 bar looks bigger". Hints: "look the same" → "Same height, but how wide is each bar?" · "10–20 looks bigger" → "The 40–80 bar covers 40 years, the 10–20 bar only 10."

### Step 5 · Area = frequency · derive

**Title:** Make the area tell the truth

**Scene:** The 40–80 bar's 800 cells dim. Its 20 people are drawn as 20 `counter`s. The bar is re-drawn so that its grid holds exactly 20 cells: 40 cells wide and 0.5 tall (each row of 40 half-cells = 20 cells). `panel`: "Area = width × height" · "We want: area = frequency" · "So: height = frequency ÷ width" · "40–80: $20 ÷ 40 = 0.5$".

**Body:**

Here is the fix. Make each bar's <b>area</b> equal to the number of people in it.

The area of a rectangle is width × height, the number of cells in its grid. For the 40–80 bar, you need width × height = 20 with a width of 40. So the height must be $20 ÷ 40 = 0.5$.

**Callout (concept):** Height $= \dfrac{\text{frequency}}{\text{class width}}$ is called the <b>frequency density</b>. Here it means "people per year of age".

**Changes:** `~ 40–80 bar height 20 → 0.5` · `+ panel deriving frequency density`

**Metrics:** total = 80 · fd = 40–80: 0.5 · area = 20

### Step 6 · All the bars · predict

**Title:** Find each frequency density

**Scene:** A `table` with columns Class · Frequency · Width · Frequency density. Rows fill one by one: 0–10 · 10 · 10 · 1 | 10–20 · 20 · 10 · 2 | 20–40 · 30 · 20 · 1.5 | 40–80 · 20 · 40 · 0.5. The histogram's vertical axis is relabelled "Frequency density (people per year)" from 0 to 2, and the bars resize to heights 1, 2, 1.5, 0.5. Each bar shows its area: 10, 20, 30, 20.

**Body:**

Do the same for every class: frequency ÷ width. Now every bar's area equals its frequency, and the areas add up to all 80 viewers: $10 + 20 + 30 + 20 = 80$.

The tallest bar is now 10–20, with 2 people per year. That is the most <b>crowded</b> age range. The picture tells the truth.

**Changes:** `+ frequency density table` · `~ bars resized to heights 1, 2, 1.5, 0.5` · `~ vertical axis → frequency density`

**Metrics:** total = 80 · fd = 1, 2, 1.5, 0.5 · area = 10, 20, 30, 20

**Interaction:** `predict` on the 20–40 row before it fills: "What is the frequency density for 20–40?" Choices: 1.5 (correct) · 30 · 15. Hints: 30 → "That is the frequency. Divide by the width." · 15 → "The width is $40 − 20 = 20$, not 2."

### Step 7 · Same shape · insight

**Title:** The honest picture matches the detailed one

**Scene:** The ghost of the 8-class equal-width histogram from step 3 returns, re-drawn in frequency density (heights 1, 2, 1.8, 1.2, 0.8, 0.6, 0.4, 0.2), behind the 4-class density histogram. The 20–40 bar (height 1.5) sits between the ghosts 1.8 and 1.2; the 40–80 bar (0.5) sits across ghosts 0.8, 0.6, 0.4, 0.2.

**Body:**

Lay the detailed histogram behind the new one, also drawn with frequency density. The wide bars sit at the <b>average height</b> of the narrow bars they replace.

For example, 1.8 and 1.2 average to 1.5. The same shape comes through: crowded in the teens, thinning out with age.

**Changes:** `+ ghost of 8-class histogram in frequency density`

**Metrics:** total = 80 · fd = 1, 2, 1.5, 0.5 · area = 10, 20, 30, 20

### Step 8 · Reading back · technique

**Title:** How many viewers were aged 30 to 50?

**Scene:** Ghost fades. On the 4-class density histogram, a shaded `interval` region from 30 to 50: it covers the right half of the 20–40 bar (10 wide × 1.5 tall) and the first quarter of the 40–80 bar (10 wide × 0.5 tall). `panel`: "Frequency = density × width" · "30 to 40: $1.5 × 10 = 15$" · "40 to 50: $0.5 × 10 = 5$" · "Estimate: $15 + 5 = 20$".

**Body:**

To read a histogram, turn the area back into people: frequency = frequency density × width.

The 30–40 part has area $1.5 × 10 = 15$. The 40–50 part has area $0.5 × 10 = 5$. About <b>20 viewers</b> were aged 30 to 50.

**Callout (tip):** This is an <b>estimate</b>: it assumes people are spread evenly inside each class. Here the full count also gives $12 + 8 = 20$, but it will not always match exactly.

**Changes:** `+ shaded region 30 to 50 with area working`

**Metrics:** total = 80 · fd = 1.5 and 0.5 · area = 15 + 5 = 20

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The final frequency density histogram (bars 1, 2, 1.5, 0.5 over 0–10, 10–20, 20–40, 40–80) with bar areas labelled 10, 20, 30, 20. `text` tone `result`: "Area = frequency".

**Body:**

- Continuous data is grouped into <b>classes</b>, like $10 ≤ \text{age} < 20$.
- A <b>histogram</b> has touching bars on a number scale.
- In a histogram, <b>area</b> shows frequency.
- <b>Frequency density</b> = frequency ÷ class width. Use it as the bar height.
- Frequency = frequency density × width.

**Callout (next):** Later, histograms of huge data sets smooth out into a bell-shaped curve, and area still means "how many".

**Changes:** `− panel and shading` · `+ area labels`

**Metrics:** total = 80 · fd = 1, 2, 1.5, 0.5 · area = 10, 20, 30, 20

## Recap

- Group continuous data into classes that do not overlap; class width = upper end − lower end.
- Histogram bars touch; area is proportional to frequency.
- With equal widths, height can show frequency; with unequal widths, height must be frequency density.
- Frequency density = frequency ÷ class width; frequency = frequency density × class width.
- The tallest bar in a frequency density histogram is the most crowded class.

## Practice

1. The class $10 ≤ h < 15$ has frequency 30. What is its frequency density? — **Answer:** 6 — _Why:_ width $15 − 10 = 5$, and $30 ÷ 5 = 6$.
2. A histogram bar is 20 wide with frequency density 4. What is its frequency? — **Answer:** 80 — _Why:_ $4 × 20 = 80$.
3. All classes in a table are 5 cm wide. Is it fine to draw bar height = frequency? — **Answer:** yes — _Why:_ every width is the same, so area is height × 5 for every bar, and taller still means more.
4. Classes 0–5: 10, 5–10: 15, 10–20: 20, 20–40: 8. Which class is the most crowded? — **Answer:** 5–10 — _Why:_ frequency densities are $10 ÷ 5 = 2$, $15 ÷ 5 = 3$, $20 ÷ 10 = 2$, $8 ÷ 20 = 0.4$; 3 is the largest.
5. Using the table in question 4, estimate how many values lie between 15 and 25. — **Answer:** 12 — _Why:_ 15 to 20 is $2 × 5 = 10$, and 20 to 25 is $0.4 × 5 = 2$; $10 + 2 = 12$.

## Visuals needed

- `chart` (kind: histogram): touching bars on a numeric x-scale with **variable bar widths**; y-axis switchable between "Frequency" and "Frequency density"; per-bar area label; optional ghost layer of a second histogram behind.
- `grid`: unit cells filling a bar to show its area (cells can dim).
- `numberLine` with `interval` brackets (closed left end, open right end) for classes.
- `table`: grouped frequency table with a frequency density column that fills row by row.
- `interval`: shaded vertical strip over part of the histogram for reading back.
- `panel`: frequency density derivation and read-back working.

## Next up

`normal-distribution`: a histogram of many results smooths into the bell curve, where area still means "how many" (it also needs `standard-deviation` and `binomial-distribution`).
