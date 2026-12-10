---
id: matrices-as-transformations
module: 09-sequences-vectors-matrices
title: A 2×2 matrix moves the whole grid
summary: Read a matrix's columns to see exactly how it turns, flips, stretches or slants the plane.
level: advanced
minutes: 10
requires: [matrices, symmetry-and-transformations]
curricula: [ICSE 10 (matrices), A-level Further Maths, IB DP AI HL 3.9, Common Core HSN-VM.C.12 (+)]
---

# A 2×2 matrix moves the whole grid

## Why this matters

Every time a phone rotates a photo, or a game turns a character, a computer multiplies points by a matrix. A $2 \times 2$ matrix is a machine that moves <b>every</b> point of the plane at once. Once you know where to look, two columns of numbers tell you the whole story.

## Goals

1. Write any point using the basic arrows $\mathbf{i}$ and $\mathbf{j}$ (ticks at step 2)
2. See that a matrix's columns are where $\mathbf{i}$ and $\mathbf{j}$ land (ticks at step 3)
3. Predict the effect of rotation, reflection, enlargement and shear matrices (ticks at step 6)
4. Combine transformations by multiplying, and see that order matters (ticks at step 8)

## Misconceptions this lesson fixes

- **"Matrix multiplication is commutative, like numbers"** → rotate-then-reflect lands the flag somewhere different from reflect-then-rotate (step 8).
- **"In $AB$, $A$ happens first"** → $AB\mathbf{v} = A(B\mathbf{v})$, so $B$ acts first (step 7).

## Metrics (HUD)

| key | label      | meaning                          |
| --- | ---------- | -------------------------------- |
| i   | i lands at | image of $\mathbf{i} = (1, 0)$   |
| j   | j lands at | image of $\mathbf{j} = (0, 1)$   |
| p   | (2, 3) →   | image of the sample point (2, 3) |

## Storyboard

### Step 1 · The question · problem

**Title:** What does this matrix do to the flag?

**Scene:** `axes` x −4 to 4, y −4 to 4, unit 45 px, origin at (300, 225). A `matrixGrid` (identity) of light grid lines. A flag `polygon` with corners (0, 0), (1, 0), (1, 2), (2, 2), (2, 3), (0, 3), tone `given`. At right (x ≈ 640, y ≈ 120), `matrix` $M = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ and `text` "flag → ?".

**Body:**

Here is a flag drawn on a grid, and a matrix $M$. Write a point as a column ($x$ on top of $y$) and multiply: $M$ times the column gives a new point.

If you do that to <b>every</b> point of the flag, what happens to it? Does it turn, flip, stretch, or something else?

**Changes:** `+ axes and grid` · `+ flag` · `+ matrix M` · `+ question`

**Metrics:** i = ? · j = ? · p = ?

### Step 2 · Building blocks · explore

**Title:** Every point is steps of $\mathbf{i}$ and $\mathbf{j}$

**Scene:** Arrows $\mathbf{i}$ (red, (0, 0) → (1, 0)) and $\mathbf{j}$ (green, (0, 0) → (0, 1)) drawn thick. The point (2, 3) (a corner of the flag) is reached by two red steps then three green steps, tip to tail. `panel`: "$\begin{pmatrix} 2 \\ 3 \end{pmatrix} = 2\mathbf{i} + 3\mathbf{j}$".

**Body:**

Use two basic arrows: $\mathbf{i}$ is one step right, $\mathbf{j}$ is one step up. Any point is some steps of $\mathbf{i}$ plus some steps of $\mathbf{j}$.

The flag's corner $(2, 3)$ is $2\mathbf{i} + 3\mathbf{j}$: two steps right, three steps up.

**Changes:** `+ arrows i, j` · `+ step path to (2, 3)` · `+ panel`

**Metrics:** i = (1, 0) · j = (0, 1) · p = (2, 3)

### Step 3 · Columns · derive

**Title:** The columns are where $\mathbf{i}$ and $\mathbf{j}$ land

**Scene:** General matrix $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$ in the panel. "$\begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} 1 \\ 0 \end{pmatrix} = \begin{pmatrix} a \cdot 1 + b \cdot 0 \\ c \cdot 1 + d \cdot 0 \end{pmatrix} = \begin{pmatrix} a \\ c \end{pmatrix}$" with the first column boxed in red; "$\begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} 0 \\ 1 \end{pmatrix} = \begin{pmatrix} b \\ d \end{pmatrix}$" with the second column boxed in green.

**Body:**

Multiply a matrix by $\mathbf{i} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$. Row times column: the 0 wipes out the second column, so you get $\begin{pmatrix} a \\ c \end{pmatrix}$, the <b>first column</b>.

Multiply by $\mathbf{j} = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$ and you get $\begin{pmatrix} b \\ d \end{pmatrix}$, the <b>second column</b>. So a matrix's columns are exactly <b>where $\mathbf{i}$ and $\mathbf{j}$ land</b>.

**Changes:** `+ panel: general matrix times i and j` · `+ column boxes`

**Metrics:** i = (a, c) · j = (b, d) · p = ?

### Step 4 · Everything follows · derive

**Title:** Land $\mathbf{i}$ and $\mathbf{j}$, and the rest come along

**Scene:** Back to the grid, using $M = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$. Only $\mathbf{i}$ and $\mathbf{j}$ move first: $\mathbf{i}$ → (0, 1), $\mathbf{j}$ → (−1, 0). The step path for (2, 3) is rebuilt with the new arrows: two new-$\mathbf{i}$ steps then three new-$\mathbf{j}$ steps, ending at (−3, 2). `panel`: "$(2, 3) = 2\mathbf{i} + 3\mathbf{j}$ → $2\begin{pmatrix} 0 \\ 1 \end{pmatrix} + 3\begin{pmatrix} -1 \\ 0 \end{pmatrix} = \begin{pmatrix} -3 \\ 2 \end{pmatrix}$", "same as $M\begin{pmatrix} 2 \\ 3 \end{pmatrix} = \begin{pmatrix} 0 \cdot 2 - 1 \cdot 3 \\ 1 \cdot 2 + 0 \cdot 3 \end{pmatrix} = \begin{pmatrix} -3 \\ 2 \end{pmatrix}$ ✓".

**Body:**

A matrix keeps grid lines straight, parallel and evenly spaced. So "2 steps of $\mathbf{i}$ then 3 steps of $\mathbf{j}$" becomes "2 steps of <b>new</b> $\mathbf{i}$ then 3 steps of <b>new</b> $\mathbf{j}$".

That lands $(2, 3)$ at $(-3, 2)$, the same answer as row-times-column. That is why matrix multiplication works the way it does: $M\begin{pmatrix} x \\ y \end{pmatrix} = x(\text{column 1}) + y(\text{column 2})$.

**Changes:** `~ i → (0, 1)` · `~ j → (−1, 0)` · `+ rebuilt step path to (−3, 2)` · `~ panel`

**Metrics:** i = (0, 1) · j = (−1, 0) · p = (−3, 2)

### Step 5 · Predict · predict

**Title:** So what happens to the flag?

**Scene:** The new $\mathbf{i}$ and $\mathbf{j}$ arrows stay; the flag is still in its old place, with its future outline shown as "?".

**Body:**

$\mathbf{i}$ now points up and $\mathbf{j}$ now points left. Both are still 1 long and still at right angles.

What does $M$ do to the whole flag?

**Changes:** `+ "?" outline`

**Metrics:** i = (0, 1) · j = (−1, 0) · p = (−3, 2)

**Interaction:** `predict`: "M does what to the flag?" Choices: **turns it 90° anticlockwise about the origin** (correct), reflects it in the y-axis, stretches it. Hints: reflect → "A mirror in the y-axis would send i to (−1, 0) and leave j where it is. Here both arrows turned 90°." · stretch → "Both arrows are still 1 long." Reveal: the whole `matrixGrid` and flag animate smoothly from the identity to M; the flag's corners land at (0, 0), (0, 1), (−2, 1), (−2, 2), (−3, 2), (−3, 0).

### Step 6 · A gallery · explore

**Title:** Read the columns, know the move

**Scene:** `toggle` between four matrices; for each, the grid and flag animate from the identity, with i and j images shown and a caption. For the enlargement and the shear the axes zoom out to x −7 to 7, y −7 to 7 (unit 30 px) so the flag fits:

- $\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}$ "enlargement, scale factor 2" (flag corners (0,0), (2,0), (2,4), (4,4), (4,6), (0,6));
- $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ "reflection in the x-axis" (corners (0,0), (1,0), (1,−2), (2,−2), (2,−3), (0,−3));
- $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ "shear" (corners (0,0), (1,0), (3,2), (4,2), (5,3), (3,3));
- $\begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}$ "stretch sideways ×2" (corners (0,0), (2,0), (2,2), (4,2), (4,3), (0,3)).

**Body:**

Read each matrix by its columns. $\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}$ doubles both arrows: an <b>enlargement</b>. $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ keeps $\mathbf{i}$ but flips $\mathbf{j}$ down: a <b>reflection</b> in the x-axis.

$\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$ keeps $\mathbf{i}$ but tips $\mathbf{j}$ over to $(1, 1)$: a <b>shear</b>, which slants the flag like a pushed pack of cards.

**Changes:** `+ toggle with four matrices` · `~ grid and flag per case`

**Metrics:** i = (per case) · j = (per case) · p = (per case)

**Interaction:** `toggle`: enlargement / reflection / shear / stretch. Optional `drag`: drag the tips of the new i and j; the matrix entries and the flag update live.

### Step 7 · One after another · derive

**Title:** Two moves make one matrix

**Scene:** `panel`: "first $B$, then $A$:", "$\mathbf{v} \to B\mathbf{v} \to A(B\mathbf{v})$", "$A(B\mathbf{v}) = (AB)\mathbf{v}$", "the right-hand matrix acts first". Example with $B = $ enlargement ×2 and $A = M$ (turn 90°): "$AB = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix} = \begin{pmatrix} 0 & -2 \\ 2 & 0 \end{pmatrix}$". The flag enlarges, then turns.

**Body:**

Do $B$ first, then $A$: a point $\mathbf{v}$ goes to $B\mathbf{v}$, then to $A(B\mathbf{v})$. The single matrix that does both is the product <b>$AB$</b>. Check its columns: $\mathbf{i}$ goes to $(2, 0)$, then turns to $(0, 2)$, which is the first column of $AB$. ✓

Read $AB$ from right to left: <b>the right-hand matrix acts first</b>.

**Changes:** `− toggle` · `+ composition panel` · `+ two-stage flag animation`

**Metrics:** i = (0, 2) · j = (−2, 0) · p = (−6, 4)

### Step 8 · Order matters · insight

**Title:** Turn then flip, or flip then turn?

**Scene:** Split stage: two copies of the axes (each 360 × 360, unit 40 px). $R = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$ (turn 90°), $F = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ (flip in the x-axis). Left: turn then flip, $FR = \begin{pmatrix} 0 & -1 \\ -1 & 0 \end{pmatrix}$; flag ends with corners (0,0), (0,−1), (−2,−1), (−2,−2), (−3,−2), (−3,0). Right: flip then turn, $RF = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$; flag ends with corners (0,0), (0,1), (2,1), (2,2), (3,2), (3,0). Final flags in tone `result` (left) and tone `given2` (right), in different quadrants.

**Body:**

Left: turn 90°, then flip. Right: flip, then turn 90°. Same two moves, different order, and the flags end up in <b>different places</b>.

The matrices agree: $FR = \begin{pmatrix} 0 & -1 \\ -1 & 0 \end{pmatrix}$ (a mirror in the line $y = -x$) but $RF = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ (a mirror in the line $y = x$).

**Callout (warn):** Matrix multiplication is not commutative: $AB \ne BA$ in general, because doing transformations in a different order usually gives a different result. Try it with a book: turn it, then flip it, and compare.

**Changes:** `− composition panel` · `+ split stage with two animated sequences`

**Metrics:** i = (0, −1) vs (0, 1) · j = (−1, 0) vs (1, 0) · p = (−3, −2) vs (3, 2)

**Interaction:** `toggle`: play "turn then flip" / "flip then turn" step by step.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The rotated flag with the grid, new $\mathbf{i}$ and $\mathbf{j}$, and $M$ with its columns boxed red and green.

**Body:**

- A $2 \times 2$ matrix moves every point; grid lines stay straight, parallel and evenly spaced.
- <b>Column 1 = where $\mathbf{i}$ lands; column 2 = where $\mathbf{j}$ lands.</b>
- $M\begin{pmatrix} x \\ y \end{pmatrix} = x(\text{column 1}) + y(\text{column 2})$.
- $AB$ means "do $B$, then $A$". Order matters: $AB \ne BA$ in general.

**Callout (next):** Next: how much does a matrix stretch areas? One number, the determinant, tells you, and its sign tells you if the plane was flipped.

**Changes:** `− split stage` · `+ summary view`

**Metrics:** i = (0, 1) · j = (−1, 0) · p = (−3, 2)

## Recap

- Columns of a matrix = images of $\mathbf{i}$ and $\mathbf{j}$.
- Rotation 90° anticlockwise: $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$; reflection in x-axis: $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$; enlargement ×k: $\begin{pmatrix} k & 0 \\ 0 & k \end{pmatrix}$; shear: $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$.
- $AB$ = "first $B$, then $A$".
- $AB \ne BA$ in general.

## Practice

1. What does $\begin{pmatrix} 3 & 0 \\ 0 & 3 \end{pmatrix}$ do? — **Answer:** Enlargement, scale factor 3, centre the origin — _Why:_ $\mathbf{i} \to (3, 0)$ and $\mathbf{j} \to (0, 3)$: both arrows tripled.
2. Where does $(2, 1)$ go under $\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}$? — **Answer:** $(3, 1)$ — _Why:_ $2\begin{pmatrix} 1 \\ 0 \end{pmatrix} + 1\begin{pmatrix} 1 \\ 1 \end{pmatrix} = \begin{pmatrix} 3 \\ 1 \end{pmatrix}$.
3. Write the matrix for a reflection in the y-axis. — **Answer:** $\begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}$ — _Why:_ $\mathbf{i}$ flips to $(-1, 0)$; $\mathbf{j}$ stays at $(0, 1)$.
4. Write the matrix for a half turn (180°) about the origin. — **Answer:** $\begin{pmatrix} -1 & 0 \\ 0 & -1 \end{pmatrix}$ — _Why:_ $\mathbf{i} \to (-1, 0)$, $\mathbf{j} \to (0, -1)$.
5. Turn 90° anticlockwise, then enlarge by 2. Find the single matrix, and where $(1, 1)$ goes. — **Answer:** $\begin{pmatrix} 0 & -2 \\ 2 & 0 \end{pmatrix}$; $(-2, 2)$ — _Why:_ enlargement × turn $= \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$; then $1\begin{pmatrix} 0 \\ 2 \end{pmatrix} + 1\begin{pmatrix} -2 \\ 0 \end{pmatrix} = \begin{pmatrix} -2 \\ 2 \end{pmatrix}$.

## Visuals needed

- `matrixGrid`: animates from identity to any 2 × 2 matrix (and through a sequence of matrices), carrying attached shapes and arrows.
- `polygon`: the flag (corners (0,0), (1,0), (1,2), (2,2), (2,3), (0,3)), transformed with the grid.
- `vector`: thick i (red) and j (green) arrows; draggable tips that rewrite the matrix.
- `matrix` (new, see `matrices`): with column boxes in red/green.
- Split stage: two `axes` + `matrixGrid` side by side, each 360 × 360.
- `toggle`: four-matrix gallery; two-order comparison.
- `panel`: up to 4 lines.

## Next up

`determinants`: one number from a matrix tells you how much it scales areas, and whether it flips the plane over.
