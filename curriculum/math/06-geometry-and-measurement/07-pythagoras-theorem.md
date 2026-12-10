---
id: pythagoras-theorem
module: 06-geometry-and-measurement
title: 'Pythagoras: a rearrangement proof'
summary: Move four triangles around inside a square and the most famous rule in geometry falls out.
level: intermediate
minutes: 10
requires: [triangles, squares-cubes-and-roots]
curricula: [CBSE 7, ICSE 8, IGCSE, IB MYP 3, Common Core 8.G.B.6-8]
---

# Pythagoras: a rearrangement proof

## Why this matters

People cut across a park instead of walking round the edge. How much shorter is the shortcut? In any right triangle, the two short sides decide the long one exactly. Builders, phone screens and maps all use this rule every day.

## Goals

1. Name the legs and hypotenuse of a right triangle (ticks at step 2)
2. Prove $a^2 + b^2 = c^2$ by rearranging (ticks at step 6)
3. Find the hypotenuse or a shorter side (ticks at step 8)
4. Use the rule backwards to test for a right angle (ticks at step 9)

## Misconceptions this lesson fixes

- **$a + b = c$** → 3 + 4 = 7, but the hypotenuse is 5; it is the squares that add, not the sides (step 3).
- **Always add the two numbers you are given** → when you know the hypotenuse, you subtract to find a shorter side (step 8).
- **It works for any triangle** → the hinge slider shows the squares only balance at exactly 90° (step 9).

## Metrics (HUD)

| key | label | meaning                              |
| --- | ----- | ------------------------------------ |
| a2  | a²    | area of the square on side a         |
| b2  | b²    | area of the square on side b         |
| c2  | c²    | area of the square on the hypotenuse |
| c   | c     | length of the hypotenuse             |

## Storyboard

Stage is 800 × 500, origin top-left, y grows downward. 1 grid unit = 40 px.

### Step 1 · The shortcut · problem

**Title:** How much shorter is the shortcut?

**Scene:** A `polygon` rectangle park, 40 m by 30 m, drawn 320 × 240 px from (240, 140) to (560, 380). A dotted path along two edges (bottom then right), labelled "40 m + 30 m = 70 m". A straight diagonal `segment` from the bottom-left to the top-right corner, labelled `?`.

**Body:**

A park is a rectangle 40 m long and 30 m wide. Walking along two edges to the far corner is 40 + 30 = 70 m.

Lots of people cut straight across. How long is that shortcut, and how much walking does it save?

**Changes:** `+ park with edge path and diagonal shortcut`

**Metrics:** a2 = ? · b2 = ? · c2 = ? · c = ?

### Step 2 · Legs and hypotenuse · explore

**Title:** Legs and hypotenuse

**Scene:** The park fades; the right triangle made by the bottom edge, right edge and diagonal remains, scaled to 4 by 3 grid units on a `grid`. Square marker at the right angle. Labels: a = 3 (vertical leg), b = 4 (horizontal leg), c = ? (diagonal), with c highlighted.

**Body:**

The shortcut makes a <b>right triangle</b> with the two edges. The two sides that form the right angle are the <b>legs</b>. Call them $a$ and $b$.

The side opposite the right angle is the longest. It is called the <b>hypotenuse</b>, $c$. That is the one we want.

**Changes:** `− park` · `+ 3-4-? right triangle on a grid`

**Metrics:** a2 = ? · b2 = ? · c2 = ? · c = ?

### Step 3 · Squares on the sides · explore

**Title:** Build a square on every side

**Scene:** A `grid`-filled square grows outward from each side: 3 × 3 on leg a (9 cells), 4 × 4 on leg b (16 cells), and a tilted square on the hypotenuse of side 5 (25 cells shown by cutting cells and fitting them, or by a tilted 5 × 5 grid). Cell counts appear inside each square.

**Body:**

Build a square on each side. The square on $a$ has $3 \times 3 = 9$ small squares. We write this $a^2$, "a squared". The square on $b$ has $4 \times 4 = 16$.

The tilted square on the hypotenuse has <b>25</b>. Look: 9 + 16 = 25. The two small squares together match the big one exactly.

**Callout (warn):** The sides do not add: 3 + 4 = 7, but the hypotenuse is 5. It is the squares that add up.

**Changes:** `+ squares on all three sides with cell counts`

**Metrics:** a2 = 9 · b2 = 16 · c2 = 25 · c = 5

### Step 4 · Try another · predict

**Title:** Will it work again?

**Scene:** A new right triangle with legs 6 and 8 grid units (1 unit = 25 px). Squares on the legs show 36 and 64. The hypotenuse square is drawn but its count is hidden.

**Body:**

Here the legs are 6 and 8. The squares on them are 36 and 64. If the rule holds, the square on the hypotenuse should be 36 + 64 = 100.

What length of side makes a square of 100?

**Changes:** `~ new triangle with legs 6 and 8`

**Metrics:** a2 = 36 · b2 = 64 · c2 = ? · c = ?

**Interaction:** `predict`: "How long is the hypotenuse?" Choices: 14; 10; 12. Correct: 10. Hint for 14: "That is 6 + 8. The squares add, not the sides." Hint for 12: "Check: is $12 \times 12$ equal to 100?" After answering, the hypotenuse is measured: 10, and its square shows 100.

### Step 5 · First arrangement · prove

**Title:** Four triangles in a big square

**Scene:** Back to a = 3, b = 4 (40 px units). A big `polygon` square of side a + b = 7 units, from (80, 100) to (360, 380). Four copies of the right triangle are placed in its corners, each with its legs along the big square's edges, so each edge reads "a then b". In the middle, a tilted square with side c is left uncovered, shaded. Its four corner angles are marked 90°. `panel`: "corner of tilted square = 180° − (the two small angles of the triangle) = 180° − 90° = 90°".

**Body:**

Take a big square with side $a + b$. Fit four copies of our triangle into its corners. The space left in the middle is a tilted shape with four sides of length $c$.

Is it a square? At each corner, the two small angles of a triangle sit with it on a straight line. Those two angles add to 90°, because the triangle's angles add to 180°. So each corner is 180° − 90° = 90°. The gap is a square of area $c^2$.

**Changes:** `− squares on the sides` · `+ big square with four triangles and a tilted gap`

**Metrics:** a2 = 9 · b2 = 16 · c2 = ? · c = ?

### Step 6 · Second arrangement · prove

**Title:** Same square, same triangles, new gaps

**Scene:** A second big square of side 7 units, from (440, 100) to (720, 380). The same four triangles animate across from the first square and are rearranged into two rectangles (each rectangle = two triangles), placed in two opposite corners. The two uncovered gaps are a 3 × 3 square ($a^2$) and a 4 × 4 square ($b^2$), shaded. Both big squares stay side by side. `panel`: "big square − 4 triangles = $c^2$ (left)", "big square − 4 triangles = $a^2 + b^2$ (right)", "so $a^2 + b^2 = c^2$".

**Body:**

Now move the same four triangles inside an identical big square. Pair them into two rectangles. This time the empty space is two squares: one $a \times a$ and one $b \times b$.

Both big squares are the same size. Both hold the same four triangles. So the empty space must be the same too: <b>$a^2 + b^2 = c^2$</b>. Nothing in this used 3 or 4, so it is true for <b>every right triangle</b>.

**Callout (insight):** This is Pythagoras' theorem. Babylonian clay tablets used it more than 1000 years before Pythagoras, and it appears in old Indian and Chinese texts too. This rearrangement shows why it must be true.

**Changes:** `+ second big square` · `~ triangles rearranged into two rectangles`

**Metrics:** a2 = 9 · b2 = 16 · c2 = 25 · c = 5

**Interaction:** `slider`: change a from 1 to 6 units (b stays 4). Both arrangements redraw; the panel shows $a^2 + b^2$ and $c^2$ staying equal.

### Step 7 · The park · technique

**Title:** Solving the shortcut

**Scene:** The park returns with a = 30, b = 40 on the legs. `panel`: "$c^2 = 30^2 + 40^2$", "$c^2 = 900 + 1600 = 2500$", "$c = \sqrt{2500} = 50$ m", "saved: 70 − 50 = 20 m".

**Body:**

The legs are 30 m and 40 m. So $c^2 = 900 + 1600 = 2500$.

Which number times itself is 2500? It is 50, so the shortcut is <b>50 m</b>. Cutting across saves 70 − 50 = 20 m.

**Changes:** `− the two big squares` · `+ park with solved diagonal`

**Metrics:** a2 = 900 · b2 = 1600 · c2 = 2500 · c = 50 m

### Step 8 · Finding a shorter side · technique

**Title:** When you know the hypotenuse

**Scene:** A wall (vertical `line`) and the ground (horizontal `line`). A ladder `segment` 10 m long leans on the wall, its foot 6 m from the wall. The height up the wall is labelled `?`. `panel`: "$a^2 + 6^2 = 10^2$", "$a^2 = 100 - 36 = 64$", "$a = \sqrt{64} = 8$ m".

**Body:**

A 10 m ladder leans on a wall. Its foot is 6 m from the wall. How high does it reach?

The ladder is the hypotenuse, so it is the 10. The big square is the sum of the other two, so take away: $100 - 36 = 64$. The height is $\sqrt{64} = $ <b>8 m</b>.

**Callout (warn):** First find the hypotenuse: it is opposite the right angle, and always the longest side. Add the squares to find it. Subtract to find a leg.

**Changes:** `− park` · `+ ladder against a wall`

**Metrics:** a2 = 64 · b2 = 36 · c2 = 100 · c = 10 m

### Step 9 · Only at 90° · insight

**Title:** The rule in reverse

**Scene:** Two `segment`s of 3 and 4 units joined at a hinge, with the third side as an elastic `segment`. A `slider` sets the hinge angle. Labels show the third side: 60° → 3.61, 80° → 4.56, 90° → 5.00, 100° → 5.40, 120° → 6.08. The square on the third side turns green only at exactly 90°.

**Body:**

Open the hinge wider and the third side gets longer. Close it and the side gets shorter. It is exactly 5, making $3^2 + 4^2 = 5^2$, at only one angle: <b>90°</b>.

So the rule works backwards too. If the squares on two sides add to the square on the third, the triangle <b>must</b> have a right angle. Builders use a rope with 3, 4 and 5 equal lengths to make square corners.

**Changes:** `− ladder` · `+ hinged 3-4 triangle`

**Metrics:** a2 = 9 · b2 = 16 · c2 = live · c = live

**Interaction:** `slider`: hinge angle 30° to 150°. The third side and $c^2$ update live; at 90° the panel shows "9 + 16 = 25 ✓".

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The 3-4-5 triangle with its three squares (9, 16, 25), and the two big-square arrangements in miniature.

**Body:**

- In a right triangle, $a^2 + b^2 = c^2$, where $c$ is the hypotenuse (opposite the right angle, longest side).
- Proof: the same four triangles in the same big square leave either $c^2$ or $a^2 + b^2$ uncovered.
- To find the hypotenuse: add the squares, then take the square root.
- To find a leg: subtract the squares, then take the square root.
- If $a^2 + b^2 = c^2$, the triangle has a right angle.

**Callout (next):** Next: put two points on a grid, and this rule measures the straight distance between them.

**Changes:** `+ summary`

**Metrics:** a2 = 9 · b2 = 16 · c2 = 25 · c = 5

## Recap

- Pythagoras: in a right triangle, $a^2 + b^2 = c^2$.
- $c$ is the hypotenuse: opposite the right angle and the longest side.
- Hypotenuse: $c = \sqrt{a^2 + b^2}$. Leg: $a = \sqrt{c^2 - b^2}$.
- Works backwards: $a^2 + b^2 = c^2$ means a right angle.
- Only for right triangles; the sides themselves do not add.

## Practice

1. A right triangle has legs 6 cm and 8 cm. Find the hypotenuse. — **Answer:** 10 cm — _Why:_ $36 + 64 = 100$, $\sqrt{100} = 10$.
2. A right triangle has legs 5 cm and 12 cm. Find the hypotenuse. — **Answer:** 13 cm — _Why:_ $25 + 144 = 169$, $\sqrt{169} = 13$.
3. A right triangle has hypotenuse 15 cm and one leg 9 cm. Find the other leg. — **Answer:** 12 cm — _Why:_ $225 - 81 = 144$, $\sqrt{144} = 12$.
4. Is a triangle with sides 7, 24 and 25 right-angled? — **Answer:** Yes — _Why:_ $49 + 576 = 625 = 25^2$.
5. A doorway is 2 m tall and 1.5 m wide. Can a flat board 2.4 m long be carried through it, tilted along the diagonal? — **Answer:** Yes — _Why:_ diagonal $= \sqrt{4 + 2.25} = \sqrt{6.25} = 2.5$ m, which is more than 2.4 m.

## Visuals needed

- `grid`: unit squares inside squares built on each side, including a tilted square on the hypotenuse with a cell count.
- `polygon`: four identical right triangles that animate between two arrangements inside a fixed big square; gaps shaded.
- `segment`: hinged pair with elastic third side and live length; ladder.
- `line`: wall and ground.
- `angle`: right-angle markers.
- `panel`.

## Next up

`distance-formula`: Join two points on a grid with a right triangle, and Pythagoras gives the straight distance between them.
