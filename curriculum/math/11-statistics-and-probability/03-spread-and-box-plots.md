---
id: spread-and-box-plots
module: 11-statistics-and-probability
title: Range, quartiles, IQR and box plots
summary: Two classes have the same median walk to school, yet one is far more predictable. Measure the difference.
level: advanced
minutes: 9
requires: [mean-median-mode]
curricula:
  [
    CBSE 10 Statistics (median),
    ICSE 10,
    IGCSE 0580 Extended (quartiles,
    IQR),
    GCSE Higher (box plots),
    IB MYP 3–4,
    Common Core 6.SP.B.4,
    6.SP.B.5c,
    HSS-ID.A.1
  ]
---

# Range, quartiles, IQR and box plots

## Why this matters

Two classes both have a median walk to school of 10 minutes. In one class, everyone arrives within a couple of minutes of each other. In the other, some arrive after 4 minutes and one after 25. An average alone cannot tell them apart. You need a number for <b>spread</b>.

## Goals

1. Find the range and see its weakness (ticks at step 3)
2. Find the quartiles by splitting sorted data into halves (ticks at step 4)
3. Find the interquartile range and see why it resists extreme values (ticks at step 5)
4. Draw a box plot from five numbers (ticks at step 6)
5. Read a box plot correctly and compare two groups (ticks at step 8)

## Misconceptions this lesson fixes

- **A longer part of a box plot holds more data** → each of the four parts holds the same number of values; a long part means those values are spread out, not that there are more of them (step 7).
- **The range is a good measure of spread** → one extreme value changes the range from 21 to 41 while the IQR stays at 7 (step 5).

## Metrics (HUD)

| key    | label  | meaning                                |
| ------ | ------ | -------------------------------------- |
| median | Median | middle value                           |
| range  | Range  | largest − smallest                     |
| q1q3   | Q1, Q3 | lower and upper quartiles              |
| iqr    | IQR    | Q3 − Q1, the spread of the middle half |

**Quartile method used in this lesson (and in this course):** sort the data and find the median. The lower half is every value below the median's position, the upper half every value above it. If the number of values is odd, the median itself is left out of both halves. Q1 is the median of the lower half, Q3 the median of the upper half. (This is the method most school calculators use. Other textbooks sometimes use slightly different methods, which can give slightly different quartiles.)

## Storyboard

### Step 1 · Two classes · problem

**Title:** Same median. Are the classes the same?

**Scene:** Two `chart`s (kind: dotPlot) stacked one above the other on a shared scale 0 to 30 minutes. Class A (top, blue): dots at 4, 6, 7, 8, 9, 10, 11, 12, 14, 15, 25. Class B (bottom, green): dots at 8, 9, 9, 10, 10, 10, 10, 10, 11, 11, 12 (repeated values stack upwards). A small triangle under 10 on both, labelled "median 10". `text` q: "Which class is more predictable? ?" tone `unknown`.

**Body:**

Eleven students in each class timed their walk to school, in minutes. Each dot is one student. A chart like this is called a <b>dot plot</b>.

Both classes have a median of 10 minutes. But look at the dots. Are the two classes really alike?

**Changes:** `+ two dot plots, Class A and Class B, both with median 10`

**Metrics:** median = 10 · range = ? · q1q3 = ? · iqr = ?

### Step 2 · Range · explore

**Title:** The range: from smallest to largest

**Scene:** On each dot plot an `interval` bracket stretches from the smallest to the largest dot. Class A: bracket 4 to 25, label "range = $25 − 4 = 21$". Class B: bracket 8 to 12, label "range = $12 − 8 = 4$".

**Body:**

The <b>spread</b> of data means how far apart the values are. The first measure of spread is the <b>range</b>: the largest value minus the smallest value.

Class A has a range of $25 − 4 = 21$ minutes. Class B has a range of $12 − 8 = 4$ minutes. Class B's times are much closer together.

**Changes:** `+ range brackets on both dot plots`

**Metrics:** median = 10 · range = A 21, B 4 · q1q3 = ? · iqr = ?

### Step 3 · One extreme value · predict

**Title:** What if one student gets lost?

**Scene:** Class B fades to faint. In Class A, the dot at 25 slides out to 45 on reveal. The range bracket stretches with it. At 45: bracket 4 to 45, label "range = 41".

**Body:**

One day, the slowest student in Class A takes a long detour and arrives after 45 minutes. Everyone else is the same.

The range jumps from 21 to <b>41</b>. One unusual student nearly doubled it. The range only looks at the two most extreme values, so it can be pulled around by a single one.

**Callout (concept):** A value far away from the rest of the data is called an <b>outlier</b>.

**Changes:** `~ Class A's largest value slides from 25 to 45` · `~ Class B faded`

**Metrics:** median = 10 · range = A 41 · q1q3 = ? · iqr = ?

**Interaction:** `predict` first: "If the 25 becomes 45, what happens to the range?" Choices: "It goes up by 20" (correct) · "It stays the same" · "It goes up by 1". Hints: "stays the same" → "The range is largest minus smallest, and the largest changed." · "goes up by 1" → "Only one student changed, but by 20 minutes." Reveal: the dot slides from 25 to 45; the bracket stretches and the range metric updates live.

### Step 4 · Quartiles · technique

**Title:** Cut the data into four equal groups

**Scene:** Class A's slider resets to 25. The 11 dots become a sorted row of `counter` cards: 4, 6, 7, 8, 9, 10, 11, 12, 14, 15, 25. The middle card (6th) "10" glows: "median". A `group` ring goes round the 5 cards on its left (4, 6, 7, 8, 9) labelled "lower half" and the 5 on its right (11, 12, 14, 15, 25) labelled "upper half". The middle card of each half glows: 7 labelled "Q1", 14 labelled "Q3". `panel`: "Median = 10" · "Lower half 4, 6, 7, 8, 9 → Q1 = 7" · "Upper half 11, 12, 14, 15, 25 → Q3 = 14".

**Body:**

The median cuts the sorted data into two halves. Now find the median of <b>each half</b>. That cuts the data into four groups with the same number of values.

These cutting points are the <b>quartiles</b> ("quarter" points). The <b>lower quartile, Q1</b>, is the middle of the lower half: 7. The <b>upper quartile, Q3</b>, is the middle of the upper half: 14.

**Callout (tip):** With an odd number of values, leave the median out of both halves. Here 11 values: 5 below the median, the median, 5 above.

**Changes:** `~ Class A dots become sorted cards` · `+ halves ringed, Q1 = 7 and Q3 = 14 marked` · `+ panel`

**Metrics:** median = 10 · range = A 21 · q1q3 = 7, 14 · iqr = ?

### Step 5 · IQR · derive

**Title:** The middle half, and why it is tougher than the range

**Scene:** Cards return to the dot plot (Class A). An `interval` shades from 7 to 14, labelled "middle half". `panel` adds: "IQR = Q3 − Q1 = 14 − 7 = 7". The largest dot is again bound to a `slider` (25 to 45). As it moves: range label changes 21 → 41, the shaded interval 7 to 14 does not move.

**Body:**

Between Q1 and Q3 sits the <b>middle half</b> of the students. The width of that middle half is the <b>interquartile range</b>, or <b>IQR</b>: $\text{IQR} = Q3 − Q1 = 14 − 7 = 7$ minutes.

Drag the slowest student out to 45 again. The range jumps, but the IQR stays at 7. Why? Q1 and Q3 only depend on <b>which values sit in the middle</b> of each half. Moving the very last value further away does not change the order, so the middle positions hold the same values.

**Callout (insight):** The IQR ignores the top quarter and the bottom quarter, so a few extreme values cannot pull it around.

**Changes:** `+ shaded middle half 7 to 14` · `~ largest value draggable again`

**Metrics:** median = 10 · range = A 21 (41 when dragged) · q1q3 = 7, 14 · iqr = 7

**Interaction:** `slider` on the largest value (25 to 45): range metric updates; IQR stays 7.

### Step 6 · Box plot · technique

**Title:** Five numbers make a box plot

**Scene:** Slider resets to 25. Below Class A's dot plot, on the same scale, a `chart` (kind: boxPlot) builds piece by piece: a vertical tick at 4 (minimum), a box edge at 7 (Q1), a line at 10 (median), a box edge at 14 (Q3), a tick at 25 (maximum). Then the box is drawn from 7 to 14 and two whiskers stretch out to 4 and 25. Each piece is labelled. `panel`: "Five-number summary: 4, 7, 10, 14, 25".

**Body:**

Five numbers sum up the whole spread: the <b>minimum</b>, Q1, the median, Q3 and the <b>maximum</b>. They are called the <b>five-number summary</b>.

Draw a <b>box</b> from Q1 to Q3 with a line at the median. Then draw <b>whiskers</b> out to the minimum and the maximum. This picture is a <b>box plot</b> (also called a box-and-whisker plot).

**Callout (tip):** Many textbooks call a value an outlier if it is more than $1.5 × \text{IQR}$ beyond a quartile. Here $14 + 1.5 × 7 = 24.5$, so 25 counts as an outlier and is often drawn as a separate cross. This is an agreed rule of thumb, not a law.

**Changes:** `+ box plot for Class A: 4, 7, 10, 14, 25`

**Metrics:** median = 10 · range = 21 · q1q3 = 7, 14 · iqr = 7

### Step 7 · Long ≠ more · insight

**Title:** Which part of the box plot holds the most students?

**Scene:** The four parts of the box plot are shaded in four colours: left whisker 4–7, left box 7–10, right box 10–14, right whisker 14–25. Above, the dots of the dot plot take the matching colour of the part they sit in: 4, 6 (left whisker); 8, 9 (left box); 11, 12 (right box); 15, 25 (right whisker). The dots exactly at 7, 10 and 14 are white, sitting on the dividing lines. A count label above each part: "2 students".

**Body:**

The right whisker, from 14 to 25, is by far the longest part. Does it hold the most students?

No. Each part holds <b>2 students</b>, with the 3 students at 7, 10 and 14 sitting exactly on the dividing lines. Every part holds about a quarter of the data.

**Callout (warn):** A longer part of a box plot does <b>not</b> mean more data. It means the same number of values, more <b>spread out</b>. A short part means they are packed close together.

**Changes:** `~ box plot parts and dots coloured to match; count labels added`

**Metrics:** median = 10 · range = 21 · q1q3 = 7, 14 · iqr = 7

**Interaction:** `predict` first: "Which part of the box plot holds the most students?" Choices: "The long right whisker" · "The box" · "They all hold about the same" (correct). Hints: "right whisker" → "Count the dots above it. Long means spread out." · "box" → "The box holds the middle half, split into two parts. Count each part." Then the colours and counts appear.

### Step 8 · Compare · predict

**Title:** Box plots side by side

**Scene:** Class B's dot plot returns, with its own `chart` (kind: boxPlot) below: minimum 8, Q1 9, median 10, Q3 11, maximum 12. The two box plots are stacked on the same scale 0 to 30. `panel` for Class B: "Lower half 8, 9, 9, 10, 10 → Q1 = 9" · "Upper half 10, 10, 11, 11, 12 → Q3 = 11" · "IQR = 11 − 9 = 2".

**Body:**

Now build Class B's box plot the same way. Sorted, its times are 8, 9, 9, 10, 10, 10, 10, 10, 11, 11, 12.

Both boxes have their median line at 10. Class B's box is tiny, IQR 2 minutes; Class A's is wide, IQR 7 minutes. Same centre, very different spread. Class B is far more <b>predictable</b>.

**Changes:** `+ Class B box plot: 8, 9, 10, 11, 12`

**Metrics:** median = 10 · range = A 21, B 4 · q1q3 = A 7, 14 · B 9, 11 · iqr = A 7, B 2

**Interaction:** `predict`: "What is Class B's IQR?" Choices: 2 (correct) · 4 · 10. Hints: 4 → "That is the range, 12 − 8. Use the quartiles." · 10 → "10 is the median. IQR is Q3 − Q1."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Both box plots stay, with labels "same median, different spread". `text` tone `result`: "A: IQR 7 · B: IQR 2".

**Body:**

- <b>Range</b> = maximum − minimum. One extreme value can pull it a long way.
- Sort, split at the median, take the middle of each half: <b>Q1</b> and <b>Q3</b>.
- <b>IQR</b> = Q3 − Q1: the width of the middle half. Extreme values barely affect it.
- A <b>box plot</b> draws the five-number summary.
- Each part of a box plot holds about a quarter of the data. Long means spread out, not more.

**Callout (next):** Next: a measure of spread that uses every single value, the standard deviation.

**Changes:** `− dot plots` · `+ summary label`

**Metrics:** median = 10 · range = A 21, B 4 · q1q3 = A 7, 14 · B 9, 11 · iqr = A 7, B 2

## Recap

- Range = maximum − minimum; one outlier can change it a lot.
- Quartiles: sort, find the median, then the median of each half (leave the median out when the count is odd).
- IQR = Q3 − Q1, the spread of the middle half; resistant to extreme values.
- Box plot = minimum, Q1, median, Q3, maximum.
- Every part of a box plot holds about a quarter of the values.

## Practice

1. Find the range of 3, 9, 4, 12, 7. — **Answer:** 9 — _Why:_ $12 − 3 = 9$.
2. Find Q1, Q3 and the IQR of 1, 3, 4, 6, 8, 9, 10. — **Answer:** Q1 = 3, Q3 = 9, IQR = 6 — _Why:_ median is 6; lower half 1, 3, 4 has middle 3; upper half 8, 9, 10 has middle 9; $9 − 3 = 6$.
3. Find the median, Q1 and Q3 of 2, 4, 5, 7, 8, 10, 11, 13. — **Answer:** median 7.5, Q1 4.5, Q3 10.5 — _Why:_ 8 values, so the halves are 2, 4, 5, 7 and 8, 10, 11, 13; their medians are $\frac{4+5}{2}$ and $\frac{10+11}{2}$.
4. A box plot has minimum 20, Q1 30, median 35, Q3 50, maximum 60. About what fraction of the values are above 30? — **Answer:** about $\frac{3}{4}$ — _Why:_ Q1 has about a quarter of the values below it, so about three quarters are above it.
5. A set of test scores has Q1 = 12 and Q3 = 20. Using the $1.5 × \text{IQR}$ rule, is a score of 35 an outlier? — **Answer:** yes — _Why:_ IQR = 8, and $20 + 1.5 × 8 = 32$; 35 is above 32.

## Visuals needed

- `chart` (kind: dotPlot, **new kind**): dots over a number scale, repeated values stacked upwards; dots can be coloured individually and can morph into sorted `counter` cards and back.
- `chart` (kind: boxPlot): built in stages (min, Q1, median, Q3, max ticks → box → whiskers), parts individually shadable, optional outlier cross; two box plots on a shared scale.
- `interval`: range bracket and shaded middle half on the dot plot scale.
- `counter`: sorted number cards with `group` rings for lower/upper halves.
- `panel`: quartile workings.
- Slider bound to one data value, with live range and IQR.

## Next up

`standard-deviation`: the IQR uses only the middle half; the standard deviation measures spread using every value's distance from the mean.
