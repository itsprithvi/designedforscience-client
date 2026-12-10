---
id: laws-of-logarithms
module: 03-powers-roots-logs
title: Laws of logarithms
summary: Logs are exponents, so every law of powers becomes a law of logs, and multiplying big numbers turns into adding small ones.
level: beginner
minutes: 10
requires: [logarithms]
curricula:
  [
    ICSE 9,
    IGCSE Additional Mathematics,
    IB MYP 5,
    IB DP Mathematics,
    A-Level Mathematics,
    Common Core HSF-LE.A.4,
    Common Core HSF-BF.B.5
  ]
---

# Laws of logarithms

## Why this matters

Before calculators, scientists multiplied huge numbers by adding. They looked up each number in a book of logarithms, added the logs, and looked the answer back up. That trick works because logs are exponents, and exponents add when you multiply. In this lesson you derive every law of logs from a law of powers you already trust.

## Goals

1. Derive the product law $\log_b(xy) = \log_b x + \log_b y$ (ticks at step 3)
2. Derive the quotient and power laws (ticks at step 6)
3. Avoid the "log of a sum" mistake (ticks at step 7)
4. Derive and use the change-of-base law (ticks at step 8)

## Misconceptions this lesson fixes

- **"$\log(x + y) = \log x + \log y$"** → $\log_2(8 + 8) = 4$, but $\log_2 8 + \log_2 8 = 6$; the product law is about ×, not + (step 7).
- **"$\frac{\log x}{\log y} = \log \frac{x}{y}$"** → the log of a quotient is a subtraction of logs (step 7).
- **Log laws are separate facts to memorise** → each is an exponent law read backwards (steps 3–6).

## Metrics (HUD)

| key  | label  | meaning                 |
| ---- | ------ | ----------------------- |
| x    | x      | the first number        |
| y    | y      | the second number       |
| logs | Logs   | the logs being combined |
| out  | Result | the answer              |

## Storyboard

### Step 1 · The question · problem

**Title:** Multiply 32 × 64 using only addition?

**Scene:** `text` "32 × 64 = ?" (tone unknown). Beside it a `table` "n | $2^n$" for n = 0 to 12: 1, 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024, 2048, 4096. A note: "rule: you may only add".

**Body:**

Here is a table of powers of 2. Can you work out $32 \times 64$ without multiplying, using only this table and <b>addition</b>?

This is the idea behind log tables, which scientists used for 350 years.

**Changes:** `+ question` · `+ table of powers of 2`

**Metrics:** x = 32 · y = 64 · logs = ? · out = ?

### Step 2 · Look up, add, look back · explore

**Title:** 5 + 6 = 11, and $2^{11} = 2048$

**Scene:** In the `table`, row "5 | 32" and row "6 | 64" highlight. Their n values fly out and add: "5 + 6 = 11". Row "11 | 2048" highlights. `text` becomes "32 × 64 = 2048" (tone result).

**Body:**

Look up 32: it is $2^5$. Look up 64: it is $2^6$. Add the exponents: $5 + 6 = 11$. Look up $2^{11}$: it is 2048.

So $32 \times 64 = 2048$, and the only sum you did was $5 + 6$. In log words: $\log_2 32 = 5$, $\log_2 64 = 6$, and $\log_2 2048 = 11$.

**Changes:** `~ rows 5, 6 and 11 highlighted` · `+ addition 5 + 6 = 11` · `~ answer shown`

**Metrics:** x = 32 · y = 64 · logs = 5 + 6 · out = 2048

### Step 3 · Product law · derive

**Title:** Multiplying numbers adds their logs

**Scene:** Two columns linked by arrows. Left, "powers": "$b^m \times b^n = b^{m+n}$". Right, "logs": "$\log_b(xy) = \log_b x + \log_b y$". Between them: "$x = b^m$ means $\log_b x = m$", "$y = b^n$ means $\log_b y = n$", "$xy = b^{m+n}$ means $\log_b(xy) = m + n$". A `panel` "Laws of logs" gets line 1.

**Body:**

Letters written side by side mean multiply: $xy$ means $x \times y$. Say $x = b^m$ and $y = b^n$. Then $\log_b x = m$ and $\log_b y = n$. By the product law for powers, $xy = b^m \times b^n = b^{m+n}$.

So $\log_b(xy) = m + n$, which is $\log_b x + \log_b y$. <b>The log of a product is the sum of the logs.</b> It is the exponent law, read backwards.

**Changes:** `− power table` · `+ power law ↔ log law diagram` · `+ panel line 1`

**Metrics:** x = b^m · y = b^n · logs = m + n · out = b^(m+n)

### Step 4 · Try it · predict

**Title:** What is $\log_2(8 \times 16)$?

**Scene:** `text` "$\log_2(8 \times 16)$ = ?". On reveal: "$\log_2 8 + \log_2 16 = 3 + 4 = 7$", and the check "$8 \times 16 = 128 = 2^7$ ✓".

**Body:**

Use the product law: $\log_2(8 \times 16) = \log_2 8 + \log_2 16 = 3 + 4 = 7$.

Check directly: $8 \times 16 = 128$, and $2^7 = 128$. Both routes give <b>7</b>.

**Changes:** `~ new question` · `+ worked answer and check`

**Metrics:** x = 8 · y = 16 · logs = 3 + 4 · out = 7

**Interaction:** `predict`: "What is $\log_2(8 \times 16)$?" Choices: 7 · 12 · 128. Correct: 7. Hints: 12 → "That multiplies the logs, 3 × 4. The product law adds them." · 128 → "128 is 8 × 16 itself. The log asks: 2 to what power gives 128?"

### Step 5 · Quotient law · derive

**Title:** Dividing numbers subtracts their logs

**Scene:** Same two-column layout. Left: "$b^m \div b^n = b^{m-n}$". Right: "$\log_b\left(\frac{x}{y}\right) = \log_b x - \log_b y$". Example strip: "$\log_2 \frac{64}{8} = 6 - 3 = 3$; $\frac{64}{8} = 8 = 2^3$ ✓". Panel line 2.

**Body:**

Again let $x = b^m$ and $y = b^n$. Dividing powers subtracts exponents: $\frac{x}{y} = b^{m-n}$. So $\log_b \frac{x}{y} = m - n$.

<b>The log of a quotient is the difference of the logs.</b> Example: $\log_2 \frac{64}{8} = 6 - 3 = 3$, and indeed $64 \div 8 = 8 = 2^3$.

**Changes:** `~ diagram shows quotient laws` · `+ example` · `+ panel line 2`

**Metrics:** x = 64 · y = 8 · logs = 6 − 3 · out = 3

### Step 6 · Power law · derive

**Title:** A power inside the log comes out in front

**Scene:** Left: "$(b^m)^k = b^{m \times k}$". Right: "$\log_b(x^k) = k \log_b x$". Example strip: "$\log_2(8^5) = 5 \times \log_2 8 = 5 \times 3 = 15$". Chips: five groups of three 2s, counted to 15. Panel line 3.

**Body:**

If $x = b^m$, then $x^k = (b^m)^k = b^{m \times k}$, so $\log_b(x^k) = m \times k = k \times \log_b x$. (We write $k \times \log_b x$ as $k \log_b x$.)

<b>A power inside a log becomes a multiplier outside.</b> Example: $8^5$ is five groups of three 2s, fifteen 2s in all, so $\log_2(8^5) = 5 \times 3 = 15$.

**Changes:** `~ diagram shows power laws` · `+ example with chips` · `+ panel line 3`

**Metrics:** x = 8 · y = — · logs = 5 × 3 · out = 15

### Step 7 · Sums don't split · insight

**Title:** $\log(x + y)$ has no shortcut

**Scene:** `panel` comparison. Correct: "$\log_2(8 + 8) = \log_2 16 = 4$" (tone result). Crossed out: "$\log_2 8 + \log_2 8 = 3 + 3 = 6$ ✗" (tone warn), with a note "that is $\log_2(8 \times 8) = \log_2 64 = 6$". Second crossed-out line: "$\frac{\log_2 64}{\log_2 8} = \frac{6}{3} = 2$, but $\log_2 \frac{64}{8} = 3$ ✗".

**Body:**

The product law turns a <b>product</b> into a sum. It says nothing about the log of a sum. $\log_2(8 + 8) = \log_2 16 = 4$, but $\log_2 8 + \log_2 8 = 6$, which is the log of $8 \times 8$.

In the same way, dividing two logs is not the log of a division. $\log_2 \frac{64}{8} = 3$, but $\frac{\log_2 64}{\log_2 8} = 2$.

**Callout (warn):** $\log(x + y) \ne \log x + \log y$. Check every step against a law: ×→+, ÷→−, power→multiplier.

**Changes:** `− diagram` · `+ correct and crossed-out comparisons`

**Metrics:** x = 8 · y = 8 · logs = ? · out = 4

### Step 8 · Change of base · derive

**Title:** Switch to a base your calculator has

**Scene:** `panel` derivation, one line at a time: "Let $y = \log_b x$, so $b^y = x$." → "Take $\log_c$ of both sides: $\log_c(b^y) = \log_c x$." → "Power law: $y \log_c b = \log_c x$." → "$y = \dfrac{\log_c x}{\log_c b}$." Panel line 4: "$\log_b x = \dfrac{\log_c x}{\log_c b}$". Example: "$\log_8 64 = \dfrac{\log_2 64}{\log_2 8} = \dfrac{6}{3} = 2$; $8^2 = 64$ ✓".

**Body:**

Say $y = \log_b x$, so $b^y = x$. Take the log in any other base $c$ of both sides: $\log_c(b^y) = \log_c x$. The power law turns the left side into $y \times \log_c b$.

Divide: $y = \frac{\log_c x}{\log_c b}$. So <b>$\log_b x = \frac{\log_c x}{\log_c b}$</b>. Example: $\log_8 64 = \frac{6}{3} = 2$, and $8^2 = 64$.

**Callout (tip):** This is how a calculator with only a "log" (base 10) button finds $\log_2 1000 = \frac{\log 1000}{\log 2} \approx \frac{3}{0.301} \approx 9.97$.

**Changes:** `− comparisons` · `+ change-of-base derivation` · `+ panel line 4`

**Metrics:** x = 64 · y = — · logs = 6 ÷ 3 · out = 2

### Step 9 · The slide rule · explore

**Title:** Adding lengths multiplies numbers

**Scene:** Two `logScale` strips, one above the other, both marked 1, 2, 4, 8, 16, 32, 64, 128 at equal spacing (positions 0–7). The top strip slides right so its 1 sits above the bottom strip's 4. Then the top strip's 8 sits above the bottom's 32 (highlighted): "4 × 8 = 32". Lengths labelled "2 units + 3 units = 5 units".

**Body:**

On a log scale, each number sits at a distance equal to its log. 4 is at distance 2, 8 at distance 3. Slide one scale along the other to <b>add</b> the two distances: $2 + 3 = 5$.

At distance 5 sits 32. So $4 \times 8 = 32$. This is a <b>slide rule</b>, the "calculator" engineers used until the 1970s. It is the product law, made of wood.

**Changes:** `− panel` · `+ two sliding log scales`

**Metrics:** x = 4 · y = 8 · logs = 2 + 3 · out = 32

**Interaction:** `drag`: the learner drags the top scale to line its 1 up with any number on the bottom; every pair of aligned numbers shows a true product.

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The four-line "Laws of logs" panel, each line beside the exponent law it came from.

**Body:**

- $\log_b(xy) = \log_b x + \log_b y$ (from $b^m \times b^n = b^{m+n}$).
- $\log_b \frac{x}{y} = \log_b x - \log_b y$ (from $b^m \div b^n = b^{m-n}$).
- $\log_b(x^k) = k \log_b x$ (from $(b^m)^k = b^{m \times k}$).
- $\log_b x = \frac{\log_c x}{\log_c b}$ (change of base).
- No law splits $\log(x + y)$.

**Callout (next):** Next: graphs of growth. You'll draw $y = 2^x$ and see that the log graph is its mirror image.

**Changes:** `~ summary view`

**Metrics:** x = ? · y = ? · logs = ? · out = ?

## Recap

- Logs turn × into +, ÷ into −, and powers into multipliers.
- Every log law is an exponent law read backwards.
- Change of base: $\log_b x = \frac{\log_c x}{\log_c b}$.
- $\log(x + y)$ cannot be split.

## Practice

1. Write $\log_2 4 + \log_2 8$ as a single log and work it out. — **Answer:** $\log_2 32 = 5$ — _Why:_ product law: $4 \times 8 = 32$; or $2 + 3 = 5$.
2. Work out $\log_{10} 5 + \log_{10} 20$. — **Answer:** 2 — _Why:_ $\log_{10}(5 \times 20) = \log_{10} 100 = 2$.
3. Work out $\log_2 96 - \log_2 3$. — **Answer:** 5 — _Why:_ quotient law: $\log_2 \frac{96}{3} = \log_2 32 = 5$.
4. Work out $\log_2(8^5)$ using the power law. — **Answer:** 15 — _Why:_ $5 \times \log_2 8 = 5 \times 3 = 15$.
5. Find $\log_4 32$ exactly, using change of base to base 2. — **Answer:** $\frac{5}{2}$ — _Why:_ $\frac{\log_2 32}{\log_2 4} = \frac{5}{2}$; check with the power law: $2 \times \log_4 32 = \log_4(32^2) = \log_4 1024 = 5$, because $4^5 = 1024$.

## Visuals needed

- `table`: powers of 2 with highlightable rows whose exponents can fly out and add.
- Two-column "power law ↔ log law" diagram (`panel`s with linking arrows).
- `panel`: growing "Laws of logs" list; line-by-line change-of-base derivation; crossed-out wrong lines (tone warn).
- **New** `logScale` (also used in `logarithms`): here two strips with equally spaced powers that can slide against each other, highlighting aligned pairs as products.
- Factor chips grouped and counted for the power law.

## Next up

`exponential-and-log-graphs`: you'll draw growth like $2^x$ as a curve and see that the log curve is the same picture reflected, because a log undoes a power.
