---
id: symmetry-and-transformations
module: 06-geometry-and-measurement
title: Symmetry, translation, rotation, reflection, enlargement
summary: Slide it, turn it, flip it, zoom it. Four moves build every rangoli, logo and tiled floor.
level: intermediate
minutes: 10
requires: [points-lines-and-angles]
curricula: [CBSE 6, CBSE 7, ICSE 7, IGCSE, IB MYP 3, Common Core 4.G.A.3, Common Core 8.G.A.1-4]
---

# Symmetry, translation, rotation, reflection, enlargement

## Why this matters

A rangoli, a car logo, a tiled floor: each is made from one small piece, copied again and again. The copies are made with only four moves. Once you know the moves, you can see how any pattern was built, and build your own.

## Goals

1. Find lines of symmetry and the order of rotational symmetry (ticks at step 3)
2. Describe a translation, a reflection and a rotation exactly (ticks at step 6)
3. Enlarge a shape from a centre by a scale factor (ticks at step 7)
4. Know which moves keep size and which keep only shape (ticks at step 8)

## Misconceptions this lesson fixes

- **A rectangle's diagonals are lines of symmetry** → folding a rectangle along a diagonal does not make the halves match (step 2).
- **A reflection is "the same shape on the other side", anywhere** → every point must be the same distance from the mirror, measured straight across (step 5).
- **Enlarging by 2 makes the shape 2 times as big in every way** → the lengths double, but 4 copies of the small shape fit inside the big one (step 7).

## Metrics (HUD)

| key   | label             | meaning                                   |
| ----- | ----------------- | ----------------------------------------- |
| lines | Lines of symmetry | how many fold lines make the halves match |
| order | Order             | rotational symmetry: matches in one turn  |
| move  | Move              | the current transformation                |
| k     | Scale factor      | for enlargements                          |

## Storyboard

Stage is 800 × 500, origin top-left, y grows downward. Where a `grid` is shown, each cell is 40 px.

### Step 1 · One piece, many copies · problem

**Title:** How was this pattern made?

**Scene:** A rangoli-style pattern centred at (400, 250): four identical petal `polygon`s (each a kite shape pointing out from the centre), at 0°, 90°, 180° and 270°, each petal with a small dot on its left edge so that the copies are visibly turned, not flipped. One petal is highlighted; the others are `?` outlines until revealed.

**Body:**

This pattern is made from one petal, copied three more times. The copies are not drawn again from scratch.

What exactly was done to the first petal to make the others?

**Changes:** `+ pattern of four petals, one highlighted`

**Metrics:** lines = ? · order = ? · move = ? · k = ?

### Step 2 · Fold lines · predict

**Title:** Line symmetry

**Scene:** A paper heart folds along its middle line; the halves match. Then a rectangle `polygon` 280 × 160 px at the centre. Dashed candidate fold lines: vertical middle, horizontal middle, and both diagonals.

**Body:**

If you can fold a shape so the two halves land <b>exactly</b> on each other, the fold is a <b>line of symmetry</b> (or mirror line). A heart has one.

How many lines of symmetry does a rectangle have?

**Callout (warn):** Folding a rectangle along a diagonal does not work: the corners stick out. A rectangle that is not a square has only 2 lines of symmetry. A square has 4.

**Changes:** `− pattern` · `+ folding heart` · `+ rectangle with four candidate fold lines`

**Metrics:** lines = ? · order = ? · move = fold · k = ?

**Interaction:** `predict`: "How many lines of symmetry does this rectangle have?" Choices: 2; 4; 0. Correct: 2. Hint for 4: "Watch the diagonal fold. Do the corners land on each other?" Hint for 0: "Try folding it in half from top to bottom." After answering, the rectangle folds along each candidate: middle folds match, diagonal folds leave two triangles sticking out. `lines` = 2.

### Step 3 · Turning to match · explore

**Title:** Rotational symmetry

**Scene:** A square `polygon` with one corner marked by a dot, on a pin at its centre. It rotates in 90° steps; a ghost outline stays where it started. Each time the square matches the outline, a counter ticks: 1, 2, 3, 4. Then a `toggle` switches to an equilateral triangle (matches every 120°: order 3) and to the letter "S" shape (order 2).

**Body:**

Pin a shape at its centre and turn it. Count how many times it fits <b>exactly</b> on its outline during one full turn. That number is its <b>order of rotational symmetry</b>.

A square fits 4 times (every 90°), so its order is 4. An equilateral triangle: order 3. A shape that only fits once, at the end of the full turn, has order 1: no rotational symmetry.

**Changes:** `− rectangle` · `+ square turning on a pin`

**Metrics:** lines = 4 · order = 4 · move = turn · k = ?

**Interaction:** `toggle`: square / equilateral triangle / S-shape. `lines` and `order` update: 4 and 4; 3 and 3; 0 and 2.

### Step 4 · Sliding · explore

**Title:** Translation: slide without turning

**Scene:** A `grid` of 16 × 10 cells. A flag shape F (a `polygon`: a pole 3 cells tall with a triangular flag 2 cells wide at the top). An arrow (`vector`) "6 right, 2 up". F slides along the arrow to F′. Three corresponding corners are joined to their images with faint arrows, all identical.

**Body:**

A <b>translation</b> slides a shape. Every point moves the <b>same distance in the same direction</b>. Nothing turns and nothing flips.

To describe it, say how far across and how far up or down: here, <b>6 squares right and 2 squares up</b>. The flag keeps its size, its shape and the way it faces.

**Changes:** `− turning shapes` · `+ grid, flag and its translated copy`

**Metrics:** lines = — · order = — · move = translation · k = ?

### Step 5 · Mirror · derive

**Title:** Reflection: same distance, other side

**Scene:** The grid, with a vertical mirror `line` m (dashed) at column 8. Flag F to the left of m. For each corner of F, a dotted `segment` goes straight across to m (at a right angle) and continues the same number of squares on the other side, where the image corner appears. The image F′ is drawn: the flag now points the other way. A corner 2 squares from m is labelled "2" on both sides.

**Body:**

A <b>reflection</b> flips a shape over a mirror line. Every point goes <b>straight across</b> the line, at a right angle to it, and lands the <b>same distance</b> on the other side.

Why? Fold the page along the mirror line: each point lands on its image. A point 2 squares from the mirror lands 2 squares on the other side. The shape keeps its size, but now faces the other way, as in a real mirror.

**Callout (warn):** Don't slide the shape across the mirror. Measure each corner's distance to the mirror, straight across, and copy it on the other side.

**Changes:** `− translation arrow and F′` · `+ mirror line and reflected flag`

**Metrics:** lines = — · order = — · move = reflection · k = ?

**Interaction:** `drag`: drag flag F around the left side; F′ follows as its mirror image.

### Step 6 · Turning about a point · explore

**Title:** Rotation: centre, angle, direction

**Scene:** The grid with `point` O (centre of rotation) marked. Flag F with its pole's foot 3 squares to the right of O. A tracing-paper ghost of F turns about O by 90° clockwise; a dashed `arc` shows the foot's path. F′ ends with its foot 3 squares below O. An `angle` arc at O labelled 90°.

**Body:**

A <b>rotation</b> turns a shape about a fixed point, called the <b>centre of rotation</b>. To describe it, give three things: the centre, the angle, and the direction (clockwise or anticlockwise).

Every point stays the <b>same distance</b> from the centre and turns through the <b>same angle</b>. The foot of the flag was 3 squares right of O; after 90° clockwise, it is 3 squares below O.

**Changes:** `− mirror and its image` · `+ centre O and the flag turned 90° clockwise`

**Metrics:** lines = — · order = — · move = rotation 90° clockwise · k = ?

**Interaction:** `slider`: rotation angle from 0° to 360° clockwise. The ghost flag turns; the foot traces a circle around O.

### Step 7 · Zoom from a point · derive

**Title:** Enlargement: centre and scale factor

**Scene:** The grid with `point` O at the bottom-left. A small right triangle T with corners at 1 right/1 up, 3 right/1 up and 1 right/4 up from O (legs 2 and 3). Rays from O through each corner (`ray`s). Image corners appear twice as far along each ray: 2 right/2 up, 6 right/2 up, 2 right/8 up. Image T′ has legs 4 and 6. Then four copies of T tile T′ exactly (three pointing the same way, one turned in the middle).

**Body:**

An <b>enlargement</b> zooms a shape from a centre. Each image point lies on the ray from the centre through the original point, <b>k times as far away</b>. The number k is the <b>scale factor</b>. Here k = 2.

Every side becomes 2 times as long: legs 2 and 3 become 4 and 6. The angles do not change. But look inside: <b>4 copies</b> of the small triangle fit in the big one, because it is 2 times as long and 2 times as tall.

**Callout (insight):** A scale factor between 0 and 1 shrinks the shape. k = ½ makes every length half as long.

**Changes:** `− rotation` · `+ centre O, rays, triangle and its enlargement`

**Metrics:** lines = — · order = — · move = enlargement · k = 2

**Interaction:** `slider`: k from 0.5 to 3 in steps of 0.5. T′ and its side labels update.

### Step 8 · What stays the same · insight

**Title:** Back to the pattern

**Scene:** The four-petal pattern from step 1 returns. The first petal is copied on tracing paper and turned 90° about the centre, three times, landing on each other petal in turn. Then a small `table`: move | size kept? | shape kept? | faces same way? — translation: yes, yes, yes; reflection: yes, yes, no (flipped); rotation: yes, yes, turned; enlargement: no, yes (angles kept), yes.

**Body:**

The pattern is one petal, <b>rotated 90°</b> about the centre three times. So it has rotational symmetry of order 4.

Slides, flips and turns never change size or shape: the copy is an exact match. An enlargement keeps the shape and all the angles, but changes the size.

**Changes:** `− grid` · `+ pattern rebuilt by rotation` · `+ summary table`

**Metrics:** lines = 0 · order = 4 · move = rotation 90° · k = 1

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Four small icons: an arrow (translation), a mirror (reflection), a curved arrow round a dot (rotation), rays from a dot (enlargement).

**Body:**

- Line of symmetry: a fold where the halves match. Order of rotational symmetry: matches in one full turn.
- Translation: every point slides the same distance in the same direction.
- Reflection: every point goes straight across the mirror, same distance on the other side.
- Rotation: give the centre, the angle and the direction.
- Enlargement: give the centre and the scale factor; lengths × k, angles unchanged.

**Callout (next):** Later: a small grid of numbers, called a matrix, can do each of these moves to every point at once.

**Changes:** `+ summary icons`

**Metrics:** lines = 0 · order = 4 · move = — · k = —

## Recap

- Line symmetry: folds that match. Rotational order: matches in one full turn.
- Translation (slide), reflection (flip), rotation (turn) keep size and shape.
- Enlargement (zoom) keeps shape and angles; lengths multiply by the scale factor.
- A rectangle has 2 lines of symmetry, not 4; its diagonals are not mirror lines.

## Practice

1. How many lines of symmetry does an equilateral triangle have? — **Answer:** 3 — _Why:_ one from each corner to the middle of the opposite side.
2. What is the order of rotational symmetry of a regular hexagon? — **Answer:** 6 — _Why:_ it fits on its outline every $360° \div 6 = 60°$.
3. A point is 3 squares to the left of a vertical mirror line. Where is its image? — **Answer:** 3 squares to the right of the line — _Why:_ straight across, same distance on the other side.
4. A shape is translated "4 right, 1 down", then translated "4 right, 1 down" again. What single translation does the same job? — **Answer:** 8 right, 2 down — _Why:_ the two slides add up.
5. A square with sides 2 cm is enlarged by scale factor 3. How long are the new sides, and how many copies of the small square fit inside the big one? — **Answer:** 6 cm; 9 copies — _Why:_ $2 \times 3 = 6$; the big square is 3 small squares across and 3 down, so $3 \times 3 = 9$.

## Visuals needed

- `grid`: background squared paper, 16 × 10 cells.
- `polygon`: flag shape and petal shape; can show a translucent "tracing paper" ghost that slides, flips or rotates about a point; fold animation along a line.
- `line`: dashed mirror line; `segment`: dotted perpendiculars from corners to the mirror.
- `point`: centre of rotation / enlargement.
- `arc`, `angle`: rotation path and angle.
- `ray`: rays from the enlargement centre through each vertex.
- `vector`: translation arrow labelled "6 right, 2 up".
- `table`: what each move keeps.

## Next up

`matrices-as-transformations`: Rotations, reflections and enlargements about the origin can each be written as a small grid of numbers that moves every point at once.
