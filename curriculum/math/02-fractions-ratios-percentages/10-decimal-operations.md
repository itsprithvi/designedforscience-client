---
id: decimal-operations
module: 02-fractions-ratios-percentages
title: Adding, multiplying and dividing decimals
summary: Line up the points to add, use the grid to see why decimal places add when you multiply, and turn any decimal division into a whole-number one.
level: beginner
minutes: 10
requires: [decimals-and-place-value]
curricula: [CBSE 6–7, ICSE 6–7, IGCSE, IB MYP 1, Common Core 5.NBT.7, 6.NS.3]
---

# Adding, multiplying and dividing decimals

## Why this matters

A snack costs \$2.75 and a juice costs \$1.5. What is the total? A very common answer is \$2.90, and it is wrong. Shopping bills, measurements and recipes all need decimal arithmetic. This lesson shows each method as a picture, so you know why it works.

## Goals

1. Add and subtract by lining up the decimal points (place with place) (ticks at step 4)
2. See on a grid why tenths × tenths = hundredths (ticks at step 6)
3. Multiply decimals by counting decimal places (ticks at step 7)
4. Divide by a decimal by scaling both numbers by 10 (ticks at step 9)

## Misconceptions this lesson fixes

- **"Line up the last digits": 2.75 + 1.5 = 2.90** → line up the decimal points so tenths add to tenths (step 3).
- **"Multiplying always gives a bigger answer": 0.3 × 0.2 > 0.3** → the grid shows 0.06 is a small part of the square (step 6).
- **"Dividing by a decimal is impossible without a calculator"** → scaling both numbers by 10 gives the same answer with whole numbers (step 9).

## Metrics (HUD)

| key    | label  | meaning           |
| ------ | ------ | ----------------- |
| a      | First  | the first number  |
| b      | Second | the second number |
| result | Result | the answer        |

## Storyboard

### Step 1 · The question · problem

**Title:** \$2.75 plus \$1.5

**Scene:** Two price tags: "snack \$2.75" and "juice \$1.5". `text` id `q`: "2.75 + 1.5 = ?" (tone unknown).

**Body:**

A snack costs \$2.75 and a juice costs \$1.5 (that is, \$1.50). How much do you pay altogether?

Before calculating, estimate: about \$3 + about \$1.50 is about \$4.50. Keep that in mind.

**Changes:** `+ two price tags` · `+ question`

**Metrics:** a = 2.75 · b = 1.5 · result = ?

### Step 2 · Into the chart · explore

**Title:** Put each digit in its place

**Scene:** `placeChart` id `pc` with columns ones | tenths | hundredths and a decimal point column. Row 1: 2 . 7 5. Row 2: 1 . 5 (and an empty hundredths cell that fades in a grey "0").

**Body:**

Write both numbers in a place chart. 2.75 is 2 ones, 7 tenths, 5 hundredths. 1.5 is 1 one and 5 tenths.

1.5 has no hundredths, so write a 0 there: <b>1.50</b>. That changes nothing, as you saw last lesson.

**Changes:** `+ place chart with both numbers`

**Metrics:** a = 2.75 · b = 1.50 · result = ?

### Step 3 · The trap · predict

**Title:** What is 2.75 + 1.5?

**Scene:** Beside the chart, a faded "wrong" layout: 2.75 and 1.5 aligned on the right edge, so the 5 of 1.5 sits under the 5 of 2.75, giving "2.90". Labels hidden until reveal.

**Body:**

Someone wrote the numbers lined up on the right, like whole numbers, and got 2.90.

What is the correct total?

**Callout (warn):** Line up the decimal points, not the last digits. Then ones add to ones, tenths to tenths, hundredths to hundredths.

**Changes:** `+ wrong right-aligned layout`

**Metrics:** a = 2.75 · b = 1.5 · result = ?

**Interaction:** `predict`: "2.75 + 1.5 = ?" Choices: **4.25** (correct) · 2.90 — hint: "Your estimate was about 4.50. Lining up on the right adds 5 tenths to 5 hundredths. Those are different sizes." · 3.80 — hint: "Check the ones: 2 + 1 is already 3, and 7 tenths + 5 tenths is more than 1." Reveal: the wrong layout gets a red cross; arrows show its "1" sitting under the tenths, not the ones.

### Step 4 · Add · technique

**Title:** Add column by column, and carry

**Scene:** Wrong layout removed. In `pc`: hundredths 5 + 0 = 5. Tenths 7 + 5 = 12 → write 2, a small carried "1" moves to the ones column. Ones 2 + 1 + 1 = 4. Result row: 4 . 2 5.

**Body:**

Start at the right. 5 hundredths + 0 hundredths = 5 hundredths. 7 tenths + 5 tenths = 12 tenths, which is 1 one and 2 tenths: write 2, carry 1 to the ones.

2 + 1 + 1 carried = 4 ones. The total is <b>\$4.25</b>, close to the estimate of \$4.50. Carrying works exactly as with whole numbers, because 10 of any place make 1 of the next.

**Changes:** `− wrong layout` · `+ column-by-column addition with carry`

**Metrics:** a = 2.75 · b = 1.50 · result = 4.25

### Step 5 · Subtract · explore

**Title:** Taking away: fill the empty places

**Scene:** `placeChart` rows: "5 . 0 0" and "2 . 3 6". Borrowing animates: 1 one → 10 tenths → 9 tenths and 10 hundredths. Result "2 . 6 4". Story label: "₹5 note, spend ₹2.36".

**Body:**

You have ₹5 and spend ₹2.36. Write 5 as <b>5.00</b> so every place has a digit.

You can't take 6 hundredths from 0, so break 1 one into 10 tenths, then 1 tenth into 10 hundredths. Now subtract: 10 − 6 = 4, 9 − 3 = 6, 4 − 2 = 2. You have <b>₹2.64</b> left.

**Changes:** `~ new example 5.00 − 2.36` · `+ borrowing animation`

**Metrics:** a = 5 · b = 2.36 · result = 2.64

### Step 6 · Multiply · derive

**Title:** Tenths times tenths: a grid picture

**Scene:** Chart removed. A `grid` id `sq` 10 × 10, labelled "1 × 1 = 1 whole". 3 columns shaded blue (0.3), then 2 rows shaded yellow (0.2). The overlap of 6 small squares is outlined. `panel`: "0.3 × 0.2 = overlap", "overlap = 6 squares of 100", "= 6 hundredths = 0.06".

**Body:**

Multiplying works like area. A square 1 by 1 has area 1. Take 0.3 of its width and 0.2 of its height. The overlap is $0.3 \times 0.2$.

The overlap is $3 \times 2 = 6$ small squares, and each small square is $\frac{1}{100}$ of the whole. So $0.3 \times 0.2 = 0.06$. <b>Tenths × tenths = hundredths</b>, because a tenth of a tenth is a hundredth.

**Callout (insight):** 0.06 is smaller than both 0.3 and 0.2. Multiplying by a number between 0 and 1 takes only a part.

**Changes:** `− place chart` · `+ 10 × 10 grid with overlap` · `+ panel`

**Metrics:** a = 0.3 · b = 0.2 · result = 0.06

### Step 7 · Count places · technique

**Title:** Multiply as whole numbers, then place the point

**Scene:** `panel` lines: "2.5 × 0.4", "ignore the points: 25 × 4 = 100", "decimal places: 1 + 1 = 2", "100 → 1.00 = 1". A second example: "1.2 × 3 → 12 × 3 = 36 → 1 place → 3.6". The grid shrinks to the corner.

**Body:**

Step 6 shows why the rule works: each decimal place is a ÷ 10, and they add up. So multiply as if there were no points, then <b>count the decimal places in both numbers</b> and give the answer that many.

$2.5 \times 0.4$: $25 \times 4 = 100$, and there are $1 + 1 = 2$ decimal places, so the answer is 1.00, which is 1. Check: 0.4 is less than half, so the answer should be less than half of 2.5 (1.25). ✓

**Changes:** `~ grid to corner` · `~ panel with two examples`

**Metrics:** a = 2.5 · b = 0.4 · result = 1

### Step 8 · Divide by whole · explore

**Title:** Sharing decimals

**Scene:** `block`s: 4 unit blocks (ones) and 8 thin slices (tenths). They are shared into 4 `group` rings: each ring gets 1 one and 2 tenths. `panel`: "4.8 ÷ 4 = 1.2".

**Body:**

Dividing by a whole number is sharing, place by place. Share 4.8 among 4: the 4 ones give 1 each, and the 8 tenths give 2 tenths each.

So $4.8 \div 4 = 1.2$. Ones are shared as ones and tenths as tenths, so <b>each digit stays in its own place</b>.

**Changes:** `− grid` · `+ blocks shared into 4 groups`

**Metrics:** a = 4.8 · b = 4 · result = 1.2

### Step 9 · Divide by decimal · derive

**Title:** How many 0.3s fit in 1.2?

**Scene:** `numberLine` id `line` 0 to 1.2 in tenths. 4 `jump`s of 0.3, numbered 1–4. Below, a second `numberLine` 0 to 12 in ones with 4 jumps of 3. A dashed "× 10" link between the two lines. `panel`: "1.2 ÷ 0.3", "= 12 tenths ÷ 3 tenths", "= 12 ÷ 3 = 4".

**Body:**

$1.2 \div 0.3$ asks how many 0.3s fit in 1.2. The jumps show 4. In tenths, it is "12 tenths ÷ 3 tenths", which is the same as $12 \div 3$.

So you can <b>multiply both numbers by 10</b> (or 100…) until the divisor is a whole number. The picture only gets 10 times bigger, and the number of jumps does not change.

**Callout (concept):** $a \div b$ stays the same if you multiply both $a$ and $b$ by the same number (not 0): $1.2 \div 0.3 = 12 \div 3 = 4$.

**Changes:** `− blocks` · `+ two number lines with matching jumps` · `~ panel`

**Metrics:** a = 1.2 · b = 0.3 · result = 4

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** Three mini-cards: the place chart for 2.75 + 1.50 = 4.25, the grid for 0.3 × 0.2 = 0.06, and the two number lines for 1.2 ÷ 0.3 = 12 ÷ 3 = 4.

**Body:**

- Add and subtract: line up the decimal points; fill gaps with zeros.
- Carry and borrow exactly as with whole numbers.
- Multiply: multiply as whole numbers, then give the answer as many decimal places as both numbers together.
- Divide by a whole number: share place by place; each digit stays in its place.
- Divide by a decimal: multiply both numbers by 10 until the divisor is whole.
- Always estimate first to check.

**Callout (next):** Next: rounding decimals, and how precise a measurement really is.

**Metrics:** a = 2.75 · b = 1.5 · result = 4.25

## Recap

- Points in a line → place adds to place.
- Tenths × tenths = hundredths, so decimal places add when you multiply.
- $a \div b = (a \times 10) \div (b \times 10)$.
- Estimate, then check the answer is close.

## Practice

1. 3.4 + 2.85 — **Answer:** 6.25 — _Why:_ 3.40 + 2.85: 0 + 5 = 5, 4 + 8 = 12 (carry 1), 3 + 2 + 1 = 6.
2. 7 − 3.65 — **Answer:** 3.35 — _Why:_ 7.00 − 3.65 = 3.35; check 3.35 + 3.65 = 7.
3. 0.4 × 0.3 — **Answer:** 0.12 — _Why:_ $4 \times 3 = 12$, with 2 decimal places.
4. 2.4 ÷ 0.6 — **Answer:** 4 — _Why:_ multiply both by 10: $24 \div 6 = 4$.
5. You buy 3 notebooks at ₹24.50 each and pay with a ₹100 note. How much change do you get? — **Answer:** ₹26.50 — _Why:_ $24.50 \times 3 = 73.50$, and $100.00 - 73.50 = 26.50$.

## Visuals needed

- `placeChart`: ones, tenths, hundredths with a decimal-point column; column addition with a carried digit; borrowing animation (1 → 10 of the next place).
- `grid`: 10 × 10 unit square with column and row shading and an outlined overlap.
- `block`: unit blocks and tenth "slices" (a unit cut into 10 thin strips), shared into `group` rings.
- `numberLine` + `jump`: two lines at different scales linked by a "× 10" connector.
- Price tags (a `text` style with tag outline).

## Next up

`significant-figures-and-bounds`: long decimal answers need rounding; you will round to decimal places and significant figures and find the bounds of a measurement.
