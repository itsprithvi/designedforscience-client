---
id: decimals-and-place-value
module: 02-fractions-ratios-percentages
title: 'Decimals: zooming into place value'
summary: Keep dividing by 10 past the ones place and you discover tenths, hundredths and the decimal point.
level: beginner
minutes: 9
requires: [place-value, fractions-as-parts]
curricula: [CBSE 4–6, ICSE 5–6, IGCSE, IB MYP 1, Common Core 4.NF.6, 4.NF.7, 5.NBT.1, 5.NBT.3]
---

# Decimals: zooming into place value

## Why this matters

Which is longer: a 0.25 m pencil or a 0.3 m ruler? Many people say 0.25, because "25 is bigger than 3". It is the other way round. Decimals are on every price tag, ruler and scoreboard. This lesson shows what each digit after the decimal point really means.

## Goals

1. Each place is worth one tenth of the place to its left, even past the ones (ticks at step 2)
2. Tenths and hundredths are equal parts of 1, and have places on the number line (ticks at step 5)
3. Compare decimals place by place, from the left (ticks at step 6)
4. Zeros on the right of a decimal do not change its value (ticks at step 7)

## Misconceptions this lesson fixes

- **"Longer is bigger": 0.25 > 0.3 because 25 > 3** → on the number line 0.3 is further right; 3 tenths beat 2 tenths (step 6).
- **"0.3 and 0.30 are different numbers"** → 3 tenths = 30 hundredths on the grid (step 7).
- **"The first place after the point is 'oneths'"** → there is no oneths place; the places mirror around the ones (step 2).

## Metrics (HUD)

| key        | label      | meaning                       |
| ---------- | ---------- | ----------------------------- |
| ones       | Ones       | digit in the ones place       |
| tenths     | Tenths     | digit in the tenths place     |
| hundredths | Hundredths | digit in the hundredths place |

## Storyboard

### Step 1 · The question · problem

**Title:** Which is longer: 0.25 m or 0.3 m?

**Scene:** Two objects drawn without a scale: a pencil labelled "0.25 m" and a ruler labelled "0.3 m". `text` id `q`: "Which is longer? ?" (tone unknown).

**Body:**

A pencil is 0.25 m long. A ruler is 0.3 m long. Which one is longer?

25 looks bigger than 3. But is 0.25 bigger than 0.3? To be sure, we need to know what the digits after the dot mean.

**Changes:** `+ pencil 0.25 m` · `+ ruler 0.3 m` · `+ question`

**Metrics:** ones = ? · tenths = ? · hundredths = ?

### Step 2 · Keep going right · explore

**Title:** Past the ones place

**Scene:** Objects move to the top. `placeChart` id `pc` with columns hundreds | tens | ones. Arrows between columns: "÷ 10" pointing right. Then two new columns slide in to the right of ones: "tenths" and "hundredths", with a dot drawn between ones and tenths.

**Body:**

In place value, each column is worth 10 times the column to its right. Read it the other way: moving one place right <b>divides by 10</b>. Hundreds ÷ 10 = tens. Tens ÷ 10 = ones.

What is one ÷ 10? It is $\frac{1}{10}$, one <b>tenth</b>. And a tenth ÷ 10 is $\frac{1}{100}$, one <b>hundredth</b>. The <b>decimal point</b> is the dot that marks where the ones end and the parts of one begin.

**Callout (concept):** The places after the point are tenths, hundredths, thousandths… There is no "oneths" place.

**Changes:** `+ place chart` · `+ tenths and hundredths columns` · `+ decimal point`

**Metrics:** ones = ? · tenths = ? · hundredths = ?

### Step 3 · One tenth · explore

**Title:** Cut one whole into ten equal parts

**Scene:** `bar` id `one`, labelled "1", cut into 10 equal parts. One part shaded, labelled "$\frac{1}{10} = 0.1$". In `pc`, the digits 0 . 1 appear.

**Body:**

Cut one whole into 10 equal parts. Each part is one tenth: $\frac{1}{10}$. As a decimal we write <b>0.1</b>: 0 ones and 1 tenth.

Shade 3 parts and you have $\frac{3}{10}$, which is <b>0.3</b>.

**Changes:** `+ bar of 10 tenths` · `+ digits in chart`

**Metrics:** ones = 0 · tenths = 1 · hundredths = 0

### Step 4 · On the line · explore

**Title:** Tenths are places on the number line

**Scene:** `numberLine` id `line` from 0 to 1, same length as the bar, with 10 equal gaps labelled 0.1 to 0.9. `dot` id `r` at 0.3 labelled "ruler 0.3".

**Body:**

Put the bar on a number line from 0 to 1. Each small gap is 0.1 long.

The ruler, 0.3 m, sits 3 gaps to the right of 0. Like fractions, decimals are <b>numbers with places on the line</b>.

**Changes:** `+ number line 0–1 in tenths` · `+ dot at 0.3`

**Metrics:** ones = 0 · tenths = 3 · hundredths = 0

### Step 5 · Zoom in · explore

**Title:** Hundredths: cut each tenth into ten

**Scene:** The bar becomes a `grid` id `g` 10 × 10 (one whole = 100 small squares). Each column is a tenth. Shade 2 full columns plus 5 squares of the next column: 25 squares. Below, the number line zooms between 0.2 and 0.3, showing 10 tiny gaps; `dot` id `p` at 0.25 labelled "pencil 0.25".

**Body:**

To get smaller parts, cut each tenth into 10 equal pieces. One whole now has 100 pieces, each a <b>hundredth</b>: $\frac{1}{100} = 0.01$.

0.25 means 2 tenths and 5 hundredths. That is 2 full columns and 5 more squares: 25 hundredths. On the line, the pencil sits halfway between 0.2 and 0.3.

**Changes:** `~ bar → 10 × 10 grid` · `+ 25 squares shaded` · `+ zoomed line with dot at 0.25`

**Metrics:** ones = 0 · tenths = 2 · hundredths = 5

### Step 6 · Compare · predict

**Title:** So which is longer?

**Scene:** Two 10 × 10 `grid`s side by side: left 0.25 (25 squares), right 0.3 (3 full columns = 30 squares). Below, a `numberLine` 0–1 with `dot`s at 0.25 and 0.3. The grids are labelled "0.25" and "0.3" from the start; on reveal they read "0.25: 25 squares" and "0.3: 30 squares" and the dots get their labels.

**Body:**

Now you can answer the first question. Which is bigger: 0.25 or 0.3?

**Callout (warn):** More digits does not mean bigger. Compare place by place from the left: 3 tenths beat 2 tenths, so 0.3 > 0.25.

**Changes:** `~ one grid → two grids` · `+ both dots on 0–1 line`

**Metrics:** ones = 0 · tenths = 2 / 3 · hundredths = 5 / 0

**Interaction:** `predict`: "Which is bigger?" Choices: **0.3** (correct) · 0.25 — hint: "Compare tenths first. 0.25 has 2 tenths; 0.3 has 3 tenths. Which is more?" · "They are equal" — hint: "Count the shaded squares on each grid." Reveal: the 0.3 grid has 30 squares shaded against 25; the 0.3 dot is further right.

### Step 7 · Zeros at the end · derive

**Title:** Why 0.3 = 0.30

**Scene:** The 0.3 grid: its 3 shaded columns show faint lines splitting them into 30 squares. `placeChart` shows "0 . 3" then "0 . 3 0" with the same shading. `panel`: "3 tenths = 30 hundredths", "$\frac{3}{10} = \frac{30}{100}$", "0.3 = 0.30".

**Body:**

Each tenth is 10 hundredths, so 3 tenths are 30 hundredths. Writing a 0 in the hundredths place says "no extra hundredths". It changes nothing.

So <b>0.3 = 0.30</b>. This helps when comparing: write 0.30 and 0.25 with the same number of places, and compare 30 hundredths with 25 hundredths.

**Callout (tip):** To compare decimals, give them the same number of decimal places by adding zeros on the right.

**Changes:** `~ 0.3 grid shows 30 small squares` · `+ panel`

**Metrics:** ones = 0 · tenths = 3 · hundredths = 0

### Step 8 · Thousandths · explore

**Title:** Zoom once more

**Scene:** `placeChart` gains a "thousandths" column. Three rows of examples: "0.7 = $\frac{7}{10}$", "0.07 = $\frac{7}{100}$", "0.007 = $\frac{7}{1000}$". The number line zooms again: first 0 to 0.1 split into 10 hundredths, then 0 to 0.01 split into 10 thousandths, with a `dot` at 0.007. Each zoom shows 10 equal gaps.

**Body:**

You can keep zooming. A hundredth cut into 10 gives a <b>thousandth</b>: $\frac{1}{1000} = 0.001$.

The same digit 7 is worth a different amount in each place. 0.7 is 7 tenths, 0.07 is 7 hundredths, 0.007 is 7 thousandths. Each place to the right is worth <b>one tenth</b> of the place before it.

**Changes:** `+ thousandths column` · `+ three example rows` · `~ number line zooms`

**Metrics:** ones = 0 · tenths = 7 / 0 / 0 · hundredths = 0 / 7 / 0

### Step 9 · Money · insight

**Title:** Decimals in your wallet

**Scene:** `placeChart` with "4 . 7 5". Beside it, 4 `counter`s (₹1 coins) and a 10 × 10 `grid` labelled "₹1 = 100 paise" with 75 squares shaded (7 full columns + 5 squares). A `toggle` switches the labels to dollars and cents (4 one-dollar coins; grid labelled "\$1 = 100 cents").

**Body:**

One rupee is 100 paise, so one paisa is a hundredth of a rupee. ₹4.75 means 4 rupees and 75 hundredths of a rupee: 75 paise.

Dollars work the same way: 100 cents make a dollar, so \$4.75 is 4 dollars and 75 cents. Prices are written to <b>2 decimal places</b> because coins count hundredths.

**Changes:** `+ 4 coins and a 100-square grid for ₹4.75` · `+ ₹/$ toggle`

**Metrics:** ones = 4 · tenths = 7 · hundredths = 5

**Interaction:** `toggle` ₹ / $; coin and grid labels change, digits stay the same.

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The place chart (hundreds to thousandths) with "0.25" and "0.30" one above the other, and the number line with both dots, 0.3 on the right.

**Body:**

- Each place is worth $\frac{1}{10}$ of the place on its left. After ones come tenths, hundredths, thousandths.
- The decimal point separates whole ones from parts of one.
- Decimals are points on the number line, like fractions.
- Compare place by place from the left; add zeros on the right to line them up.
- 0.3 = 0.30: zeros on the right after the point change nothing.

**Callout (next):** Next: adding, multiplying and dividing decimals.

**Metrics:** ones = 0 · tenths = 3 · hundredths = 0

## Recap

- $0.1 = \frac{1}{10}$, $0.01 = \frac{1}{100}$, $0.001 = \frac{1}{1000}$.
- Place value continues past the ones by dividing by 10 each step.
- Compare decimals from the leftmost place, not by length.
- Trailing zeros after the decimal point do not change the value.

## Practice

1. Write 3 tenths as a decimal. — **Answer:** 0.3 — _Why:_ 0 ones, 3 in the tenths place.
2. Write 0.07 as a fraction. — **Answer:** $\frac{7}{100}$ — _Why:_ the 7 is in the hundredths place.
3. Which is bigger: 0.4 or 0.38? — **Answer:** 0.4 — _Why:_ 0.40 vs 0.38: 40 hundredths > 38 hundredths.
4. Put in order, smallest first: 0.5, 0.45, 0.405, 0.054. — **Answer:** 0.054, 0.405, 0.45, 0.5 — _Why:_ as thousandths: 54, 405, 450, 500.
5. What is the value of the 6 in 2.365? — **Answer:** 6 hundredths, 0.06 — _Why:_ places after the point are tenths (3), hundredths (6), thousandths (5).

## Visuals needed

- `placeChart`: columns from hundreds to thousandths, a drawn decimal point between ones and tenths, "÷ 10" arrows between columns; columns can slide in.
- `bar` → `grid`: morph a 10-part bar into a 10 × 10 grid; shading by full columns plus single squares; faint subdivision lines.
- `numberLine`: 0–1 in tenths with **zoom** into a sub-interval (0.2–0.3 into hundredths, then into thousandths).
- `counter`: ₹1 / $1 coins; a 10 × 10 `grid` standing for 100 paise / 100 cents; currency toggle.

## Next up

`decimal-operations`: line up the decimal points to add and subtract, and use the grid to see why decimal places add when you multiply.
