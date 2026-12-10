---
id: 3d-shapes-and-nets
module: 06-geometry-and-measurement
title: 3D shapes and their nets
summary: Flatten a box and you get a net. Learn which flat patterns fold into solids, and a counting rule that never fails.
level: intermediate
minutes: 9
requires: [perimeter-and-area]
curricula: [CBSE 8, ICSE 8, IGCSE, IB MYP 2, Common Core 6.G.A.4]
---

# 3D shapes and their nets

## Why this matters

Every cardboard box, cereal packet and dice started as a flat sheet that was cut and folded. Packaging designers have to know which flat shapes will fold up into a closed box. You will learn to see the flat shape inside every solid.

## Goals

1. Count the faces, edges and vertices of a solid (ticks at step 2)
2. Name prisms, pyramids, cylinders, cones and spheres (ticks at step 3)
3. Decide whether a flat pattern is a net of a cube (ticks at step 5)
4. Use Euler's rule $V - E + F = 2$ and see why it holds (ticks at step 8)

## Misconceptions this lesson fixes

- **Any six squares joined together fold into a cube** → a 2 × 3 block and a row of five plus one both fail when folded (step 5).
- **You can count edges from a drawing** → hidden edges at the back are missed; turning the solid shows them all (step 2).

## Metrics (HUD)

| key | label    | meaning                |
| --- | -------- | ---------------------- |
| F   | Faces    | flat surfaces          |
| E   | Edges    | lines where faces meet |
| V   | Vertices | corners                |

## Storyboard

Stage is 800 × 500, origin top-left, y grows downward. Solids are isometric.

### Step 1 · Which ones fold? · problem

**Title:** Which flat shape folds into a dice?

**Scene:** Three `net` patterns of six squares (each square 60 px) in a row. A: a row of four squares with one more square above and one below the second square (a cross). B: a 2 × 3 block of squares. C: a row of five squares with one square above the first. Each labelled `?`. An `isoCube` dice floats above them.

**Body:**

A dice is a cube. Here are three flat patterns, each made of six squares.

Which of them could you cut out and fold into a closed cube, with no gaps and no overlaps?

**Changes:** `+ three six-square patterns` · `+ cube dice`

**Metrics:** F = ? · E = ? · V = ?

### Step 2 · Faces, edges, vertices · explore

**Title:** Counting the parts of a solid

**Scene:** The patterns fade. `isoCube` at the centre, slowly turning so hidden faces come into view. Faces light up one by one (count to 6), then edges (count to 12), then corners (count to 8). Hidden edges are shown dashed.

**Body:**

Flat shapes have length and width. <b>Solids</b>, or 3D shapes, also have height. A flat surface of a solid is a <b>face</b>. A line where two faces meet is an <b>edge</b>. A corner where edges meet is a <b>vertex</b> (plural: vertices).

A cube has <b>6 faces, 12 edges and 8 vertices</b>. Turn it as you count: some edges hide at the back.

**Changes:** `− the patterns` · `+ turning cube with counted parts`

**Metrics:** F = 6 · E = 12 · V = 8

**Interaction:** `drag`: drag to turn the cube and see the back.

### Step 3 · The solid family · explore

**Title:** Prisms, pyramids and curved solids

**Scene:** `toggle` through solids: `isoPrism` cuboid; `isoPrism` triangular prism; `isoPrism` square-based pyramid (apex mode); `isoCylinder`; `isoCone`; `isoSphere`. For the prisms, a slice cuts across and shows the same cross-section shape at several heights.

**Body:**

A <b>prism</b> has the same shape all the way through, like a pencil or a loaf of bread: cut it anywhere across and you see the same <b>cross-section</b>. A cuboid and a triangular prism are prisms.

A <b>pyramid</b> has a flat base, with triangles rising from its edges to one point, the <b>apex</b>. A <b>cylinder</b> is like a prism with a circle cross-section. A <b>cone</b> has a circle base and a curved side up to an apex. A <b>sphere</b> is a perfect ball.

**Changes:** `~ cube replaced by a toggle of six solids`

**Metrics:** F, E, V update per solid (cuboid 6, 12, 8; triangular prism 5, 9, 6; square pyramid 5, 8, 5; curved solids: —)

**Interaction:** `toggle`: cuboid / triangular prism / square pyramid / cylinder / cone / sphere.

### Step 4 · Unfold it · explore

**Title:** What a net is

**Scene:** `isoCube` with coloured faces. It unfolds step by step: the top lid flips back, the four side faces fold down flat, ending as the cross-shaped `net` from pattern A. Then it folds back up.

**Body:**

Cut a box along some of its edges and lay it flat. The flat shape you get is a <b>net</b>: a pattern that folds up into the solid, with every face used exactly once.

The area of the net is the area of all the faces added up. You will use that in the next lesson.

**Changes:** `~ cube unfolds into a cross-shaped net`

**Metrics:** F = 6 · E = 12 · V = 8

**Interaction:** `slider`: fold amount from 0 (flat net) to 1 (closed cube).

### Step 5 · Test the patterns · predict

**Title:** Which pattern makes a cube?

**Scene:** The three patterns A, B, C from step 1 return.

**Body:**

Picture folding each pattern. One square stays on the table as the base; the others fold up around it.

Which pattern closes into a cube?

**Callout (warn):** Six squares are not enough on their own. If two squares would fold onto the same face, or four squares make a block, the pattern fails.

**Changes:** `+ patterns A, B, C`

**Metrics:** F = 6 · E = 12 · V = 8

**Interaction:** `predict`: "Which pattern folds into a cube?" Choices: A only; B only; all three. Correct: A only. Hint for B: "In a 2 × 3 block, the corner squares meet at the middle and can't stand up as separate walls." Hint for "all three": "Pattern C has five in a row. Five walls in a ring is one too many." After answering, each folds: A closes; B jams with squares overlapping and gaps; C closes four squares in a ring and the fifth lands on top of the first. Note: there are exactly 11 different nets of a cube.

### Step 6 · Nets of curved solids · explore

**Title:** Cylinders, cones and the sphere

**Scene:** `toggle`. Cylinder: an `isoCylinder` unrolls into a `net` of one rectangle plus two circles; the rectangle's long side is highlighted against the circle's edge (they match). Cone: an `isoCone` unrolls into a sector (a fan shape) plus one circle. Sphere: an orange peel splits and wrinkles as it is pressed flat; it can't lie flat without tearing.

**Body:**

Peel the label off a tin. It is a <b>rectangle</b>, and its long side is exactly the distance round the circle. So a cylinder's net is one rectangle and two circles.

A cone unrolls into a fan-shaped piece of a circle, plus a circle for its base. A sphere has <b>no net</b>: try flattening orange peel and it always tears or crumples.

**Changes:** `− cube patterns` · `+ curved solids unrolling (toggle)`

**Metrics:** F = — · E = — · V = —

**Interaction:** `toggle`: cylinder / cone / sphere.

### Step 7 · A pattern in the counts · explore

**Title:** Faces, edges, vertices together

**Scene:** A `table` with columns V, E, F fills in row by row, each row with a small solid: cube 8 | 12 | 6; triangular prism 6 | 9 | 5; square pyramid 5 | 8 | 5. A fourth column computes V − E + F: 2, 2, 2.

**Body:**

A solid made only of flat faces is called a <b>polyhedron</b>. Count V, E and F for some of them.

Now work out $V - E + F$ for each one. Every time, the answer is <b>2</b>.

**Changes:** `− curved solids` · `+ table of counts`

**Metrics:** F = 6, 5, 5 · E = 12, 9, 8 · V = 8, 6, 5

### Step 8 · Why it stays 2 · derive

**Title:** Euler's rule: $V - E + F = 2$

**Scene:** `isoCube`. One corner is sliced off, leaving a small triangle face. The counts update with arrows: V 8 → 10 (lost 1 corner, gained 3), E 12 → 15 (gained 3), F 6 → 7 (gained 1). `panel`: "change in V − E + F = +2 − 3 + 1 = 0", "cube: 8 − 12 + 6 = 2", "sliced cube: 10 − 15 + 7 = 2".

**Body:**

Slice one corner off a cube. You lose 1 vertex but gain 3: V goes up by 2. You gain 3 edges and 1 face. So $V - E + F$ changes by $2 - 3 + 1 = 0$. <b>It doesn't change at all.</b>

Changes like this, slicing, adding a point, joining faces, always balance out. That is why this count is the same for these solids. It is called <b>Euler's rule</b>: $V - E + F = 2$, for any polyhedron without holes through it.

**Callout (insight):** Mathematicians later proved it for every such polyhedron, by showing every possible change balances like this one.

**Changes:** `~ cube corner sliced off` · `+ updated counts`

**Metrics:** F = 7 · E = 15 · V = 10

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The cube folding from its cross net; the cylinder's net; the counts table.

**Body:**

- Solids have faces, edges and vertices. A cube: 6 faces, 12 edges, 8 vertices.
- Prisms have the same cross-section all through; pyramids rise from a base to an apex.
- A net is a flat pattern that folds into the solid, using every face once.
- Not every six-square pattern makes a cube; there are exactly 11 that do.
- A cylinder's net is a rectangle and two circles. A sphere has no net.
- For a polyhedron without holes, $V - E + F = 2$.

**Callout (next):** Next: add up the areas in a net to find the surface area of a solid.

**Changes:** `+ summary`

**Metrics:** F = 6 · E = 12 · V = 8

## Recap

- Face, edge, vertex; count hidden ones too.
- Prism: same cross-section throughout. Pyramid: base plus triangles to an apex.
- Net: a flat pattern folding into a solid; cube has 11 nets.
- Cylinder net: rectangle + 2 circles; cone net: sector + circle; sphere: none.
- Euler's rule: $V - E + F = 2$.

## Practice

1. How many faces does a cuboid have? — **Answer:** 6 — _Why:_ top, bottom, front, back, left, right.
2. A pentagonal prism has two pentagon ends. Find F, E and V. — **Answer:** F = 7, E = 15, V = 10 — _Why:_ 5 side faces + 2 ends; 5 edges on each end + 5 joining them; 5 corners on each end. Check: $10 - 15 + 7 = 2$.
3. What shapes make the net of a cylinder? — **Answer:** one rectangle and two circles — _Why:_ the curved side unrolls into a rectangle; the ends are circles.
4. How many edges does a square-based pyramid have? — **Answer:** 8 — _Why:_ 4 round the base and 4 up to the apex.
5. A polyhedron has 12 vertices and 30 edges. How many faces does it have? — **Answer:** 20 — _Why:_ $V - E + F = 2$, so $12 - 30 + F = 2$ and $F = 20$.

## Visuals needed

- `isoCube`, `isoPrism`, `isoCylinder`, `isoCone`, `isoSphere`: rotatable by drag; hidden edges dashed; faces/edges/vertices highlight one by one; prism cross-section slice; corner-truncation animation for the cube.
- `net`: cube nets (with fold animation driven by a 0–1 fold parameter, including failing folds that overlap), cylinder net (rectangle + 2 circles), cone net (sector + circle).
- Orange-peel flattening animation (can be a special case of `isoSphere`).
- `table`: V, E, F and V − E + F.
- `panel`.

## Next up

`surface-area`: The area of a net is the surface area, so unfolding a box, a tin or a cone tells you how much material covers it.
