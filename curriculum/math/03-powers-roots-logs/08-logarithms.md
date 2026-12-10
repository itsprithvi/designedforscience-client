---
id: logarithms
module: 03-powers-roots-logs
title: Logarithms: undoing powers
summary: A logarithm answers one question: how many times do I multiply by the base to get this number? Count the doublings and you have it.
level: beginner
minutes: 9
requires: [laws-of-exponents]
curricula: [ICSE 9, IGCSE Additional Mathematics, IB MYP 5, IB DP Mathematics, A-Level Mathematics, Common Core HSF-LE.A.4]
---

# Logarithms: undoing powers

## Why this matters

A jar of bacteria doubles every hour, starting from 1 cell. After how many hours will there be 1024 cells? You know the base (2) and the result (1024), but not the power. Roots undo a power when you don't know the base. A logarithm undoes it when you don't know the exponent. In this lesson logarithms become "count the multiplications".

## Goals

1. Read $\log_2 8 = 3$ as "2 to the power 3 makes 8" (ticks at step 3)
2. Work out logs of exact powers, including base 10 (ticks at step 5)
3. Derive $\log_b 1 = 0$, $\log_b b = 1$ and logs of fractions from the laws of powers (ticks at step 6)
4. Place a log between two whole numbers and use it to answer "how many steps?" (ticks at step 9)

## Misconceptions this lesson fixes

- **"$\log_2 8 = 4$" (dividing 8 by 2)** → the log counts multiplications: $2 \times 2 \times 2 = 8$ is three 2s (step 4).
- **"$\log$ is a number you multiply by"** → $\log_2$ is a question you ask about a number, like √ (step 3).
- **"$\log_2 1 = 1$"** → $2^0 = 1$, so $\log_2 1 = 0$ (step 6).

## Metrics (HUD)

| key    | label  | meaning                                          |
| ------ | ------ | ------------------------------------------------ |
| base   | Base   | the number we keep multiplying by                |
| target | Target | the number we want to reach                      |
| log    | Log    | how many multiplications it takes (the exponent) |

## Storyboard

### Step 1 · The question · problem

**Title:** After how many doublings are there 1024 cells?

**Scene:** A jar with 1 `counter` (cell). A clock label "hour 0". `text` q: "1 → 1024 cells: ? hours" (tone unknown).

**Body:**

A jar starts with 1 cell. Every hour, each cell splits in two, so the number of cells doubles.

After how many hours will there be 1024 cells? You know what you multiply by, 2. You know where you want to end up, 1024. The <b>number of steps</b> is the unknown.

**Changes:** `+ jar with 1 cell` · `+ question`

**Metrics:** base = 2 · target = 1024 · log = ?

### Step 2 · Count the doublings · explore

**Title:** Count the jumps from 1

**Scene:** `table` "Hours | Cells": 0 | 1, 1 | 2, 2 | 4, 3 | 8, … , 10 | 1024, each row arriving with a "× 2" `jump`. The jar's cells double visually for the first few rows, then become a number. Row 10 highlights.

**Body:**

Count the doublings: 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024. That is <b>10</b> doublings.

In powers: $2^{10} = 1024$. The answer is the <b>exponent</b>, the number of times you multiply by 2.

**Changes:** `+ doubling table with × 2 jumps` · `~ hour 10 row highlighted`

**Metrics:** base = 2 · target = 1024 · log = 10

### Step 3 · Name it · insight

**Title:** $\log_2 1024 = 10$

**Scene:** Two `machine`s side by side. Left: input "10" → "2 to the power" → output "1024". Right (reversed arrows): input "1024" → "$\log_2$" → output "10". `text`: "$2^{10} = 1024$ ⇔ $\log_2 1024 = 10$", with base, exponent and result colour-matched across both.

**Body:**

The question "2 to what power gives 1024?" has a name: the <b>logarithm base 2</b> of 1024, written $\log_2 1024$. Its answer is 10.

$2^{10} = 1024$ and $\log_2 1024 = 10$ say <b>the same fact</b>. The power machine goes from exponent to result; the log machine goes back from result to exponent.

**Callout (concept):** $\log_b x = y$ means $b^y = x$. A log is an exponent.

**Changes:** `− jar` · `+ power machine and log machine` · `+ matched statements`

**Metrics:** base = 2 · target = 1024 · log = 10

### Step 4 · log₂ 32 · predict

**Title:** What is $\log_2 32$?

**Scene:** `text` "$\log_2 32$ = ?". On reveal: five chips "2 × 2 × 2 × 2 × 2" collapse to 32, the chips counted 1–5. A ghost "$32 \div 2 = 16$ ✗" crossed out (tone warn).

**Body:**

Ask: how many 2s multiply to make 32? $2 \times 2 \times 2 \times 2 \times 2 = 32$. That's five 2s, so $\log_2 32 = 5$.

It is not $32 \div 2 = 16$. A log counts <b>how many times</b> you multiply by the base. It never divides the number by the base.

**Callout (warn):** $\log_2 8$ is 3, not 4. Ask "2 to the what is 8?" and count the 2s.

**Changes:** `− machines` · `+ chips collapsing to 32` · `+ crossed-out 16`

**Metrics:** base = 2 · target = 32 · log = 5

**Interaction:** `predict`: "What is $\log_2 32$?" Choices: 16 · 5 · 30. Correct: 5. Hints: 16 → "That is 32 ÷ 2. How many 2s do you multiply to get 32?" · 30 → "That is 32 − 2. Count the doublings from 1: 2, 4, 8, 16, 32."

### Step 5 · Base 10 · explore

**Title:** $\log_{10}$ counts zeros

**Scene:** `table` "Number | as a power of 10 | $\log_{10}$": 10 | $10^1$ | 1, 100 | $10^2$ | 2, 1000 | $10^3$ | 3, 1,000,000 | $10^6$ | 6. The zeros in each number are highlighted and counted.

**Body:**

With base 10, each multiplication adds a zero. So $\log_{10} 1000 = 3$, because $10^3 = 1000$. And $\log_{10} 1{,}000{,}000 = 6$.

Base 10 is so common that calculators write it as plain <b>log</b>. When you see "log 1000" with no base, it usually means $\log_{10} 1000$.

**Changes:** `− chips` · `+ base-10 table with counted zeros`

**Metrics:** base = 10 · target = 1,000,000 · log = 6

### Step 6 · Special values · derive

**Title:** $\log_b 1 = 0$, $\log_b b = 1$, and logs below zero

**Scene:** The base-2 table from step 2 extends upward with rows from the laws-of-powers lesson: "$2^{-3} = \frac18$", "$2^{-2} = \frac14$", "$2^{-1} = \frac12$", "$2^0 = 1$", "$2^1 = 2$". Read right-to-left with log labels: "$\log_2 \frac18 = -3$", "$\log_2 1 = 0$", "$\log_2 2 = 1$". The rows for 1 and 2 glow.

**Body:**

Every log fact is a power fact read backwards. You found that $2^0 = 1$, so $\log_2 1 = 0$. And $2^1 = 2$, so $\log_2 2 = 1$. The same holds for any base $b$: <b>$\log_b 1 = 0$</b> and <b>$\log_b b = 1$</b>.

Negative exponents give fractions: $2^{-3} = \frac{1}{8}$, so $\log_2 \frac{1}{8} = -3$. A negative log means the number is <b>less than 1</b>.

**Callout (tip):** No power of 2 gives 0 or a negative number, so $\log_2 0$ and $\log_2 (-4)$ have no answer. Logs only take positive numbers.

**Changes:** `~ base-2 table extends to 2⁰ and negative powers` · `+ log labels on each row`

**Metrics:** base = 2 · target = 1/8 · log = −3

### Step 7 · In between · explore

**Title:** $\log_2 10$ is between 3 and 4

**Scene:** Two aligned scales (new `logScale` entity): top line "exponent" with even ticks 0, 1, 2, 3, 4, 5; bottom line "value" with ticks 1, 2, 4, 8, 16, 32 directly under them. A `dot` at value 10 on the bottom sits between 8 and 16; a vertical guide up to the top line lands between 3 and 4 (about 3.3).

**Body:**

10 is not a power of 2. But $2^3 = 8$ and $2^4 = 16$, and 10 lies between them. So $\log_2 10$ is <b>between 3 and 4</b>.

Calculators give $\log_2 10 \approx 3.32$. You already know it can't be 3 (too small) or 4 (too big), and that is often enough.

**Changes:** `− table` · `+ paired exponent and value scales` · `+ dot at 10 with guide`

**Metrics:** base = 2 · target = 10 · log = 3 to 4

**Interaction:** `slider`: target value from 1 to 64 on the bottom scale; the guide shows the log on the top scale, and the metric shows the two whole numbers it lies between (or the exact value at a power of 2).

### Step 8 · Different bases · technique

**Title:** Change the base, change the question

**Scene:** `panel` with three rows, each with its power fact beside it: "$\log_3 81 = 4$ ← $3^4 = 81$", "$\log_5 25 = 2$ ← $5^2 = 25$", "$\log_{10} \frac{1}{100} = -2$ ← $10^{-2} = \frac{1}{100}$". Each fact's base and exponent colour-matched.

**Body:**

Any positive number except 1 can be a base. For each log, turn it into a power question: "3 to the what is 81?" $3^4 = 81$, so $\log_3 81 = 4$.

$\log_{10} \frac{1}{100}$: "10 to the what is $\frac{1}{100}$?" $10^{-2} = \frac{1}{100}$, so the answer is $-2$. <b>Turning a log into a power question</b> works every time.

**Callout (concept):** Base 1 is never used: $1 \times 1 \times \ldots$ is always 1, so it can't reach any other number.

**Changes:** `− scales` · `+ panel of three logs with their power facts`

**Metrics:** base = 3 · target = 81 · log = 4

**Interaction:** `input`: "$\log_4 64$ = ?" Accepts 3. Hint: "4 × 4 = 16. Multiply by 4 once more."

### Step 9 · How many steps? · technique

**Title:** When do the cells pass 1000?

**Scene:** The doubling `table` again, now with "1000" marked between rows 9 (512) and 10 (1024). The `logScale` beside it shows 1000 between exponents 9 and 10. `text`: "$\log_2 1000 \approx 9.97$ → after 10 hours".

**Body:**

When does the jar first have more than 1000 cells? That asks for $\log_2 1000$. $2^9 = 512$ is too small and $2^{10} = 1024$ is enough.

So $\log_2 1000$ is between 9 and 10 (about 9.97). After 9 hours there are 512 cells; after 10 hours, 1024. The jar first has more than 1000 cells <b>after 10 hours</b>. Logs turn "how many steps of growth?" into one question.

**Changes:** `~ table returns with 1000 marked` · `+ log scale with 1000`

**Metrics:** base = 2 · target = 1000 · log = 9 to 10

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The power machine and log machine side by side, with "$2^{10} = 1024$ ⇔ $\log_2 1024 = 10$".

**Body:**

- $\log_b x$ asks: $b$ to what power gives $x$?
- $\log_b x = y$ and $b^y = x$ are the same fact.
- A log counts multiplications. It never divides.
- $\log_b 1 = 0$ and $\log_b b = 1$. Numbers less than 1 have negative logs.
- $\log_{10}$ (written "log") counts zeros. A log that isn't whole sits between two whole numbers.

**Callout (next):** Next: the laws of logarithms, each one an exponent law read backwards.

**Changes:** `~ summary view`

**Metrics:** base = 2 · target = 1024 · log = 10

## Recap

- $\log_b x = y \iff b^y = x$ (base $b > 0$, $b \ne 1$, and $x > 0$).
- $\log_b 1 = 0$, $\log_b b = 1$, $\log_b \frac{1}{b^n} = -n$.
- $\log_{10}$ of a power of 10 = the number of zeros.
- If $b^n < x < b^{n+1}$, then $n < \log_b x < n + 1$.

## Practice

1. Work out $\log_2 16$. — **Answer:** 4 — _Why:_ $2 \times 2 \times 2 \times 2 = 16$.
2. Work out $\log_{10} 100{,}000$. — **Answer:** 5 — _Why:_ $10^5 = 100{,}000$ (five zeros).
3. Work out $\log_3 81$. — **Answer:** 4 — _Why:_ $3^4 = 81$.
4. Work out $\log_5 1$ and $\log_2 \frac{1}{4}$. — **Answer:** 0 and $-2$ — _Why:_ $5^0 = 1$; $2^{-2} = \frac{1}{4}$.
5. A rumour starts with 1 person. Every hour, the number of people who know it triples. After how many hours do 729 people know it? — **Answer:** 6 hours — _Why:_ we need $\log_3 729$, and $3^6 = 729$.

## Visuals needed

- `table`: doubling table with "× 2" jumps; extended upward to negative powers with log labels.
- `machine`: a power machine and a log machine that run in opposite directions, with colour-matched base/exponent/result.
- Factor chips that collapse and get counted.
- **New** `logScale`: two aligned scales, a top "exponent" line with even spacing and a bottom "value" line with ticks at the matching powers ($1, b, b^2, \ldots$, uneven when read as values); a draggable/slider-bound value dot with a vertical guide reading off the exponent.
- `panel`, `text`: power facts beside log facts.

## Next up

`laws-of-logarithms`: since logs are exponents, every law of powers turns into a law of logs, and multiplying turns into adding.
