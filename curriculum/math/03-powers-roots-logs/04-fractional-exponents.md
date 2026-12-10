---
id: fractional-exponents
module: 03-powers-roots-logs
title: Roots as powers: a^(1/n)
summary: What could 9 to the power ½ mean? The laws of powers leave only one possible answer, and it is a square root.
level: beginner
minutes: 9
requires: [laws-of-exponents, squares-cubes-and-roots]
curricula: [CBSE 9, ICSE 9, IGCSE Extended, IB MYP 4, Common Core HSN-RN.A.1, Common Core HSN-RN.A.2]
---

# Roots as powers: $a^{1/n}$

## Why this matters

An exponent used to count how many copies you multiply. So what could $9^{1/2}$ mean? Half a copy of 9? The laws of powers you already found are strong enough to answer this. If they are to keep working, there is only one thing $9^{1/2}$ can be, and you have met it before.

## Goals

1. Use the product law to show that $9^{1/2} = \sqrt{9}$ (ticks at step 2)
2. Show that $a^{1/n}$ is the $n$th root of $a$ (ticks at step 5)
3. Work out $a^{m/n}$ as a root, then a power (ticks at step 7)
4. Handle a negative fractional exponent (ticks at step 8)

## Misconceptions this lesson fixes

- **"$9^{1/2} = 4\frac{1}{2}$"** → $4\frac{1}{2} \times 4\frac{1}{2} = 20\frac{1}{4}$, not 9; the exponent is not a multiplier (step 3).
- **"$8^{2/3}$ means $8 \times \frac{2}{3}$"** → it is the cube root of 8, squared: 4 (step 6).
- **"$4^{-1/2}$ is negative"** → a negative exponent means "1 divided by": $\frac{1}{2}$ (step 8).

## Metrics (HUD)

| key   | label    | meaning                 |
| ----- | -------- | ----------------------- |
| base  | Base     | the number being raised |
| exp   | Exponent | the (fraction) exponent |
| value | Value    | the result              |

## Storyboard

### Step 1 · The question · problem

**Title:** What could $9^{1/2}$ mean?

**Scene:** `text` large: "$9^{1/2}$ = ?" (tone unknown). Beside it, the `panel` "Laws we trust", found in the laws-of-powers lesson: "$a^m \times a^n = a^{m+n}$", "$(a^m)^n = a^{m \times n}$", "$a^{-n} = \frac{1}{a^n}$".

**Body:**

$9^2$ means two 9s multiplied. But "half a 9 multiplied" doesn't make sense as counting.

When a new idea doesn't fit the old meaning, mathematicians ask: what would it have to mean for the <b>laws we already trust</b> to keep working? Let's ask the laws.

**Changes:** `+ question 9^(1/2) = ?` · `+ panel of known laws`

**Metrics:** base = 9 · exp = 1/2 · value = ?

### Step 2 · Two halves make a whole · derive

**Title:** $9^{1/2} \times 9^{1/2} = 9^1$

**Scene:** Two identical chips labelled "$9^{1/2}$" side by side with "×". The product law line in the panel glows. Below: "$9^{1/2} \times 9^{1/2} = 9^{\frac{1}{2} + \frac{1}{2}} = 9^1 = 9$". Then a 3 × 3 `grid` appears: "the number that times itself is 9: 3".

**Body:**

The product law says: when you multiply, add the exponents. So $9^{1/2} \times 9^{1/2} = 9^{\frac{1}{2} + \frac{1}{2}} = 9^1 = 9$.

So $9^{1/2}$ is a number that, multiplied by itself, gives 9. That is exactly the square root: <b>$9^{1/2} = \sqrt{9} = 3$</b>.

**Changes:** `+ two 9^(1/2) chips multiplied` · `+ worked line` · `+ 3 × 3 grid`

**Metrics:** base = 9 · exp = 1/2 · value = 3

### Step 3 · Not half of 9 · insight

**Title:** Why $9^{1/2}$ is not $4\frac{1}{2}$

**Scene:** A red ghost: "$9 \times \frac{1}{2} = 4\frac{1}{2}$" then the check "$4\frac{1}{2} \times 4\frac{1}{2} = 20\frac{1}{4} \neq 9$ ✗" (tone warn). Beside it, a `grid` 4½ × 4½ drawn to scale, visibly bigger than the 3 × 3 square.

**Body:**

It is tempting to think $9^{1/2}$ means half of 9. But an exponent was never a multiplier: $9^2$ isn't $9 \times 2$ either.

Check: $4\frac{1}{2} \times 4\frac{1}{2} = 20\frac{1}{4}$, not 9. Only 3 passes the test $3 \times 3 = 9$.

**Callout (warn):** A fraction in the exponent is a root, not a multiplier. $9^{1/2} = 3$, never $4\frac{1}{2}$.

**Changes:** `+ crossed-out "half of 9" with its check` · `+ 4½ × 4½ square for comparison`

**Metrics:** base = 9 · exp = 1/2 · value = 3

### Step 4 · Thirds · derive

**Title:** Three thirds make a whole: $8^{1/3}$

**Scene:** Three chips "$8^{1/3}$" multiplied. Worked line: "$8^{\frac13 + \frac13 + \frac13} = 8^1 = 8$". An `isoCube` 2 × 2 × 2 appears: "the number used three times to make 8: 2".

**Body:**

Try $8^{1/3}$. Three copies multiplied give $8^{\frac13 + \frac13 + \frac13} = 8^1 = 8$.

So $8^{1/3}$ is the number that, used three times in a multiplication, makes 8. That is the cube root: <b>$8^{1/3} = \sqrt[3]{8} = 2$</b>.

**Changes:** `− ghost` · `+ three 8^(1/3) chips` · `+ 2 × 2 × 2 cube`

**Metrics:** base = 8 · exp = 1/3 · value = 2

### Step 5 · The general rule · insight

**Title:** $a^{1/n}$ is the $n$th root of $a$

**Scene:** `table`: "$a^{1/2} = \sqrt{a}$ (square root)", "$a^{1/3} = \sqrt[3]{a}$ (cube root)", "$a^{1/4} = \sqrt[4]{a}$ (fourth root)". Example row highlighted: "$16^{1/4} = 2$ because $2 \times 2 \times 2 \times 2 = 16$". Panel gains "$a^{1/n} = \sqrt[n]{a}$".

**Body:**

The same reasoning works for any whole number $n$: $n$ copies of $a^{1/n}$ multiply to $a^1 = a$. A number that makes $a$ when used $n$ times is called the <b>$n$th root</b> of $a$, written $\sqrt[n]{a}$.

So $16^{1/4} = \sqrt[4]{16} = 2$, because four 2s multiply to 16.

**Callout (concept):** In this lesson the base is always positive. Roots of negative numbers need more care, which comes later.

**Changes:** `+ table of roots as powers` · `+ panel line a^(1/n)`

**Metrics:** base = 16 · exp = 1/4 · value = 2

### Step 6 · Two-thirds · predict

**Title:** What is $8^{2/3}$?

**Scene:** `text` "$8^{2/3}$ = ?". On reveal: the power law line in the panel glows. "$8^{2/3} = (8^{1/3})^2 = 2^2 = 4$". A second route below: "$(8^2)^{1/3} = 64^{1/3} = 4$". Both routes meet at 4.

**Body:**

$\frac{2}{3}$ is $\frac{1}{3}$ taken twice. By the power law, $8^{2/3} = (8^{1/3})^2$: take the cube root, then square it. $8^{1/3} = 2$, and $2^2 = 4$.

The other order works too: $(8^2)^{1/3} = 64^{1/3} = 4$. So <b>$a^{m/n}$ means: the $n$th root of $a$, raised to the power $m$</b>.

**Changes:** `~ new question 8^(2/3)` · `+ two routes meeting at 4` · `+ panel line a^(m/n)`

**Metrics:** base = 8 · exp = 2/3 · value = 4

**Interaction:** `predict`: "What is $8^{2/3}$?" Choices: $5\frac{1}{3}$ · 4 · 64. Correct: 4. Hints: $5\frac13$ → "That is $8 \times \frac{2}{3}$. The exponent isn't a multiplier." · 64 → "That is $8^2$. You still need the cube root."

### Step 7 · Root first · technique

**Title:** Take the root first: smaller numbers

**Scene:** Two worked examples in the `panel`, each with root and power colour-coded: "$27^{2/3}$: $\sqrt[3]{27} = 3$, $3^2 = 9$" and "$4^{3/2}$: $\sqrt{4} = 2$, $2^3 = 8$". A small note under the first: "power first: $27^2 = 729$, then $\sqrt[3]{729} = 9$: same answer, bigger numbers".

**Body:**

Read $a^{m/n}$ as: the bottom number $n$ is the <b>root</b>, the top number $m$ is the <b>power</b>.

Doing the root first keeps the numbers small. $27^{2/3}$: cube root of 27 is 3, and $3^2 = 9$. $4^{3/2}$: square root of 4 is 2, and $2^3 = 8$.

**Changes:** `+ two worked examples, root first`

**Metrics:** base = 27 · exp = 2/3 · value = 9

**Interaction:** `input`: "Work out $16^{3/4}$." Accepts 8. Hint on a wrong answer: "Fourth root of 16 first, then cube it."

### Step 8 · Negative fractions · derive

**Title:** $4^{-1/2} = \frac{1}{2}$

**Scene:** `text` "$4^{-1/2}$". The panel line "$a^{-n} = \frac{1}{a^n}$" glows. Worked: "$4^{-1/2} = \frac{1}{4^{1/2}} = \frac{1}{2}$". A crossed-out ghost "$-2$ ✗".

**Body:**

The minus sign still means "1 divided by", as before: $4^{-1/2} = \frac{1}{4^{1/2}}$.

And $4^{1/2} = \sqrt{4} = 2$. So <b>$4^{-1/2} = \frac{1}{2}$</b>, a small positive number, not $-2$.

**Changes:** `− examples` · `+ negative fractional example`

**Metrics:** base = 4 · exp = −1/2 · value = 1/2

### Step 9 · Filling the gaps · insight

**Title:** Fraction exponents fill in between the whole ones

**Scene:** `numberLine` of exponents from −1 to 2 in half steps, with the value of $4^x$ written above each tick: $4^{-1} = \frac14$, $4^{-1/2} = \frac12$, $4^0 = 1$, $4^{1/2} = 2$, $4^1 = 4$, $4^{3/2} = 8$, $4^2 = 16$. A "× 2" arrow over each half step.

**Body:**

Line up the powers of 4 in half steps. Each whole step multiplies by 4. Each half step multiplies by 2, and two half steps make $2 \times 2 = 4$.

So fraction exponents aren't strange extras. They <b>fill in the gaps</b> between whole-number exponents, and every law still holds.

**Changes:** `− example` · `+ exponent line for base 4 with values`

**Metrics:** base = 4 · exp = −1 to 2 · value = 1/4 to 16

**Interaction:** `slider`: exponent from −1 to 2 in steps of ½. The value of $4^x$ and a matching block of $4^x$ tiles update: a square at whole exponents (1, 4, 16 tiles), a 1 × 2 or 2 × 4 rectangle at the half steps (2, 8 tiles: each half step doubles one side), or a fraction bar for values below 1.

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The panel of laws, now with "$a^{1/n} = \sqrt[n]{a}$" and "$a^{m/n} = (\sqrt[n]{a})^m$"; the base-4 exponent line below.

**Body:**

- The product law forces $a^{1/2} \times a^{1/2} = a$, so $a^{1/2} = \sqrt{a}$.
- $a^{1/n} = \sqrt[n]{a}$: the number used $n$ times to make $a$.
- $a^{m/n}$: the bottom is the root, the top is the power. Root first keeps numbers small.
- $a^{-m/n} = \frac{1}{a^{m/n}}$.
- A fraction exponent is never a multiplier.

**Callout (next):** Next: powers of 10 let you write the size of an atom or a galaxy in a few symbols.

**Changes:** `~ summary view`

**Metrics:** base = 8 · exp = 2/3 · value = 4

## Recap

- $a^{1/2} = \sqrt{a}$, $a^{1/3} = \sqrt[3]{a}$, $a^{1/n} = \sqrt[n]{a}$ (for positive $a$).
- $a^{m/n} = (\sqrt[n]{a})^m = \sqrt[n]{a^m}$.
- $a^{-m/n} = \dfrac{1}{a^{m/n}}$.
- These meanings are the only ones that keep the laws of powers true.

## Practice

1. Work out $25^{1/2}$. — **Answer:** 5 — _Why:_ $25^{1/2} = \sqrt{25}$ and $5 \times 5 = 25$.
2. Work out $27^{1/3}$. — **Answer:** 3 — _Why:_ $3 \times 3 \times 3 = 27$.
3. Work out $16^{3/4}$. — **Answer:** 8 — _Why:_ $\sqrt[4]{16} = 2$, then $2^3 = 8$.
4. Work out $9^{-1/2}$. — **Answer:** $\frac{1}{3}$ — _Why:_ $\frac{1}{9^{1/2}} = \frac{1}{3}$.
5. A plant's height is multiplied by 8 every 3 weeks, growing by the same factor each week. By what factor does it grow each week, and over 2 weeks? — **Answer:** 2 each week; 4 over 2 weeks — _Why:_ one week is $\frac{1}{3}$ of the 3-week period: $8^{1/3} = 2$; two weeks: $8^{2/3} = 2^2 = 4$.

## Visuals needed

- Power chips (`counter` with a power label) multiplied side by side, with exponents adding into a worked line.
- `panel`: persistent "Laws we trust" list that glows the law being used.
- `grid` (3 × 3 and a 4½ × 4½ comparison square) and `isoCube` (2 × 2 × 2).
- `table`: roots as powers.
- `numberLine`: an exponent line in half steps with the value of $4^x$ above each tick and "× 2" arrows; slider-bound highlight.
- `text`: crossed-out ghost answers.

## Next up

`scientific-notation`: with powers of 10, including negative ones, you can write huge and tiny numbers in standard form.
