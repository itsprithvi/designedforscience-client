---
id: circles-and-pi
module: 06-geometry-and-measurement
title: Radius, diameter, circumference and π
summary: Roll any wheel once and it travels a little more than three of its own widths. That "little more" is π.
level: intermediate
minutes: 9
requires: [perimeter-and-area, decimal-operations]
curricula: [CBSE 7, ICSE 7, IGCSE, IB MYP 2, Common Core 7.G.B.4]
---

# Radius, diameter, circumference and π

## Why this matters

A bicycle wheel turns once. How far has the bicycle moved? You can't lay a ruler round a curve, but every circle hides the same number that answers this for any wheel, coin or planet.

## Goals

1. Name the centre, radius, diameter, chord and circumference (ticks at step 3)
2. Discover that circumference ÷ diameter is the same for every circle: π (ticks at step 5)
3. Show why π is between 3 and 4, and know that 3.14 and 22/7 are only close to it (ticks at step 7)
4. Use $C = \pi d = 2\pi r$ (ticks at step 8)

## Misconceptions this lesson fixes

- **π = 22/7 exactly (or exactly 3.14)** → 22/7 = 3.1428…, π = 3.1415…; both are close, neither is exact (step 7).
- **Radius and diameter are the same thing** → the diameter is two radii end to end (step 3).

## Metrics (HUD)

| key   | label         | meaning                                |
| ----- | ------------- | -------------------------------------- |
| d     | Diameter      | width of the circle through its centre |
| C     | Circumference | distance round the circle              |
| ratio | C ÷ d         | how many diameters fit round           |

## Storyboard

Stage is 800 × 500, origin top-left, y grows downward.

### Step 1 · One turn of a wheel · problem

**Title:** How far does one turn go?

**Scene:** A bicycle wheel (`circle` w, radius 70 px, centre (150, 330)) standing on a ground `line` at y = 400. A paint mark at the bottom of the tyre touches the ground. A `numberLine` along the ground from 0 to 250 cm (1 cm = 2 px), with 0 under the paint mark. The wheel's width is labelled "70 cm". The landing point after one turn is `?`.

**Body:**

A bicycle wheel is 70 cm across. Put a paint mark on the tyre where it touches the ground. Roll the wheel forward exactly one full turn, until the mark touches the ground again.

How far has the wheel travelled?

**Changes:** `+ wheel on the ground with a paint mark`

**Metrics:** d = 70 cm · C = ? · ratio = ?

### Step 2 · What a circle is · explore

**Title:** Every point the same distance from the centre

**Scene:** Clear. `point` O at (400, 250). A pencil on a string pinned at O, string 150 px. The pencil sweeps round, drawing `circle` c. A few `segment`s from O to points on the circle, each labelled 150 px.

**Body:**

Pin one end of a string, tie a pencil to the other end, and swing it round. You draw a <b>circle</b>: every point on it is the <b>same distance</b> from the pin.

The pin is the <b>centre</b>. The distance from the centre to the circle is the <b>radius</b>, $r$. Every radius of a circle is the same length.

**Changes:** `− wheel` · `+ circle drawn with a string`

**Metrics:** d = ? · C = ? · ratio = ?

### Step 3 · Across and around · explore

**Title:** Diameter, chord and circumference

**Scene:** On circle c: a `segment` straight through O from edge to edge (diameter), made of two radii coloured differently. A `segment` between two points not through O (chord). The circle's outline glows (circumference). Labels on each.

**Body:**

A straight line from one side of the circle to the other <b>through the centre</b> is a <b>diameter</b>, $d$. It is two radii end to end, so $d = 2r$.

Any straight line joining two points on the circle is a <b>chord</b>; the diameter is the longest chord. The distance all the way <b>round</b> the circle is its <b>circumference</b>, $C$. It is the circle's perimeter.

**Callout (tip):** Radius is half the diameter. If a problem gives you one, double or halve it to get the other.

**Changes:** `+ diameter, chord and glowing circumference`

**Metrics:** d = 300 px · C = ? · ratio = ?

### Step 4 · A rough guess · predict

**Title:** How many diameters fit round?

**Scene:** The wheel from step 1 returns. Three copies of its diameter (70 cm `segment`s) lie end to end on the ground ahead of it.

**Body:**

Imagine laying diameters of the wheel along the ground. If the wheel rolls one full turn, how many diameters will it cover?

**Changes:** `− circle c` · `+ wheel with three diameters laid on the ground`

**Metrics:** d = 70 cm · C = ? · ratio = ?

**Interaction:** `predict`: "One full turn covers about how many diameters?" Choices: about 2; a little more than 3; about 4. Correct: a little more than 3. Hint for 2: "Going round is longer than going across and back." Hint for 4: "Watch the roll: the mark lands before the end of the fourth diameter." After answering, the wheel rolls one turn; the paint mark lands a little past the third diameter, at about 220 cm.

### Step 5 · Every circle the same · explore

**Title:** Measuring many circles

**Scene:** A `table` filling row by row as a jar lid, a mug and a plate are each wrapped with string and the string is measured. Rows: jar lid d = 7 cm, C ≈ 22.0 cm; mug d = 10 cm, C ≈ 31.4 cm; plate d = 20 cm, C ≈ 62.8 cm. Last column C ÷ d: 3.14, 3.14, 3.14.

**Body:**

Wrap a string round a jar lid, a mug and a plate. Measure each string and each diameter. Divide the circumference by the diameter.

Every time you get about <b>3.14</b>. This number is the same for every circle, tiny or huge. It has a name: <b>π</b>, the Greek letter "pi". So $C \div d = \pi$.

**Callout (insight):** Why always the same? Make a circle twice as wide and every part of it, including the way round, becomes twice as long. The ratio can't change.

**Changes:** `− wheel` · `+ table of measured circles`

**Metrics:** d = 7, 10, 20 cm · C = 22.0, 31.4, 62.8 cm · ratio = 3.14

### Step 6 · Trapped between shapes · prove

**Title:** Why π is between 3 and 4

**Scene:** `circle` c (centre (400, 250), r = 150). Inside it, a regular hexagon `polygon` with its corners on the circle: a compass set to the radius steps round the circle and fits exactly six times. Six `segment`s from O to the corners show six triangles with all sides equal to r. Outside it, a square `polygon` touching the circle on all four sides, side 300 px = d. `panel`: "hexagon round = 6r = 3d (shorter than C)", "square round = 4d (longer than C)", "so 3d < C < 4d, and 3 < π < 4".

**Body:**

Set a compass to the radius and step it round the circle. It fits <b>exactly six times</b>, making a hexagon inside. Each side is $r$, so the hexagon's perimeter is $6r = 3d$. Straight paths are shortest, so the circle is longer: $C > 3d$.

A square drawn tightly around the circle has sides equal to $d$, so its perimeter is $4d$. The circle fits inside it, so $C < 4d$. That traps π: <b>between 3 and 4</b>.

**Changes:** `− table` · `+ hexagon inside and square outside the circle`

**Metrics:** d = 300 px · C = between 900 and 1200 px · ratio = between 3 and 4

### Step 7 · The digits never end · insight

**Title:** π is not 3.14 and not 22/7

**Scene:** The hexagon becomes a 12-gon, 24-gon, 48-gon, 96-gon inside the circle, hugging it closer each time, with a matching polygon outside. A `numberLine` zoomed between 3.13 and 3.15 shows: 3.14 (dot), π = 3.14159… (dot), 22/7 = 3.142857… (dot), and the 96-gon bounds 3.1408 and 3.1429 as an `interval`.

**Body:**

Use polygons with more sides and the trap gets tighter. Over 2000 years ago Archimedes used 96 sides to show that π is between 3.1408 and 3.1429.

π = 3.14159265… Its digits go on forever and never fall into a repeating pattern. So no fraction is exactly π. <b>3.14 and 22/7 are handy approximations</b>: 3.14 is a little too small, and 22/7 = 3.142857… is a little too big.

**Callout (warn):** π is not exactly 22/7. Use 22/7 or 3.14 when a question asks you to, and give the answer as approximate.

**Changes:** `~ polygons get more sides` · `+ zoomed number line with 3.14, π and 22/7`

**Metrics:** d = 1 · C = π · ratio = 3.14159…

### Step 8 · The wheel, solved · technique

**Title:** $C = \pi d = 2 \pi r$

**Scene:** The wheel returns and rolls one turn; the distance fills in. `panel`: "C = π × d", "C ≈ 3.14 × 70 = 219.8 cm", "(using 22/7: 22/7 × 70 = 220 cm)", "C = 2 × π × r (since d = 2r)".

**Body:**

Since $C \div d = \pi$, the circumference is <b>$C = \pi \times d$</b>. And since $d = 2r$, it is also <b>$C = 2 \pi r$</b>.

For the wheel: $C \approx 3.14 \times 70 = 219.8$ cm. Using 22/7 gives 220 cm. The true answer is about 219.9 cm, so one turn moves the bicycle about <b>2.2 m</b>.

**Changes:** `− polygons` · `+ wheel solved`

**Metrics:** d = 70 cm · C ≈ 219.9 cm · ratio = π

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** One circle with centre, radius, diameter, chord and circumference labelled; the formula card $C = \pi d = 2\pi r$.

**Body:**

- A circle is every point the same distance (the radius $r$) from the centre.
- Diameter $d = 2r$; a chord joins two points on the circle; the circumference is the distance round.
- For every circle, $C \div d = \pi \approx 3.14159…$
- π is between 3 and 4 (hexagon inside, square outside). 3.14 and 22/7 are only approximations.
- $C = \pi d = 2\pi r$.

**Callout (next):** Next: how much space is inside a circle? Cut it like a pizza and rearrange the slices.

**Changes:** `+ labelled summary circle`

**Metrics:** d = 70 cm · C ≈ 219.9 cm · ratio = π

## Recap

- Radius $r$: centre to edge. Diameter $d = 2r$. Chord: any line joining two points on the circle.
- Circumference ÷ diameter = π for every circle.
- $3 < \pi < 4$; π = 3.14159…, never ending, never repeating.
- 3.14 and 22/7 are approximations, not exact.
- $C = \pi d = 2\pi r$.

## Practice

1. A circle has radius 6 cm. What is its diameter? — **Answer:** 12 cm — _Why:_ $d = 2r = 2 \times 6$.
2. Find the circumference of a circle with diameter 10 cm. Use π ≈ 3.14. — **Answer:** about 31.4 cm — _Why:_ $3.14 \times 10 = 31.4$.
3. Find the circumference of a circle with radius 7 cm. Use π ≈ 22/7. — **Answer:** about 44 cm — _Why:_ $2 \times \frac{22}{7} \times 7 = 44$.
4. A circular track is 62.8 m round. About how wide is it, across the middle? Use π ≈ 3.14. — **Answer:** about 20 m — _Why:_ $d = C \div \pi = 62.8 \div 3.14 = 20$.
5. A wheel 70 cm across rolls 1.1 km. About how many turns does it make? — **Answer:** about 500 — _Why:_ one turn ≈ 220 cm, and $1.1 \text{ km} = 110\,000$ cm; $110\,000 \div 220 = 500$.

## Visuals needed

- `circle`: draw-on animation from a pinned string; radius, diameter, chord labels; rolling wheel with a paint mark that unrolls its circumference along a `numberLine`.
- `polygon`: regular n-gons inscribed in and circumscribed about a circle (n = 4, 6, 12, 24, 48, 96).
- `segment`: radii, diameters, string lengths.
- `table`: measured circles with C ÷ d column.
- `numberLine`: zoomed range 3.13–3.15 with dots and an `interval`.
- `panel`.

## Next up

`area-of-a-circle`: Cut a circle into sectors and rearrange them into a rectangle using the circumference you found.
