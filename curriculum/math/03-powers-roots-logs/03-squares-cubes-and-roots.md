---
id: squares-cubes-and-roots
module: 03-powers-roots-logs
title: Squares, cubes and roots
summary: Build squares and cubes from tiles and blocks, then run the question backwards: how long is the side?
level: beginner
minutes: 9
requires: [exponents]
curricula: [CBSE 8, ICSE 7, ICSE 8, Cambridge Lower Secondary 7, Cambridge Lower Secondary 8, IGCSE, IB MYP 2, Common Core 8.EE.2]
---

# Squares, cubes and roots

## Why this matters

You have 49 square tiles and want to lay them as one big square. How many tiles go along each side? Squaring a number tells you how many tiles a square needs. A square root answers the opposite question. In this lesson you build both ideas with tiles, then do the same with cubes.

## Goals

1. Picture square numbers as squares of tiles (ticks at step 2)
2. Find a square root by asking "which side length?" (ticks at step 3)
3. Place a root between two whole numbers when it isn't exact (ticks at step 5)
4. Picture cube numbers and cube roots with blocks (ticks at step 7)

## Misconceptions this lesson fixes

- **"$\sqrt{16} = 8$" (halving)** → a 4 × 4 square holds 16 tiles; 8 × 8 would need 64 (step 4).
- **"$3^2 = 6$"** → $3^2$ is a 3 × 3 square: 9 tiles (step 2).
- **"Numbers that aren't square numbers have no square root"** → $\sqrt{20}$ exists; it sits between 4 and 5 (step 5).

## Metrics (HUD)

| key   | label | meaning                                    |
| ----- | ----- | ------------------------------------------ |
| side  | Side  | number of tiles (or blocks) along one edge |
| total | Total | number of tiles or blocks in the shape     |
| kind  | Shape | square or cube                             |

## Storyboard

### Step 1 · The question · problem

**Title:** 49 tiles in a square: how long is each side?

**Scene:** 49 loose `counter`s drawn as square tiles in a heap. An empty square outline with "side = ?" on one edge (tone unknown).

**Body:**

You have 49 square tiles. You want to lay all of them as one solid square, with no gaps and none left over.

How many tiles must go along each side?

**Changes:** `+ 49 loose tiles` · `+ empty square outline with side = ?`

**Metrics:** side = ? · total = 49 · kind = square

### Step 2 · Square numbers · explore

**Title:** A square with side $n$ holds $n^2$ tiles

**Scene:** Heap set aside. A `grid` grows as a square: 1 × 1, 2 × 2, 3 × 3, 4 × 4, 5 × 5, each labelled "$1^2 = 1$", "$2^2 = 4$", "$3^2 = 9$", "$4^2 = 16$", "$5^2 = 25$". A row of chips collects: 1, 4, 9, 16, 25.

**Body:**

A square with 3 tiles along each side has 3 rows of 3: $3 \times 3 = 3^2 = 9$ tiles. That is why $3^2$ is called "3 squared".

The numbers you get this way, 1, 4, 9, 16, 25, 36, 49…, are called <b>square numbers</b> (or perfect squares).

**Changes:** `+ growing square grid` · `+ chips 1, 4, 9, 16, 25`

**Metrics:** side = 5 · total = 25 · kind = square

**Interaction:** `slider`: side from 1 to 12. The square grid resizes and the Total metric shows side².

### Step 3 · Going backwards · derive

**Title:** A square root asks: which side length?

**Scene:** The 49 tiles fly into a 7 × 7 `grid`. One edge is labelled "7". A `machine` appears below: input "7" → rule "square it" → output "49", then the arrows flip: input "49" → rule "√" → output "7".

**Body:**

The 49 tiles make a 7 by 7 square, because $7 \times 7 = 49$. So each side has <b>7 tiles</b>.

Going from 49 back to 7 is called taking the <b>square root</b>, written $\sqrt{49} = 7$. It asks: <b>which number times itself makes 49?</b> Square roots undo squaring.

**Callout (tip):** If you have met negative numbers, $-7 \times -7 = 49$ too. The √ sign always means the root that is not negative, so $\sqrt{49} = 7$.

**Changes:** `~ tiles form a 7 × 7 square` · `+ machine square ↔ √`

**Metrics:** side = 7 · total = 49 · kind = square

### Step 4 · What is √16? · predict

**Title:** What is $\sqrt{16}$?

**Scene:** `text` "$\sqrt{16}$ = ?". On reveal: 16 tiles form a 4 × 4 `grid` (tone result). A ghost 8 × 8 grid (64 tiles) outlined in red beside it, labelled "8 × 8 = 64, not 16 ✗".

**Body:**

Which number times itself makes 16? $4 \times 4 = 16$, so $\sqrt{16} = 4$.

Halving gives 8, but an 8 by 8 square needs 64 tiles, four times too many. A square root is <b>not half</b> of the number.

**Callout (warn):** To check a square root, multiply it by itself. $8 \times 8 = 64$, so $\sqrt{16}$ can't be 8.

**Changes:** `− machine` · `+ 4 × 4 square` · `+ red 8 × 8 ghost`

**Metrics:** side = 4 · total = 16 · kind = square

**Interaction:** `predict`: "What is $\sqrt{16}$?" Choices: 8 · 4 · 256. Correct: 4. Hints: 8 → "That's half of 16. Try 8 × 8: is it 16?" · 256 → "That's 16 squared. A root goes the other way: which side makes 16 tiles?"

### Step 5 · Between squares · derive

**Title:** $\sqrt{20}$ is between 4 and 5

**Scene:** 20 tiles try to form a square. A 4 × 4 square uses 16, with 4 tiles left over (red). A 5 × 5 outline needs 25, with 5 gaps. Below, `numberLine` 0–6 with `dot`s at 4 and 5; an `interval` between them, and a `dot` "√20" inside it, nearer to 4.

**Body:**

20 is not a square number. 16 tiles make a 4 by 4 square, with 4 left over. A 5 by 5 square would need 25.

If you could cut tiles into pieces, a square made from exactly 20 tiles would have a side <b>between 4 and 5</b>. $\sqrt{20}$ is a number, but not a whole number. Since $16 < 20 < 25$, we know $4 < \sqrt{20} < 5$.

**Callout (insight):** To place any square root, find the two square numbers on either side.

**Changes:** `~ 20 tiles: 4 × 4 plus 4 left over` · `+ 5 × 5 outline` · `+ number line with √20 between 4 and 5`

**Metrics:** side = 4 to 5 · total = 20 · kind = square

### Step 6 · Cube numbers · explore

**Title:** A cube with side $n$ holds $n^3$ blocks

**Scene:** Tiles and line removed. `isoCube` stacks grow: 1 block, 2 × 2 × 2 (8), 3 × 3 × 3 (27), 4 × 4 × 4 (64). Each built layer by layer, labelled "$2^3 = 8$", "$3^3 = 27$", "$4^3 = 64$". Chips collect: 1, 8, 27, 64, 125.

**Body:**

Now stack blocks into a cube. A cube 3 blocks along each edge has 3 layers, each a 3 by 3 square: $3 \times 3 \times 3 = 3^3 = 27$ blocks. That's why $3^3$ is "3 cubed".

The numbers 1, 8, 27, 64, 125… are the <b>cube numbers</b>.

**Changes:** `− tiles and number line` · `+ growing cubes built in layers` · `+ cube number chips`

**Metrics:** side = 3 · total = 27 · kind = cube

### Step 7 · Cube roots · explore

**Title:** A cube root asks: which edge length?

**Scene:** 64 loose blocks assemble into a 4 × 4 × 4 `isoCube`; one edge labelled "4". `text`: "$\sqrt[3]{64} = 4$" with the small 3 pointed out.

**Body:**

64 blocks make a cube 4 blocks along each edge, since $4 \times 4 \times 4 = 64$.

Going back from 64 to 4 is the <b>cube root</b>, written $\sqrt[3]{64} = 4$. The small 3 means "which number, used <b>three</b> times in a multiplication, makes 64?"

**Changes:** `~ 64 blocks form a 4 × 4 × 4 cube` · `+ cube root notation`

**Metrics:** side = 4 · total = 64 · kind = cube

### Step 8 · Undoing · insight

**Title:** Squaring and square-rooting cancel out

**Scene:** Two `machine`s in a row: "square it" then "√". Input 6 → 36 → 6. Then reversed order: input 36 → √ → 6 → square it → 36. A second pair for cubes: 3 → 27 → 3.

**Body:**

Square a number, then take the square root, and you are back where you started: $\sqrt{6^2} = \sqrt{36} = 6$. The other order works too: $(\sqrt{36})^2 = 6^2 = 36$.

Cubing and cube-rooting undo each other in the same way. Each pair is like walking forward, then walking back the same way.

**Changes:** `− cube` · `+ two chained machines for squares` · `+ a pair for cubes`

**Metrics:** side = 6 · total = 36 · kind = square

### Step 9 · The next square · derive

**Title:** Each square grows by an odd number of tiles

**Scene:** `grid` square grows from 1 × 1 to 5 × 5, each new layer added as an L-shaped border in a fresh colour: 1, then +3, +5, +7, +9. Labels: "1 + 3 = 4", "4 + 5 = 9", "9 + 7 = 16", "16 + 9 = 25".

**Body:**

To grow a 3 by 3 square into a 4 by 4 one, add a row of 3, a column of 3 and one corner tile: $3 + 3 + 1 = 7$ tiles, in an L shape.

Each L is the old side twice, plus one corner. Growing from sides 1, 2, 3, 4 adds 3, 5, 7, 9 tiles. So the gaps between square numbers are the <b>odd numbers</b>, and square numbers spread further apart as they grow.

**Changes:** `− machines` · `+ square growing by coloured L-shapes`

**Metrics:** side = 5 · total = 25 · kind = square

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The 7 × 7 square of 49 tiles and the 4 × 4 × 4 cube of 64 blocks side by side, with "$\sqrt{49} = 7$" and "$\sqrt[3]{64} = 4$".

**Body:**

- $n^2$ ("$n$ squared") tiles make a square with side $n$. $n^3$ ("$n$ cubed") blocks make a cube with edge $n$.
- $\sqrt{x}$ asks: which number, not negative, times itself makes $x$?
- $\sqrt[3]{x}$ asks: which number, used three times, makes $x$?
- A root is not half the number. Check by multiplying back.
- Roots of non-square numbers sit between whole numbers: $4 < \sqrt{20} < 5$.

**Callout (next):** Next: roots can be written as powers too, with fractions in the exponent.

**Changes:** `~ summary view`

**Metrics:** side = 7 · total = 49 · kind = square

## Recap

- Square numbers: 1, 4, 9, 16, 25… Cube numbers: 1, 8, 27, 64, 125…
- $\sqrt{49} = 7$ because $7^2 = 49$; $\sqrt[3]{64} = 4$ because $4^3 = 64$.
- Squaring and square-rooting undo each other; so do cubing and cube-rooting.
- To place $\sqrt{x}$, find the square numbers right below and right above $x$.

## Practice

1. Work out $9^2$. — **Answer:** 81 — _Why:_ a 9 × 9 square: $9 \times 9 = 81$.
2. Find $\sqrt{64}$. — **Answer:** 8 — _Why:_ $8 \times 8 = 64$.
3. Find $\sqrt[3]{125}$. — **Answer:** 5 — _Why:_ $5 \times 5 \times 5 = 125$.
4. Between which two whole numbers is $\sqrt{50}$? Which is it closer to? — **Answer:** between 7 and 8, closer to 7 — _Why:_ $49 < 50 < 64$, and 50 is only 1 more than 49.
5. A toy maker builds a solid cube from 343 small blocks. How many blocks are along each edge? How many more blocks would she need for a cube one block bigger on each edge? — **Answer:** 7 blocks; 169 more — _Why:_ $7^3 = 343$; $8^3 = 512$ and $512 - 343 = 169$.

## Visuals needed

- `grid`: a square that grows by L-shaped borders in different colours; leftover tiles in red; dashed outline of a larger square; side bound to a slider.
- `counter`: loose tiles that fly into a grid.
- `isoCube`: cubes built layer by layer from unit blocks; edge labels.
- `machine`: "square it" / "√" / "cube it" / "∛" machines that can run forwards and be chained.
- `numberLine`, `dot`, `interval`: a root placed between two whole numbers.

## Next up

`fractional-exponents`: using the laws of powers, you'll see that $\sqrt{9}$ can be written $9^{1/2}$, and what $8^{2/3}$ means.
