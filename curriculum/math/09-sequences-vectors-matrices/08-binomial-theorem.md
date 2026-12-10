---
id: binomial-theorem
module: 09-sequences-vectors-matrices
title: Pascal's triangle and the binomial theorem
summary: Expand (a + b) to any power by counting paths, not by multiplying brackets.
level: advanced
minutes: 10
requires: [combinations, expanding-brackets, exponents]
curricula: [CBSE 11, ICSE 11, IGCSE 0606, IB DP AA SL 1.9, Common Core HSA-APR.C.5 (+)]
---

# Pascal's triangle and the binomial theorem

## Why this matters

Multiplying out $(a + b)^4$ by hand means four brackets and a lot of bookkeeping. There is a shortcut: the numbers in front of each term are "choose" numbers, and they form a beautiful triangle. Along the way you will see why $(a + b)^2$ is <b>not</b> $a^2 + b^2$.

## Goals

1. See why $(a + b)^2 \ne a^2 + b^2$ using area (ticks at step 2)
2. Explain each term of $(a + b)^n$ as a choice from each bracket (ticks at step 4)
3. Build Pascal's triangle and prove its adding rule with paths (ticks at step 6)
4. Expand $(a + b)^n$ with ${}^nC_k$ coefficients (ticks at step 8)

## Misconceptions this lesson fixes

- **"$(a + b)^2 = a^2 + b^2$" (and $(a+b)^n = a^n + b^n$)** → a square of side $a + b$ has two extra $ab$ rectangles; with numbers, $(2 + 3)^2 = 25$, not 13 (step 2).
- **"The numbers in front come from nowhere / must be memorised"** → each one counts the ways to choose which brackets give $b$ (step 4).

## Metrics (HUD)

| key   | label       | meaning                                         |
| ----- | ----------- | ----------------------------------------------- |
| n     | Power       | how many brackets are multiplied                |
| terms | Products    | total number of single products before grouping |
| coeff | Coefficient | the number in front of the highlighted term     |

## Storyboard

### Step 1 · The question · problem

**Title:** What is $(a + b)^4$?

**Scene:** `text` at centre top: "$(a + b)^4 = (a + b)(a + b)(a + b)(a + b) = ?$" (tone `unknown`). Below, four bracket boxes in a row, each containing a red "$a$" tile and a blue "$b$" tile.

**Body:**

$(a + b)^4$ means four copies of $(a + b)$ multiplied together. Expanding it the long way takes many lines.

Is there a pattern that gives the answer straight away?

**Changes:** `+ question` · `+ four bracket boxes`

**Metrics:** n = 4 · terms = ? · coeff = ?

### Step 2 · A trap first · predict

**Title:** Is $(a + b)^2$ equal to $a^2 + b^2$?

**Scene:** A square of side $a + b$ (with $a = 2$, $b = 3$: a `grid` 5 × 5 of unit cells, 50 px each), side split 2 | 3 on both edges. Regions: top-left $2 \times 2$ red "$a^2$", bottom-right $3 \times 3$ blue "$b^2$", two $2 \times 3$ purple rectangles "$ab$". `panel` on the right.

**Body:**

Before going to power 4, check power 2. Many people believe $(a + b)^2 = a^2 + b^2$.

Test it with $a = 2$, $b = 3$. What is $(2 + 3)^2$, and does it match $2^2 + 3^2$?

**Changes:** `− bracket boxes` · `+ 5 × 5 square split into 4 regions` · `+ panel`

**Metrics:** n = 2 · terms = ? · coeff = ?

**Interaction:** `predict`: "Is $(2 + 3)^2$ equal to $2^2 + 3^2$?" Choices: **No: 25 vs 13** (correct), Yes, both are 13, Yes, both are 25. Hints: "both 13" → "$(2 + 3)^2 = 5^2$. What is $5 \times 5$?" · "both 25" → "$2^2 + 3^2 = 4 + 9$." Reveal: panel "$(2 + 3)^2 = 25$", "$2^2 + 3^2 = 13$", "missing: $2 \times (2 \times 3) = 12$"; the two purple rectangles flash.

**Callout (warn):** $(a + b)^2 = a^2 + 2ab + b^2$. The two $ab$ rectangles are always there. In the same way, $(a + b)^n$ for $n \ge 2$ is not $a^n + b^n$, apart from special values such as $a = 0$ or $b = 0$.

### Step 3 · One from each bracket · explore

**Title:** Every term is a choice

**Scene:** Three bracket boxes for $(a + b)^3$. A `tree` below grows 3 levels (one per bracket), each split into $a$ (left, red) or $b$ (right, blue). 8 leaves: aaa, aab, aba, abb, baa, bab, bba, bbb.

**Body:**

To expand $(a + b)(a + b)(a + b)$, you pick <b>one letter from each bracket</b> and multiply them. Do this in every possible way and add everything.

Each bracket gives 2 choices, so there are $2 \times 2 \times 2 = 8$ products: aaa, aab, aba, abb, baa, bab, bba, bbb.

**Changes:** `− square` · `+ three brackets` · `+ 3-level tree with 8 leaves`

**Metrics:** n = 3 · terms = 8 · coeff = ?

### Step 4 · Group the leaves · derive

**Title:** How many give $a^2b$?

**Scene:** The 8 leaves sort into 4 buckets (`group` rings) under the tree: "$a^3$" {aaa}, "$a^2b$" {aab, aba, baa}, "$ab^2$" {abb, bab, bba}, "$b^3$" {bbb}. Bucket counts 1, 3, 3, 1. `panel`: "$(a + b)^3 = a^3 + 3a^2b + 3ab^2 + b^3$".

**Body:**

aab, aba and baa are all equal to $a^2b$: order does not matter when you multiply. There are 3 of them because you <b>choose which 1 of the 3 brackets</b> gives the $b$: ${}^3C_1 = 3$.

So the number in front of each term, its <b>coefficient</b>, is a "choose" number: $1, 3, 3, 1$.

**Callout (insight):** The coefficient of $a^{n-k}b^k$ is ${}^nC_k$ (also written $\binom{n}{k}$): the number of ways to choose which $k$ brackets give $b$.

**Changes:** `+ four buckets` · `+ panel`

**Metrics:** n = 3 · terms = 8 · coeff = 3

### Step 5 · Paths make a triangle · explore

**Title:** Count paths down a triangle

**Scene:** A triangular lattice of nodes (rows 0–4) centred at x = 400, top node at y = 60, row spacing 70, node spacing 80. From each node, a step down-left is red ($a$), down-right is blue ($b$). Each node shows the number of paths from the top reaching it, filled row by row: 1; 1 1; 1 2 1; 1 3 3 1; 1 4 6 4 1.

**Body:**

Turn the choices into a walk. Start at the top. For each bracket, step down-left (pick $a$) or down-right (pick $b$).

Write in each spot how many different walks reach it. The rows come out as 1; 1 1; 1 2 1; 1 3 3 1. This is <b>Pascal's triangle</b>. We call the top row "row 0", so row 3 is the coefficients of $(a + b)^3$.

A walk of $n$ steps that ends at spot $k$ (counting spots from 0 at the left) took $k$ down-right steps. So the count there is ${}^nC_k$: choose which $k$ steps go right.

**Changes:** `− tree and buckets` · `+ path lattice with counts`

**Metrics:** n = 3 · terms = 8 · coeff = 3

### Step 6 · The adding rule · prove

**Title:** Why each number is the sum of the two above

**Scene:** Row 4, middle node "6" highlighted. Its two parent nodes in row 3 ("3" and "3") glow; all paths into the 6 are drawn, coloured by which parent they come through (3 through the left parent, 3 through the right). `panel`: "6 = 3 + 3", "${}^4C_2 = {}^3C_1 + {}^3C_2$", "${}^nC_k = {}^{n-1}C_{k-1} + {}^{n-1}C_k$".

**Body:**

Every walk into a spot must arrive from <b>one of the two spots above it</b>, its last step coming either from the upper-left or the upper-right. No walk comes through both.

So the paths to a spot = paths to the upper-left one + paths to the upper-right one. That is <b>Pascal's rule</b>: ${}^nC_k = {}^{n-1}C_{k-1} + {}^{n-1}C_k$.

**Changes:** `~ node 6 and its parents highlighted` · `+ paths into 6` · `+ panel`

**Metrics:** n = 4 · terms = 16 · coeff = 6

### Step 7 · Predict row 5 · predict

**Title:** Build the next row yourself

**Scene:** Row 5 added below with 6 empty nodes "?". Row 4 (1 4 6 4 1) above it.

**Body:**

Each new number is the sum of the two above it. The edges are always 1.

What is row 5?

**Changes:** `+ row 5 of "?" nodes`

**Metrics:** n = 5 · terms = 32 · coeff = ?

**Interaction:** `predict`: "Row 5 of Pascal's triangle is…" Choices: **1 5 10 10 5 1** (correct), 1 5 10 5 1, 1 4 10 10 4 1. Hints: "1 5 10 5 1" → "Row 5 has 6 numbers, one more than row 4." · "1 4 10 10 4 1" → "The second number is 1 + 4." Reveal: nodes fill with 1, 5, 10, 10, 5, 1.

### Step 8 · Expand · technique

**Title:** The binomial theorem

**Scene:** Lattice shrinks to the left (rows 0–5). `panel` at right: "$(a + b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$", "$(a + b)^n = \sum_{k=0}^{n} {}^nC_k\, a^{n-k} b^k$", then the worked example "$(x + 2)^3 = x^3 + 3x^2(2) + 3x(2^2) + 2^3 = x^3 + 6x^2 + 12x + 8$", "check $x = 1$: $3^3 = 27$ and $1 + 6 + 12 + 8 = 27$ ✓".

**Body:**

Read the coefficients from row $n$ of the triangle, then let the powers of $a$ go down while the powers of $b$ go up. This is the <b>binomial theorem</b> ("binomial" means two terms, like $a + b$):

$(a + b)^n = {}^nC_0 a^n + {}^nC_1 a^{n-1}b + \dots + {}^nC_n b^n$. The $\sum$ sign is short for "add these up for $k = 0, 1, \dots, n$". For $(x + 2)^3$: row 3 gives $x^3 + 6x^2 + 12x + 8$.

**Changes:** `~ lattice shrinks` · `+ panel with theorem and example`

**Metrics:** n = 4 · terms = 16 · coeff = 6

**Interaction:** `input`: "What is the coefficient of $x^2y^3$ in $(x + y)^5$?" Answer 10 (tolerance 0).

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Pascal's triangle rows 0–5 and `text` "$(a + b)^n = \sum {}^nC_k\, a^{n-k} b^k$".

**Body:**

- $(a + b)^n$: pick $a$ or $b$ from each of $n$ brackets, in every way, and add.
- The coefficient of $a^{n-k}b^k$ is ${}^nC_k$, the ways to choose which brackets give $b$.
- Pascal's triangle: each number is the sum of the two above, because each path arrives from one of them.
- $(a + b)^2 = a^2 + 2ab + b^2$, never $a^2 + b^2$.

**Callout (next):** Next, a new strand: numbers that do not live on the number line at all.

**Changes:** `− panel` · `~ triangle centred`

**Metrics:** n = 5 · terms = 32 · coeff = 10

## Recap

- Expanding = one choice per bracket, all combinations, then group like terms.
- Coefficient of $a^{n-k}b^k$ in $(a + b)^n$ is ${}^nC_k$.
- Pascal's rule: ${}^nC_k = {}^{n-1}C_{k-1} + {}^{n-1}C_k$ (paths arrive from one of two parents).
- $(a + b)^n \ne a^n + b^n$.

## Practice

1. Expand $(x + 1)^3$. — **Answer:** $x^3 + 3x^2 + 3x + 1$ — _Why:_ row 3 is 1 3 3 1, and every power of 1 is 1.
2. Expand $(x + 3)^2$. — **Answer:** $x^2 + 6x + 9$ — _Why:_ row 2 is 1 2 1: $x^2 + 2(3)x + 3^2$; not $x^2 + 9$.
3. Write row 6 of Pascal's triangle. — **Answer:** 1 6 15 20 15 6 1 — _Why:_ add neighbours in row 5 (1 5 10 10 5 1): 1+5, 5+10, 10+10, …
4. Find the coefficient of $x^2y^3$ in $(x + y)^5$. — **Answer:** 10 — _Why:_ choose which 3 of the 5 brackets give $y$: ${}^5C_3 = 10$.
5. Find the coefficient of $x^2$ in $(2x + 1)^4$. — **Answer:** 24 — _Why:_ the term is ${}^4C_2 (2x)^2 (1)^2 = 6 \times 4x^2 = 24x^2$.

## Visuals needed

- `grid` 5 × 5 split into 4 coloured regions with labels (area model of $(a + b)^2$).
- `tile`: small red "$a$" and blue "$b$" tiles inside bracket boxes.
- `tree`: 3 levels of binary branching, red/blue edges, leaf labels; leaves can move into `group` buckets.
- New: `pathLattice`: triangular lattice of nodes (rows 0–n), each node with a number; edges down-left (red) and down-right (blue); can highlight a node, its two parents, and draw all paths into a node coloured by last step.
- `panel`: up to 4 lines.

## Next up

`complex-numbers`: what number, multiplied by itself, gives −1? A quarter turn off the number line answers it.
