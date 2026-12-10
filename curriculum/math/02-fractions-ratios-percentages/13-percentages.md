---
id: percentages
module: 02-fractions-ratios-percentages
title: Percentages on a 10 × 10 grid
summary: Let a 10 × 10 grid stand for any whole, and percentages of money, people or marks become counting squares.
level: beginner
minutes: 10
requires: [fractions-decimals-percentages, decimal-operations]
curricula: [CBSE 7–8, ICSE 7–8, IGCSE, IB MYP 2, Common Core 6.RP.3c]
---

# Percentages on a 10 × 10 grid

## Why this matters

35% of the 400 students in a school walk to school. How many is that? Percentages appear in marks, discounts, phone batteries and news headlines. This lesson turns every percentage question into one picture: a 10 × 10 grid that stands for the whole.

## Goals

1. Find a percentage of an amount using the grid (ticks at step 3)
2. Build percentages from 10%, 5% and 1% (ticks at step 5)
3. Write one amount as a percentage of another (ticks at step 7)
4. Find the whole when you know a percentage of it (ticks at step 8)

## Misconceptions this lesson fixes

- **"30% of what is 12?" answered as "30% of 12 = 3.6"** → 12 is the part, not the whole; the bar shows the whole must be bigger (step 8).
- **"A percentage can't be more than 100%"** → 150% is one whole grid plus half another (step 9).

## Metrics (HUD)

| key    | label    | meaning                 |
| ------ | -------- | ----------------------- |
| whole  | Whole    | the amount that is 100% |
| square | 1 square | the value of 1%         |
| pct    | Percent  | the percentage          |
| part   | Part     | the answer              |

## Storyboard

### Step 1 · The question · problem

**Title:** How many students walk?

**Scene:** A school building icon with "400 students". `text` id `q`: "35% walk to school. How many? ?" (tone unknown).

**Body:**

A school has 400 students. 35% of them walk to school.

How many students walk? Remember: 35% means 35 out of every 100.

**Changes:** `+ school 400 students` · `+ question`

**Metrics:** whole = 400 · square = ? · pct = 35% · part = ?

### Step 2 · The grid is the whole · explore

**Title:** Let 100 squares stand for 400 students

**Scene:** `grid` id `g` 10 × 10 labelled "100% = 400 students". One square zooms out to show 4 tiny student icons inside it. Tag: "1 square = 1% = 4 students".

**Body:**

Let the whole grid stand for all 400 students. That is 100%. There are 100 squares, so each square holds $400 \div 100 = 4$ students.

One square is <b>1% of 400</b>, which is 4.

**Changes:** `+ 10 × 10 grid as 400 students` · `+ zoom on one square`

**Metrics:** whole = 400 · square = 4 · pct = ? · part = ?

### Step 3 · Shade 35 · explore

**Title:** 35 squares

**Scene:** 35 squares shade (3 full columns + 5 squares). Counter: "35 squares × 4 = 140". `panel`: "1% of 400 = 4", "35% of 400 = 35 × 4 = 140".

**Body:**

35% means 35 squares. Each square is 4 students, so 35 squares are $35 \times 4 = 140$ students.

So <b>140 students</b> walk to school.

**Changes:** `+ 35 squares shaded` · `+ panel`

**Metrics:** whole = 400 · square = 4 · pct = 35% · part = 140

### Step 4 · Why it works · derive

**Title:** A percentage is a fraction of an amount

**Scene:** `panel` adds: "35% = $\frac{35}{100}$", "$\frac{35}{100}$ of 400 = 400 ÷ 100 × 35 = 140". Arrows link "÷ 100" to "1 square" and "× 35" to the shaded squares.

**Body:**

35% is the fraction $\frac{35}{100}$. To find a fraction of an amount, divide by the bottom to get one part, then multiply by the top to take that many parts.

$400 \div 100 = 4$ is the value of one square, and $\times 35$ counts the shaded squares. <b>The grid and the fraction method are the same thing</b>.

**Callout (concept):** $p\%$ of an amount = amount ÷ 100 × $p$.

**Changes:** `+ panel lines linking to the grid`

**Metrics:** whole = 400 · square = 4 · pct = 35% · part = 140

### Step 5 · Building blocks · technique

**Title:** 10%, 5% and 1% make everything

**Scene:** New whole: grid labelled "100% = \$60". Column 1 highlights: "10% = \$6". Half a column: "5% = \$3". One square: "1% = \$0.60". Then 17 squares shaded as 10 + 5 + 1 + 1. `panel`: "17% = 10% + 5% + 1% + 1%", "= 6 + 3 + 0.60 + 0.60 = \$10.20".

**Body:**

Without a calculator, build any percentage from friendly pieces. 10% is one column: divide by 10, so 10% of \$60 is \$6. 5% is half of that: \$3. 1% is one square: \$0.60.

17% = 10% + 5% + 1% + 1%, so 17% of \$60 is $6 + 3 + 0.60 + 0.60 =$ <b>\$10.20</b>.

**Changes:** `~ grid whole → $60` · `+ 10%, 5%, 1% pieces` · `~ panel`

**Metrics:** whole = 60 · square = 0.60 · pct = 17% · part = 10.20

### Step 6 · Swap · predict

**Title:** 50% of 80 or 80% of 50?

**Scene:** Two `grid`s side by side: left "100% = 80", right "100% = 50". Neither shaded yet.

**Body:**

Which is bigger: 50% of 80, or 80% of 50? Choose before the squares shade.

**Callout (tip):** $a\%$ of $b$ = $b\%$ of $a$. So 4% of 75 is the same as 75% of 4, which is 3.

**Changes:** `~ two grids: wholes 80 and 50`

**Metrics:** whole = 80 / 50 · square = 0.8 / 0.5 · pct = 50% / 80% · part = ?

**Interaction:** `predict`: "Which is bigger?" Choices: 50% of 80 — hint: "50% of 80 is half of 80, which is 40. Now work out 80% of 50: 10% of 50 is 5, so 80% is 8 lots of 5." · 80% of 50 — hint: "80% of 50 is 8 lots of 5, which is 40. Now work out 50% of 80: half of 80." · **They are equal** (correct). Reveal: left grid shades 50 squares of 0.8 = 40; right grid shades 80 squares of 0.5 = 40. `panel`: "50% of 80 = 80 ÷ 100 × 50", "80% of 50 = 50 ÷ 100 × 80", "both use the same numbers: 50 × 80 ÷ 100 = 40".

### Step 7 · As a percentage · technique

**Title:** 18 marks out of 24: what percent?

**Scene:** `bar` id `marks`, 24 equal parts, 18 shaded. It morphs into a 10 × 10 `grid` with 75 squares shaded. `panel`: "$\frac{18}{24}$", "HCF 6 → $\frac{3}{4}$", "$\frac{3}{4} = \frac{75}{100} = 75\%$".

**Body:**

You scored 18 out of 24. As a fraction, that is $\frac{18}{24}$, which simplifies to $\frac{3}{4}$.

Rename it in hundredths: $\frac{3}{4} = \frac{75}{100}$, so your score is <b>75%</b>. To write one amount as a percentage of another, make a fraction (part over whole), then turn it into hundredths.

**Changes:** `− two grids` · `+ bar of 24 morphing into a grid` · `~ panel`

**Metrics:** whole = 24 · square = 0.24 · pct = 75% · part = 18

### Step 8 · Find the whole · technique

**Title:** 30% of a number is 12

**Scene:** `bar` id `whole`, 10 equal parts, each labelled "10%". Total label above: "100% = ?". 3 parts shaded and bracketed "30% = 12". Then each part fills with "4", and the total becomes "40". A faded wrong card: "30% of 12 = 3.6" with a red cross.

**Body:**

Sometimes you know the part and the percentage, and you need the whole. "30% of a number is 12. What is the number?"

Split a bar into ten 10% pieces. Three pieces are 12, so one piece is $12 \div 3 = 4$. Ten pieces are $4 \times 10 = 40$. The whole is <b>40</b>. Check: 30% of 40 is 12. ✓

**Callout (warn):** Here 12 is the part, not the whole. Don't work out 30% of 12. The whole must be bigger than 12.

**Changes:** `− grid` · `+ bar of ten 10% parts` · `+ wrong card`

**Metrics:** whole = 40 · square = 0.4 · pct = 30% · part = 12

### Step 9 · More than 100% · insight

**Title:** 150% is more than the whole

**Scene:** Two `grid`s side by side, each "100% = 40": the first fully shaded, the second half shaded (50 squares). Label "150% of 40 = 40 + 20 = 60".

**Body:**

100% is the whole. So what is 150%? It is the whole plus half of another whole.

150% of 40 is $40 + 20 = 60$. Percentages above 100% are common: "sales are 150% of last year's" means sales grew to one and a half times as much.

**Callout (concept):** 100% = the whole amount. 200% = double. 150% = one and a half times.

**Changes:** `− bar` · `+ two grids showing 150%`

**Metrics:** whole = 40 · square = 0.4 · pct = 150% · part = 60

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The 400-student grid with 35 squares shaded and "35% of 400 = 140".

**Body:**

- The grid is the whole: 100 squares = 100%. One square = 1% = whole ÷ 100.
- $p\%$ of an amount = amount ÷ 100 × $p$.
- Build percentages from 10%, 5% and 1%.
- One amount as a percentage of another: part ÷ whole, then into hundredths.
- From a part back to the whole: find 1% (or 10%), then scale up to 100%.
- Over 100% means more than the whole.

**Callout (next):** Next: discounts, profit and loss, and percentage change.

**Metrics:** whole = 400 · square = 4 · pct = 35% · part = 140

## Recap

- 1% of an amount = amount ÷ 100.
- $p\%$ of $A$ = $A \div 100 \times p$.
- Part as % of whole = part ÷ whole × 100%.
- Whole from part: part ÷ $p$ × 100.

## Practice

1. Find 10% of ₹350. — **Answer:** ₹35 — _Why:_ $350 \div 10 = 35$.
2. Find 25% of 84. — **Answer:** 21 — _Why:_ 25% = $\frac{1}{4}$, and $84 \div 4 = 21$.
3. Find 15% of \$80. — **Answer:** \$12 — _Why:_ 10% = \$8 and 5% = \$4; $8 + 4 = 12$.
4. Write 45 out of 60 as a percentage. — **Answer:** 75% — _Why:_ $\frac{45}{60} = \frac{3}{4} = \frac{75}{100}$.
5. 40% of the money in a jar is ₹18. How much money is in the jar? — **Answer:** ₹45 — _Why:_ 10% = $18 \div 4 = 4.5$, so 100% = $4.5 \times 10 = 45$.

## Visuals needed

- `grid`: 10 × 10 with a whole label ("100% = …"); zoom into one square; shading by count; highlight a column (10%) or half-column (5%); morph from a `bar`.
- `bar`: 10 equal parts labelled "10%", with a bracket over several parts and a total label that can be "?".
- Two grids side by side for 150%.
- `panel`, `text`, wrong-answer card: standard.

## Next up

`percentage-change`: prices go up and down by percentages; the key question is always "a percentage of what?"
