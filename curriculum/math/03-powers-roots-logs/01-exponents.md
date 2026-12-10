---
id: exponents
module: 03-powers-roots-logs
title: Powers: repeated multiplication
summary: Fold a sheet of paper in half five times and count the layers. That count is a power, and powers grow astonishingly fast.
level: beginner
minutes: 8
requires: [multiplication-as-repeated-addition]
curricula: [CBSE 7, ICSE 7, Cambridge Lower Secondary 7, IGCSE, IB MYP 2, Common Core 6.EE.1]
---

# Powers: repeated multiplication

## Why this matters

Fold a sheet of paper in half, then in half again, five times. How many layers thick is it now? Every fold doubles the layers, and writing "2 × 2 × 2 × 2 × 2" gets long fast. Powers are a short way to write repeated multiplication, and they describe anything that keeps doubling, tripling or growing by tens.

## Goals

1. Write repeated multiplication as a power, and name the base and exponent (ticks at step 3)
2. Work out a power by multiplying, not by multiplying base × exponent (ticks at step 4)
3. Explain why a power of 10 is 1 followed by that many zeros (ticks at step 8)
4. See how fast powers grow compared with multiplication (ticks at step 9)

## Misconceptions this lesson fixes

- **"$2^3 = 6$"** → $2^3$ means three 2s multiplied, $2 \times 2 \times 2 = 8$; $2 \times 3$ is three 2s added (step 4).
- **"$2^3$ and $3^2$ are the same"** → 8 and 9: swapping base and exponent changes the answer (step 7).
- **"$5^1 = 1$" or "$5^1 = 0$"** → one factor of 5 is 5 (step 8).

## Metrics (HUD)

| key      | label    | meaning                               |
| -------- | -------- | ------------------------------------- |
| base     | Base     | the number being multiplied           |
| exponent | Exponent | how many times it appears as a factor |
| value    | Value    | the result                            |

## Storyboard

### Step 1 · The question · problem

**Title:** Fold paper in half 5 times. How many layers?

**Scene:** A `bar` (sheet of paper) shown edge-on as a single layer. `text` q: "5 folds → ? layers" (tone unknown). A small fold counter "folds: 0".

**Body:**

Take a sheet of paper. Fold it in half. Then fold the folded sheet in half again. Keep going until you have folded it 5 times.

How many layers of paper are in the stack now?

**Changes:** `+ one layer of paper` · `+ question 5 folds → ? layers`

**Metrics:** base = ? · exponent = ? · value = ?

### Step 2 · Doubling · explore

**Title:** Every fold doubles the layers

**Scene:** The `bar` folds three times, stacking: 1 → 2 → 4 → 8 layers (layers drawn as thin stacked strips). `table` builds alongside: "Folds | Layers": 0 | 1, 1 | 2, 2 | 4, 3 | 8. Each new row shows "× 2".

**Body:**

One fold: 2 layers. Two folds: each of those 2 layers is doubled, so 4. Three folds: 8.

Every fold <b>multiplies the layers by 2</b>. After 3 folds you have $2 \times 2 \times 2 = 8$ layers.

**Changes:** `~ paper folds three times` · `+ table rows for 0–3 folds`

**Metrics:** base = 2 · exponent = 3 · value = 8

### Step 3 · A short way to write it · insight

**Title:** $2 \times 2 \times 2 \times 2 \times 2 = 2^5$

**Scene:** Paper folds twice more: 16, then 32 layers; table rows 4 | 16, 5 | 32. `text` big: "2 × 2 × 2 × 2 × 2" with the five 2s bracketed and counted "5 twos", then morphing into "$2^5$". Labels with arrows: big 2 → "base", small raised 5 → "exponent (power, index)". Result "= 32" (tone result).

**Body:**

Five folds give $2 \times 2 \times 2 \times 2 \times 2 = 32$ layers. Mathematicians write this as $2^5$, said "2 to the power 5".

The big number, 2, is the <b>base</b>: the number being multiplied. The small raised number, 5, is the <b>exponent</b>: how many copies of the base are multiplied. The exponent is also called the <b>power</b> or <b>index</b>.

**Callout (concept):** A <b>power</b> is repeated multiplication: $2^5$ means five 2s multiplied together.

**Changes:** `~ paper folds to 32 layers` · `+ table rows 4 and 5` · `+ power notation with labels`

**Metrics:** base = 2 · exponent = 5 · value = 32

### Step 4 · What is $2^3$? · predict

**Title:** What is $2^3$?

**Scene:** `text` "$2^3$ = ?" (tone unknown). On reveal: three `counter` chips labelled 2 joined by "×" signs, collapsing: 2 × 2 = 4, 4 × 2 = 8 (tone result). A crossed-out ghost "2 × 3 = 6 ✗" (tone warn) beside it.

**Body:**

$2^3$ means three 2s <b>multiplied</b>: $2 \times 2 \times 2$. First $2 \times 2 = 4$, then $4 \times 2 = 8$. So $2^3 = 8$.

It is not $2 \times 3 = 6$. That would be three 2s <b>added</b>: $2 + 2 + 2$.

**Callout (warn):** The exponent counts how many times the base is multiplied. Never multiply the base by the exponent.

**Changes:** `− paper and table` · `+ 2 × 2 × 2 collapsing to 8` · `+ crossed-out 6`

**Metrics:** base = 2 · exponent = 3 · value = 8

**Interaction:** `predict`: "What is $2^3$?" Choices: 6 · 8 · 9. Correct: 8. Hints: 6 → "That is 2 × 3, three 2s added. A power multiplies: 2 × 2 × 2." · 9 → "That is 3 × 3. Which number is the base here?"

### Step 5 · A ladder of operations · derive

**Title:** Adding → multiplying → powers

**Scene:** Two rows, each a rung of a ladder:
"2 + 2 + 2 + 2 + 2 = 10 → 5 × 2" (counters in a row),
"2 × 2 × 2 × 2 × 2 = 32 → $2^5$" (the folded stack).
An arrow between rungs: "repeat it → new shorthand". The values 10 and 32 shown as two `bar`s of length 10 and 32 side by side.

**Body:**

Multiplication is a shorthand for repeated adding: five 2s added is $5 \times 2 = 10$.

A power is the next step up: a shorthand for repeated <b>multiplying</b>. Five 2s multiplied is $2^5 = 32$. Same five 2s, but multiplying grows much faster than adding.

**Changes:** `+ two-rung ladder` · `+ bars of 10 and 32`

**Metrics:** base = 2 · exponent = 5 · value = 32

### Step 6 · Squared and cubed · explore

**Title:** Why $3^2$ is "3 squared" and $2^3$ is "2 cubed"

**Scene:** Left: `grid` 3 × 3 forming a square, label "$3^2 = 3 \times 3 = 9$", "3 squared". Right: `isoCube` made of 2 × 2 × 2 small cubes, label "$2^3 = 2 \times 2 \times 2 = 8$", "2 cubed".

**Body:**

An exponent of 2 has its own name. $3^2 = 3 \times 3 = 9$, and 9 dots make a square 3 on each side. So $3^2$ is said "3 <b>squared</b>".

An exponent of 3 makes a cube: $2^3 = 2 \times 2 \times 2 = 8$ small blocks, 2 along each edge. So $2^3$ is said "2 <b>cubed</b>".

**Changes:** `− ladder` · `+ 3 × 3 square` · `+ 2 × 2 × 2 cube`

**Metrics:** base = 3 · exponent = 2 · value = 9

### Step 7 · Order matters · insight

**Title:** $2^3$ is not $3^2$

**Scene:** The 2 × 2 × 2 cube (8 blocks) and the 3 × 3 square (9 dots) side by side with "8 ≠ 9". Below, a second pair: `bar`s "$2^5 = 32$" and "$5^2 = 25$".

**Body:**

With adding and multiplying, order doesn't matter: $2 \times 3 = 3 \times 2$. Powers are different.

$2^3 = 8$ but $3^2 = 9$. And $2^5 = 32$ but $5^2 = 25$. Swapping the base and the exponent <b>changes the answer</b>, so read carefully which number is which.

**Changes:** `+ "8 ≠ 9" comparison` · `+ bars for 32 and 25`

**Metrics:** base = 2 · exponent = 3 · value = 8

### Step 8 · Powers of 10 · derive

**Title:** Count the zeros

**Scene:** `table`: "$10^1$ = 10", "$10^2$ = 10 × 10 = 100", "$10^3$ = 10 × 10 × 10 = 1000", "$10^6$ = 1,000,000". Each multiplication by 10 adds a zero, animated. The first row is highlighted: "$10^1$: one 10, so it is 10".

**Body:**

Each extra factor of 10 makes the number ten times bigger, which adds one zero on the end. So $10^3$ is 1 followed by <b>3 zeros</b>: 1000. And $10^6$ is 1 followed by 6 zeros: one million.

The smallest exponent here is 1. $10^1$ means one 10, multiplied by nothing else, so $10^1 = 10$. In the same way $5^1 = 5$: any number to the power 1 is itself.

**Changes:** `− shapes` · `+ powers of 10 table`

**Metrics:** base = 10 · exponent = 6 · value = 1,000,000

### Step 9 · How fast they grow · explore

**Title:** Ten folds give over a thousand layers

**Scene:** `chart` bar chart with two series for n = 1 to 10: "$2 \times n$" (short bars) and "$2^n$" (bars that shoot up: 2, 4, 8, 16, 32, 64, 128, 256, 512, 1024). Labels on the tallest bars.

**Body:**

Compare doubling with adding 2. After 10 steps, adding 2 each time gives $2 \times 10 = 20$. Doubling 10 times gives $2^{10} = 1024$.

That is why a folded sheet gets thick so quickly: 10 folds would make <b>1024 layers</b>. Growth by repeated multiplying is called <b>exponential growth</b>.

**Changes:** `− powers of 10 table` · `+ bar chart of 2 × n and 2ⁿ`

**Metrics:** base = 2 · exponent = 10 · value = 1024

**Interaction:** `slider`: exponent n from 1 to 10. Bars up to n are drawn, the paper stack shows $2^n$ layers, and the Exponent and Value metrics update live.

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** "$2^5 = 2 \times 2 \times 2 \times 2 \times 2 = 32$" with base and exponent labels; the 32-layer paper stack beside it.

**Body:**

- A power is repeated multiplication: $2^5 = 2 \times 2 \times 2 \times 2 \times 2 = 32$.
- The base is the number multiplied; the exponent says how many copies.
- $2^3 = 8$, not 6. Never multiply the base by the exponent.
- Squared means exponent 2; cubed means exponent 3.
- $10^n$ is 1 followed by $n$ zeros (the letter $n$ stands for any counting number). Any number to the power 1 is itself.

**Callout (next):** Next: what happens when you multiply or divide powers, and what $2^0$ could possibly mean.

**Changes:** `~ summary view`

**Metrics:** base = 2 · exponent = 5 · value = 32

## Recap

- $a^n$ means $n$ copies of $a$ multiplied together (letters stand for any numbers).
- Base = the number multiplied; exponent (power, index) = how many copies.
- $a^2$ is "$a$ squared", $a^3$ is "$a$ cubed".
- Order matters: $2^3 \neq 3^2$.
- $10^n$ = 1 followed by $n$ zeros; $a^1 = a$.

## Practice

1. Write $5 \times 5 \times 5$ as a power, and work it out. — **Answer:** $5^3 = 125$ — _Why:_ three 5s multiplied: $5 \times 5 = 25$, $25 \times 5 = 125$.
2. Work out $3^4$. — **Answer:** 81 — _Why:_ $3 \times 3 = 9$, $9 \times 3 = 27$, $27 \times 3 = 81$.
3. Which is bigger, $2^5$ or $5^2$? — **Answer:** $2^5$ — _Why:_ $2^5 = 32$ and $5^2 = 25$.
4. Write $10^5$ as an ordinary number. — **Answer:** 100,000 — _Why:_ five factors of 10 means 1 followed by five zeros.
5. A message is sent to 3 people. Each of them sends it to 3 new people, and so on. How many new people get it in the 4th round? — **Answer:** 81 — _Why:_ round 1: 3, round 2: $3 \times 3 = 9$, round 3: 27, round 4: $3^4 = 81$.

## Visuals needed

- `bar`: a paper strip shown edge-on that folds, doubling a stack of thin layers.
- `table`: folds → layers; powers of 10.
- `text`: power notation with "base" and "exponent" pointer labels; a product that collapses step by step.
- `grid` (3 × 3 square) and `isoCube` (2 × 2 × 2 of unit cubes).
- `chart`: grouped bar chart of $2 \times n$ vs $2^n$ for n = 1–10, bound to an exponent slider.

## Next up

`laws-of-exponents`: by counting factors you'll find shortcuts for multiplying and dividing powers, and discover what zero and negative exponents must mean.
