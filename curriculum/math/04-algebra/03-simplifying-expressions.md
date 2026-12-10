---
id: simplifying-expressions
module: 04-algebra
title: Like terms
summary: Sort the boxes by name and a long expression shrinks to a short one.
level: intermediate
minutes: 8
requires: [variables-and-expressions]
curricula: [CBSE 7, ICSE 7, IGCSE, IB MYP 2, Common Core 7.EE.A.1]
---

# Like terms

## Why this matters

A shopkeeper writes "2 boxes, 3 loose, 4 boxes, 5 loose" on her stock list. She would rather write "6 boxes and 8 loose". Algebra does the same tidying, and a shorter expression is easier to use and harder to get wrong.

## Goals

1. Terms with the same variable part are "like terms" (ticks at step 3)
2. Collect like terms by adding or subtracting their coefficients (ticks at step 4)
3. Unlike terms cannot be merged: $3x + 2y \ne 5xy$ (ticks at step 6)

## Misconceptions this lesson fixes

- **"$3x + 2y = 5xy$"** → test it with numbers: with $x = 1$, $y = 10$ the two sides are 23 and 50 (steps 5–6).
- **"$2x + 3 = 5x$"** → a box and a loose number are different kinds of thing (step 7).
- **"You must keep terms in the order they are written"** → adding can be done in any order, so we may sort (step 2).

## Metrics (HUD)

| key   | label     | meaning                           |
| ----- | --------- | --------------------------------- |
| xs    | $x$ boxes | how many $x$ boxes after sorting  |
| ones  | Loose     | the plain number after sorting    |
| terms | Terms     | how many terms the expression has |

## Storyboard

### Step 1 · The question · problem

**Title:** Can this expression be written shorter?

**Scene:** `text` e1 at top: "$2x + 3 + 4x + 5$". Below, a row of objects in the same order: two `box`es labelled $x$, 3 `counter`s, four `box`es labelled $x$, 5 `counter`s. `text` q: "Shorter version $= ?$" (tone `unknown`).

**Body:**

Here is a long expression: $2x + 3 + 4x + 5$. Below it are the boxes and loose counters it describes.

Remember, $2x$ means two boxes named $x$. Can you <b>say the same thing in fewer pieces</b>?

**Changes:** `+ expression` · `+ row of boxes and counters`

**Metrics:** xs = ? · ones = ? · terms = 4

### Step 2 · Sort them · explore

**Title:** Put the boxes together and the counters together

**Scene:** Objects slide: all six `box`es move into one `group` g1 on the left, all eight `counter`s into `group` g2 on the right. `text` e1 updates to "$2x + 4x + 3 + 5$".

**Body:**

When we add, the order does not change the total. You met this rule earlier: $3 + 4 = 4 + 3$.

So we may <b>slide the pieces around</b>: boxes with boxes, counters with counters. Nothing was added or lost.

**Changes:** `~ boxes slide into g1` · `~ counters slide into g2` · `~ e1 reordered`

**Metrics:** xs = ? · ones = ? · terms = 4

### Step 3 · Like terms · derive

**Title:** Why $2x + 4x = 6x$

**Scene:** Zoom on g1. `panel` p1 reveals: "$2x + 4x$" → "$(x + x) + (x + x + x + x)$" → "$6$ boxes of $x$" → "$= 6x$". The six boxes get count labels 1–6.

**Body:**

$2x$ is two boxes and $4x$ is four boxes, all with the same name. Count them: <b>six boxes</b>. So $2x + 4x = 6x$.

Terms with the same variable part are called <b>like terms</b>. To combine them, add the numbers in front (the coefficients): $2 + 4 = 6$.

**Callout (concept):** This is the splitting rule from earlier, used backwards: $2x + 4x = (2 + 4) \times x$.

**Changes:** `+ panel p1` · `+ count labels`

**Metrics:** xs = 6 · ones = ? · terms = 4

### Step 4 · Finish · technique

**Title:** The short version

**Scene:** g2 counters merge into one stack labelled 8. `text` e1 becomes "$6x + 8$" (tone `result`). q shows "Shorter version $= 6x + 8$".

**Body:**

The loose counters combine too: $3 + 5 = 8$. A plain number like 8 is called a <b>constant</b>, because it never changes.

So $2x + 3 + 4x + 5 = 6x + 8$. Four terms became two, and they still describe the same pile.

**Changes:** `~ counters merge` · `~ e1 → 6x + 8`

**Metrics:** xs = 6 · ones = 8 · terms = 2

### Step 5 · Different names · predict

**Title:** Can $3x + 2y$ become one term?

**Scene:** New pile: three `box`es labelled $x$ (blue), two `box`es labelled $y$ (orange). `text` e2 "$3x + 2y = ?$".

**Body:**

Now there are two kinds of box: three named $x$ and two named $y$. They may hold different numbers.

Can $3x + 2y$ be written as a single term? Make your choice.

**Changes:** `− first pile` · `+ x and y boxes` · `+ e2`

**Metrics:** xs = 3 · ones = 0 · terms = 2

**Interaction:** `predict`: "Can $3x + 2y$ be written as one term?" Choices: "Yes, $5xy$", "Yes, $5x$", "No, it stays $3x + 2y$". Correct: "No". Hints: $5xy$ → "Let's test it with real numbers in the next step." $5x$ → "The $y$ boxes are not $x$ boxes. They may hold different numbers."

### Step 6 · Test it · prove

**Title:** Open the boxes and check

**Scene:** Boxes open: each $x$ box shows 1, each $y$ box shows 10. `panel` p2: "$3x + 2y = 3 \times 1 + 2 \times 10 = 23$" and "$5xy = 5 \times 1 \times 10 = 50$". A red "≠" appears between 23 and 50.

**Body:**

Put 1 in each $x$ box and 10 in each $y$ box. Then $3x + 2y = 3 + 20 = 23$.

But $5xy$ means $5 \times x \times y = 5 \times 1 \times 10 = 50$. Different answers, so they are <b>not equal</b>. $3x + 2y$ is already as short as it can be.

**Callout (warn):** Only like terms combine. $3x + 2y$ is not $5xy$, and it is not $5x$. Leave unlike terms as they are.

**Changes:** `~ boxes open` · `+ panel p2` · `+ ≠ sign`

**Metrics:** xs = 3 · ones = 0 · terms = 2

### Step 7 · Taking away · technique

**Title:** Subtracting like terms

**Scene:** Seven `box`es labelled $y$. Two fade out (crossed). `text` e3 "$7y - 2y = 5y$". Below, a second line: one `box` $x$ next to 3 `counter`s with `text` "$x + 3 \ne 4x$" in grey.

**Body:**

Subtracting works the same way. Seven $y$ boxes, take away two: <b>five</b> are left. So $7y - 2y = 5y$.

A box and a loose number are unlike too. $x + 3$ cannot become $4x$: with $x = 10$, $x + 3 = 13$ but $4x = 40$.

**Changes:** `− x/y pile` · `+ seven y boxes` · `~ two boxes removed` · `+ x + 3 example`

**Metrics:** xs = 0 · ones = 3 · terms = 2

### Step 8 · All together · technique

**Title:** A full tidy-up

**Scene:** `text` e4 "$5a + 2b + 3a + 4 + b$". Each term gets a coloured underline: $a$ terms blue, $b$ terms orange, constant grey. `panel` p3: "$= 5a + 3a + 2b + b + 4$" → "$= 8a + 3b + 4$".

**Body:**

Colour each term by its name, then collect each colour. Note that $b$ on its own means $1b$, one box.

$5a + 3a = 8a$. $2b + b = 3b$. The 4 has no partner. Answer: <b>$8a + 3b + 4$</b>.

**Changes:** `− earlier piles` · `+ e4 with colours` · `+ panel p3`

**Metrics:** xs = – · ones = 4 · terms = 3

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Two piles side by side: sorted $x$ boxes with "$6x$" and counters with "$8$"; below, the blue/orange pair with "$3x + 2y$" and a small green tick "already simplest".

**Body:**

- Like terms have the <b>same variable part</b>: $2x$ and $4x$, or $3$ and $5$.
- Add or subtract their coefficients: $2x + 4x = 6x$, $7y - 2y = 5y$.
- You may reorder terms when adding.
- Unlike terms stay apart: $3x + 2y$ is <b>not</b> $5xy$.

**Callout (next):** Next: what happens when a number multiplies a whole bracket, like $3(x + 4)$?

**Changes:** `~ summary view`

**Metrics:** xs = 6 · ones = 8 · terms = 2

## Recap

- Like terms have exactly the same variable part.
- Combine like terms by adding or subtracting their coefficients.
- Terms may be reordered when adding, because order does not change a sum.
- Unlike terms cannot be merged: $3x + 2y \ne 5xy$ and $x + 3 \ne 4x$.

## Practice

1. Simplify $4x + 3x$. — **Answer:** $7x$ — _Why:_ four boxes plus three boxes is seven boxes.
2. Simplify $9y - 4y$. — **Answer:** $5y$ — _Why:_ $9 - 4 = 5$ boxes of $y$.
3. Simplify $2a + 5 + 3a + 1$. — **Answer:** $5a + 6$ — _Why:_ $2a + 3a = 5a$ and $5 + 1 = 6$.
4. Simplify $3m + 2n + m + 4n$. — **Answer:** $4m + 6n$ — _Why:_ $3m + m = 4m$ and $2n + 4n = 6n$.
5. A triangle has sides $x$, $x + 2$ and $2x + 1$ cm. Write its perimeter (the distance all the way round) in its shortest form. — **Answer:** $4x + 3$ cm — _Why:_ $x + x + 2x = 4x$ and $2 + 1 = 3$.

## Visuals needed

- `box` (new, from `variables-and-expressions`): boxes slide and regroup; two colours for $x$ and $y$; can open to show a number.
- `group`: rings around sorted boxes and counters.
- `counter`: loose units that merge into a labelled stack.
- `text`: expressions with per-term coloured underlines.
- `panel`: collecting steps.

## Next up

`expanding-brackets`: a number in front of a bracket multiplies everything inside, and a rectangle shows why.
