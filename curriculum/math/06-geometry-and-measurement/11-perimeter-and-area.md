---
id: perimeter-and-area
module: 06-geometry-and-measurement
title: 'Perimeter and area: cut and rearrange'
summary: Same fence, different gardens. Measure around and inside shapes, then cut and slide them to find every area rule.
level: intermediate
minutes: 10
requires: [units-of-measurement, visual-multiplication, points-lines-and-angles]
curricula: [CBSE 6, CBSE 7, ICSE 7, IGCSE, IB MYP 2, Common Core 3.MD.C-D, Common Core 6.G.A.1]
---

# Perimeter and area: cut and rearrange

## Why this matters

You have 12 m of fence for a vegetable patch. Every rectangle you can make uses all 12 m, but some hold far more vegetables than others. To see why, you need two different measurements: the distance around a shape, and the space inside it.

## Goals

1. Find perimeter by walking round the edge (ticks at step 2)
2. Find area by counting squares, and explain area = length × width (ticks at step 4)
3. Derive the areas of a parallelogram, a triangle and a trapezium (ticks at step 8)
4. Use square units correctly, including 1 m² = 10 000 cm² (ticks at step 9)

## Misconceptions this lesson fixes

- **Same perimeter means same area** → three rectangles with a 12 m fence hold 5, 8 and 9 m² (step 5).
- **Area is in cm, like length** → area counts squares, so its unit is cm² (step 3).
- **1 m² = 100 cm²** → a 1 m square is 100 cm along each side, so it holds 100 × 100 = 10 000 cm² (step 9).
- **Use the slanted side as the height** → height is measured straight up, at a right angle to the base (step 6).

## Metrics (HUD)

| key | label     | meaning                       |
| --- | --------- | ----------------------------- |
| P   | Perimeter | distance round the edge       |
| A   | Area      | number of unit squares inside |

## Storyboard

Stage is 800 × 500, origin top-left, y grows downward. On a `grid`, 1 unit = 40 px.

### Step 1 · Twelve metres of fence · problem

**Title:** Which garden holds the most?

**Scene:** A coil of fence labelled "12 m". Three empty rectangle outlines on a `grid` (1 cell = 1 m): 5 × 1, 4 × 2 and 3 × 3. Each labelled "fence: 12 m · space: ?".

**Body:**

You have exactly 12 m of fence. You want a rectangular vegetable patch, with sides in whole metres.

Here are three ways to use all 12 m. Do they all give the same amount of ground to grow on?

**Changes:** `+ fence coil` · `+ three rectangle outlines`

**Metrics:** P = 12 m · A = ?

### Step 2 · Around the edge · explore

**Title:** Perimeter: walk round it

**Scene:** One rectangle on the grid, 4 units by 3 units, from (240, 140) to (400, 260). A walker `counter` travels round its edge; each side lights up as it is walked and its length is added: 4 + 3 + 4 + 3. `panel`: "P = 4 + 3 + 4 + 3 = 14 units".

**Body:**

The <b>perimeter</b> of a shape is the total distance <b>around its edge</b>. Walk round it and add up every side.

This rectangle is 4 long and 3 wide. Its perimeter is 4 + 3 + 4 + 3 = <b>14 units</b>. Perimeter is a length, so it uses length units, like m or cm.

**Changes:** `− the three gardens` · `+ 4 by 3 rectangle with a walker`

**Metrics:** P = 14 · A = ?

### Step 3 · Inside the edge · explore

**Title:** Area: count the squares

**Scene:** The same rectangle fills with unit squares one by one (12 squares), each numbered. One square is lifted out and labelled "1 cm by 1 cm = 1 cm²".

**Body:**

The <b>area</b> of a shape is how much <b>flat space is inside</b> it. To measure it, count how many unit squares cover it, with no gaps and no overlaps.

This rectangle holds <b>12 squares</b>. If each square is 1 cm by 1 cm, that is a <b>square centimetre</b>, written 1 cm². So the area is 12 cm².

**Callout (warn):** Perimeter is in cm (a length). Area is in cm² (a count of squares). "12 cm" and "12 cm²" mean different things.

**Changes:** `~ rectangle filled with 12 unit squares`

**Metrics:** P = 14 cm · A = 12 cm²

### Step 4 · Rows of squares · derive

**Title:** Why area = length × width

**Scene:** The 12 squares regroup into 3 rows; each row of 4 is outlined as a `group`. `panel`: "3 rows of 4 = 3 × 4 = 12", "Area of rectangle = length × width". Then a 3 × 3 square appears beside it: "side × side = 9".

**Body:**

You don't need to count one by one. The squares sit in <b>rows</b>: 3 rows, each with 4 squares. That is 3 groups of 4, which is $3 \times 4 = 12$.

So for any rectangle, <b>area = length × width</b>. A square has equal sides, so its area is side × side.

**Changes:** `+ row outlines` · `+ 3 by 3 square`

**Metrics:** P = 14 cm · A = 12 cm²

**Interaction:** `drag`: drag the rectangle's bottom-right corner along the grid (length 1–8, width 1–6). The rows, P and A update live.

### Step 5 · Same fence? · predict

**Title:** Same perimeter, same area?

**Scene:** The three gardens from step 1 return: 5 × 1, 4 × 2, 3 × 3 (1 unit = 1 m). Each perimeter is shown: 12 m. Areas hidden.

**Body:**

All three gardens use exactly 12 m of fence. Do they all hold the same area?

**Callout (warn):** Same perimeter does not mean same area. The squarer the rectangle, the more it holds.

**Changes:** `− the 4 by 3 rectangle` · `+ three gardens with perimeter 12 m`

**Metrics:** P = 12 m · A = ?

**Interaction:** `predict`: "Which garden has the most space?" Choices: all the same; 5 × 1; 3 × 3. Correct: 3 × 3. Hint for "all the same": "Count the squares inside each one." Hint for 5 × 1: "It is long, but how many squares fit inside?" After answering, the gardens fill with squares: 5, 8 and 9 m².

### Step 6 · Slanted rectangle · derive

**Title:** Area of a parallelogram

**Scene:** Clear grid. A parallelogram `polygon`: bottom (160, 380)–(400, 380), top (240, 220)–(480, 220). Base 6 units, height 4 units, drawn as a dashed vertical `segment` from (240, 220) to (240, 380) with a right-angle marker. The slanted side is labelled "slanted side, not the height". The triangle (160, 380), (240, 380), (240, 220) is cut off and slides 240 px right to (400, 380), (480, 380), (480, 220). A 6 × 4 rectangle remains. `panel`: "area = base × height = 6 × 4 = 24".

**Body:**

A <b>parallelogram</b> is a four-sided shape whose opposite sides are <b>parallel</b>: they point the same way and stay the same distance apart, like railway tracks. It looks like a rectangle pushed over. Its <b>height</b> is the distance straight up from the base to the top, at a right angle to the base.

Cut the triangle off one end and slide it to the other. It fits exactly, and you have a <b>rectangle</b> with the same base and height. Nothing was added or lost, so area of a parallelogram = <b>base × height</b> = 6 × 4 = 24.

**Callout (warn):** Use the straight-up height, not the slanted side. The slanted side is longer than the height, and gives too big an answer.

**Changes:** `− gardens` · `+ parallelogram cut and rearranged into a rectangle`

**Metrics:** P = — · A = 24

### Step 7 · Half of a parallelogram · derive

**Title:** Area of a triangle

**Scene:** A triangle `polygon` with base 6 units and height 4 units (vertices (160, 380), (400, 380), (240, 220)). A copy of it turns upside down (rotated 180°) and slides to fit against the slanted side, making a parallelogram with base 6 and height 4. `panel`: "two triangles = parallelogram = 6 × 4 = 24", "one triangle = ½ × 6 × 4 = 12".

**Body:**

Take a triangle and make an exact copy. Turn the copy upside down and fit it against the triangle. Together they make a <b>parallelogram</b> with the same base and the same height.

The parallelogram is base × height. The triangle is exactly half of it. So area of a triangle = <b>½ × base × height</b> = ½ × 6 × 4 = 12.

**Changes:** `− parallelogram` · `+ triangle and its turned copy`

**Metrics:** P = — · A = 12

### Step 8 · Two copies again · derive

**Title:** Area of a trapezium

**Scene:** A trapezium (trapezoid) `polygon` with parallel sides a = 3 (top) and b = 7 (bottom), height 4. A copy turns upside down and fits alongside, making a parallelogram whose base is 3 + 7 = 10 and height is 4. `panel`: "two trapeziums = (a + b) × h = 10 × 4 = 40", "one trapezium = ½ × (a + b) × h = 20".

**Body:**

A <b>trapezium</b> (trapezoid in the USA) has a pair of parallel sides, of different lengths here: a = 3 and b = 7.

Copy it, turn the copy upside down, and fit them together. They make a parallelogram with base $a + b = 10$ and the same height 4. So area of a trapezium = <b>½ × (a + b) × height</b> = ½ × 10 × 4 = 20.

**Changes:** `− triangle` · `+ trapezium and its turned copy`

**Metrics:** P = — · A = 20

### Step 9 · Converting area units · insight

**Title:** 1 m² is not 100 cm²

**Scene:** A square 1 m by 1 m, drawn 300 × 300 px. Along its top, a `ruler` shows 100 cm. A `grid` fills it: 100 columns and 100 rows of tiny 1 cm² cells (zoom to show one row of 100, then 100 rows). `panel`: "1 m² = 100 cm × 100 cm = 10 000 cm²".

**Body:**

A square metre (1 m²) is a square 1 m long and 1 m wide. Each side is 100 cm.

So it holds 100 rows of 100 small square centimetres: 100 × 100 = <b>10 000 cm²</b>. Area units grow much faster than length units, because you multiply in two directions.

**Callout (warn):** 1 m = 100 cm, but 1 m² = 10 000 cm², not 100 cm².

**Changes:** `− trapezium` · `+ 1 m square filled with centimetre squares`

**Metrics:** P = 4 m · A = 1 m² = 10 000 cm²

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** Small cards: rectangle (l × w), parallelogram (b × h), triangle (½ b h), trapezium (½ (a + b) h), and the 1 m² square. The 3 × 3 garden marked "best: 9 m²".

**Body:**

- Perimeter = distance round the edge (cm, m). Area = squares inside (cm², m²).
- Same perimeter can give different areas.
- Rectangle: length × width. Parallelogram: base × height (cut and slide).
- Triangle: ½ × base × height (half a parallelogram).
- Trapezium: ½ × (a + b) × height (two copies make a parallelogram).
- Height is straight up from the base, at a right angle. 1 m² = 10 000 cm².

**Callout (next):** Next: the perimeter of a circle, and the special number π that appears in every circle.

**Changes:** `+ summary cards`

**Metrics:** P = 12 m · A = 9 m²

## Recap

- Perimeter: add every side. Area: count unit squares.
- Rectangle $A = l \times w$; parallelogram $A = b \times h$.
- Triangle $A = \frac{1}{2} b h$; trapezium $A = \frac{1}{2}(a + b) h$.
- Height is perpendicular (at a right angle) to the base.
- 1 m² = 10 000 cm²; same perimeter can give different areas.

## Practice

1. A square has sides of 5 cm. Find its perimeter and its area. — **Answer:** 20 cm and 25 cm² — _Why:_ $5 + 5 + 5 + 5 = 20$; $5 \times 5 = 25$.
2. A room is 8 m long and 3 m wide. Find its area. — **Answer:** 24 m² — _Why:_ $8 \times 3 = 24$.
3. A triangle has base 10 cm and height 7 cm. Find its area. — **Answer:** 35 cm² — _Why:_ $\frac{1}{2} \times 10 \times 7 = 35$.
4. A trapezium has parallel sides 5 cm and 9 cm and height 6 cm. Find its area. — **Answer:** 42 cm² — _Why:_ $\frac{1}{2} \times (5 + 9) \times 6 = 7 \times 6 = 42$.
5. A floor 4 m by 3 m is covered with square tiles 50 cm by 50 cm. How many tiles are needed? — **Answer:** 48 — _Why:_ 8 tiles fit along 4 m and 6 along 3 m, so $8 \times 6 = 48$ (or $120\,000 \text{ cm}^2 \div 2500 \text{ cm}^2 = 48$).

## Visuals needed

- `grid`: unit squares that fill a shape one by one with numbering; rows outlined as `group`s; zoomable 100 × 100 grid inside 1 m².
- `polygon`: rectangle with resize sliders; parallelogram with a cut-off triangle that slides; triangle and trapezium with a rotated (180°) copy that docks to form a parallelogram.
- `segment`: dashed height with right-angle marker; side labels.
- `counter`: walker going round the edge.
- `ruler`: 100 cm scale along the 1 m square (see lesson 10).
- `panel`.

## Next up

`circles-and-pi`: The perimeter of a circle can't be added side by side; it leads to the number π.
