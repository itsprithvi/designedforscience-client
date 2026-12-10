---
id: vectors
module: 09-sequences-vectors-matrices
title: 'Vectors: tip to tail'
summary: Add movements by chaining arrows, and find how far you really travelled.
level: advanced
minutes: 9
requires: [the-cartesian-plane, pythagoras-theorem]
curricula:
  [
    CBSE 12,
    ICSE 12 (ISC),
    IGCSE 0580 (vectors),
    IB DP AA HL 3.12,
    Common Core HSN-VM.A.1–3 / HSN-VM.B.4–5
  ]
---

# Vectors: tip to tail

## Why this matters

A drone flies 3 km east and then 4 km north. It has flown 7 km, but how far is it from where it started? Wind, forces, movement in games: many quantities have a <b>size and a direction</b>. Vectors are the arrows that keep track of both.

## Goals

1. Describe a vector as an arrow with components (ticks at step 2)
2. Add vectors tip to tail and by components (ticks at step 3)
3. Find a vector's length with Pythagoras (ticks at step 5)
4. Multiply a vector by a number and subtract vectors (ticks at step 7)

## Misconceptions this lesson fixes

- **"The length of $\mathbf{a} + \mathbf{b}$ is the length of $\mathbf{a}$ plus the length of $\mathbf{b}$"** → 3 km then 4 km leaves the drone only 5 km away (step 5).
- **"A vector belongs to one place"** → the same arrow moved anywhere is the same vector (step 2).

## Metrics (HUD)

| key    | label       | meaning                                 |
| ------ | ----------- | --------------------------------------- |
| vec    | Vector      | the current arrow, as (across, up)      |
| path   | Path length | total distance flown along the arrows   |
| length | Length      | straight-line distance, start to finish |

## Storyboard

### Step 1 · The question · problem

**Title:** How far is the drone from home?

**Scene:** `axes` x −4 to 8, y −2 to 6, unit 40 px, origin at (240, 330); labels "east" on +x and "north" on +y; 1 unit = 1 km. A `point` H "home" at (0, 0). Dashed path: (0, 0) → (3, 0) → (3, 4). A drone icon (`counter`) at (3, 4). A dashed straight `segment` from home to the drone labelled "?".

**Body:**

A drone takes off from home, flies <b>3 km east</b>, then <b>4 km north</b>.

It has flown 7 km in total. But how far is it from home in a straight line?

**Changes:** `+ axes with compass labels` · `+ home point` · `+ flight path` · `+ "?" distance`

**Metrics:** vec = ? · path = 7 km · length = ?

### Step 2 · Name it · explore

**Title:** An arrow with a size and a direction

**Scene:** The first leg becomes a solid `vector` a from (0, 0) to (3, 0), tone `given`, labelled "$\mathbf{a} = \begin{pmatrix} 3 \\ 0 \end{pmatrix}$". Then a copy of a slides to start at (−3, 2) and to (1, 5): ghost copies labelled "still $\mathbf{a}$".

**Body:**

A <b>vector</b> is an amount with a direction, drawn as an arrow. We write it with its <b>components</b>: how far across and how far up, stacked in a column, $\begin{pmatrix} 3 \\ 0 \end{pmatrix}$, or as $(3, 0)$.

Where the arrow starts does not matter. Slide it anywhere without turning or stretching it, and it is <b>the same vector</b>: 3 across, 0 up.

**Callout (concept):** Vectors are printed in bold ($\mathbf{a}$) or written with an arrow or line ($\vec{a}$, $\underline{a}$).

**Changes:** `~ first leg → vector a` · `+ ghost copies of a`

**Metrics:** vec = (3, 0) · path = 7 km · length = ?

### Step 3 · Tip to tail · explore

**Title:** Adding means "then"

**Scene:** Ghosts fade. Vector b from (3, 0) to (3, 4), tone `given2`, labelled "$\mathbf{b} = \begin{pmatrix} 0 \\ 4 \end{pmatrix}$". Then a third vector from (0, 0) to (3, 4), tone `result`, labelled "$\mathbf{a} + \mathbf{b} = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$". `panel`: "$\begin{pmatrix} 3 \\ 0 \end{pmatrix} + \begin{pmatrix} 0 \\ 4 \end{pmatrix} = \begin{pmatrix} 3 + 0 \\ 0 + 4 \end{pmatrix} = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$".

**Body:**

Do $\mathbf{a}$, then do $\mathbf{b}$: put the tail of $\mathbf{b}$ on the tip of $\mathbf{a}$. The <b>sum</b> $\mathbf{a} + \mathbf{b}$ is the single arrow from the very start to the very end.

In components, add across with across and up with up: $\begin{pmatrix} 3 \\ 4 \end{pmatrix}$.

**Changes:** `− ghosts` · `+ vector b at the tip of a` · `+ result arrow a + b` · `+ panel`

**Metrics:** vec = (3, 4) · path = 7 km · length = ?

### Step 4 · Does order matter? · predict

**Title:** b first, then a?

**Scene:** A second route drawn: b from (0, 0) to (0, 4), then a from (0, 4) to (3, 4), in faded tones. The end point is "?".

**Body:**

What if the drone flies 4 km north first, then 3 km east?

**Changes:** `+ second route b then a`

**Metrics:** vec = ? · path = 7 km · length = ?

**Interaction:** `predict`: "Flying b first, then a, ends…" Choices: **at the same point (3, 4)** (correct), at a different point. Hint for "different point": "Count the total across and total up for each route." Reveal: both routes end at (3, 4); the two routes form a rectangle (in general a parallelogram) with a + b as its diagonal. `text` "$\mathbf{a} + \mathbf{b} = \mathbf{b} + \mathbf{a}$".

### Step 5 · Length · derive

**Title:** Pythagoras gives the length

**Scene:** Second route fades. The right triangle (0, 0), (3, 0), (3, 4) is shaded, right-angle mark at (3, 0). Squares drawn on the sides (`polygon`): 9, 16, 25. `panel`: "$|\mathbf{a} + \mathbf{b}|^2 = 3^2 + 4^2 = 25$", "$|\mathbf{a} + \mathbf{b}| = 5$ km".

**Body:**

The components make a right-angled triangle. The arrow is the longest side. By Pythagoras, its length is $\sqrt{3^2 + 4^2} = \sqrt{25} = $ <b>5 km</b>.

The length (or <b>magnitude</b>) of $\begin{pmatrix} x \\ y \end{pmatrix}$ is written $\left|\begin{pmatrix} x \\ y \end{pmatrix}\right| = \sqrt{x^2 + y^2}$.

**Callout (warn):** The drone flew 3 + 4 = 7 km, but it is only 5 km from home. Lengths of vectors do not add like ordinary numbers: $|\mathbf{a} + \mathbf{b}|$ is usually less than $|\mathbf{a}| + |\mathbf{b}|$. They are equal only when both arrows point the same way.

**Changes:** `− second route` · `+ shaded triangle and side squares` · `~ panel`

**Metrics:** vec = (3, 4) · path = 7 km · length = 5 km

### Step 6 · Any two vectors · technique

**Title:** Add components, then measure

**Scene:** New vectors: $\mathbf{p} = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$ from (0, 0) to (2, 1) and $\mathbf{q} = \begin{pmatrix} 1 \\ 3 \end{pmatrix}$ from (2, 1) to (3, 4). Result (0, 0) → (3, 4). `panel`: "$\begin{pmatrix} 2 \\ 1 \end{pmatrix} + \begin{pmatrix} 1 \\ 3 \end{pmatrix} = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$", "length $= 5$".

**Body:**

The arrows do not need to point along the axes. $\begin{pmatrix} 2 \\ 1 \end{pmatrix} + \begin{pmatrix} 1 \\ 3 \end{pmatrix} = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$: the same end point as before, by a different route.

**Changes:** `− triangle` · `+ vectors p and q` · `~ panel`

**Metrics:** vec = (3, 4) · path ≈ 5.4 km · length = 5 km

**Interaction:** `drag`: drag the tip of q (snap to grid); the sum arrow, components and length update.

### Step 7 · Stretch and reverse · technique

**Title:** Multiply by a number; subtract

**Scene:** Vector $\mathbf{a} = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$ from origin. A `slider` k (−2 to 3, step 0.5) shows $k\mathbf{a}$ as an arrow along the same line: k = 2 gives $\begin{pmatrix} 4 \\ 2 \end{pmatrix}$, k = −1 gives $\begin{pmatrix} -2 \\ -1 \end{pmatrix}$ pointing backwards. Then `panel`: "$\mathbf{a} - \mathbf{b} = \mathbf{a} + (-\mathbf{b})$", "$\begin{pmatrix} 4 \\ 1 \end{pmatrix} - \begin{pmatrix} 1 \\ 3 \end{pmatrix} = \begin{pmatrix} 3 \\ -2 \end{pmatrix}$".

**Body:**

Multiplying by a number $k$ stretches the arrow: $2\mathbf{a}$ is twice as long, same direction. $-\mathbf{a}$ is the same length, <b>opposite direction</b>. Multiply each component by $k$.

To subtract, add the reverse: $\mathbf{a} - \mathbf{b} = \mathbf{a} + (-\mathbf{b})$. In components, subtract across from across and up from up.

**Changes:** `− p and q` · `+ vector a with slider k` · `+ panel for subtraction`

**Metrics:** vec = (3, −2) · path = — · length = √13

**Interaction:** `slider` bound to k (−2 to 3): arrow $k\mathbf{a}$ and its components update.

### Step 8 · Between two points · technique

**Title:** The vector from A to B

**Scene:** Axes rescale to x 0–8, y 0–11 (unit 32 px, origin at (200, 410)) so both points fit. Points A(1, 2) and B(7, 10). Vector $\overrightarrow{AB}$ from A to B (tone `result`), with dashed components "6 across" and "8 up". `panel`: "$\overrightarrow{AB} = B - A = \begin{pmatrix} 7 - 1 \\ 10 - 2 \end{pmatrix} = \begin{pmatrix} 6 \\ 8 \end{pmatrix}$", "$|\overrightarrow{AB}| = \sqrt{36 + 64} = 10$".

**Body:**

To get from A to B, subtract: (end) − (start). From A(1, 2) to B(7, 10) the vector is $\begin{pmatrix} 6 \\ 8 \end{pmatrix}$.

Its length is $\sqrt{6^2 + 8^2} = \sqrt{100} = $ <b>10</b>. That is the distance between the points.

**Changes:** `~ axes rescaled` · `+ points A, B` · `+ vector AB with components` · `~ panel`

**Metrics:** vec = (6, 8) · path = — · length = 10

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The drone picture: a, b and a + b with length 5 km, plus a small $2\mathbf{a}$ and $-\mathbf{a}$ inset.

**Body:**

- A <b>vector</b> has a size and a direction; write it as components $\begin{pmatrix} x \\ y \end{pmatrix}$.
- Add tip to tail, or add the components: $\begin{pmatrix} a \\ b \end{pmatrix} + \begin{pmatrix} c \\ d \end{pmatrix} = \begin{pmatrix} a + c \\ b + d \end{pmatrix}$.
- Length: $\sqrt{x^2 + y^2}$. Lengths do not add like ordinary numbers.
- $k\mathbf{a}$ stretches (and reverses if $k < 0$); $\mathbf{a} - \mathbf{b} = \mathbf{a} + (-\mathbf{b})$.

**Callout (next):** Next: how much of one vector points along another? That is the dot product.

**Changes:** `− A, B` · `~ back to drone picture` · `+ inset`

**Metrics:** vec = (3, 4) · path = 7 km · length = 5 km

## Recap

- Vector = size + direction, written $\begin{pmatrix} x \\ y \end{pmatrix}$.
- Same arrow anywhere = same vector.
- $\mathbf{a} + \mathbf{b}$: tip to tail; add components; order does not matter.
- $|\begin{pmatrix} x \\ y \end{pmatrix}| = \sqrt{x^2 + y^2}$, and $|\mathbf{a} + \mathbf{b}| \le |\mathbf{a}| + |\mathbf{b}|$.
- $\overrightarrow{AB} = B - A$.

## Practice

1. Work out $\begin{pmatrix} 2 \\ 5 \end{pmatrix} + \begin{pmatrix} 3 \\ -1 \end{pmatrix}$. — **Answer:** $\begin{pmatrix} 5 \\ 4 \end{pmatrix}$ — _Why:_ $2 + 3 = 5$, $5 + (-1) = 4$.
2. Work out $3\begin{pmatrix} 1 \\ -2 \end{pmatrix}$. — **Answer:** $\begin{pmatrix} 3 \\ -6 \end{pmatrix}$ — _Why:_ multiply each component by 3.
3. Find the length of $\begin{pmatrix} 6 \\ 8 \end{pmatrix}$. — **Answer:** 10 — _Why:_ $\sqrt{36 + 64} = \sqrt{100}$.
4. Work out $\begin{pmatrix} 4 \\ 1 \end{pmatrix} - \begin{pmatrix} 1 \\ 3 \end{pmatrix}$. — **Answer:** $\begin{pmatrix} 3 \\ -2 \end{pmatrix}$ — _Why:_ $4 - 1 = 3$, $1 - 3 = -2$.
5. A hiker walks 5 km east and then 12 km north. How far is she from her start, and what is her total walk? — **Answer:** 13 km away; 17 km walked — _Why:_ $\sqrt{5^2 + 12^2} = \sqrt{169} = 13$; path $5 + 12 = 17$.

## Visuals needed

- `axes` with optional compass labels; rescaling between steps.
- `vector`: arrow with label in column form, dashed component legs, ghost copies (translated), tip-to-tail snapping, draggable tip (snap to grid).
- `polygon`: right triangle with squares on its sides.
- `point`: labelled points A, B, home.
- `counter`: drone icon.
- `slider`: scalar k driving $k\mathbf{a}$.
- `panel`: up to 3 lines, column vectors in KaTeX with `\begin{pmatrix}` (not `\binom`, which is reserved for "n choose r").

## Next up

`dot-product`: measure how much one vector points along another by looking at its shadow.
