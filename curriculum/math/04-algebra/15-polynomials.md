---
id: polynomials
module: 04-algebra
title: Polynomials; remainder and factor theorems
summary: Find the remainder of a polynomial division without dividing, and use it to hunt down factors.
level: intermediate
minutes: 10
requires: [quadratic-formula]
curricula:
  [CBSE 9, CBSE 10, ICSE 10, IGCSE Additional Maths, IB MYP 5, Common Core A-APR.B.2, A-APR.A.1]
---

# Polynomials; remainder and factor theorems

## Why this matters

$17 \div 5$ is 3 with remainder 2. Expressions can be divided too, and they also leave remainders. Surprisingly, you can find the remainder of a long polynomial division by substituting one number. That shortcut also tells you when a bracket is a factor, which lets you crack equations with $x^3$.

## Goals

1. A polynomial is a sum of terms like $5x^3$; its degree is the highest power (ticks at step 2)
2. Dividend = divisor × quotient + remainder, for numbers and for polynomials (ticks at step 4)
3. Remainder theorem: dividing $p(x)$ by $(x - a)$ leaves remainder $p(a)$ (ticks at step 6)
4. Factor theorem: $(x - a)$ is a factor exactly when $p(a) = 0$ (ticks at step 8)

## Misconceptions this lesson fixes

- **"For the divisor $(x + 2)$, substitute $x = 2$"** → $x + 2 = x - (-2)$, so $a = -2$ (step 6).
- **"$\frac{1}{x}$ and $\sqrt{x}$ terms are fine in a polynomial"** → powers must be whole numbers 0, 1, 2, … (step 2).
- **"The remainder can be any expression"** → dividing by $(x - a)$ always leaves a plain number (step 4).

## Metrics (HUD)

| key  | label     | meaning                         |
| ---- | --------- | ------------------------------- |
| deg  | Degree    | highest power of $x$            |
| quot | Quotient  | how many times the divisor fits |
| rem  | Remainder | what is left over               |

## Storyboard

### Step 1 · The question · problem

**Title:** What is left over?

**Scene:** `text` e1: "$(x^3 + 2x^2 - 5x + 1) \div (x - 2)$". `text` q: "remainder $= ?$" (tone `unknown`). Small aside: "$17 \div 5 = 3$ remainder 2".

**Body:**

You know that $17 \div 5$ is 3 with 2 left over. Expressions can be divided too.

When $x^3 + 2x^2 - 5x + 1$ is divided by $x - 2$, what is left over? And is there a way to know <b>without doing the division</b>?

**Changes:** `+ division question` · `+ number aside`

**Metrics:** deg = ? · quot = ? · rem = ?

### Step 2 · Polynomial · explore

**Title:** What counts as a polynomial?

**Scene:** `text` e2 "$p(x) = x^3 + 2x^2 - 5x + 1$" with each term in its own chip: "$x^3$", "$2x^2$", "$-5x$", "$1$". The power on each chip glows: 3, 2, 1, 0. Two grey chips to the side, "$\frac{1}{x}$" and "$\sqrt{x}$", each with a ✗.

**Body:**

A <b>polynomial</b> is a sum of terms, each a number times $x$ to a whole-number power: $x^3$, $x^2$, $x$, or a plain number (which counts as power 0). The highest power is its <b>degree</b>. This one has degree 3.

We give it a name, $p(x)$, said "p of x". Then $p(2)$ means "put 2 into every $x$ box".

**Callout (concept):** A quadratic is a polynomial of degree 2. Terms like $\frac{1}{x}$ or $\sqrt{x}$ are not allowed in a polynomial.

**Changes:** `+ term chips` · `+ non-examples`

**Metrics:** deg = 3 · quot = ? · rem = ?

### Step 3 · Remainders · explore

**Title:** Division with numbers, one more time

**Scene:** 17 `counter`s arranged into 3 `group`s of 5, with 2 left outside. `text`: "$17 = 5 \times 3 + 2$". Labels under each part: "dividend", "divisor", "quotient", "remainder".

**Body:**

17 counters make 3 groups of 5, with 2 left over. So $17 = 5 \times 3 + 2$.

The number being divided is the <b>dividend</b>; we divide by the <b>divisor</b>. The <b>quotient</b> counts the groups, and the <b>remainder</b> is what is left, always smaller than the divisor.

**Changes:** `− chips` · `+ counters in groups` · `+ labelled equation`

**Metrics:** deg = – · quot = 3 · rem = 2

### Step 4 · Dividing expressions · technique

**Title:** $(x^2 + 5x + 9) \div (x + 2)$ with an area grid

**Scene:** `grid` g1 (2 rows, columns added one at a time). Row headers: $x$, $+2$. Column 1 header "$x$": cells $x^2$, $2x$. Running total "$x^2 + 2x$" vs target "$x^2 + 5x + 9$": we still need $3x$. Column 2 header "$+3$": cells $3x$, $6$. Total "$x^2 + 5x + 6$". The extra "3" sits outside the grid, labelled "remainder". `panel` p1: "$x^2 + 5x + 9 = (x + 2)(x + 3) + 3$".

**Body:**

Think of it as a rectangle: one side is $x + 2$, and we build the other side to match $x^2 + 5x + 9$. An $x$ on top makes $x^2$ and $2x$. We need $3x$ more, so add $+3$: that makes $3x$ and $6$.

The rectangle holds $x^2 + 5x + 6$. We wanted $+9$, so <b>3 is left over</b>: $x^2 + 5x + 9 = (x + 2)(x + 3) + 3$.

**Callout (tip):** Dividing by $(x - a)$ or $(x + a)$ always leaves a plain number as remainder, because anything with an $x$ in it could still go into the rectangle.

**Changes:** `− counters` · `+ grid g1 built column by column` · `+ panel p1`

**Metrics:** deg = 2 · quot = $x + 3$ · rem = 3

### Step 5 · A strange coincidence · predict

**Title:** What is $p(-2)$?

**Scene:** `text`: "$p(x) = x^2 + 5x + 9$". `text` q: "$p(-2) = ?$". After the answer: "$(-2)^2 + 5 \times (-2) + 9 = 4 - 10 + 9 = 3$", and the remainder "3" from step 4 lights up beside it.

**Body:**

Same polynomial, $p(x) = x^2 + 5x + 9$. Substitute $x = -2$. What do you get?

$4 - 10 + 9 = 3$. That is <b>the same as the remainder</b>. Coincidence?

**Changes:** `+ substitution card` · `~ remainder lights up (after answer)`

**Metrics:** deg = 2 · quot = $x + 3$ · rem = 3

**Interaction:** `predict`: "$p(-2) = ?$" Choices: 3, 23, 0. Correct: 3. Hints: 23 → "That uses $x = +2$ for the middle term. $5 \times (-2) = -10$." 0 → "Work it out: $(-2)^2 = 4$, $5 \times (-2) = -10$, plus 9."

### Step 6 · Why · prove

**Title:** The remainder theorem

**Scene:** `panel` p2: "$p(x) = (x - a) \times q(x) + r$" → "Put $x = a$:" → "$p(a) = (a - a) \times q(a) + r$" → "$= 0 \times q(a) + r$" → "$= r$". The bracket "$(a - a)$" turns into a glowing 0. Beside: "$x + 2 = x - (-2)$, so $a = -2$".

**Body:**

Any division can be written as $p(x) = (x - a) \times q(x) + r$, where $q(x)$ is the quotient and $r$ the remainder. Now put $x = a$.

The bracket becomes $a - a = 0$, and 0 times anything is 0. Only $r$ survives: <b>$p(a) = r$</b>. This is the <b>remainder theorem</b>.

**Callout (warn):** Match the divisor to $x - a$. For $x + 2$, write $x - (-2)$: so $a = -2$, not 2.

**Changes:** `− substitution card` · `+ panel p2` · `+ (a − a) → 0 glow`

**Metrics:** deg = – · quot = $q(x)$ · rem = $p(a)$

### Step 7 · Answer the question · technique

**Title:** Back to $(x^3 + 2x^2 - 5x + 1) \div (x - 2)$

**Scene:** `panel` p3: "divisor $x - 2$ → $a = 2$" → "$p(2) = 8 + 8 - 10 + 1 = 7$". Then a confirming `grid` g2 (rows $x$, $-2$; columns $x^2$, $+4x$, $+3$): cells $x^3$, $4x^2$, $3x$ / $-2x^2$, $-8x$, $-6$. Total "$x^3 + 2x^2 - 5x - 6$"; needed "$+1$", so remainder $7$.

**Body:**

The divisor is $x - 2$, so $a = 2$. Then $p(2) = 2^3 + 2 \times 2^2 - 5 \times 2 + 1 = 8 + 8 - 10 + 1 = 7$. The remainder is <b>7</b>.

The full division agrees: the grid gives $(x - 2)(x^2 + 4x + 3) = x^3 + 2x^2 - 5x - 6$, and we needed $+1$, so 7 is left over.

**Changes:** `− panel p2` · `+ panel p3` · `+ grid g2`

**Metrics:** deg = 3 · quot = $x^2 + 4x + 3$ · rem = 7

### Step 8 · Zero remainder · insight

**Title:** The factor theorem

**Scene:** `toggle` between two divisions of $p(x) = x^3 - 6x^2 + 11x - 6$: by $(x - 1)$: "$p(1) = 1 - 6 + 11 - 6 = 0$ → remainder 0 → factor ✓"; by $(x - 4)$: "$p(4) = 64 - 96 + 44 - 6 = 6$ → remainder 6 → not a factor ✗".

**Body:**

If $p(a) = 0$, the remainder is 0: $(x - a)$ divides exactly, so it is a <b>factor</b>. If $p(a)$ is not 0, there is something left over, so it is not.

This is the <b>factor theorem</b>: $(x - a)$ is a factor of $p(x)$ exactly when $p(a) = 0$.

**Changes:** `− grid` · `+ toggle of two cases`

**Metrics:** deg = 3 · quot = – · rem = 0 / 6

**Interaction:** `toggle` between dividing by $(x - 1)$ (remainder 0, factor) and $(x - 4)$ (remainder 6, not a factor).

### Step 9 · Hunt the factors · technique

**Title:** Factorise $x^3 - 6x^2 + 11x - 6$

**Scene:** `table` t1: $a$ = 1, 2, 3, 6 (and −1, −2, …) with column $p(a)$: 0, 0, 0, 60. Rows with 0 highlight. `panel` p4: "$p(x) = (x - 1)(x - 2)(x - 3)$" → "Check: $(x - 1)(x - 2) = x^2 - 3x + 2$; times $(x - 3)$: $x^3 - 6x^2 + 11x - 6$ ✓".

**Body:**

Which $a$ should you try? If $p(x)$ factorises as $(x - a)(\ldots)$ with whole numbers, $a$ must divide the constant term, here $-6$. So try $\pm 1, \pm 2, \pm 3, \pm 6$.

$p(1) = 0$, $p(2) = 0$, $p(3) = 0$. Three factors: <b>$p(x) = (x - 1)(x - 2)(x - 3)$</b>. Expand to check.

**Callout (tip):** Why divisors of the constant? Multiplying out $(x - a)(x^2 + \ldots + k)$, the constant term is $-a \times k$, so $a$ divides it.

**Changes:** `− toggle` · `+ table t1` · `+ panel p4`

**Metrics:** deg = 3 · quot = – · rem = 0

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The step 6 proof panel with $(a - a) \to 0$, and the factorised cubic below.

**Body:**

- A <b>polynomial</b> is a sum of number × whole-number powers of $x$; the highest power is its degree.
- $p(x) = (x - a)\,q(x) + r$, with $r$ a plain number.
- <b>Remainder theorem</b>: the remainder is $p(a)$.
- <b>Factor theorem</b>: $(x - a)$ is a factor exactly when $p(a) = 0$.
- Try divisors of the constant term to find factors.

**Callout (next):** Next: inequalities working together to find the best possible plan, in linear programming.

**Changes:** `~ summary view`

**Metrics:** deg = 3 · quot = – · rem = 0

## Recap

- A polynomial's terms are numbers times whole-number powers of $x$; its degree is the highest power.
- Dividing $p(x)$ by $(x - a)$ gives $p(x) = (x - a)q(x) + r$ with $r$ a number.
- Remainder theorem: $r = p(a)$, because the bracket becomes 0 when $x = a$.
- Factor theorem: $p(a) = 0$ exactly when $(x - a)$ is a factor.
- For divisor $(x + a)$, substitute $x = -a$.

## Practice

1. What is the degree of $4x^3 - x + 9$? — **Answer:** 3 — _Why:_ the highest power of $x$ is $x^3$.
2. If $p(x) = x^2 - 3x + 5$, find $p(2)$. — **Answer:** 3 — _Why:_ $4 - 6 + 5 = 3$.
3. Find the remainder when $x^3 + x^2 - 4$ is divided by $(x - 1)$. — **Answer:** $-2$ — _Why:_ $p(1) = 1 + 1 - 4 = -2$.
4. Is $(x + 1)$ a factor of $x^3 + 1$? — **Answer:** Yes — _Why:_ $a = -1$ and $(-1)^3 + 1 = 0$.
5. Factorise $x^3 - 7x + 6$ fully. — **Answer:** $(x - 1)(x - 2)(x + 3)$ — _Why:_ $p(1) = 0$, $p(2) = 8 - 14 + 6 = 0$, $p(-3) = -27 + 21 + 6 = 0$.

## Visuals needed

- `text`: term "chips" with glowing powers; non-example chips with ✗.
- `counter`, `group`: 17 into groups of 5 with remainder 2.
- `grid`: division grid (box method) built column by column, with a running total and a remainder cell outside the grid (new prop: `remainder`).
- `panel`: proof with a sub-expression that animates to 0.
- `table`: trial values $a$ and $p(a)$, zero rows highlighted.

## Next up

`linear-programming`: back to inequalities, used together to find the best plan for a small business.
