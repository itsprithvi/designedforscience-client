---
id: volume
module: 06-geometry-and-measurement
title: "Volume: stacking layers; cones and spheres"
summary: A tin, a cone and a ball of the same width hold amounts in the ratio 3 : 1 : 2. Pour water to see why.
level: intermediate
minutes: 10
requires: [surface-area]
curricula: [CBSE 8, CBSE 9, CBSE 10, ICSE 9, ICSE 10, IGCSE, IB MYP 4, Common Core 5.MD.C, Common Core 7.G.B.6, Common Core 8.G.C.9]
---

# Volume: stacking layers; cones and spheres

## Why this matters

How much juice fits in a can? How much water does a tank hold? Those questions are about the space inside a solid, not its skin. Over 2000 years ago, Archimedes found a beautiful link between a tin, a cone and a ball that fit together. You will see it by pouring water.

## Goals

1. Find volume by stacking layers: base area × height (ticks at step 4)
2. See that a cone holds ⅓ of its cylinder, and why (ticks at step 6)
3. See that a sphere holds ⅔ of the tin that fits it: $\frac{4}{3}\pi r^3$ (ticks at step 7)
4. Use the right units: cm² for area, cm³ for volume, and 1 L = 1000 cm³ (ticks at step 9)

## Misconceptions this lesson fixes

- **A cone holds half as much as the matching cylinder** → pouring shows it takes exactly three cones (step 5).
- **Volume and surface area are the same kind of thing** → one counts cubes inside (cm³), the other counts squares on the outside (cm²) (step 8).
- **1 m³ = 100 cm³** → a 1 m cube is 100 cm each way: 100 × 100 × 100 = 1 000 000 cm³ (step 8).

## Metrics (HUD)

| key | label | meaning            |
| --- | ----- | ------------------ |
| cyl | Tin   | volume of the tin  |
| con | Cone  | volume of the cone |
| sph | Ball  | volume of the ball |

## Storyboard

Stage is 800 × 500, origin top-left, y grows downward. Solids are isometric.

### Step 1 · Tin, cone, ball · problem

**Title:** Which holds the most?

**Scene:** Three containers side by side. `isoSphere` ball with radius 6 cm. `isoCylinder` tin with radius 6 cm and height 12 cm, so the ball fits snugly inside it. `isoCone` with radius 6 cm and height 12 cm. Each labelled with its size and "volume: ?".

**Body:**

A ball has radius 6 cm. A tin fits the ball exactly: radius 6 cm, height 12 cm. A cone has the same base and the same height as the tin.

Fill each with water. Which holds the most, and how do the three amounts compare?

**Changes:** `+ ball, tin and cone of matching sizes`

**Metrics:** cyl = ? · con = ? · sph = ?

### Step 2 · Counting cubes · explore

**Title:** Volume: how many unit cubes fit?

**Scene:** `isoPrism` cuboid 4 cm long, 3 cm wide, 2 cm tall, drawn as an empty box. Unit `isoCube`s (1 cm each) fill the bottom layer: 4 × 3 = 12 cubes. A second layer stacks on top: 24 cubes. `panel`: "one layer = 4 × 3 = 12 cubes", "2 layers = 12 × 2 = 24 cubes = 24 cm³".

**Body:**

<b>Volume</b> is the amount of space inside a solid. To measure it, count how many 1 cm cubes fill it. Each one is a <b>cubic centimetre</b>, written 1 cm³.

The bottom layer of this box holds 4 × 3 = 12 cubes. There are 2 layers, so <b>24 cubes</b>. The volume is 24 cm³.

**Changes:** `− the three containers` · `+ cuboid filled layer by layer`

**Metrics:** cyl = ? · con = ? · sph = ?

**Interaction:** `slider`: number of layers from 0 to 2. The cube count updates.

### Step 3 · Any prism · derive

**Title:** Volume = base area × height

**Scene:** The cuboid's bottom layer glows: its 12 cubes sit on a base of area 12 cm². Then the triangular prism from the last lesson (ends: right triangles 3, 4, 5 cm; length 10 cm) stands on one triangle end. Thin 1 cm slices stack up from the base, each with area 6 cm², to 10 slices. `panel`: "cuboid: 12 × 2 = 24 cm³", "triangular prism: base area = ½ × 3 × 4 = 6 cm²", "volume = 6 × 10 = 60 cm³".

**Body:**

Each 1 cm layer holds as many cubes as the <b>base area</b>. The height says how many layers there are. So <b>volume = base area × height</b>. For a cuboid that is length × width × height.

This works for <b>any prism</b>, because it has the same cross-section all the way up. The triangular prism has base area 6 cm² and 10 layers: 60 cm³.

**Changes:** `+ triangular prism built from stacked slices`

**Metrics:** cyl = ? · con = ? · sph = ?

### Step 4 · Stacking circles · derive

**Title:** Volume of a cylinder: $\pi r^2 h$

**Scene:** The tin (r = 6 cm, h = 12 cm). Its circular base appears as a thin disc 1 cm thick, area $\pi \times 6^2 = 36\pi$ cm². Discs stack up, one per centimetre, to 12 discs. `panel`: "base area = π × 6 × 6 = 36π cm²", "volume = 36π × 12 = 432π ≈ 1357.2 cm³".

**Body:**

A cylinder is a stack of circles, like a pile of coins. Its base is a circle, with area $\pi r^2$. So its volume is base area × height: <b>$V = \pi r^2 h$</b>.

For the tin: $36\pi \times 12 = 432\pi \approx$ <b>1357.2 cm³</b>.

**Changes:** `− cuboid and prism` · `+ tin built from stacked discs`

**Metrics:** cyl = 1357.2 cm³ · con = ? · sph = ?

### Step 5 · Pour the cone · predict

**Title:** How many cones fill the tin?

**Scene:** The empty tin (`isoCylinder` with `fill` = 0) and the cone full of water. When revealed, the cone pours into the tin: fill goes to ⅓. Again: ⅔. Again: full. A counter shows 1, 2, 3. `panel`: "cone = ⅓ × tin = ⅓ × 432π = 144π ≈ 452.4 cm³".

**Body:**

The cone has the same base and height as the tin. Fill the cone with water and pour it into the tin. How many cones does it take to fill the tin?

It takes exactly <b>3</b>. So a cone holds one third of its cylinder: <b>$V = \frac{1}{3}\pi r^2 h$</b> = 144π ≈ <b>452.4 cm³</b>.

**Callout (warn):** Not a half: a third. The cone narrows to a point, so most of its space is near the bottom, and there is less of it than it looks.

**Changes:** `+ cone pouring into the tin three times`

**Metrics:** cyl = 1357.2 cm³ · con = 452.4 cm³ · sph = ?

**Interaction:** `predict`: "How many full cones fill the tin?" Choices: 2; 3; 4. Correct: 3. Hint for 2: "Watch the first pour. Does the water reach halfway?" Hint for 4: "Count the pours until the tin is exactly full." After answering, the three pours play.

### Step 6 · Why a third? · derive

**Title:** Three pyramids make a cube

**Scene:** An `isoCube` with side 6 cm. One corner (top, back, left) is marked. The cube splits into three pyramids (`isoPrism` in pyramid mode), each in its own colour. Each pyramid has its point at the marked corner, and one of the three faces that do not touch that corner as its base. The three pyramids slide apart, turn, and are laid next to each other: they are identical. `panel`: "cube = 6 × 6 × 6 = 216 cm³", "3 equal pyramids, each with base 6 × 6 and height 6", "one pyramid = 216 ÷ 3 = 72 cm³ = ⅓ × base area × height".

**Body:**

Pouring shows a third. Here is a reason. A cube can be cut into <b>three identical pyramids</b>, all with their point at the same corner. Each has a square face of the cube as its base, and the cube's side as its height.

So each pyramid is <b>⅓ of the cube</b>: ⅓ × base area × height. A cone is like a pyramid with a round base, and the same ⅓ holds for it.

**Callout (insight):** A pyramid and a cone with the same base area and height hold the same amount. Both are ⅓ × base area × height.

**Changes:** `− tin and cone` · `+ cube splitting into three equal pyramids`

**Metrics:** cyl = 1357.2 cm³ · con = 452.4 cm³ · sph = ?

### Step 7 · Ball in the tin · derive

**Title:** Archimedes' sphere: ⅔ of the tin

**Scene:** The tin and cone return. The ball is placed inside the empty tin; it touches the bottom, the top and the sides. Water from one full cone is poured into the gaps around the ball: the tin becomes exactly full. `panel`: "ball + 1 cone = tin", "ball = tin − cone = 432π − 144π = 288π ≈ 904.8 cm³", "in general: $2\pi r^3 - \frac{2}{3}\pi r^3 = \frac{4}{3}\pi r^3$".

**Body:**

Put the ball in the tin. The gaps around it hold exactly <b>one cone</b> of water. So the ball fills the rest: tin minus cone, $1 - \frac{1}{3} = \frac{2}{3}$ of the tin. Archimedes discovered this.

The tin is $2r$ tall, so it holds $\pi r^2 \times 2r = 2\pi r^3$. Two thirds of that is <b>$V = \frac{4}{3}\pi r^3$</b>. For our ball: 288π ≈ <b>904.8 cm³</b>. Tin : cone : ball = 3 : 1 : 2.

**Changes:** `− cube and pyramids` · `+ ball in the tin` · `+ one cone of water filling the gaps`

**Metrics:** cyl = 1357.2 cm³ · con = 452.4 cm³ · sph = 904.8 cm³

### Step 8 · Squares or cubes? · insight

**Title:** cm² for the skin, cm³ for the inside

**Scene:** The 4 × 3 × 2 cuboid twice. Left: unfolded into its net, covered in 1 cm squares, labelled "surface area 52 cm²". Right: filled with 1 cm cubes, labelled "volume 24 cm³". Below, a 1 m cube with one edge marked "100 cm"; it fills with a layer of 100 × 100 small cubes, then 100 layers. `panel`: "1 m³ = 100 × 100 × 100 = 1 000 000 cm³".

**Body:**

The same box has surface area 52 cm² and volume 24 cm³. These measure <b>different things</b>. Surface area counts squares on the outside, in cm² or m². Volume counts cubes inside, in cm³ or m³.

A cube 1 m on each side is 100 cm long, wide and tall. It holds 100 × 100 × 100 = <b>1 000 000 cm³</b>, not 100.

**Callout (warn):** 1 m = 100 cm, 1 m² = 10 000 cm², and 1 m³ = 1 000 000 cm³. Volume units multiply in three directions.

**Changes:** `− ball, tin and cone` · `+ cuboid as net and as cubes` · `+ 1 m cube`

**Metrics:** cyl = 1357.2 cm³ · con = 452.4 cm³ · sph = 904.8 cm³

### Step 9 · Litres · technique

**Title:** How many litres?

**Scene:** A hollow cube 10 cm on each side (`isoCube`), filled from a 1 L water bottle: exactly full. A single 1 cm cube of water beside it, labelled "1 cm³ = 1 mL". Then the three containers from step 1 with their volumes changed to litres. `panel`: "10 × 10 × 10 = 1000 cm³ = 1 L", "1 cm³ = 1 mL", "tin: 1357.2 cm³ ≈ 1.36 L", "cone: 452.4 cm³ ≈ 0.45 L", "ball: 904.8 cm³ ≈ 0.90 L".

**Body:**

A cube 10 cm on each side holds 10 × 10 × 10 = 1000 cm³. That is exactly <b>1 litre</b>. So 1 cm³ is one thousandth of a litre: <b>1 mL</b>.

To change cm³ to litres, divide by 1000. The tin holds 1357.2 cm³ ≈ <b>1.36 L</b>, the ball about 0.90 L and the cone about 0.45 L.

**Changes:** `− 1 m cube` · `+ 10 cm cube holding 1 litre` · `~ volumes shown in litres`

**Metrics:** cyl ≈ 1.36 L · con ≈ 0.45 L · sph ≈ 0.90 L

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** Tin, cone and ball in a row with water levels showing 3 : 1 : 2, and a card of formulas.

**Body:**

- Volume counts unit cubes inside a solid (cm³, m³).
- Prism or cylinder: volume = base area × height. Cylinder: $\pi r^2 h$.
- Cone or pyramid: ⅓ × base area × height. Cone: $\frac{1}{3}\pi r^2 h$.
- Sphere: ⅔ of the tin that fits it: $\frac{4}{3}\pi r^3$. Tin : cone : ball = 3 : 1 : 2.
- 1 L = 1000 cm³, 1 mL = 1 cm³, 1 m³ = 1 000 000 cm³.

**Callout (next):** Next, in coordinate geometry: put shapes on a grid of numbers and measure them with algebra.

**Changes:** `+ summary`

**Metrics:** cyl = 1357.2 cm³ · con = 452.4 cm³ · sph = 904.8 cm³

## Recap

- Volume = base area × height for prisms and cylinders.
- Cone and pyramid = ⅓ × base area × height; sphere = $\frac{4}{3}\pi r^3$.
- Tin : cone : ball = 3 : 1 : 2.
- Units: cm² for surface area, cm³ for volume; 1 L = 1000 cm³.

## Practice

1. A cuboid is 5 cm by 4 cm by 3 cm. Find its volume. — **Answer:** 60 cm³ — _Why:_ $5 \times 4 \times 3 = 60$.
2. A cylinder has radius 7 cm and height 10 cm. Find its volume in cm³ and in litres, using π ≈ 22/7. — **Answer:** about 1540 cm³, about 1.54 L — _Why:_ $\frac{22}{7} \times 7 \times 7 \times 10 = 1540$, and $1540 \div 1000 = 1.54$.
3. A cone has radius 3 cm and height 4 cm. Find its volume. — **Answer:** $12\pi \approx 37.7$ cm³ — _Why:_ $\frac{1}{3} \times \pi \times 9 \times 4 = 12\pi$.
4. Find the volume of a ball with radius 3 cm. — **Answer:** $36\pi \approx 113.1$ cm³ — _Why:_ $\frac{4}{3} \times \pi \times 3 \times 3 \times 3 = \frac{4}{3} \times 27\pi = 36\pi$.
5. A water tank is 2 m long, 1 m wide and 0.5 m deep. How many litres does it hold? — **Answer:** 1000 L — _Why:_ $2 \times 1 \times 0.5 = 1$ m³ $= 1\,000\,000$ cm³, and $1\,000\,000 \div 1000 = 1000$ L.

## Visuals needed

- `isoCube`: unit cubes stacking in layers inside an `isoPrism` cuboid; a 6 cm cube that splits into three identical square-based pyramids; a hollow 10 cm cube that fills with 1 L of water; a 1 m cube filling with 100 layers.
- `isoPrism`: triangular prism built from stacked slices; pyramid mode (as in lesson 16) for the three pyramids.
- `isoCylinder`: built from stacked thin discs; new prop `fill` (0–1) showing a water level; can contain an `isoSphere`.
- `isoCone`: new prop `fill` and a "pour into" animation targeting a cylinder.
- `isoSphere`: fits snugly inside a cylinder.
- `net`: cuboid net with 1 cm squares (from lesson 17).
- `panel`.

## Next up

`the-cartesian-plane`: Module 07 puts shapes on a numbered grid, so lengths, slopes and circles can be measured with algebra.
