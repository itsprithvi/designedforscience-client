---
id: solving-quadratics-by-factoring
module: 04-algebra
title: Quadratics: the zero-product idea
summary: If two numbers multiply to zero, one of them must be zero, and that one fact solves quadratic equations.
level: intermediate
minutes: 9
requires: [factorisation]
curricula: [CBSE 10, ICSE 10, IGCSE, IB MYP 4, Common Core A-REI.B.4b, A-SSE.B.3a]
---

# Quadratics: the zero-product idea

## Why this matters

A rectangular rug is 3 m longer than it is wide, and its area is 40 m². How wide is it? Writing this down gives an equation with $x^2$ in it, and balancing alone cannot solve it. Factorising, plus one fact about zero, can.

## Goals

1. A quadratic equation has an $x^2$ term and no higher power (ticks at step 2)
2. If $A \times B = 0$, then $A = 0$ or $B = 0$ (ticks at step 4)
3. Solve by making one side 0, factorising, and setting each bracket to 0 (ticks at step 6)
4. Never divide by $x$: you can lose a solution (ticks at step 7)

## Misconceptions this lesson fixes

- **"$x(x + 3) = 40$ means $x = 40$ or $x + 3 = 40$"** → the zero-product idea only works when the product is 0 (step 6).
- **"Divide both sides of $x^2 = 3x$ by $x$ to get $x = 3$"** → if $x$ is 0 that division is not allowed, and the answer $x = 0$ is lost (step 7).
- **"A quadratic has one answer"** → it usually has two, sometimes one, and sometimes none (steps 5, 8).

## Metrics (HUD)

| key  | label   | meaning                              |
| ---- | ------- | ------------------------------------ |
| x    | $x$     | value being tried or found           |
| left | Value   | value of the expression for that $x$ |
| sols | Answers | solutions found so far               |

## Storyboard

### Step 1 · The question · problem

**Title:** How wide is the rug?

**Scene:** `polygon` r1: a rectangle, width labelled "$x$", length labelled "$x + 3$", area "40 m²" inside. `text` q: "$x(x + 3) = 40$, $x = ?$".

**Body:**

A rug is 3 m longer than it is wide. Its area is 40 m². Let the width be $x$ m, so the length is $x + 3$ m.

Area is width × length, so $x(x + 3) = 40$. <b>What is $x$?</b>

**Changes:** `+ rug rectangle` · `+ labels` · `+ equation`

**Metrics:** x = ? · left = ? · sols = –

### Step 2 · Quadratic · explore

**Title:** An equation with $x^2$

**Scene:** `panel` p1: "$x(x + 3) = 40$" → "$x^2 + 3x = 40$" (expanded). A small label points at $x^2$: "highest power: 2".

**Body:**

Expand the bracket: $x^2 + 3x = 40$. An equation whose highest power of $x$ is $x^2$ is called a <b>quadratic equation</b>.

The balancing moves alone cannot free $x$ here, because $x$ appears both squared and on its own. We need a new idea.

**Changes:** `+ panel p1`

**Metrics:** x = ? · left = $x^2 + 3x$ · sols = –

### Step 3 · Zero · predict

**Title:** Two numbers multiply to 0. What do you know?

**Scene:** `text` big: "$A \times B = 0$". Below, a `grid` g1 drawn as a rectangle with sides $A$ and $B$, area label "0".

**Body:**

Two numbers, $A$ and $B$, multiply to give 0. What must be true about them?

Think about it before choosing.

**Changes:** `− rug` · `+ A × B = 0` · `+ rectangle g1`

**Metrics:** x = – · left = – · sols = –

**Interaction:** `predict`: "If $A \times B = 0$, which must be true?" Choices: "$A = 0$ and $B = 0$", "$A = 0$ or $B = 0$ (or both)", "$A = B$". Correct: second. Hints: "both" → "$0 \times 7 = 0$ too. Only one needs to be 0." "$A = B$" → "$0 \times 5 = 0$, but 0 and 5 are not equal."

### Step 4 · Why · prove

**Title:** Only a zero side gives zero area

**Scene:** `grid` g1 with `slider`s for side $A$ (0 to 6) and side $B$ (0 to 6). The area label updates. The rectangle only collapses to nothing (area 0) when one slider reaches 0. `text`: "$A \ne 0$ and $B \ne 0$ → $A \times B \ne 0$".

**Body:**

Picture $A \times B$ as a rectangle. If both sides have some length, the rectangle has some area, so the product is not 0.

The area only becomes 0 when a side <b>shrinks to 0</b>. So if $A \times B = 0$, then $A = 0$ or $B = 0$. This is the <b>zero-product property</b>.

**Callout (tip):** This works with negative numbers too: a product of non-zero numbers is never 0. Only 0 makes 0.

**Changes:** `+ sliders A and B`

**Metrics:** x = – · left = – · sols = –

**Interaction:** `slider` $A$ and `slider` $B$, 0 to 6, step 1. The rectangle and area label update; area is 0 only when a slider is at 0.

### Step 5 · Use it · technique

**Title:** Solve $(x - 2)(x - 5) = 0$

**Scene:** `text` e1: "$(x - 2)(x - 5) = 0$". Two arrows split it into two boxes: "$x - 2 = 0$ → $x = 2$" and "$x - 5 = 0$ → $x = 5$". `numberLine` l1 (0 to 8) with `dot`s at 2 and 5. Checks: "$x = 2$: $0 \times (-3) = 0$ ✓", "$x = 5$: $3 \times 0 = 0$ ✓".

**Body:**

Two brackets multiply to 0. So one of them is 0. Either $x - 2 = 0$, giving $x = 2$, or $x - 5 = 0$, giving $x = 5$.

Both work. A quadratic can have <b>two solutions</b>.

**Changes:** `− grid` · `+ e1 split into two cases` · `+ number line with two dots` · `+ checks`

**Metrics:** x = 2, 5 · left = 0 · sols = 2

### Step 6 · Make it zero · technique

**Title:** Back to the rug: get 0 on one side first

**Scene:** `panel` p2: "$x^2 + 3x = 40$" → "$x^2 + 3x - 40 = 0$ (take 40 from both)" → "$(x + 8)(x - 5) = 0$ (8 × −5 = −40, 8 + (−5) = 3)" → "$x = -8$ or $x = 5$". The rug returns: width 5, length 8, "5 × 8 = 40 ✓". The answer $-8$ is struck out with the note "a width cannot be negative".

**Body:**

The zero-product idea needs a 0, so first take 40 from both sides: $x^2 + 3x - 40 = 0$. Factorise: $(x + 8)(x - 5) = 0$.

So $x = -8$ or $x = 5$. A width cannot be negative, so the rug is <b>5 m wide</b> and 8 m long. Check: $5 \times 8 = 40$ ✓.

**Callout (warn):** $x(x + 3) = 40$ does not mean $x = 40$ or $x + 3 = 40$. Two numbers can multiply to 40 in many ways. Only 0 forces one factor to be 0.

**Changes:** `− number line` · `+ panel p2` · `+ rug returns with numbers`

**Metrics:** x = 5 · left = 40 · sols = 2

### Step 7 · Never divide by $x$ · insight

**Title:** $x^2 = 3x$: where did a solution go?

**Scene:** Two columns. Left (red, "dividing"): "$x^2 = 3x$" → "÷ $x$: $x = 3$". Right (green, "factorising"): "$x^2 - 3x = 0$" → "$x(x - 3) = 0$" → "$x = 0$ or $x = 3$". A check under $x = 0$: "$0^2 = 0$ and $3 \times 0 = 0$ ✓", with a highlight on the right column.

**Body:**

It is tempting to divide both sides of $x^2 = 3x$ by $x$ and get $x = 3$. But dividing by 0 is not allowed, and $x$ <b>might be 0</b>.

Factorise instead: $x^2 - 3x = 0$, so $x(x - 3) = 0$. Then $x = 0$ or $x = 3$. Check $x = 0$: both sides are 0 ✓. Dividing threw that answer away.

**Callout (warn):** Never divide both sides by $x$ (or by a bracket with $x$ in it). Move everything to one side and factorise.

**Changes:** `− rug and panel` · `+ two columns` · `+ check for x = 0`

**Metrics:** x = 0, 3 · left = 0 · sols = 2

### Step 8 · Squares · technique

**Title:** $x^2 - 9 = 0$ and $x^2 - 6x + 9 = 0$

**Scene:** `toggle` between two cases. (A) "$x^2 - 9 = 0$ → $(x + 3)(x - 3) = 0$ → $x = -3$ or $x = 3$", `numberLine` −5 to 5 with dots at −3 and 3. (B) "$x^2 - 6x + 9 = 0$ → $(x - 3)(x - 3) = 0$ → $x = 3$", one dot at 3, labelled "both brackets give the same answer".

**Body:**

$x^2 - 9 = 0$ is a difference of squares: $(x + 3)(x - 3) = 0$, so $x = 3$ or $x = -3$. Both square to 9.

But $x^2 - 6x + 9 = (x - 3)^2$. Both brackets give $x = 3$, so there is <b>only one solution</b>. Later you will meet quadratics with none.

**Changes:** `− columns` · `+ toggle of two cases` · `+ number line`

**Metrics:** x = −3 and 3 / 3 · left = 0 · sols = 2 / 1

**Interaction:** `toggle` A / B. The number line shows two dots or one dot; `sols` shows 2 or 1.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The rug (5 by 8) with panel p2 beside it, and a small "$A \times B = 0 \Rightarrow A = 0$ or $B = 0$" card.

**Body:**

- A <b>quadratic equation</b> has $x^2$ as its highest power.
- If $A \times B = 0$, then $A = 0$ or $B = 0$.
- Steps: make one side 0, factorise, set each bracket to 0.
- <b>Never divide by $x$</b>: you may lose $x = 0$.
- Check answers, and reject any that make no sense in the story.

**Callout (next):** Next: what if the quadratic will not factorise nicely? Complete the square.

**Changes:** `~ summary view`

**Metrics:** x = 5 · left = 40 · sols = 2

## Recap

- A quadratic equation has an $x^2$ term and no higher power.
- Zero-product property: if $A \times B = 0$, then $A = 0$ or $B = 0$.
- Rearrange to "… = 0", factorise, then set each factor to 0.
- Do not divide by an expression that could be 0; factorise instead.
- A quadratic can have two, one or no solutions.

## Practice

1. Solve $(x - 4)(x + 1) = 0$. — **Answer:** $x = 4$ or $x = -1$ — _Why:_ $x - 4 = 0$ or $x + 1 = 0$.
2. Solve $x^2 + 7x + 10 = 0$. — **Answer:** $x = -2$ or $x = -5$ — _Why:_ $(x + 2)(x + 5) = 0$.
3. Solve $x^2 - 5x = 0$. — **Answer:** $x = 0$ or $x = 5$ — _Why:_ $x(x - 5) = 0$; do not divide by $x$.
4. Solve $x^2 + x = 12$. — **Answer:** $x = 3$ or $x = -4$ — _Why:_ $x^2 + x - 12 = 0$ gives $(x + 4)(x - 3) = 0$.
5. A rectangle is 2 cm longer than it is wide and has area 48 cm². Find its width. — **Answer:** 6 cm — _Why:_ $x^2 + 2x - 48 = 0$ gives $(x + 8)(x - 6) = 0$; width cannot be $-8$.

## Visuals needed

- `polygon`: rug rectangle with letter labels that switch to numbers.
- `grid`: rectangle whose sides are bound to two sliders; collapses when a side is 0.
- `numberLine`, `dot`: solutions shown as dots.
- `panel`: solving steps; two side-by-side columns (wrong vs right method).
- `text`: equation that splits into two cases with arrows.

## Next up

`completing-the-square`: when no pair of whole numbers works, you can still solve by building a perfect square from algebra tiles.
