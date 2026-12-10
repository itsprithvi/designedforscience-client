---
id: factorisation
module: 04-algebra
title: Factorising with algebra tiles
summary: Arrange tiles into a rectangle and read the brackets off its sides.
level: intermediate
minutes: 10
requires: [algebraic-identities]
curricula: [CBSE 8, CBSE 9, ICSE 9, IGCSE, IB MYP 4, Common Core A-SSE.A.2]
---

# Factorising with algebra tiles

## Why this matters

Expanding turns $(x + 2)(x + 3)$ into $x^2 + 5x + 6$. Very often we need the reverse: we are handed $x^2 + 5x + 6$ and must find the brackets. This is the key to solving many equations in the next lessons, and algebra tiles make it a puzzle you can see.

## Goals

1. Factorising means writing an expression as a product, the reverse of expanding (ticks at step 2)
2. Take out a common factor (ticks at step 3)
3. Factorise $x^2 + bx + c$ by building a rectangle (ticks at step 5)
4. Handle negative numbers and the difference of two squares (ticks at step 8)

## Misconceptions this lesson fixes

- **"$x(x + 5) + 6$ is factorised"** → it is not one product; the tiles do not form one rectangle (step 4).
- **"$x^2 - 5x + 6 = (x + 2)(x + 3)$"** → the signs must match the middle term; expand to check (step 7).
- **"$x^2 + 9 = (x + 3)(x - 3)$"** → that expands to $x^2 - 9$; only a difference of squares splits this way (step 8).

## Metrics (HUD)

| key    | label  | meaning                              |
| ------ | ------ | ------------------------------------ |
| tiles  | Tiles  | the expression the tiles show        |
| width  | Width  | one side of the rectangle (a factor) |
| height | Height | the other side (the other factor)    |

## Storyboard

### Step 1 · The question · problem

**Title:** Can these tiles make a rectangle?

**Scene:** Loose `tile`s scattered: one big square $x^2$ tile (blue, side $x$), five long $x$ tiles (green, $x$ by 1), six small unit tiles (yellow, 1 by 1). `text` q: "$x^2 + 5x + 6 = (\;?\;)(\;?\;)$".

**Body:**

Algebra tiles are shapes whose areas are terms. The big square has side $x$, so its area is $x^2$. A long tile is $x$ by 1, area $x$. A small square is 1 by 1, area 1.

These tiles show $x^2 + 5x + 6$. Can you fit them <b>all into one rectangle</b>? Its sides would be the brackets.

**Changes:** `+ 1 x² tile` · `+ 5 x tiles` · `+ 6 unit tiles` · `+ question`

**Metrics:** tiles = $x^2 + 5x + 6$ · width = ? · height = ?

### Step 2 · Factors · explore

**Title:** A product is a rectangle

**Scene:** Tiles slide aside. Twelve `counter`s arrange into a 3 × 4 `grid` g1 with side labels 3 and 4. `text`: "$12 = 3 \times 4$".

**Body:**

Twelve dots can be arranged into a 3 by 4 rectangle. So $12 = 3 \times 4$, and 3 and 4 are called <b>factors</b> of 12: numbers that multiply to make it.

<b>Factorising</b> means writing something as a product of factors. For an expression, the rectangle's two sides are the factors.

**Changes:** `+ 3 × 4 dot rectangle` · `+ text`

**Metrics:** tiles = 12 · width = 4 · height = 3

### Step 3 · Common factor · technique

**Title:** $6x + 9$: share every tile in equal rows

**Scene:** g1 leaves. Six $x$ tiles and nine unit tiles. They arrange into 3 equal rows, each row: two $x$ tiles + three units. Left side labelled "3", top labelled "$2x + 3$". `panel` p1: "$6x + 9 = 3(2x + 3)$" → "Check: $3 \times 2x + 3 \times 3 = 6x + 9$ ✓".

**Body:**

Both 6 and 9 divide by 3, and 3 is the biggest number that divides both. So the tiles fit into <b>3 equal rows</b>, each holding $2x + 3$.

So $6x + 9 = 3(2x + 3)$. Taking out the shared number like this is called taking out a <b>common factor</b>. Expand to check.

**Changes:** `− dots` · `+ 6x + 9 tiles in 3 rows` · `+ side labels` · `+ panel p1`

**Metrics:** tiles = $6x + 9$ · width = $2x + 3$ · height = 3

### Step 4 · Build the rectangle · explore

**Title:** Square in the corner, strips along the sides

**Scene:** Back to $x^2 + 5x + 6$. The $x^2$ tile goes in the top-left corner. Two $x$ tiles stand to its right (vertical), three lie below it (horizontal). The six unit tiles fill the bottom-right gap as a 3-row × 2-column block. Edge labels: top "$x + 2$", left "$x + 3$". A `toggle` shows a wrong attempt (one strip right, four below): the corner gap is 1 by 4, so only 4 units fit and 2 are left over.

**Body:**

Put the big square in the corner and lay the $x$ tiles along its sides. Try 2 on the right and 3 below.

The gap in the corner is 3 by 2, and <b>6 units fill it exactly</b>. The rectangle is $(x + 2)$ wide and $(x + 3)$ tall. So $x^2 + 5x + 6 = (x + 2)(x + 3)$.

**Callout (tip):** Something like $x(x + 5) + 6$ is not factorised: it is a product plus 6, not one rectangle.

**Changes:** `− 6x + 9 tiles` · `~ tiles arrange into rectangle` · `+ edge labels`

**Metrics:** tiles = $x^2 + 5x + 6$ · width = $x + 2$ · height = $x + 3$

**Interaction:** `toggle` between splits of the five $x$ tiles: 1 + 4, 2 + 3. Only 2 + 3 leaves a 3 × 2 gap that 6 units fill exactly; 1 + 4 needs 4 units, so 2 are left over.

### Step 5 · The pattern · derive

**Title:** Two numbers: multiply to $c$, add to $b$

**Scene:** Same rectangle with general labels: top "$x + p$", left "$x + q$". Pieces labelled $x^2$, $px$, $qx$, $pq$. `panel` p2: "$(x + p)(x + q) = x^2 + px + qx + pq$" → "$= x^2 + (p + q)x + pq$". Below, with $p = 2$, $q = 3$: "$p + q = 5$, $pq = 6$".

**Body:**

Why did 2 and 3 work? Expand the general case: $(x + p)(x + q) = x^2 + (p + q)x + pq$.

So the corner block is $p \times q$ and the strips add up to $p + q$. To factorise $x^2 + bx + c$, look for <b>two numbers that multiply to $c$ and add to $b$</b>.

**Changes:** `~ labels → p, q` · `+ panel p2`

**Metrics:** tiles = $x^2 + bx + c$ · width = $x + p$ · height = $x + q$

### Step 6 · Your turn · predict

**Title:** Which pair works for $x^2 + 7x + 12$?

**Scene:** Tiles for $x^2 + 7x + 12$ loose. A `table` t1 lists pairs that multiply to 12: (1, 12), (2, 6), (3, 4), with an empty "sum" column. After the answer, sums fill in (13, 8, 7); row (3, 4) highlights; tiles snap into a rectangle $(x + 3)$ by $(x + 4)$.

**Body:**

All three pairs multiply to 12. Which one also <b>adds to 7</b>?

$3 + 4 = 7$. So $x^2 + 7x + 12 = (x + 3)(x + 4)$. Check: $x^2 + 4x + 3x + 12$ ✓.

**Changes:** `− old rectangle` · `+ new tiles` · `+ table t1` · `~ tiles snap (after answer)`

**Metrics:** tiles = $x^2 + 7x + 12$ · width = $x + 4$ · height = $x + 3$

**Interaction:** `predict`: "Which pair multiplies to 12 and adds to 7?" Choices: (1, 12), (2, 6), (3, 4). Correct: (3, 4). Hints: (1, 12) → "$1 + 12 = 13$, too many strips." (2, 6) → "$2 + 6 = 8$, one strip too many."

### Step 7 · Negative numbers · technique

**Title:** $x^2 + x - 6$: one pair has a negative

**Scene:** `grid` g2 (2 × 2 table method, since negative areas cannot be drawn): column headers $x$, $+3$; row headers $x$, $-2$; cells $x^2$, $3x$, $-2x$, $-6$. Negative entries in red. `panel` p3: "multiply to $-6$, add to $+1$: $3$ and $-2$" → "$x^2 + x - 6 = (x + 3)(x - 2)$" → "Check: $x^2 - 2x + 3x - 6 = x^2 + x - 6$ ✓".

**Body:**

Tiles cannot have negative area, so we use the same picture as a table. We need two numbers that multiply to $-6$ and add to $+1$.

$3 \times (-2) = -6$ and $3 + (-2) = 1$. So $x^2 + x - 6 = (x + 3)(x - 2)$.

**Callout (warn):** Signs matter. $x^2 - 5x + 6$ needs numbers that multiply to $+6$ and add to $-5$: that is $-2$ and $-3$, giving $(x - 2)(x - 3)$. Always expand to check.

**Changes:** `− tiles` · `+ grid g2` · `+ panel p3`

**Metrics:** tiles = $x^2 + x - 6$ · width = $x + 3$ · height = $x - 2$

### Step 8 · Difference of squares · technique

**Title:** $x^2 - 9$ has no middle term

**Scene:** The L-shape picture from `algebraic-identities`: square $x$ by $x$ with a 3 by 3 corner removed, rearranged into a rectangle $(x + 3)$ by $(x - 3)$. `panel` p4: "multiply to $-9$, add to $0$: $3$ and $-3$" → "$x^2 - 9 = (x + 3)(x - 3)$".

**Body:**

$x^2 - 9$ is "a square minus a square". You saw this shape last lesson: $a^2 - b^2 = (a + b)(a - b)$.

With the pair method: multiply to $-9$, add to 0 (no $x$ term). That is 3 and $-3$. So $x^2 - 9 = (x + 3)(x - 3)$.

**Callout (warn):** A sum like $x^2 + 9$ does not split like this: $(x + 3)(x - 3)$ expands to $x^2 - 9$, not $x^2 + 9$.

**Changes:** `− grid` · `+ L-shape rearrangement` · `+ panel p4`

**Metrics:** tiles = $x^2 - 9$ · width = $x + 3$ · height = $x - 3$

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The finished $(x + 2)(x + 3)$ tile rectangle on the left; on the right a checklist `text`.

**Body:**

- <b>Factorising</b> writes an expression as a product; it undoes expanding.
- First look for a common factor: $6x + 9 = 3(2x + 3)$.
- For $x^2 + bx + c$, find two numbers that <b>multiply to $c$ and add to $b$</b>.
- $a^2 - b^2 = (a + b)(a - b)$.
- Expand your answer to check it.

**Callout (next):** Next: use factorising to solve equations like $x^2 + 3x = 40$.

**Changes:** `~ summary view`

**Metrics:** tiles = $x^2 + 5x + 6$ · width = $x + 2$ · height = $x + 3$

## Recap

- Factorising means writing an expression as a product; it reverses expanding.
- Take out the largest common factor first.
- $x^2 + bx + c = (x + p)(x + q)$ when $p \times q = c$ and $p + q = b$.
- $x^2 - k^2 = (x + k)(x - k)$; a sum of squares does not split this way.
- Check every factorisation by expanding.

## Practice

1. Factorise $4x + 8$. — **Answer:** $4(x + 2)$ — _Why:_ 4 divides both terms; $4 \times x + 4 \times 2$.
2. A rectangle of tiles has area $x^2 + 9x + 20$. Find its sides. — **Answer:** $(x + 4)$ and $(x + 5)$ — _Why:_ $4 \times 5 = 20$ and $4 + 5 = 9$.
3. Factorise $x^2 - 7x + 10$. — **Answer:** $(x - 2)(x - 5)$ — _Why:_ $(-2) \times (-5) = 10$ and $-2 + (-5) = -7$.
4. Factorise $x^2 - 25$. — **Answer:** $(x + 5)(x - 5)$ — _Why:_ difference of two squares, $x^2 - 5^2$.
5. Factorise $x^2 - 2x - 15$. — **Answer:** $(x - 5)(x + 3)$ — _Why:_ $(-5) \times 3 = -15$ and $-5 + 3 = -2$.

## Visuals needed

- `tile`: $x^2$, $x$ and unit tiles that drag/snap into a rectangle; edge labels read off the sides; a "doesn't fit" state for wrong splits.
- `grid`: 2 × 2 table method with row/column headers and red negative cells.
- `counter` + `grid`: 3 × 4 dot rectangle.
- `polygon`: L-shape to rectangle (reused from `algebraic-identities`).
- `table`: factor pairs with a sum column.
- `panel`: factorising steps and checks.

## Next up

`solving-quadratics-by-factoring`: once a quadratic is a product of brackets, one fact about zero solves it.
