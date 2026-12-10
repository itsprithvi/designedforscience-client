---
id: cross-product-and-3d-vectors
module: 09-sequences-vectors-matrices
title: 3D vectors and the cross product
summary: Step into 3D and build an arrow that stands at right angles to two others.
level: advanced
minutes: 10
requires: [dot-product]
curricula: [CBSE 12, ISC 12, A-level Further Maths, IB DP AA HL 3.16, Common Core HSN-VM (+)]
---

# 3D vectors and the cross product

## Why this matters

A solar panel on a sloping roof must face the sun. If you know two of its edges, which way does it face, and how big is it? In 3D, two arrows set up a flat surface. The <b>cross product</b> turns them into a third arrow that sticks straight out of that surface, and its length is the surface's area.

## Goals

1. Describe points and vectors in 3D with three components (ticks at step 2)
2. Find 3D lengths and dot products (ticks at step 4)
3. Understand the cross product: perpendicular direction, area as length, right-hand rule (ticks at step 5)
4. Derive the component formula and prove it is perpendicular (ticks at step 9)

## Misconceptions this lesson fixes

- **"$\mathbf{a} \times \mathbf{b} = \mathbf{b} \times \mathbf{a}$"** → swapping the order flips the arrow to point the other way (step 6).
- **"The cross product is a number, like the dot product"** → it is a vector: it has a direction as well as a size (step 5).

## Metrics (HUD)

| key  | label  | meaning                                   |
| ---- | ------ | ----------------------------------------- |
| vec  | Vector | the current 3D vector (x, y, z)           |
| len  | Length | its length                                |
| area | Area   | area of the parallelogram made by a and b |

## Storyboard

### Step 1 · The question · problem

**Title:** Which way does the solar panel face?

**Scene:** Isometric scene (`isoAxes`): origin O at (300, 330); x-axis drawn toward lower-left, y-axis toward lower-right, z-axis straight up; unit 40 px. A rectangular panel (`isoPolygon`, tinted blue) with corner at O and edges $\mathbf{a} = (2, 0, 1)$ and $\mathbf{b} = (0, 3, 0)$, both drawn as `isoVector`s from O. A dashed arrow out of the panel's centre labelled "facing = ?" and the panel labelled "area = ?".

**Body:**

A solar panel rests on a roof. Measured from one corner, its edges are the arrows $\mathbf{a} = (2, 0, 1)$ and $\mathbf{b} = (0, 3, 0)$, in metres.

Which direction does the panel <b>face</b>, straight out of its surface? And what is its <b>area</b>?

**Changes:** `+ 3D axes` · `+ panel with edges a, b` · `+ "?" facing arrow and area`

**Metrics:** vec = ? · len = ? · area = ?

### Step 2 · Three directions · explore

**Title:** A third axis, pointing up

**Scene:** Panel fades. A walk from O to the point P(2, 3, 6): 2 along x (red), 3 along y (green), 6 up z (blue), drawn tip to tail as dashed edges of an `isoCube`-style box 2 × 3 × 6. Then the single `vector` O → P (tone `result`) labelled "(2, 3, 6)".

**Body:**

On flat paper you need two numbers. In space you need <b>three</b>: how far along x, along y, and up z. The point $(2, 3, 6)$ is 2 along, 3 across and 6 up.

A 3D vector has three components too, $\begin{pmatrix}2\\3\\6\end{pmatrix}$. Adding, subtracting and stretching work exactly as in 2D, one component at a time.

**Changes:** `− panel` · `+ box walk to P` · `+ vector OP`

**Metrics:** vec = (2, 3, 6) · len = ? · area = ?

### Step 3 · Length in 3D · derive

**Title:** Pythagoras twice

**Scene:** On the floor of the box, the diagonal from O to (2, 3, 0) is drawn (tone `given`), labelled $\sqrt{2^2 + 3^2} = \sqrt{13}$. Then the upright right triangle O → (2, 3, 0) → (2, 3, 6) is shaded, with legs $\sqrt{13}$ and 6. `panel`: "floor: $2^2 + 3^2 = 13$", "up: $13 + 6^2 = 49$", "length $= \sqrt{49} = 7$".

**Body:**

First cross the floor: the floor diagonal has length $\sqrt{2^2 + 3^2} = \sqrt{13}$. That diagonal and the height 6 make a right-angled triangle standing up.

Use Pythagoras again: length$^2 = 13 + 36 = 49$, so the length is <b>7</b>. In general, $|(x, y, z)| = \sqrt{x^2 + y^2 + z^2}$.

**Changes:** `+ floor diagonal` · `+ upright shaded triangle` · `+ panel`

**Metrics:** vec = (2, 3, 6) · len = 7 · area = ?

### Step 4 · Dot product in 3D · technique

**Title:** Are the panel's edges at right angles?

**Scene:** Box fades; panel returns with a and b. `panel`: "$\mathbf{a} \cdot \mathbf{b} = a_1b_1 + a_2b_2 + a_3b_3$", "$(2, 0, 1) \cdot (0, 3, 0) = 0 + 0 + 0 = 0$", "so the edges are perpendicular", "area $= |\mathbf{a}| \times |\mathbf{b}| = \sqrt5 \times 3 \approx 6.7$ m²". A right-angle mark appears at O between a and b.

**Body:**

The shadow argument from 2D works in 3D too, with a third axis: $\mathbf{a} \cdot \mathbf{b} = a_1b_1 + a_2b_2 + a_3b_3$.

For the panel, $\mathbf{a} \cdot \mathbf{b} = 0$, so the edges meet at a right angle. The panel is a rectangle, with area $|\mathbf{a}| \times |\mathbf{b}| = \sqrt5 \times 3 \approx $ <b>6.7 m²</b>. But we still do not know which way it faces.

**Changes:** `− box` · `+ panel` · `+ right-angle mark` · `~ panel lines`

**Metrics:** vec = (2, 0, 1) · len = √5 · area ≈ 6.7

### Step 5 · The cross product · insight

**Title:** An arrow out of the surface

**Scene:** Simpler pair first: $\mathbf{a} = (2, 0, 0)$ and $\mathbf{b} = (1, 3, 0)$ lying on the floor, with the parallelogram they make shaded (base 2, height 3). A `vector` $\mathbf{a} \times \mathbf{b} = (0, 0, 6)$ rises straight up from O (tone `result`), 6 units long. A right-hand icon: fingers curl from a towards b, thumb points up. `panel`: "length of $\mathbf{a} \times \mathbf{b}$ = area = $|\mathbf{a}|\,|\mathbf{b}| \sin\theta$", "here: base 2 × height 3 = 6".

**Body:**

The <b>cross product</b> $\mathbf{a} \times \mathbf{b}$ is a <b>vector</b> that:

1. is at right angles to both $\mathbf{a}$ and $\mathbf{b}$;
2. has length equal to the area of the parallelogram they make, $|\mathbf{a}|\,|\mathbf{b}| \sin\theta$;
3. points the way your right thumb points when your fingers curl from $\mathbf{a}$ to $\mathbf{b}$ (the <b>right-hand rule</b>).

Try it on two simpler arrows lying on the floor, $\mathbf{a} = (2, 0, 0)$ and $\mathbf{b} = (1, 3, 0)$. Their parallelogram has base 2 and height 3, so $\mathbf{a} \times \mathbf{b} = (0, 0, 6)$, pointing straight up.

**Changes:** `− panel` · `+ floor pair a, b with parallelogram` · `+ a × b arrow` · `+ right-hand icon`

**Metrics:** vec = (0, 0, 6) · len = 6 · area = 6

### Step 6 · Swap the order · predict

**Title:** What is $\mathbf{b} \times \mathbf{a}$?

**Scene:** Same floor pair. The curl arrow of the right-hand icon now goes from b to a. A "?" where the result arrow will appear.

**Body:**

Now curl your fingers the other way, from $\mathbf{b}$ to $\mathbf{a}$. The parallelogram is the same one.

What is $\mathbf{b} \times \mathbf{a}$?

**Changes:** `~ curl direction b → a` · `~ result arrow → ?`

**Metrics:** vec = ? · len = ? · area = 6

**Interaction:** `predict`: "$\mathbf{b} \times \mathbf{a}$ is…" Choices: **(0, 0, −6): same length, pointing down** (correct), (0, 0, 6): the same as $\mathbf{a} \times \mathbf{b}$, 0. Hints: "the same" → "Curl your right hand from b to a. Where does your thumb point now?" · 0 → "The area is still 6, so the length is still 6." Reveal: the arrow appears pointing straight down, labelled (0, 0, −6).

**Callout (warn):** Order matters: $\mathbf{b} \times \mathbf{a} = -(\mathbf{a} \times \mathbf{b})$. Unlike the dot product, the answer is an arrow, and swapping flips it.

### Step 7 · The basic arrows · derive

**Title:** $\mathbf{i} \times \mathbf{j} = \mathbf{k}$ and friends

**Scene:** Unit arrows $\mathbf{i} = (1, 0, 0)$ red, $\mathbf{j} = (0, 1, 0)$ green, $\mathbf{k} = (0, 0, 1)$ blue from O. The unit square between i and j is shaded with k rising from it. A small cycle diagram (i → j → k → i, clockwise arrows in a circle). `table` 3 × 3 "× | i j k": row i: 0, k, −j; row j: −k, 0, i; row k: j, −i, 0.

**Body:**

Use the three unit arrows. $\mathbf{i}$ and $\mathbf{j}$ make a unit square (area 1) on the floor, and the right-hand rule points up, so <b>$\mathbf{i} \times \mathbf{j} = \mathbf{k}$</b>. Going round the cycle: $\mathbf{j} \times \mathbf{k} = \mathbf{i}$ and $\mathbf{k} \times \mathbf{i} = \mathbf{j}$.

Backwards round the cycle gives minus: $\mathbf{j} \times \mathbf{i} = -\mathbf{k}$. And an arrow crossed with itself makes no parallelogram at all: $\mathbf{i} \times \mathbf{i} = \mathbf{0}$.

**Changes:** `− floor pair` · `+ unit arrows i, j, k` · `+ cycle diagram` · `+ 3 × 3 table`

**Metrics:** vec = (0, 0, 1) · len = 1 · area = 1

### Step 8 · Build the formula · derive

**Title:** Multiply out, like brackets

**Scene:** `panel` reveals line by line: "$\mathbf{a} \times \mathbf{b} = (a_1\mathbf{i} + a_2\mathbf{j} + a_3\mathbf{k}) \times (b_1\mathbf{i} + b_2\mathbf{j} + b_3\mathbf{k})$", "9 products; the 3 like $\mathbf{i} \times \mathbf{i}$ are 0", "$\mathbf{i}$: $a_2b_3 - a_3b_2$", "$\mathbf{j}$: $a_3b_1 - a_1b_3$", "$\mathbf{k}$: $a_1b_2 - a_2b_1$". The 3 × 3 table stays at left; each pair of cells used for a component lights up together.

**Body:**

Split each vector into its $\mathbf{i}$, $\mathbf{j}$, $\mathbf{k}$ parts. The cross product splits over these parts the way brackets do, keeping the order of each pair. Of the 9 products, 3 are zero; the other 6 pair up, using the table:

<b>$\mathbf{a} \times \mathbf{b} = (a_2b_3 - a_3b_2,\; a_3b_1 - a_1b_3,\; a_1b_2 - a_2b_1)$</b>.

**Callout (tip):** Each component uses the <b>other two</b> components of $\mathbf{a}$ and $\mathbf{b}$, in a criss-cross: x uses y and z, y uses z and x, z uses x and y.

**Changes:** `+ panel with formula` · `~ table cells highlight in pairs`

**Metrics:** vec = — · len = — · area = —

### Step 9 · Check it · prove

**Title:** It really is perpendicular, and the panel faces…

**Scene:** `panel` top: "$\mathbf{a} \cdot (\mathbf{a} \times \mathbf{b}) = a_1(a_2b_3 - a_3b_2) + a_2(a_3b_1 - a_1b_3) + a_3(a_1b_2 - a_2b_1)$", the six terms expanded and struck through in matching pairs ($a_1a_2b_3$ with $-a_2a_1b_3$, etc.), "$= 0$". Below, the solar panel returns: "$\mathbf{a} \times \mathbf{b} = (0 \cdot 0 - 1 \cdot 3,\; 1 \cdot 0 - 2 \cdot 0,\; 2 \cdot 3 - 0 \cdot 0) = (-3, 0, 6)$", "length $= \sqrt{9 + 0 + 36} = \sqrt{45} \approx 6.7$". The facing arrow (−3, 0, 6) appears out of the panel (tone `result`).

**Body:**

Is the formula's arrow really at right angles to $\mathbf{a}$? Take the dot product and expand: the six terms cancel in pairs, giving <b>0</b>. The same happens with $\mathbf{b}$.

For the panel: $\mathbf{a} \times \mathbf{b} = (-3, 0, 6)$. That is the direction it faces. Its length $\sqrt{45} \approx 6.7$ matches the area we found in step 4. ✓

**Changes:** `− table` · `+ cancellation panel` · `+ solar panel with facing arrow`

**Metrics:** vec = (−3, 0, 6) · len ≈ 6.7 · area ≈ 6.7

**Interaction:** `input`: "Work out $(1, 2, 0) \times (3, 1, 0)$. What is its z-component?" Answer −5 (tolerance 0).

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The solar panel with edges a, b, the facing arrow a × b, and the right-hand icon.

**Body:**

- 3D vectors have three components; length $\sqrt{x^2 + y^2 + z^2}$ (Pythagoras twice).
- Dot product in 3D: $a_1b_1 + a_2b_2 + a_3b_3$, a number.
- Cross product $\mathbf{a} \times \mathbf{b}$: a vector at right angles to both, length = parallelogram area, direction by the right-hand rule.
- $\mathbf{a} \times \mathbf{b} = (a_2b_3 - a_3b_2,\; a_3b_1 - a_1b_3,\; a_1b_2 - a_2b_1)$, and $\mathbf{b} \times \mathbf{a} = -\mathbf{a} \times \mathbf{b}$.

**Callout (next):** Next: use these arrows to describe lines and flat surfaces (planes) in space. The cross product gives a plane's facing direction.

**Changes:** `− panels` · `~ solar panel summary`

**Metrics:** vec = (−3, 0, 6) · len ≈ 6.7 · area ≈ 6.7

## Recap

- 3D vector $(x, y, z)$; length $\sqrt{x^2 + y^2 + z^2}$.
- $\mathbf{a} \cdot \mathbf{b} = a_1b_1 + a_2b_2 + a_3b_3$ (number).
- $\mathbf{a} \times \mathbf{b}$ (vector): perpendicular to both, length $|\mathbf{a}|\,|\mathbf{b}|\sin\theta$, right-hand rule.
- $\mathbf{i} \times \mathbf{j} = \mathbf{k}$, $\mathbf{j} \times \mathbf{k} = \mathbf{i}$, $\mathbf{k} \times \mathbf{i} = \mathbf{j}$; reversing the order changes the sign.

## Practice

1. Find the length of $(1, 2, 2)$. — **Answer:** 3 — _Why:_ $\sqrt{1 + 4 + 4} = \sqrt9 = 3$.
2. Work out $(1, 2, 3) \cdot (4, -5, 6)$. — **Answer:** 12 — _Why:_ $4 - 10 + 18 = 12$.
3. What are $\mathbf{i} \times \mathbf{j}$ and $\mathbf{j} \times \mathbf{i}$? — **Answer:** $\mathbf{k}$ and $-\mathbf{k}$ — _Why:_ going round the cycle i → j → k gives +; backwards gives −.
4. Work out $(1, 0, 0) \times (0, 2, 0)$. — **Answer:** $(0, 0, 2)$ — _Why:_ a 1 by 2 rectangle on the floor has area 2, and the right-hand rule from x to y points up.
5. Work out $(1, 2, 0) \times (3, 1, 0)$. What area do the two vectors make, and which way does the arrow point? — **Answer:** $(0, 0, -5)$; area 5; straight down — _Why:_ x: $2 \cdot 0 - 0 \cdot 1 = 0$, y: $0 \cdot 3 - 1 \cdot 0 = 0$, z: $1 \cdot 1 - 2 \cdot 3 = -5$.

## Visuals needed

- Isometric 3D frame: origin at (300, 330), x lower-left, y lower-right, z up, unit 40 px; grid on the floor (z = 0). Uses the `iso*` family; the axes themselves are new: `isoAxes` (three labelled axes with ticks in iso projection).
- `isoCube`/`isoPrism`: a dashed box from O to (x, y, z) for "walk along each axis".
- New: `isoVector`: arrow between 3D points drawn in iso projection, with label and optional dashed component legs; tones as `vector`.
- New: `isoPolygon`: flat polygon given by 3D corners (panel, parallelogram, unit square), tinted and semi-transparent.
- New: `handRule`: a small right-hand icon whose curl arrow goes from one vector to another and whose thumb shows the result direction; can flip.
- `table` 3 × 3 of products with cell highlighting.
- `panel`: up to 5 lines with strike-through pairs.

## Next up

`lines-and-planes-in-3d`: use 3D vectors, the dot product and the cross product to describe lines and flat planes in space.
