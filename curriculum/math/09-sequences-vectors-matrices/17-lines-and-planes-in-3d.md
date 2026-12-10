---
id: lines-and-planes-in-3d
module: 09-sequences-vectors-matrices
title: Lines and planes in 3D
summary: Follow a drone's straight flight and find exactly where it meets a ceiling or a sloping wall.
level: advanced
minutes: 10
requires: [cross-product-and-3d-vectors, solving-linear-equations]
curricula:
  [CBSE 12 (three-dimensional geometry), ISC 12, A-level Further Maths, IB DP AA HL 3.14–3.18]
---

# Lines and planes in 3D

## Why this matters

A drone flies in a straight line through a warehouse. Will it hit the ceiling, or a sloping wall, and where? In 3D, a slope like "$y = mx + c$" is no longer enough. Vectors describe straight paths and flat surfaces in space with one simple idea each.

## Goals

1. Write a line as $\mathbf{r} = \mathbf{a} + t\mathbf{d}$ (ticks at step 3)
2. Write a plane as $\mathbf{n} \cdot (\mathbf{r} - \mathbf{a}) = 0$, that is $n_1x + n_2y + n_3z = k$ (ticks at step 7)
3. Find a plane through three points using the cross product (ticks at step 8)
4. Find where a line meets a plane (ticks at step 9)

## Misconceptions this lesson fixes

- **"$ax + by + cz = d$ is a line, like $ax + by = c$"** → in 3D one equation leaves two directions free, so it is a flat plane (step 7).
- **"Two lines that never meet must be parallel"** → in 3D, lines can pass over each other like a bridge over a road (step 5).

## Metrics (HUD)

| key | label      | meaning                                   |
| --- | ---------- | ----------------------------------------- |
| t   | Time t     | seconds since the drone left A            |
| pos | Position   | the drone's point (x, y, z)               |
| eq  | Plane test | value of the plane's left-hand side there |

## Storyboard

### Step 1 · The question · problem

**Title:** Where does the drone hit the ceiling?

**Scene:** `isoAxes` with origin at (330, 370), x lower-left, y lower-right, z up, unit 30 px; floor grid x 0–6, y 0–6. A translucent ceiling plane at z = 6 (`isoPolygon` covering x 0–6, y 0–6, tone `muted`). A drone icon at A(1, 2, 0) with a short `isoVector` d = (2, 1, 3) labelled "each second". A "?" floats on the ceiling.

**Body:**

A drone starts at the point $A(1, 2, 0)$ on the floor. Every second it moves by the same arrow, $\mathbf{d} = (2, 1, 3)$: 2 along x, 1 along y, 3 up.

The ceiling is 6 m high. <b>Where</b> does the drone hit it?

**Changes:** `+ 3D axes and floor grid` · `+ ceiling plane` · `+ drone at A with arrow d` · `+ "?"`

**Metrics:** t = 0 · pos = (1, 2, 0) · eq = ?

### Step 2 · Step by step · explore

**Title:** Add the arrow again and again

**Scene:** Copies of d placed tip to tail from A: dots at (1, 2, 0), (3, 3, 3), (5, 4, 6) labelled t = 0, 1, 2, each with a dashed drop line to the floor so the height is readable. `table`: t | position: 0 | (1, 2, 0); 1 | (3, 3, 3); 2 | (5, 4, 6).

**Body:**

After 1 second the drone is at $A + \mathbf{d} = (3, 3, 3)$. After 2 seconds, $A + 2\mathbf{d} = (5, 4, 6)$.

Every position on the path is the start <b>plus some number of copies of $\mathbf{d}$</b>.

**Changes:** `+ tip-to-tail copies of d` · `+ dots t = 0, 1, 2 with drop lines` · `+ table`

**Metrics:** t = 2 · pos = (5, 4, 6) · eq = ?

### Step 3 · The line's equation · derive

**Title:** $\mathbf{r} = \mathbf{a} + t\mathbf{d}$

**Scene:** `slider` for t (−1 to 3, step 0.25) moves the drone along a full straight line through A drawn in tone `given`. `panel`: "$\mathbf{r} = \mathbf{a} + t\mathbf{d}$", "$(x, y, z) = (1, 2, 0) + t(2, 1, 3)$", "$x = 1 + 2t$, $y = 2 + t$, $z = 3t$".

**Body:**

Call the drone's position $\mathbf{r}$, the starting point $\mathbf{a}$ and the direction $\mathbf{d}$. Then <b>$\mathbf{r} = \mathbf{a} + t\mathbf{d}$</b>.

The number $t$ is called a <b>parameter</b>: each value of $t$ gives one point. Fractions of $t$ give the points in between, so every point of the straight line is covered.

**Changes:** `+ full line through A` · `+ slider t` · `+ panel`

**Metrics:** t = (slider) · pos = (slider) · eq = ?

**Interaction:** `slider` bound to t (−1 to 3): drone and position update.

### Step 4 · Predict · predict

**Title:** When does it reach height 6?

**Scene:** Slider hidden. The height row of the panel highlights: "$z = 3t$". The ceiling glows.

**Body:**

The height of the drone is $z = 3t$. The ceiling is at $z = 6$.

At which point does the drone hit the ceiling?

**Changes:** `− slider` · `~ height line highlighted`

**Metrics:** t = ? · pos = ? · eq = ?

**Interaction:** `predict`: "The drone hits the ceiling at…" Choices: **(5, 4, 6)** (correct), (3, 3, 3), (7, 5, 9). Hints: (3, 3, 3) → "That is only 3 m up, after 1 second." · (7, 5, 9) → "That is above the ceiling. Which $t$ makes $3t = 6$?" Reveal: $t = 2$; the drone stops at (5, 4, 6) with a splash mark on the ceiling.

### Step 5 · Other views of a line · insight

**Title:** Backwards, longer arrows, and lines that miss

**Scene:** The line extends both ways (t from −1 to 3). A dot at t = −1, (−1, 1, −3), shown below the floor in a faded tone. A second direction arrow 2d = (4, 2, 6) drawn along the same line. Then a second line (tone `given2`) passing above the first, not parallel, with a vertical dashed gap where one crosses over the other, labelled "skew: never meet".

**Body:**

Negative $t$ gives points <b>behind</b> the start. And any stretched copy of $\mathbf{d}$, like $2\mathbf{d}$, describes the same line, only at a different speed.

In 3D, two lines that never meet are not always parallel. One can pass <b>over</b> the other, like a flyover above a road. Such lines are called <b>skew</b>.

**Changes:** `+ backward extension and t = −1 point` · `+ arrow 2d` · `+ skew line`

**Metrics:** t = −1 · pos = (−1, 1, −3) · eq = ?

### Step 6 · Planes · explore

**Title:** A flat surface and the arrow that sticks out of it

**Scene:** Skew line and backward point removed. A tilted plane (`isoPolygon`, tone `given`) through the point A₀(1, 0, 2), with a normal `isoVector` n = (1, 1, 2) rising from A₀ (tone `result`). A movable point P on the plane, with the `isoVector` from A₀ to P lying in the plane and a right-angle mark between it and n.

**Body:**

A <b>plane</b> is a flat surface that goes on forever, like a perfectly flat wall. Its tilt is set by a <b>normal vector</b> $\mathbf{n}$: an arrow at right angles to the plane.

Pick a point $A_0$ on the plane. For any other point $P$ on it, the arrow from $A_0$ to $P$ lies flat in the plane, so it is <b>at right angles to $\mathbf{n}$</b>.

**Changes:** `− skew line and extensions` · `+ tilted plane` · `+ normal n` · `+ draggable point P`

**Metrics:** t = — · pos = P · eq = ?

**Interaction:** `drag`: drag P around the plane; the arrow $A_0P$ moves and the right-angle mark stays.

### Step 7 · The plane's equation · derive

**Title:** Dot product zero gives the equation

**Scene:** `panel` lines: "$\mathbf{n} \cdot (\mathbf{r} - \mathbf{a}) = 0$", "$\mathbf{n} \cdot \mathbf{r} = \mathbf{n} \cdot \mathbf{a}$", "$n_1x + n_2y + n_3z = \mathbf{n} \cdot \mathbf{a}$", "here: $x + y + 2z = 1 + 0 + 4 = 5$", "ceiling: $\mathbf{n} = (0, 0, 1)$, $\mathbf{a} = (0, 0, 6)$: $z = 6$". The ceiling plane reappears faintly with its normal pointing straight up.

**Body:**

Write $\mathbf{r}$ for the position of $P$ and $\mathbf{a}$ for the position of $A_0$. The arrow from $A_0$ to $P$ is $\mathbf{r} - \mathbf{a}$. Perpendicular means dot product zero: <b>$\mathbf{n} \cdot (\mathbf{r} - \mathbf{a}) = 0$</b>. Move $\mathbf{n} \cdot \mathbf{a}$ to the right side and write $\mathbf{r} = (x, y, z)$: you get $n_1x + n_2y + n_3z = \mathbf{n} \cdot \mathbf{a}$.

For our plane, $x + y + 2z = 5$. The ceiling has normal $(0, 0, 1)$, so its equation is $z = 6$. The numbers in front of $x$, $y$, $z$ are the normal vector.

**Callout (warn):** In 3D, one equation like $x + y + 2z = 5$ is a <b>plane</b>, not a line. In 2D, $x + y = 5$ was a line, because one condition left one direction free. In 3D it leaves two directions free.

**Changes:** `+ panel` · `+ faint ceiling with its normal`

**Metrics:** t = — · pos = (1, 0, 2) · eq = 5

### Step 8 · Through three points · technique

**Title:** The cross product finds the normal

**Scene:** Three points on the axes: P(1, 0, 0), Q(0, 2, 0), R(0, 0, 3), and the triangle PQR shaded as part of a plane. Edges $\overrightarrow{PQ} = (-1, 2, 0)$ and $\overrightarrow{PR} = (-1, 0, 3)$ as `isoVector`s; their cross product (6, 3, 2) rises from P (tone `result`). `panel`: "$\mathbf{n} = \overrightarrow{PQ} \times \overrightarrow{PR} = (2 \cdot 3 - 0 \cdot 0,\; 0 \cdot (-1) - (-1) \cdot 3,\; (-1) \cdot 0 - 2 \cdot (-1)) = (6, 3, 2)$", "$6x + 3y + 2z = 6 \times 1 + 0 + 0 = 6$", "check Q: $0 + 6 + 0 = 6$ ✓, R: $0 + 0 + 6 = 6$ ✓".

**Body:**

Three points (not in a straight line) fix a plane. Two edges, $\overrightarrow{PQ}$ and $\overrightarrow{PR}$, lie in it. The cross product gives an arrow at right angles to both: the <b>normal</b>, $(6, 3, 2)$.

Using point P, the plane is <b>$6x + 3y + 2z = 6$</b>. Q and R also fit, as they must.

**Changes:** `− tilted plane` · `+ points P, Q, R and triangle` · `+ edge vectors and cross product` · `~ panel`

**Metrics:** t = — · pos = (1, 0, 0) · eq = 6

### Step 9 · Line meets plane · technique

**Title:** Where does the drone hit a sloping wall?

**Scene:** The drone's line from steps 1–3 returns. A sloping wall `isoPolygon` for the plane $x + y + z = 12$ (tone `given2`). `panel`: "line: $(1 + 2t,\; 2 + t,\; 3t)$", "put into $x + y + z = 12$:", "$(1 + 2t) + (2 + t) + 3t = 3 + 6t = 12$", "$t = 1.5$", "point: $(4,\; 3.5,\; 4.5)$; check $4 + 3.5 + 4.5 = 12$ ✓". The drone moves to the hit point.

**Body:**

Now the drone flies toward a sloping wall, the plane $x + y + z = 12$. Every point of the flight has the form $(1 + 2t, 2 + t, 3t)$. Put these into the wall's equation.

$3 + 6t = 12$ gives $t = 1.5$. So the drone hits the wall after 1.5 seconds, at <b>$(4, 3.5, 4.5)$</b>.

**Changes:** `− P, Q, R` · `+ drone line` · `+ sloping wall` · `~ panel` · `+ drone moves to hit point`

**Metrics:** t = 1.5 · pos = (4, 3.5, 4.5) · eq = 12

**Interaction:** `input`: "Where does the line $\mathbf{r} = t(1, 2, 2)$ meet $x + y + z = 10$? Type the value of $t$." Answer 2 (tolerance 0).

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The warehouse view: drone line, ceiling $z = 6$ with hit point (5, 4, 6), sloping wall with hit point (4, 3.5, 4.5), and a normal arrow on each plane.

**Body:**

- A line is a point plus any number of copies of a direction: $\mathbf{r} = \mathbf{a} + t\mathbf{d}$.
- A plane is every point $\mathbf{r}$ with $\mathbf{n} \cdot (\mathbf{r} - \mathbf{a}) = 0$, that is $n_1x + n_2y + n_3z = \mathbf{n} \cdot \mathbf{a}$.
- Through three points: the normal is the cross product of two edges.
- Line meets plane: put the line's $x$, $y$, $z$ into the plane's equation and find $t$.

**Callout (next):** You have finished the module. Next, the course moves on to calculus, starting with limits.

**Changes:** `− panel` · `+ summary scene`

**Metrics:** t = 1.5 · pos = (4, 3.5, 4.5) · eq = 12

## Recap

- Line: $\mathbf{r} = \mathbf{a} + t\mathbf{d}$; each $t$ gives one point.
- Plane: $\mathbf{n} \cdot (\mathbf{r} - \mathbf{a}) = 0 \iff n_1x + n_2y + n_3z = \mathbf{n} \cdot \mathbf{a}$.
- Normal from three points: $\overrightarrow{PQ} \times \overrightarrow{PR}$.
- Line ∩ plane: substitute and solve for $t$.
- In 3D, non-meeting lines may be skew rather than parallel.

## Practice

1. For the line $\mathbf{r} = (0, 1, 2) + t(1, 1, 1)$, find the point with $t = 3$. — **Answer:** $(3, 4, 5)$ — _Why:_ $(0 + 3, 1 + 3, 2 + 3)$.
2. Is $(5, 4, 6)$ on the line $\mathbf{r} = (0, 1, 2) + t(1, 1, 1)$? — **Answer:** No — _Why:_ $x = 5$ needs $t = 5$, but then $y = 6$, not 4.
3. Find the equation of the plane through $(2, 1, 1)$ with normal $(1, 2, 3)$. — **Answer:** $x + 2y + 3z = 7$ — _Why:_ $\mathbf{n} \cdot \mathbf{a} = 2 + 2 + 3 = 7$.
4. Is $(1, 1, 1)$ on the plane $x + 2y + 3z = 7$? — **Answer:** No — _Why:_ $1 + 2 + 3 = 6 \ne 7$.
5. Where does the line $\mathbf{r} = t(1, 2, 2)$ meet the plane $x + y + z = 10$? — **Answer:** $(2, 4, 4)$ — _Why:_ $t + 2t + 2t = 5t = 10$, so $t = 2$.

## Visuals needed

- `isoAxes` (new, see `cross-product-and-3d-vectors`): origin (330, 370), unit 30 px, floor grid 0–6.
- `isoVector` (new): direction arrows, tip-to-tail copies, normals, edge vectors.
- `isoPolygon` (new): translucent ceiling, tilted plane patch, triangle PQR, sloping wall; clipped to the visible box.
- New: `isoLine`: an infinite straight line in 3D drawn through the scene box, with a moving marker bound to a parameter t and optional faded segment for negative t; dashed drop lines to the floor for readable height.
- `dot`: 3D points with labels (rendered in iso projection).
- `table`: t vs position.
- `slider` (t), `drag` (point on a plane, constrained to it), `predict`, `input`.
- `panel`: up to 5 lines.

## Next up

`limits-and-continuity`: this completes Module 09, and the next lesson in course order opens Module 10 (calculus) by zooming in on a graph to see what value it heads towards.
