---
id: quadrilaterals-and-polygons
module: 06-geometry-and-measurement
title: Quadrilateral family; polygon angle sums
summary: Why every honeycomb corner is 120°, and why a square really is a rectangle.
level: intermediate
minutes: 10
requires: [triangles]
curricula: [CBSE 8, CBSE 9, ICSE 8, IGCSE, IB MYP 2, Common Core 5.G.B.3-4]
---

# Quadrilateral family; polygon angle sums

## Why this matters

Bees build their honeycomb from six-sided cells that fit together with no gaps. Each corner of a cell is the same angle. You can work out that angle without a protractor, by cutting the shape into triangles. You will also sort the four-sided shapes into one family tree.

## Goals

1. Name polygons and know what "regular" means (ticks at step 2)
2. Derive the angle sum $(n - 2) \times 180°$ (ticks at step 5)
3. Find one angle of a regular polygon, and use exterior angles (ticks at step 7)
4. Place square, rectangle, rhombus, parallelogram, trapezium and kite in one family tree (ticks at step 9)

## Misconceptions this lesson fixes

- **A square is not a rectangle** → a rectangle is defined by four right angles; a square has four right angles, so it is a special rectangle (step 9).
- **More sides means you add 90° for each one** → the sum grows by 180° per extra side, because each extra side adds one triangle (step 5).

## Metrics (HUD)

| key  | label     | meaning                              |
| ---- | --------- | ------------------------------------ |
| n    | Sides     | number of sides                      |
| tris | Triangles | triangles from one corner            |
| sum  | Angle sum | all the inside angles added          |
| each | Each      | one angle, if the polygon is regular |

## Storyboard

Stage is 800 × 500, origin top-left, y grows downward.

### Step 1 · Honeycomb · problem

**Title:** What angle does a bee build?

**Scene:** A patch of honeycomb: seven regular hexagons fitted together. The central one is highlighted as `polygon` hex with vertices (400, 100), (270.1, 175), (270.1, 325), (400, 400), (529.9, 325), (529.9, 175). One inside corner arc labelled `?`.

**Body:**

Each cell of a honeycomb is a six-sided shape with equal sides and equal corners. The cells fit together with no gaps.

How big is each corner? You will find out without measuring.

**Changes:** `+ honeycomb with one highlighted cell`

**Metrics:** n = 6 · tris = ? · sum = ? · each = ?

### Step 2 · Polygons · explore

**Title:** Shapes made of straight sides

**Scene:** The honeycomb fades except hex. A row of `polygon`s appears: triangle (3), quadrilateral (4), pentagon (5), hexagon (6), octagon (8), each with its name below. Then each is replaced by its regular version (equal sides with tick marks, equal angle arcs).

**Body:**

A <b>polygon</b> is a flat, closed shape made of straight sides. Its name counts its sides: triangle (3), <b>quadrilateral</b> (4), pentagon (5), hexagon (6), octagon (8).

A polygon is <b>regular</b> if all its sides are equal <b>and</b> all its angles are equal. The honeycomb cell is a regular hexagon.

**Changes:** `+ row of named polygons`

**Metrics:** n = 6 · tris = ? · sum = ? · each = ?

### Step 3 · Four corners · derive

**Title:** A quadrilateral's angles add to 360°

**Scene:** Clear. An irregular quadrilateral `polygon` ABCD: A (200, 380), B (600, 400), C (560, 140), D (260, 180). A diagonal `segment` AC appears, splitting it into two triangles, shaded in two colours. Each triangle's three arcs are coloured to match. `panel`: "2 triangles × 180° = 360°".

**Body:**

Draw one <b>diagonal</b>: a line from one corner to a corner that is not next to it. It cuts the quadrilateral into <b>two triangles</b>.

Every angle of the quadrilateral is made of triangle angles, and every triangle angle is used once. Each triangle adds to 180°, so the four angles add to <b>2 × 180° = 360°</b>.

**Changes:** `− polygon row` · `+ quadrilateral ABCD split by a diagonal`

**Metrics:** n = 4 · tris = 2 · sum = 360° · each = ?

**Interaction:** `drag`: drag any corner. The four angle labels change; their sum stays 360°.

### Step 4 · Five corners · predict

**Title:** What about a pentagon?

**Scene:** An irregular pentagon `polygon`. One corner glows.

**Body:**

A pentagon has five corners. Draw diagonals from one single corner, as many as you can.

How many triangles will you get, and what will the angles add to?

**Changes:** `~ quadrilateral becomes a pentagon`

**Metrics:** n = 5 · tris = ? · sum = ? · each = ?

**Interaction:** `predict`: "The angles of a pentagon add to…" Choices: 450°; 540°; 900°. Correct: 540°. Hint for 450°: "That is 360° + 90°. Count the triangles instead." Hint for 900°: "From one corner, you can't draw a diagonal to the two corners next to it." After answering, two diagonals from the glowing corner draw in, making 3 triangles: $3 \times 180° = 540°$.

### Step 5 · Any polygon · derive

**Title:** The angle-sum rule

**Scene:** A `slider` for n from 3 to 10 redraws a polygon with diagonals from one corner. A `table` builds up: n | triangles | angle sum: 3 | 1 | 180°; 4 | 2 | 360°; 5 | 3 | 540°; 6 | 4 | 720°; 7 | 5 | 900°; 8 | 6 | 1080°.

**Body:**

From one corner you can't draw a diagonal to itself or to its two neighbours. Each diagonal you can draw makes one more triangle. You always get <b>two fewer triangles than sides</b>.

So a polygon with $n$ sides has angles adding to <b>$(n - 2) \times 180°$</b>. Each extra side adds one triangle, so 180° more.

**Callout (warn):** The sum does not grow by 90° per side. Square: 360°. Pentagon: 540°. That is 180° more for one more side.

**Changes:** `+ slider and table`

**Metrics:** n = live · tris = n − 2 · sum = live · each = ?

**Interaction:** `slider`: n from 3 to 10. Polygon, diagonals, `tris` and `sum` update.

### Step 6 · The bee's angle · technique

**Title:** One corner of a regular hexagon

**Scene:** Back to hex with 4 triangles from one corner. `panel`: "sum = (6 − 2) × 180° = 720°", "each = 720° ÷ 6 = 120°". All six corner arcs fill in 120°. Then three hexagons meeting at one point light up, showing 120° + 120° + 120° = 360°.

**Body:**

A hexagon has 6 sides, so its angles add to $(6 - 2) \times 180° = 720°$. In a regular hexagon all six are equal: 720° ÷ 6 = <b>120°</b>.

Three cells meet at each point of the honeycomb: 3 × 120° = 360°, a full turn. That is why they fit with no gaps.

**Changes:** `~ hex corners filled in 120°` · `+ three cells meeting at a point`

**Metrics:** n = 6 · tris = 4 · sum = 720° · each = 120°

### Step 7 · Walking round · derive

**Title:** Exterior angles add to 360°

**Scene:** hex with each side extended a little (`ray`) in the walking direction. A small walker `counter` moves round the hexagon anticlockwise, turning at each corner. The turn at each corner (the exterior angle, 60°) is shaded. A turn-counter `pie` in the corner fills by one sixth each time, completing a full circle after six corners.

**Body:**

Walk round the hexagon. At each corner you turn a little: that turn is the <b>exterior angle</b>. When you get back to the start you face the same way again, so you have turned exactly <b>one full turn: 360°</b>.

That is true for any polygon without dents. For the regular hexagon, each turn is 360° ÷ 6 = 60°, and 60° + 120° = 180°, because each exterior and interior angle make a straight line.

**Changes:** `+ extended sides, walker and turn meter`

**Metrics:** n = 6 · tris = 4 · sum = 720° · each = 120° (exterior 60°)

### Step 8 · Four-sided family · explore

**Title:** The quadrilateral family tree

**Scene:** A `tree` with quadrilateral at the top. Children: trapezium (at least one pair of parallel sides) and kite (two pairs of equal sides next to each other). Under trapezium: parallelogram (two pairs of parallel sides). Under parallelogram: rectangle (four right angles) and rhombus (four equal sides). Square at the bottom, joined to both rectangle and rhombus (and rhombus also joined to kite). Each node has a small `polygon` drawn with parallel arrows, tick marks and right-angle squares as needed.

**Body:**

Each shape is defined by what it <b>must</b> have. A <b>trapezium</b> (trapezoid in the USA) has at least one pair of parallel sides. A <b>parallelogram</b> has two pairs. A <b>rectangle</b> has four right angles. A <b>rhombus</b> has four equal sides. A <b>kite</b> has two pairs of equal sides next to each other.

A shape lower in the tree has everything the shapes above it have. A rectangle is a parallelogram: its two right angles on one side are co-interior angles adding to 180°, so its opposite sides are parallel.

**Callout (tip):** Some books say a trapezium has exactly one pair of parallel sides, so a parallelogram doesn't count. Check which your course uses.

**Changes:** `− hexagon` · `+ family tree`

**Metrics:** n = 4 · tris = 2 · sum = 360° · each = ?

### Step 9 · Is a square a rectangle? · insight

**Title:** A square is a special rectangle

**Scene:** A rectangle `polygon` 300 × 150 px with four right-angle markers. A `slider` shrinks its width toward its height. At 150 × 150 it becomes a square; the right-angle markers never change. The labels "rectangle ✓" and "rhombus ✓" both light up when it becomes a square.

**Body:**

A rectangle only has to have <b>four right angles</b>. Nothing says its sides must be different. A square has four right angles, so it <b>is</b> a rectangle. A square also has four equal sides, so it is a rhombus too.

**Callout (warn):** "A square is not a rectangle" is a very common mistake. Think "every square is a rectangle, but not every rectangle is a square", in the same way that every cat is an animal but not every animal is a cat.

**Changes:** `− family tree` · `+ rectangle that squeezes into a square`

**Metrics:** n = 4 · tris = 2 · sum = 360° · each = 90°

**Interaction:** `slider`: width from 300 px down to 150 px. Angles stay 90°; the "square" label appears at 150 px.

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The honeycomb with 120° labels, the angle-sum table, and the family tree in miniature.

**Body:**

- A polygon with $n$ sides splits into $n - 2$ triangles from one corner.
- Its angles add to $(n - 2) \times 180°$. A quadrilateral: 360°.
- Regular polygon: each angle = angle sum ÷ $n$. Exterior angles of any polygon (without dents) add to 360°.
- Each quadrilateral is defined by what it must have; a square is a rectangle and a rhombus.

**Callout (next):** Next: sliding, turning, flipping and zooming shapes, and what stays the same when you do.

**Changes:** `+ summary`

**Metrics:** n = 6 · tris = 4 · sum = 720° · each = 120°

## Recap

- Angle sum of an $n$-sided polygon: $(n - 2) \times 180°$.
- Quadrilateral: 360°. Regular hexagon: 120° each.
- Exterior angles add to 360°; interior + exterior = 180° at each corner.
- Family: square ⊂ rectangle ⊂ parallelogram ⊂ trapezium; square ⊂ rhombus ⊂ parallelogram; rhombus ⊂ kite.

## Practice

1. A quadrilateral has angles 90°, 80° and 110°. Find the fourth. — **Answer:** 80° — _Why:_ $360° - (90° + 80° + 110°) = 80°$.
2. What do the angles of an octagon add to? — **Answer:** 1080° — _Why:_ $(8 - 2) \times 180° = 1080°$.
3. Find each angle of a regular pentagon. — **Answer:** 108° — _Why:_ $540° \div 5 = 108°$.
4. Each exterior angle of a regular polygon is 30°. How many sides does it have? — **Answer:** 12 — _Why:_ the turns add to 360°, so $360° \div 30° = 12$.
5. Each interior angle of a regular polygon is 140°. How many sides? — **Answer:** 9 — _Why:_ exterior angle $= 180° - 140° = 40°$, and $360° \div 40° = 9$. Check: $(9 - 2) \times 180° = 1260° = 9 \times 140°$.

## Visuals needed

- `polygon`: draggable vertices; regular n-gon generator (n from 3 to 10); diagonals from one vertex; triangle regions shaded; tessellation patch of hexagons.
- `angle`: interior and exterior arcs with labels.
- `ray`: side extensions for exterior angles.
- `counter`: a walker that moves along the edges and turns at corners.
- `pie`: turn meter filling in sixths.
- `table`: n, triangles, angle sum.
- `tree`: family tree with a small shape drawing in each node and multiple parents (square under rectangle and rhombus; rhombus under parallelogram and kite).

## Next up

`symmetry-and-transformations`: Slide, turn, flip and zoom the polygons you now know, and see which properties survive each move.
