---
id: determinants
module: 09-sequences-vectors-matrices
title: The determinant is an area scale factor
summary: One number from a matrix says how much it stretches every area, and whether it flips the plane.
level: advanced
minutes: 10
requires: [matrices-as-transformations, expanding-brackets]
curricula: [CBSE 12, ISC 12, A-level Further Maths, IB DP AI HL 1.14, Common Core HSN-VM.C.12 (+)]
---

# The determinant is an area scale factor

## Why this matters

A matrix moves every point of the plane. Some matrices blow shapes up, some shrink them, some flatten them into a line, and some flip them over like a page. A single number, the <b>determinant</b>, tells you all of this, and you can see exactly where its formula comes from.

## Goals

1. See that a matrix scales every area by the same factor (ticks at step 2)
2. Derive $\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc$ from a picture (ticks at step 5)
3. Interpret a negative determinant as a flip (ticks at step 6)
4. Interpret a zero determinant as squashing flat (ticks at step 7)

## Misconceptions this lesson fixes

- **"A negative determinant means a negative area"** → areas are never negative; the sign records that the plane was flipped over, and the area scale is the size of the number (step 6).
- **"The determinant is $ad + bc$" or "$ab - cd$"** → the box-minus-pieces picture shows exactly which products appear and why one is subtracted (step 5).

## Metrics (HUD)

| key  | label       | meaning                                |
| ---- | ----------- | -------------------------------------- |
| area | New area    | area of the image of the unit square   |
| det  | Determinant | signed area scale factor               |
| flip | Flipped?    | whether the plane has been turned over |

## Storyboard

### Step 1 · The question · problem

**Title:** How big does the square get?

**Scene:** `axes` x −1 to 6, y −1 to 5, unit 55 px, origin at (160, 370). The unit square (0,0)–(1,1) shaded tone `given`, labelled "area 1", with i (red) and j (green) along its edges. At right (x ≈ 620), `matrix` $A = \begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix}$ and `text` "new area = ?".

**Body:**

The shaded square has area 1. The matrix $A$ moves $\mathbf{i}$ to $(3, 1)$ and $\mathbf{j}$ to $(1, 2)$, its two columns.

The square becomes a slanted shape. What is its <b>area</b> now?

**Changes:** `+ axes` · `+ unit square with i, j` · `+ matrix A` · `+ question`

**Metrics:** area = ? · det = ? · flip = ?

### Step 2 · A simpler case first · explore

**Title:** Stretch 2 one way, 3 the other

**Scene:** A `matrixGrid` animates from the identity to $\begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$. The unit square becomes a 2 × 3 rectangle, divided into 6 unit cells (dotted). A small circle and a triangle drawn on the grid stretch along with it, each labelled "area × 6".

**Body:**

Try $\begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$ first. $\mathbf{i}$ becomes 2 long, $\mathbf{j}$ becomes 3 long, and the square becomes a $2 \times 3$ rectangle: area <b>6</b>.

Every grid square changes in exactly the same way, so <b>every</b> shape's area is multiplied by 6, whatever its shape.

**Changes:** `~ grid → diag(2, 3)` · `+ 2 × 3 rectangle` · `+ circle and triangle stretched`

**Metrics:** area = 6 · det = ? · flip = no

### Step 3 · Name it · insight

**Title:** The determinant

**Scene:** `text` "$\det\begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix} = 6$". The circle and triangle fade; the rectangle stays.

**Body:**

The number that says how much a matrix multiplies areas is its <b>determinant</b>, written $\det A$ or $|A|$. For $\begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$ it is 6.

Since the unit square has area 1, the determinant is the area of the shape the unit square becomes, its <b>image</b>.

**Changes:** `− circle and triangle` · `+ det label`

**Metrics:** area = 6 · det = 6 · flip = no

### Step 4 · Predict · predict

**Title:** Back to $A$

**Scene:** Grid resets, then animates to $A = \begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix}$. The unit square becomes the parallelogram with corners (0, 0), (3, 1), (4, 3), (1, 2), shaded, labelled "area = ?".

**Body:**

The square has become a <b>parallelogram</b> with sides $(3, 1)$ and $(1, 2)$. Guess its area.

**Changes:** `~ grid → A` · `+ parallelogram`

**Metrics:** area = ? · det = ? · flip = no

**Interaction:** `predict`: "The parallelogram's area is…" Choices: **5** (correct), 6, 7, 12. Hints: 6 → "That is 3 × 2, the diagonal entries. The slant takes some area away." · 7 → "That adds 1 × 1 instead of taking it away." · 12 → "That is the whole 4 × 3 box around it. Some of the box is outside the parallelogram." Reveal: the area counts up to 5 (next step shows why).

### Step 5 · Why $ad - bc$ · derive

**Title:** A box minus the corners

**Scene:** Around the parallelogram, a dashed bounding box from (0, 0) to (4, 3). The parts of the box outside the parallelogram are shaded and labelled: two triangles with legs 3 and 1 (area 1.5 each, tone `given`), two triangles with legs 1 and 2 (area 1 each, tone `given2`), two small 1 × 1 rectangles at top-left and bottom-right corners (area 1 each, tone `muted`). `panel`: "box: $4 \times 3 = 12$", "minus triangles: $1.5 + 1.5 + 1 + 1 = 5$", "minus rectangles: $1 + 1 = 2$", "area $= 12 - 5 - 2 = 5$", then in letters: "$(a + b)(c + d) - ac - bd - 2bc = ad - bc$".

**Body:**

Draw a box around the parallelogram: $4 \times 3 = 12$. Cut away the pieces outside it: two triangles of 1.5, two triangles of 1 and two small rectangles of 1. What is left is $12 - 5 - 2 = $ <b>5</b>.

With columns $\begin{pmatrix} a \\ c \end{pmatrix}$ and $\begin{pmatrix} b \\ d \end{pmatrix}$, the box is $(a + b)(c + d)$, the triangles total $ac + bd$, and the rectangles $2bc$. Everything else cancels, leaving <b>$\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc$</b>. Check: $3 \times 2 - 1 \times 1 = 5$ ✓.

**Changes:** `+ bounding box` · `+ six shaded corner pieces` · `+ panel`

**Metrics:** area = 5 · det = 5 · flip = no

### Step 6 · Negative · insight

**Title:** A minus sign means the plane flipped

**Scene:** `toggle` between $A = \begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix}$ and $A' = \begin{pmatrix} 1 & 3 \\ 2 & 1 \end{pmatrix}$ (columns swapped). On the grid, a small curved arrow turns from new-i to new-j: anticlockwise for A, clockwise for A'. The flag shape from the last lesson rides along and appears mirrored under A'. `panel`: "$\det A' = 1 \times 1 - 3 \times 2 = -5$".

**Body:**

Swap the columns: $\mathbf{i}$ now lands on $(1, 2)$ and $\mathbf{j}$ on $(3, 1)$. The parallelogram is the same shape with area 5, but $ad - bc = 1 - 6 = -5$.

Normally, turning from $\mathbf{i}$ to $\mathbf{j}$ goes anticlockwise. Here, from new $\mathbf{i}$ to new $\mathbf{j}$ goes <b>clockwise</b>: the plane has been <b>flipped over</b>, like a page turned face down. Look at the flag: it is a mirror image.

**Callout (warn):** A negative determinant is not a negative area. The area is multiplied by $|\det A|$ (here 5); the minus sign only says "flipped". A reflection like $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ has determinant −1: same size, mirror image.

**Changes:** `− bounding box and pieces` · `+ toggle A / A'` · `+ turning arrow` · `+ flag`

**Metrics:** area = 5 · det = −5 · flip = yes

**Interaction:** `toggle`: A / A′; the turning arrow, the flag and the det sign update.

### Step 7 · Zero · insight

**Title:** Squashed flat

**Scene:** `slider` t from 0 to 1 morphs the matrix from $\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$ (det 3) to $\begin{pmatrix} 2 & 4 \\ 1 & 2 \end{pmatrix}$ (det 0): the second column slides from (1, 2) to (4, 2). The parallelogram gets thinner and finally collapses onto the line through (0, 0) and (2, 1); the whole grid folds onto that line. The det metric shrinks to 0.

**Body:**

Slide the second column until it points the same way as the first: $(4, 2)$ is exactly twice $(2, 1)$. The parallelogram gets thinner and thinner until it is a <b>flat line</b> with no area.

So $\det\begin{pmatrix} 2 & 4 \\ 1 & 2 \end{pmatrix} = 2 \times 2 - 4 \times 1 = 0$. The whole plane is squashed onto one line, and many different points land on the same spot.

**Changes:** `− toggle and flag` · `+ slider morphing the second column` · `~ parallelogram collapses`

**Metrics:** area = 0 · det = 0 · flip = —

**Interaction:** `slider` bound to t (0–1): matrix entries, parallelogram, grid and det update live.

### Step 8 · Two in a row · technique

**Title:** Scale, then scale again

**Scene:** Unit square → (by $B = \begin{pmatrix} 3 & 1 \\ 1 & 2 \end{pmatrix}$) parallelogram of area 5 → (by $S = \begin{pmatrix} 2 & 0 \\ 0 & 3 \end{pmatrix}$) bigger parallelogram of area 30. `panel`: "$SB = \begin{pmatrix} 6 & 2 \\ 3 & 6 \end{pmatrix}$", "$\det(SB) = 36 - 6 = 30$", "$= \det S \times \det B = 6 \times 5$ ✓".

**Body:**

Do $B$ (areas × 5), then $S$ (areas × 6). Every area is multiplied by 5 and then by 6, so by <b>30</b> in total.

The single matrix $SB$ agrees: $\det(SB) = 6 \times 6 - 2 \times 3 = 30$. In general, $\det(AB) = \det A \times \det B$.

**Changes:** `− slider` · `+ two-stage animation` · `+ panel`

**Metrics:** area = 30 · det = 30 · flip = no

**Interaction:** `input`: "A triangle of area 4 is transformed by $\begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$. What is its new area?" Answer 20 (tolerance 0).

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Three small panels side by side: parallelogram with det 5; mirrored flag with det −5; flattened line with det 0.

**Body:**

- The <b>determinant</b> is the factor by which a matrix multiplies every area.
- $\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc$: the box minus the corner pieces.
- Negative: the plane is flipped (mirror image); the area scale is $|\det|$.
- Zero: the plane is squashed onto a line (or a point).
- $\det(AB) = \det A \times \det B$.

**Callout (next):** Next: back to 3D, to describe lines and flat planes in space with vectors.

**Changes:** `− panel` · `+ three summary panels`

**Metrics:** area = 5 · det = 5 · flip = no

## Recap

- $\det A$ = signed area scale factor of the transformation $A$.
- $\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc$.
- $\det < 0$: flipped; $\det = 0$: squashed flat; area scale $= |\det A|$.
- $\det(AB) = \det A \cdot \det B$.

## Practice

1. Find $\det\begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$. — **Answer:** 10 — _Why:_ $4 \times 3 - 1 \times 2 = 12 - 2 = 10$.
2. Find $\det\begin{pmatrix} 2 & 5 \\ 1 & 3 \end{pmatrix}$. What does it say about areas? — **Answer:** 1; areas stay the same — _Why:_ $6 - 5 = 1$: shapes may slant, but their area does not change.
3. Find $\det\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix}$ and describe its effect on area. — **Answer:** −2; areas double and the plane is flipped — _Why:_ $4 - 6 = -2$.
4. Find $\det\begin{pmatrix} 3 & 6 \\ 1 & 2 \end{pmatrix}$. What happens to the plane? — **Answer:** 0; it is squashed onto a line — _Why:_ $6 - 6 = 0$; the second column $(6, 2)$ is twice the first $(3, 1)$.
5. A triangle of area 4 is transformed by $\begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$. What is its new area? — **Answer:** 20 — _Why:_ $\det = 6 - 1 = 5$, so the area becomes $4 \times 5 = 20$.

## Visuals needed

- `matrixGrid`: animate to a matrix; morph between matrices with a slider; collapse onto a line (det 0).
- `polygon`: unit square, parallelogram, bounding box with six shaded corner pieces (triangles and rectangles), flag shape (mirrored under negative det).
- `circle` and `polygon` riding the grid (area × 6 demo).
- New: `orientationArrow`: a small curved arrow from the image of i to the image of j, drawn anticlockwise (tone `result`) or clockwise (tone `error`) depending on the sign of the determinant.
- `matrix` (new, see `matrices`).
- `toggle`, `slider`, `input` as described.
- `panel`: up to 5 lines.

## Next up

`lines-and-planes-in-3d`: use vectors, the dot product and the cross product to describe lines and flat planes in space.
