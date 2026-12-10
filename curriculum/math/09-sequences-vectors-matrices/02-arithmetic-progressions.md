---
id: arithmetic-progressions
module: 09-sequences-vectors-matrices
title: 'Arithmetic progressions: staircases'
summary: Add up 20 weeks of savings in one move by flipping a staircase.
level: advanced
minutes: 9
requires: [sequences-and-patterns, solving-linear-equations]
curricula:
  [CBSE 10, ICSE 10, IGCSE 0606, IB MYP 5 / DP AA SL 1.2, Common Core HSF-BF.A.2 / HSF-LE.A.2]
---

# Arithmetic progressions: staircases

## Why this matters

You save ₹10 in the first week, ₹15 in the second, ₹20 in the third, always ₹5 more than the week before. How much have you saved after 20 weeks? Adding 20 numbers one by one is slow. A clever flip of a picture does it in one step.

## Goals

1. Recognise an arithmetic progression, its first term $a$ and common difference $d$ (ticks at step 2)
2. Find any term with $a + (n - 1)d$ (ticks at step 3)
3. Add all the terms by pairing, $S_n = \tfrac{n}{2}(a + l)$ (ticks at step 7)

## Misconceptions this lesson fixes

- **"The 20th term is $a + 20d$"** → from term 1 to term 20 there are only 19 steps; the staircase shows it (steps 3–4).
- **"Pairing only works when the number of terms is even"** → we add a whole second copy instead of pairing inside one copy, so it always works (step 6).

## Metrics (HUD)

| key  | label      | meaning                    |
| ---- | ---------- | -------------------------- |
| a    | First term | the first amount           |
| d    | Difference | the amount added each time |
| last | Last term  | the term at position n     |
| sum  | Total      | all terms added together   |

## Storyboard

### Step 1 · The question · problem

**Title:** How much after 20 weeks?

**Scene:** A `chart` (bar chart) on `axes` x 60–740, y 80–400. Week labels 1, 2, 3 under the first three bars of heights 10, 15, 20 (scale 1 unit = 2.5 px; ₹105 fits). Bars 4–20 drawn as faint dashed outlines. `text` top-right "Total after 20 weeks = ₹?" (tone `unknown`).

**Body:**

You save ₹10 in week 1, ₹15 in week 2, ₹20 in week 3. Each week you save ₹5 more than the week before.

How much will you have saved <b>after 20 weeks</b>?

**Changes:** `+ bar chart, 3 solid bars, 17 dashed` · `+ question`

**Metrics:** a = ? · d = ? · last = ? · sum = ?

### Step 2 · Name it · explore

**Title:** Same step every time

**Scene:** Bars 1–5 solid (10, 15, 20, 25, 30). On top of each pair of neighbouring bars, a small `jump` labelled "+5". The bars together look like a staircase. `text` "10, 15, 20, 25, 30, …" above.

**Body:**

The savings make a <b>staircase</b>: every step goes up by the same amount, ₹5.

A sequence that adds the same number every time is an <b>arithmetic progression</b> (AP). The first term is called $a$ (here 10). The amount added each time is the <b>common difference</b> $d$ (here 5).

**Callout (concept):** AP = start at $a$, keep adding $d$. The difference can be negative too: 20, 17, 14, … has $d = -3$.

**Changes:** `~ bars 4–5 solid` · `+ "+5" jumps`

**Metrics:** a = 10 · d = 5 · last = ? · sum = ?

### Step 3 · Any term · derive

**Title:** How many steps to reach week n?

**Scene:** Bar 4 highlighted. A `panel` at right: "week 1: 10", "week 2: 10 + 5", "week 3: 10 + 5 + 5", "week 4: 10 + 5 + 5 + 5 = 10 + 3 × 5 = 25". The three "+5" jumps from bar 1 to bar 4 are numbered ①②③.

**Body:**

Week 4 is 10 plus three steps of 5: $10 + 3 \times 5 = 25$. Count the jumps: to reach position 4 you take <b>3</b> steps, not 4. The first term has no step before it.

So the term at position $n$ is <b>$a + (n - 1)d$</b>.

**Callout (insight):** The number of steps is always one less than the position, like fence panels and fence posts.

**Changes:** `+ panel with weeks 1–4` · `+ numbered jumps` · `~ bar 4 highlighted`

**Metrics:** a = 10 · d = 5 · last = 25 · sum = ?

### Step 4 · Predict week 20 · predict

**Title:** How much do you save in week 20?

**Scene:** Bar 20 outlined with "?" on top. `panel` adds "week 20: 10 + ? × 5".

**Body:**

Use the rule from the last step. How many steps of 5 are there between week 1 and week 20?

**Changes:** `+ bar 20 "?"` · `+ panel line for week 20`

**Metrics:** a = 10 · d = 5 · last = ? · sum = ?

**Interaction:** `predict`: "How much do you save in week 20?" Choices: **₹105** (correct), ₹110, ₹100. Hints: ₹110 → "That is 20 steps of 5. Count again: week 1 has no step before it, so week 20 is 19 steps up." · ₹100 → "That is 20 × 5. You forgot the starting ₹10, and there are 19 steps, not 20." Reveal: bar 20 fills to 105; panel "10 + 19 × 5 = 105".

**Callout (warn):** The $n$th term is $a + (n - 1)d$, not $a + nd$. Check with $n = 1$: you should get $a$ back.

### Step 5 · Gauss's flip · derive

**Title:** Add a staircase by flipping it

**Scene:** Small example on the left half. A staircase of unit `block`s: columns of height 1, 2, 3, 4, 5 (blocks 30 px), tone `given`. Then a second copy (tone `result`) rotates 180° and slides on top, so each column becomes 1 + 5, 2 + 4, 3 + 3, 4 + 2, 5 + 1 = 6 tall. Outline of a 5 × 6 rectangle appears. `panel`: "2 × (1 + 2 + 3 + 4 + 5) = 5 × 6 = 30", "1 + 2 + 3 + 4 + 5 = 30 ÷ 2 = 15".

**Body:**

Try a small one first: 1 + 2 + 3 + 4 + 5. Build it as a staircase of blocks. Now take a <b>second copy</b>, turn it upside down and fit it on top.

Every column is now 6 tall, and there are 5 columns. Two staircases make a $5 \times 6$ rectangle of 30 blocks. So one staircase is <b>30 ÷ 2 = 15</b>.

**Changes:** `− savings chart (dimmed)` · `+ block staircase 1–5` · `+ flipped copy` · `+ rectangle outline` · `+ panel`

**Metrics:** a = 1 · d = 1 · last = 5 · sum = 15

### Step 6 · Why it always works · prove

**Title:** Every column has the same height

**Scene:** The flipped-staircase picture for the savings: 20 columns. Bottom staircase heights 10, 15, …, 105 (tone `given`); flipped copy on top 105, 100, …, 10 (tone `result`). Each column labelled "115". A brace along the bottom "20 columns". `panel`: "2S = 20 × 115 = 2300", "S = 2300 ÷ 2 = 1150".

**Body:**

Going up the bottom staircase adds 5 each column. Going along the flipped copy takes 5 away each column. So every column stays the same height: <b>first + last</b> = 10 + 105 = 115.

Two copies make 20 columns of 115, which is 2300. One copy is half: <b>₹1150</b>. Because we used a whole second copy, it works for an odd number of terms too.

**Callout (insight):** Each column = first term + last term. That is why the flip makes a perfect rectangle.

**Changes:** `+ 20-column flipped staircase` · `+ column labels 115` · `~ panel to savings`

**Metrics:** a = 10 · d = 5 · last = 105 · sum = 1150

### Step 7 · The sum formula · derive

**Title:** Write the flip as a rule

**Scene:** `panel` lines: "$S_n$ = (number of terms × (first + last)) ÷ 2", "$S_n = \tfrac{n}{2}(a + l)$", "with $l = a + (n - 1)d$: $S_n = \tfrac{n}{2}\big(2a + (n - 1)d\big)$". The rectangle from step 6 stays, its width labelled $n$ and height $a + l$.

**Body:**

We write $S_n$ for the <b>sum</b> of the first $n$ terms ("S" for sum). The rectangle is $n$ columns wide and $a + l$ tall, where $l$ is the last term. Half of it is the sum:

<b>$S_n = \tfrac{n}{2}(a + l)$</b>. If you do not know the last term, put in $l = a + (n - 1)d$.

**Changes:** `+ panel with formula lines` · `+ labels n and a + l on rectangle`

**Metrics:** a = 10 · d = 5 · last = 105 · sum = 1150

### Step 8 · Gauss's puzzle · technique

**Title:** 1 + 2 + 3 + … + 100

**Scene:** A thin staircase of 100 columns (heights 1–100), flipped copy on top, columns labelled "101". `panel`: "n = 100, a = 1, l = 100", "S = 100 × 101 ÷ 2 = 5050".

**Body:**

A famous story says a young Carl Friedrich Gauss was asked to add the numbers 1 to 100, and answered in moments.

Here $n = 100$, $a = 1$, $l = 100$. The sum is $\tfrac{100}{2} \times 101 = $ <b>5050</b>.

**Changes:** `~ staircase to 100 columns` · `~ panel to 1–100`

**Metrics:** a = 1 · d = 1 · last = 100 · sum = 5050

**Interaction:** `input`: "Find 1 + 2 + … + 10." Answer 55 (tolerance 0).

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The savings staircase with its flipped copy and the formulas `text` "$l = a + (n - 1)d$" and "$S_n = \tfrac{n}{2}(a + l)$".

**Body:**

- An <b>arithmetic progression</b> starts at $a$ and adds the same $d$ each time.
- The $n$th term is $a + (n - 1)d$: there are $n - 1$ steps.
- Two copies of the staircase, one flipped, make a rectangle: $S_n = \tfrac{n}{2}(a + l)$.

**Callout (next):** Next: sequences that <b>multiply</b> by the same number each time grow much faster.

**Changes:** `− 100-column staircase` · `~ back to savings picture`

**Metrics:** a = 10 · d = 5 · last = 105 · sum = 1150

## Recap

- AP: first term $a$, common difference $d$; add $d$ each time.
- $n$th term: $l = a + (n - 1)d$.
- Sum: two copies, one flipped, make an $n$ by $(a + l)$ rectangle, so $S_n = \tfrac{n}{2}(a + l)$.
- Also $S_n = \tfrac{n}{2}\big(2a + (n - 1)d\big)$.

## Practice

1. Find the 10th term of 3, 7, 11, 15, … — **Answer:** 39 — _Why:_ $a = 3$, $d = 4$: $3 + 9 \times 4 = 39$.
2. Find 1 + 2 + 3 + … + 10. — **Answer:** 55 — _Why:_ $\tfrac{10}{2}(1 + 10) = 5 \times 11 = 55$.
3. Find the sum of the first 15 terms of 2, 5, 8, … — **Answer:** 345 — _Why:_ last term $2 + 14 \times 3 = 44$; $\tfrac{15}{2}(2 + 44) = 15 \times 23 = 345$.
4. Add the odd numbers 1 + 3 + 5 + … + 19. — **Answer:** 100 — _Why:_ there are 10 terms; $\tfrac{10}{2}(1 + 19) = 5 \times 20 = 100$.
5. A theatre has 20 seats in row 1 and 2 more in each row behind. There are 25 rows. How many seats in total? — **Answer:** 1100 — _Why:_ last row $20 + 24 \times 2 = 68$; $\tfrac{25}{2}(20 + 68) = 25 \times 44 = 1100$.

## Visuals needed

- `chart` (bar): up to 20 bars, solid or dashed outline, "?" label on a bar.
- `block`: unit blocks stacked into staircase columns; a whole staircase group can rotate 180° and translate (animated flip).
- `jump`: "+5" arcs between bar tops, numbered.
- `panel`: up to 4 lines.
- New: none beyond the vocabulary (the flipped staircase is two `block` groups or two `chart`s with one rotated).

## Next up

`geometric-progressions`: instead of adding the same amount, multiply by the same amount, and find a second clever trick to add the terms.
