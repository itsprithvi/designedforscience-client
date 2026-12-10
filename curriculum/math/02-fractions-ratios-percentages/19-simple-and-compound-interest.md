---
id: simple-and-compound-interest
module: 02-fractions-ratios-percentages
title: Simple vs compound interest
summary: Two banks offer 10% a year. Build both year by year and watch "interest on interest" pull ahead.
level: beginner
minutes: 10
requires: [percentage-change, exponents]
curricula:
  [
    CBSE 7 (simple interest),
    CBSE 8 (compound interest),
    ICSE 8–9,
    IGCSE,
    IB MYP 3,
    Common Core 7.RP.3
  ]
---

# Simple vs compound interest

## Why this matters

You save ₹10,000 for 3 years. Bank A and Bank B both pay 10% a year, but A pays **simple** interest and B pays **compound** interest. Which gives you more, and why? The same idea decides how savings grow and how loans and credit-card debts grow. This lesson builds both kinds year by year before any formula appears.

## Goals

1. Know principal, interest, rate and amount (ticks at step 2)
2. Simple interest: the same interest every year, SI = P × R × T ÷ 100 (ticks at step 4)
3. Compound interest: interest is added, then earns interest too (ticks at step 6)
4. Compound amount = P × (1 + R/100) multiplied once per year (ticks at step 7)

## Misconceptions this lesson fixes

- **"10% a year for 3 years is 30% growth either way"** → with compounding it is 33.1%, because years 2 and 3 grow a bigger amount (step 8).
- **"Compound interest uses the original amount every year"** → each year's 10% is of the new balance (steps 5–6).
- **"The formula gives the interest"** → $P(1 + \frac{R}{100})^n$ gives the total amount; interest = amount − principal (step 7).

## Metrics (HUD)

| key       | label     | meaning                        |
| --------- | --------- | ------------------------------ |
| principal | Principal | the money put in at the start  |
| year      | Year      | how many years have passed     |
| simple    | Simple    | balance with simple interest   |
| compound  | Compound  | balance with compound interest |

## Storyboard

### Step 1 · The question · problem

**Title:** Bank A or Bank B?

**Scene:** Two bank icons. "Bank A: 10% a year, simple interest". "Bank B: 10% a year, compound interest". A stack of notes "₹10,000" between them. Below, a `table` id `years` with columns Year | Bank A | Bank B, rows 0–3, all "?" except year 0 (₹10,000 and ₹10,000).

**Body:**

You have ₹10,000 to save for 3 years. Bank A and Bank B both pay 10% a year. But Bank A pays <b>simple</b> interest and Bank B pays <b>compound</b> interest.

After 3 years, which bank gives you more money, and how much more?

**Changes:** `+ two banks` · `+ ₹10,000` · `+ empty year table`

**Metrics:** principal = 10,000 · year = 0 · simple = ? · compound = ?

### Step 2 · The words · explore

**Title:** Principal, interest, rate

**Scene:** A `bar` id `p0` labelled "principal ₹10,000". A thin extra piece attaches to its end labelled "interest". Tags: "rate: 10% per year", "amount = principal + interest".

**Body:**

The money you put in at the start is the <b>principal</b>. A bank pays you extra money for letting it use your savings; that extra is <b>interest</b>. (When you borrow, you pay interest instead.)

The <b>rate</b> says what percentage is paid as interest each year: here 10% per year. The total in your account is the <b>amount</b>: principal + interest.

**Changes:** `+ principal bar` · `+ interest piece` · `+ word tags`

**Metrics:** principal = 10,000 · year = 0 · simple = ? · compound = ?

### Step 3 · Bank A · explore

**Title:** Simple interest: the same ₹1,000 every year

**Scene:** Bank A column. Stacked `bar`s per year: year 1 = ₹10,000 + ₹1,000 block; year 2 = ₹10,000 + two ₹1,000 blocks; year 3 = ₹10,000 + three ₹1,000 blocks. Each ₹1,000 block has an arrow pointing back to the original ₹10,000 principal ("10% of 10,000"). Table fills: 11,000 · 12,000 · 13,000.

**Body:**

With <b>simple interest</b>, the bank always pays 10% of the <b>original principal</b>. 10% of ₹10,000 is ₹1,000.

So you get ₹1,000 every year: ₹11,000 after 1 year, ₹12,000 after 2, ₹13,000 after 3. The balance grows by the same step each year.

**Changes:** `+ Bank A stacked bars` · `~ table Bank A column filled`

**Metrics:** principal = 10,000 · year = 3 · simple = 13,000 · compound = ?

### Step 4 · The SI formula · derive

**Title:** Why SI = P × R × T ÷ 100

**Scene:** `panel` id `si`: "one year's interest = R% of P = P ÷ 100 × R", "T years: $T$ times as much", "$SI = \frac{P \times R \times T}{100}$", "$= \frac{10{,}000 \times 10 \times 3}{100} = 3{,}000$". The three ₹1,000 blocks highlight as "× 3".

**Body:**

Each year's interest is R% of the principal P, which is $P \div 100 \times R$. Over T years you get that same amount T times.

So <b>simple interest</b> $= \frac{P \times R \times T}{100}$. For Bank A: $\frac{10{,}000 \times 10 \times 3}{100} = 3{,}000$, so the amount is ₹13,000. The formula is the picture, written short.

**Callout (concept):** $SI = \frac{P \times R \times T}{100}$, where P = principal, R = rate % per year, T = time in years. Amount = P + SI.

**Changes:** `+ SI panel` · `~ interest blocks highlighted`

**Metrics:** principal = 10,000 · year = 3 · simple = 13,000 · compound = ?

### Step 5 · Bank B · explore

**Title:** Compound interest: interest joins the principal

**Scene:** Bank B column beside Bank A. Year 1: ₹10,000 + ₹1,000 block → ₹11,000. The ₹1,000 block merges into the bar (it is now part of what earns interest). Year 2: a ₹1,100 block attaches, with an arrow to the whole ₹11,000 bar ("10% of 11,000"). Table fills: 11,000 · 12,100.

**Body:**

With <b>compound interest</b>, the interest is added to your balance at the end of each year. Next year, the bank pays 10% of the <b>new balance</b>.

Year 1: 10% of ₹10,000 = ₹1,000, so you have ₹11,000. Year 2: 10% of ₹11,000 = ₹1,100, so you have ₹12,100. That extra ₹100 is <b>interest on interest</b>.

**Changes:** `+ Bank B stacked bars for years 1–2` · `~ table Bank B years 1–2`

**Metrics:** principal = 10,000 · year = 2 · simple = 12,000 · compound = 12,100

### Step 6 · Year 3 · predict

**Title:** What does Bank B hold after 3 years?

**Scene:** Bank B year 3 bar shows ₹12,100 with an empty "?" block attached. Table cell "?".

**Body:**

You have ₹12,100 at the start of year 3. Bank B adds 10% of that.

What is the balance after 3 years?

**Callout (insight):** Each year the interest grows, because it is paid on a bigger balance: ₹1,000, then ₹1,100, then ₹1,210.

**Changes:** `+ empty year 3 block`

**Metrics:** principal = 10,000 · year = 3 · simple = 13,000 · compound = ?

**Interaction:** `predict`: "Bank B after 3 years = ?" Choices: **₹13,310** (correct) · ₹13,100 — hint: "That adds ₹1,000 again. This year's 10% is of ₹12,100." · ₹13,200 — hint: "That adds ₹1,100 again. The balance grew, so 10% of it grew too." Reveal: the block fills "₹1,210"; total ₹13,310; table cell fills. A gap marker shows Bank B ahead by ₹310.

### Step 7 · The CI formula · derive

**Title:** Multiply by 1.1 every year

**Scene:** A `machine` "× 1.1" with the balance passing through it 3 times: 10,000 → 11,000 → 12,100 → 13,310. `panel`: "add 10% = × 1.10", "$10{,}000 \times 1.1 \times 1.1 \times 1.1 = 13{,}310$", "$1.1 \times 1.1 \times 1.1$ is written $1.1^3$", "$A = P\left(1 + \frac{R}{100}\right)^n$", "interest = $A - P$ = 3,310".

**Body:**

Adding 10% is the same as multiplying by 1.1 (100% + 10% = 110%). Compound interest does that once a year, so after 3 years: $10{,}000 \times 1.1 \times 1.1 \times 1.1 = 13{,}310$.

You know the short way to write "1.1 multiplied by itself 3 times": the power $1.1^3$. So the amount is $A = P\left(1 + \frac{R}{100}\right)^n$ after $n$ years. The interest is $A - P$ = <b>₹3,310</b>.

**Callout (concept):** Compound amount $A = P\left(1 + \frac{R}{100}\right)^n$. It gives the total; subtract P to get the interest.

**Changes:** `+ × 1.1 machine with 3 passes` · `+ CI panel`

**Metrics:** principal = 10,000 · year = 3 · simple = 13,000 · compound = 13,310

### Step 8 · Not 30% · insight

**Title:** 3 years at 10% is not 30% more

**Scene:** The two year-3 bars side by side: Bank A "₹13,000 (+30%)" and Bank B "₹13,310 (+33.1%)". `panel`: "Bank A: 3,000 ÷ 10,000 = 30%", "Bank B: 3,310 ÷ 10,000 = 33.1%".

**Body:**

With simple interest, 3 years at 10% adds exactly 30% of the principal. With compound interest it adds <b>33.1%</b>, because years 2 and 3 grow a bigger balance.

So at Bank B you end up ₹310 better off. When you borrow, the same effect works against you: unpaid interest also starts to earn interest.

**Callout (warn):** You can't add the yearly percentages for compound interest. 10% for 3 years compounded is × 1.331, not × 1.3.

**Changes:** `− machine` · `+ side-by-side year-3 bars with % growth`

**Metrics:** principal = 10,000 · year = 3 · simple = 13,000 · compound = 13,310

### Step 9 · Over time · explore

**Title:** The gap keeps growing

**Scene:** A `chart` (bar chart, two series side by side per year) for \$1,000 at 5% a year: simple (grey) and compound (blue). A `slider` for years 1–20. `table` row at selected key years: 1 → \$1,050 / \$1,050; 2 → \$1,100 / \$1,102.50; 10 → \$1,500 / \$1,628.89; 20 → \$2,000 / \$2,653.30.

**Body:**

Now \$1,000 at 5% a year. After 2 years, simple interest gives \$1,100 and compound gives \$1,102.50: only \$2.50 apart.

Slide to 10 years: \$1,500 against \$1,628.89. At 20 years: \$2,000 against \$2,653.30. Simple interest grows by the <b>same step</b> every year; compound interest grows by a <b>bigger step</b> every year, so the gap keeps widening.

**Changes:** `− year-3 bars` · `+ two-series chart` · `+ years slider`

**Metrics:** principal = 1,000 · year = 10 · simple = 1,500 · compound = 1,628.89

**Interaction:** `slider` years 1–20. Bars and metrics update live: simple = $1000 + 50n$; compound = $1000 \times 1.05^n$, rounded to cents.

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The year table from step 1, fully filled (Bank A 11,000 / 12,000 / 13,000; Bank B 11,000 / 12,100 / 13,310), with both formulas under it.

**Body:**

- Principal = money at the start; interest = extra paid; rate = % per year; amount = principal + interest.
- Simple interest: the same interest every year, on the original principal. $SI = \frac{P \times R \times T}{100}$.
- Compound interest: interest is added each year and then earns interest too.
- Compound amount $A = P\left(1 + \frac{R}{100}\right)^n$; interest $= A - P$.
- Compound interest pulls further ahead every year.

**Callout (next):** Later: graphs of growth that multiplies by the same number every year, like compound interest.

**Metrics:** principal = 10,000 · year = 3 · simple = 13,000 · compound = 13,310

## Recap

- $SI = \frac{PRT}{100}$; amount = P + SI.
- Compound: each year × $\left(1 + \frac{R}{100}\right)$.
- $A = P\left(1 + \frac{R}{100}\right)^n$; CI = A − P.
- Compound growth over several years is more than the sum of the yearly rates.

## Practice

1. Find the simple interest on ₹5,000 at 8% a year for 3 years. — **Answer:** ₹1,200 — _Why:_ $\frac{5000 \times 8 \times 3}{100} = 1200$.
2. \$2,000 is saved at 4% simple interest for 5 years. What is the amount at the end? — **Answer:** \$2,400 — _Why:_ SI $= \frac{2000 \times 4 \times 5}{100} = 400$; $2000 + 400 = 2400$.
3. \$1,000 is saved at 10% compound interest for 2 years. What is the amount? — **Answer:** \$1,210 — _Why:_ $1000 \times 1.1 \times 1.1 = 1210$.
4. Find the compound interest on ₹8,000 at 5% a year for 2 years. — **Answer:** ₹820 — _Why:_ $8000 \times 1.05 \times 1.05 = 8820$; $8820 - 8000 = 820$.
5. On ₹20,000 at 10% a year for 2 years, how much more is compound interest than simple interest? — **Answer:** ₹200 — _Why:_ SI = ₹4,000; amount with CI = $20000 \times 1.21 = 24200$, so CI = ₹4,200; difference ₹200.

## Visuals needed

- `bar`: stacked balance bars per year with interest blocks attached; blocks that merge into the principal (compound) or stay separate pointing back to the original principal (simple).
- `table`: year-by-year table for two banks, filled cell by cell.
- `machine`: "× 1.1" with the value passing through repeatedly.
- `chart`: grouped bar chart (two series per year) bound to a years slider.
- Bank icons and a stack of notes: `counter` icons.
- `panel`: standard, with KaTeX powers.

## Next up

`exponential-and-log-graphs`: growth that multiplies by the same number each step, like compound interest, is exponential growth; there you see its graph curve upward faster and faster.
