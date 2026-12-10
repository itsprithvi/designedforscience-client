---
id: expanding-brackets
module: 04-algebra
title: Expanding brackets with area
summary: Cut a rectangle into pieces and see why the number outside a bracket multiplies everything inside.
level: intermediate
minutes: 9
requires: [simplifying-expressions, multiplying-and-dividing-integers, exponents]
curricula: [CBSE 8, ICSE 8, IGCSE, IB MYP 3, Common Core 7.EE.A.1]
---

# Expanding brackets with area

## Why this matters

A garden is 3 m wide. Its length is a lawn of unknown length $x$ m plus a 4 m flower bed. Its area is $3(x + 4)$. Removing the bracket, called expanding, turns this into pieces you can add, and a picture shows exactly how.

## Goals

1. Brackets mean "treat this as one number" (ticks at step 2)
2. $a(b + c) = ab + ac$: the outside number multiplies every term inside (ticks at step 3)
3. Handle minus signs inside and outside the bracket (ticks at step 6)
4. Expand two brackets with a 2 × 2 area grid (ticks at step 8)

## Misconceptions this lesson fixes

- **"$3(x + 4) = 3x + 4$"** → the area picture has two pieces, $3x$ and $3 \times 4 = 12$ (steps 3–4).
- **"$-2(x - 5) = -2x - 10$"** → a negative times a negative is positive, so it is $+10$; check with a number (step 6).
- **"$(x + 2)(x + 3) = x^2 + 6$"** → the grid has four pieces, not two (step 7).

## Metrics (HUD)

| key    | label  | meaning                            |
| ------ | ------ | ---------------------------------- |
| x      | $x$    | current value of $x$ (when chosen) |
| before | Before | value of the bracketed form        |
| after  | After  | value of the expanded form         |

## Storyboard

### Step 1 · The question · problem

**Title:** What is the area of this garden?

**Scene:** `polygon` g1: a rectangle 3 units tall, its long side drawn as a green lawn of length $x$ plus a pink flower bed of length 4 (no line between them yet). Labels: height "3", top "$x + 4$". `text` q: "Area $= 3(x + 4) = ?$".

**Body:**

A garden is 3 m wide. Its length is a lawn of $x$ m plus a flower bed of 4 m, so $x + 4$ m in total.

Area of a rectangle is width × length, so the area is $3(x + 4)$. Can we write it <b>without the bracket</b>?

**Changes:** `+ garden rectangle` · `+ labels` · `+ question`

**Metrics:** x = ? · before = ? · after = ?

### Step 2 · Brackets · explore

**Title:** A bracket means "one number"

**Scene:** The top label "$x + 4$" gets a curly brace over the whole length. `text` note: "$3(x + 4)$ means $3 \times (x + 4)$".

**Body:**

A bracket says: <b>treat what is inside as one number</b>. $3(x + 4)$ means 3 times the whole of $x + 4$.

As with $3x$, the $\times$ sign is hidden when a number touches a bracket.

**Changes:** `+ brace over length` · `+ note`

**Metrics:** x = ? · before = ? · after = ?

### Step 3 · Cut it · derive

**Title:** Cut the rectangle in two

**Scene:** A dashed `segment` splits g1 where lawn meets flower bed. Two parts get area labels: lawn "$3 \times x = 3x$", bed "$3 \times 4 = 12$". `panel` p1: "$3(x + 4)$" → "$= 3x + 12$".

**Body:**

Cut the garden where the lawn meets the flowers. The lawn is $3$ by $x$, area $3x$. The flower bed is $3$ by $4$, area $12$.

The whole is the two parts together. So <b>$3(x + 4) = 3x + 12$</b>. The 3 multiplied both the $x$ and the 4.

**Callout (concept):** This is the splitting rule (the distributive law): $a(b + c) = ab + ac$. Removing the bracket is called **expanding**.

**Changes:** `+ cut line` · `+ part areas` · `+ panel p1`

**Metrics:** x = ? · before = ? · after = ?

### Step 4 · Check yourself · predict

**Title:** What is $5(x + 2)$?

**Scene:** New rectangle g2: height 5, length $x + 2$, already cut. Area labels hidden ("?"). After the answer they show "$5x$" and "$10$".

**Body:**

The rectangle is 5 tall and $x + 2$ long. Expand $5(x + 2)$.

The two pieces are $5 \times x = 5x$ and $5 \times 2 = 10$. So $5(x + 2) =$ <b>$5x + 10$</b>.

**Callout (warn):** The outside number multiplies <b>every</b> term inside. $5(x + 2)$ is not $5x + 2$: the 2-wide piece is still 5 tall.

**Changes:** `− garden` · `+ rectangle g2` · `~ labels revealed`

**Metrics:** x = ? · before = ? · after = ?

**Interaction:** `predict`: "$5(x + 2) = ?$" Choices: $5x + 2$, $5x + 10$, $7x$. Correct: $5x + 10$. Hints: $5x + 2$ → "Look at the small piece. It is 5 tall and 2 wide." $7x$ → "$5x$ and $10$ are unlike terms; they cannot merge."

### Step 5 · A minus inside · technique

**Title:** Taking a strip away: $4(x - 3)$

**Scene:** Rectangle g3: height 4, length $x$ (area "$4x$"). A strip 4 by 3 at the right end is shaded red and slides off. Remaining part labelled "$4(x - 3)$". `panel` p2: "$4(x - 3) = 4x - 12$".

**Body:**

Start with a rectangle 4 by $x$: area $4x$. Now cut off a strip 4 by 3, area 12.

What is left is 4 by $x - 3$. So <b>$4(x - 3) = 4x - 12$</b>. The 4 still multiplies both terms; the minus sign stays with the 3.

**Changes:** `− g2` · `+ rectangle g3` · `~ red strip slides away` · `+ panel p2`

**Metrics:** x = ? · before = ? · after = ?

### Step 6 · A minus outside · technique

**Title:** $-2(x - 5)$ and the sign rules

**Scene:** Area pictures cannot show negative lengths, so switch to a `grid` g4 of 1 row × 2 columns (a multiplication table). Row header "$-2$"; column headers "$x$" and "$-5$". Cells fill: "$-2x$", then "$+10$". `panel` p3: "$-2(x - 5) = -2x + 10$". Then a check line: "$x = 7$: $-2 \times (2) = -4$ and $-14 + 10 = -4$ ✓".

**Body:**

Lengths cannot be negative, so we keep the same idea in a table. $-2$ times $x$ is $-2x$.

$-2$ times $-5$: a negative times a negative is <b>positive</b>, so $+10$. Answer: $-2x + 10$. Check with $x = 7$: both forms give $-4$.

**Changes:** `− g3` · `+ grid g4` · `+ panel p3` · `+ check line`

**Metrics:** x = 7 · before = −4 · after = −4

### Step 7 · Two brackets · explore

**Title:** $(x + 2)(x + 3)$: a rectangle with two cuts

**Scene:** Rectangle g5: width $x + 2$ (bottom: $x$ then 2), height $x + 3$ (side: $x$ then 3). One vertical and one horizontal cut make four pieces: $x$ by $x$ (labelled "$x^2$"), $x$ by 3 ("$3x$"), 2 by $x$ ("$2x$"), 2 by 3 ("$6$").

**Body:**

Now both sides have two parts. Cut both ways and you get <b>four pieces</b>.

The big corner is a square with side $x$. Its area is $x \times x$. As with powers of numbers, we write this $x^2$ and say "$x$ squared". The others are $3x$, $2x$ and $6$.

**Changes:** `− grid g4` · `+ rectangle g5 with four pieces`

**Metrics:** x = ? · before = ? · after = ?

### Step 8 · Collect · technique

**Title:** Add the four pieces

**Scene:** `panel` p4: "$(x + 2)(x + 3)$" → "$= x^2 + 3x + 2x + 6$" → "$= x^2 + 5x + 6$". The two strip pieces ($3x$ and $2x$) glow together. A `slider` sets $x$ and the rectangle resizes; HUD shows both forms.

**Body:**

Add the pieces: $x^2 + 3x + 2x + 6$. The two strips are like terms: $3x + 2x = 5x$.

So <b>$(x + 2)(x + 3) = x^2 + 5x + 6$</b>. Check with $x = 1$: $3 \times 4 = 12$ and $1 + 5 + 6 = 12$.

**Callout (tip):** Every term in the first bracket meets every term in the second. Two terms times two terms gives four products.

**Changes:** `+ panel p4` · `+ slider`

**Metrics:** x = 1 · before = 12 · after = 12

**Interaction:** `slider` $x$ from 1 to 6, step 1. The rectangle resizes; metrics `before` $= (x+2)(x+3)$ and `after` $= x^2 + 5x + 6$ always match (e.g. $x = 4$: 42 and 42).

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Garden g1 with its two parts ($3x$, $12$) on the left; four-piece rectangle g5 on the right with "$x^2 + 5x + 6$".

**Body:**

- A number outside a bracket <b>multiplies every term inside</b>: $3(x + 4) = 3x + 12$.
- Signs follow the integer rules: $-2(x - 5) = -2x + 10$.
- Two brackets: every term meets every term, then collect like terms.
- $x \times x$ is written $x^2$, the area of a square of side $x$.

**Callout (next):** Next: squaring a whole bracket, $(a + b)^2$, and other patterns worth spotting.

**Changes:** `~ summary view`

**Metrics:** x = 1 · before = 12 · after = 12

## Recap

- $a(b + c) = ab + ac$: the outside number multiplies every term inside.
- A minus sign belongs to the term after it; use the sign rules for integers.
- $(x + p)(x + q)$ makes four area pieces; add them and collect like terms.
- Check any expansion by putting a small number in for $x$.

## Practice

1. Expand $2(x + 5)$. — **Answer:** $2x + 10$ — _Why:_ $2 \times x = 2x$ and $2 \times 5 = 10$.
2. Expand $6(y - 2)$. — **Answer:** $6y - 12$ — _Why:_ $6 \times y = 6y$ and $6 \times (-2) = -12$.
3. Expand $-3(a + 4)$. — **Answer:** $-3a - 12$ — _Why:_ $-3 \times a = -3a$ and $-3 \times 4 = -12$.
4. Expand and simplify $3(2x + 1) + 2(x - 4)$. — **Answer:** $8x - 5$ — _Why:_ $6x + 3 + 2x - 8 = 8x - 5$.
5. A photo is $(x + 5)$ cm long and $(x + 2)$ cm wide. Write its area without brackets. — **Answer:** $x^2 + 7x + 10$ cm² — _Why:_ the four pieces are $x^2$, $2x$, $5x$ and $10$; $2x + 5x = 7x$.

## Visuals needed

- `polygon`: rectangles with side labels split into parts; dashed cut lines; per-piece area labels; a strip that slides away.
- `segment`: dashed cut lines.
- `grid`: 1 × 2 and 2 × 2 multiplication tables with row/column headers and cell labels (for negative terms).
- `panel`: expansion steps.
- `slider` binding rectangle size to $x$.

## Next up

`algebraic-identities`: expanding $(a + b)^2$ and $(a + b)(a - b)$ with the same area pictures gives patterns that are true for every number.
