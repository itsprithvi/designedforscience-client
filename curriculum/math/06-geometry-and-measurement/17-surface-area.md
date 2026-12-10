---
id: surface-area
module: 06-geometry-and-measurement
title: 'Surface area: unfold and add'
summary: How much card makes a party hat? Unfold it flat, and Pythagoras finds the one length you are missing.
level: intermediate
minutes: 10
requires: [3d-shapes-and-nets, area-of-a-circle, pythagoras-theorem]
curricula: [CBSE 8, CBSE 9, ICSE 9, IGCSE, IB MYP 4, Common Core 6.G.A.4, Common Core 7.G.B.6]
---

# Surface area: unfold and add

## Why this matters

A factory making tins needs to know how much metal each one takes. A shop making party hats needs to know how much card to buy. Both are asking for the area of the outside of a solid. Unfold the solid flat and the question becomes one you already know how to answer.

## Goals

1. Find surface area as the area of the net (ticks at step 2)
2. Find the surface area of prisms and cylinders (ticks at step 4)
3. Use Pythagoras to find a cone's slant height, then its curved area $\pi r l$ (ticks at step 7)
4. Know that a sphere's surface is $4\pi r^2$ (ticks at step 8)

## Misconceptions this lesson fixes

- **Use the cone's height to unroll it** → the unrolled fan has radius equal to the slant height, which is longer than the height (steps 5–6).
- **Surface area is measured in cm³** → it counts squares, so its unit is cm² (step 2).
- **Count only the faces you can see** → the net shows every face, including the bottom and the back (step 2).

## Metrics (HUD)

| key | label        | meaning                                 |
| --- | ------------ | --------------------------------------- |
| SA  | Surface area | total area of the outside of the solid  |
| l   | Slant height | tip of the cone to the edge of its base |
| hat | Card for hat | curved area of the party hat            |

## Storyboard

Stage is 800 × 500, origin top-left, y grows downward. Solids are isometric.

### Step 1 · Party hat · problem

**Title:** How much card for one hat?

**Scene:** An `isoCone` party hat, open at the bottom, with base radius 6 cm and height 8 cm. The height is drawn as a dashed `segment` from the tip straight down to the centre of the base. A flat sheet of card beside it labelled "card: ? cm²".

**Body:**

A party hat is a cone with no base. Its radius, from the centre of the bottom to the edge, is 6 cm, and it is 8 cm tall.

How much card do you need to make one? The hat is curved, so you can't count squares on it directly.

**Changes:** `+ party-hat cone` · `+ sheet of card`

**Metrics:** SA = ? · l = ? · hat = ?

### Step 2 · Unfold the box · explore

**Title:** Surface area is the area of the net

**Scene:** `isoPrism` cuboid 4 cm long, 3 cm wide, 2 cm tall, turning to show the hidden faces. It unfolds into its `net`: two 4 × 3 faces, two 4 × 2 faces and two 3 × 2 faces, each covered in a `grid` of 1 cm squares. Matching faces share a colour. `panel`: "2 × 12 + 2 × 8 + 2 × 6", "= 24 + 16 + 12 = 52 cm²".

**Body:**

The <b>surface area</b> of a solid is the total area of its outside. Unfold the solid into its net and add up the area of every face.

This box has two faces of 4 × 3 = 12, two of 4 × 2 = 8, and two of 3 × 2 = 6. That is <b>52 cm²</b>. Surface area counts squares, so it is in cm² or m².

**Callout (warn):** Count every face, including the bottom and the back. The net shows them all; a drawing hides half of them.

**Changes:** `− party hat` · `+ cuboid unfolding into its net`

**Metrics:** SA = 52 cm² · l = ? · hat = ?

**Interaction:** `slider`: fold amount from 1 (closed box) to 0 (flat net).

### Step 3 · Walls of a prism · derive

**Title:** Two ends plus one long rectangle

**Scene:** `isoPrism` triangular prism, 10 cm long. Each end is a right triangle with sides 3, 4 and 5 cm. It unfolds: the two triangle ends lift off, and the three side faces lie flat in a row, making one long rectangle 3 + 4 + 5 = 12 cm wide and 10 cm tall. `panel`: "two ends = 2 × (½ × 3 × 4) = 12 cm²", "sides = (3 + 4 + 5) × 10 = 120 cm²", "total = 132 cm²".

**Body:**

A prism has two equal ends. Its side faces are rectangles, all as long as the prism. Lay them flat side by side and they make <b>one long rectangle</b>. Its width is the distance round the end, the end's perimeter.

So surface area = 2 × end area + perimeter of end × length. Here: 2 × 6 + 12 × 10 = <b>132 cm²</b>.

**Changes:** `− cuboid` · `+ triangular prism unfolding`

**Metrics:** SA = 132 cm² · l = ? · hat = ?

### Step 4 · Unroll the can · derive

**Title:** Surface area of a cylinder

**Scene:** A can, `isoCylinder` with radius 3 cm and height 10 cm. The label peels off and unrolls into a rectangle 10 cm tall; its long side is highlighted against the circle's edge it came from: $2\pi \times 3 = 6\pi$ cm. The two circular ends pop off. `panel`: "curved part = 2πr × h = 6π × 10 = 60π", "two ends = 2 × πr² = 2 × 9π = 18π", "total = 78π ≈ 245.0 cm²".

**Body:**

A cylinder is like a prism with circle ends. Peel off the label: it is a <b>rectangle</b>. Its height is the can's height. Its length went once round the circle, so it is the circumference, $2\pi r$. The curved part is $2\pi r h$.

Add the two circle ends, $\pi r^2$ each. Total: <b>$2\pi r h + 2\pi r^2$</b>. For this can: 60π + 18π = 78π ≈ <b>245.0 cm²</b> of metal.

**Changes:** `− prism` · `+ can unrolling into a rectangle and two circles`

**Metrics:** SA = 245.0 cm² · l = ? · hat = ?

### Step 5 · Unroll the hat · predict

**Title:** What is the radius of the fan?

**Scene:** The party hat from step 1 returns. A cut runs from the tip down the side to the edge of the base. The hat starts to unroll into a flat fan shape, a `sector`. The sector's straight edges are labelled `?`. The dashed height (8 cm) and the base radius (6 cm) are still shown.

**Body:**

Cut the hat from the tip straight down its side, and lay it flat. You get a fan: a <b>sector</b> of a circle, with its point at the hat's tip.

How long are the fan's straight edges, its radius?

**Changes:** `~ hat cut and unrolling into a sector`

**Metrics:** SA = — · l = ? · hat = ?

**Interaction:** `predict`: "The radius of the fan is…" Choices: 8 cm, the height; 6 cm, the base radius; the length down the side from tip to edge. Correct: the length down the side. Hint for 8 cm: "The cut runs down the sloping side, not down the middle. Which is longer?" Hint for 6 cm: "The base radius is across the bottom. The cut starts at the tip." After answering, the cut edge is highlighted: it becomes the fan's radius.

### Step 6 · The slant height · derive

**Title:** Pythagoras finds the slant

**Scene:** The hat is sliced straight down through its tip, showing a right triangle: the height 8 cm (vertical), the base radius 6 cm (horizontal), and the sloping side `?`, with a right-angle marker at the centre of the base. `panel`: "$l^2 = 6^2 + 8^2 = 36 + 64 = 100$", "$l = \sqrt{100} = 10$ cm".

**Body:**

The distance from the tip down the side to the edge of the base is the <b>slant height</b>, $l$. It is the fan's radius.

The height, the base radius and the slant height make a <b>right triangle</b>, with the right angle at the centre of the base. The slant height is the hypotenuse. By Pythagoras, $l^2 = 6^2 + 8^2 = 100$, so <b>$l = 10$ cm</b>.

**Callout (warn):** The height (8 cm) goes straight down the middle. The slant height (10 cm) runs down the side. Unrolling uses the slant height.

**Changes:** `+ right triangle inside the cone`

**Metrics:** SA = — · l = 10 cm · hat = ?

### Step 7 · Area of the fan · derive

**Title:** Curved surface of a cone: $\pi r l$

**Scene:** The flat fan (`sector`) of radius 10 cm. A ghost full circle of radius 10 cm sits behind it, circumference $2\pi \times 10 = 20\pi$. The fan's curved edge is highlighted: it used to go round the hat's base, so it is $2\pi \times 6 = 12\pi$ long. `panel`: "fraction of the full circle = 12π ÷ 20π = 3/5", "fan area = 3/5 × π × 10² = 60π ≈ 188.5 cm²", "in general: (r ÷ l) × π l² = π r l".

**Body:**

The fan's curved edge wrapped round the base, so it is $2\pi r = 12\pi$ long. The whole circle of radius 10 would be $20\pi$ round. So the fan is $\frac{12\pi}{20\pi} = \frac{3}{5}$ of that circle, and its area is $\frac{3}{5} \times \pi \times 10^2 = 60\pi$.

The hat needs <b>about 188.5 cm²</b> of card. In general the fan is $\frac{r}{l}$ of the circle, so the curved area of a cone is $\frac{r}{l} \times \pi l^2 = $ <b>$\pi r l$</b>.

**Callout (tip):** A closed cone also has a circle base. Total surface = $\pi r l + \pi r^2$. For this cone: $60\pi + 36\pi = 96\pi \approx 301.6$ cm².

**Changes:** `+ ghost full circle behind the fan` · `~ hat = 188.5 cm²`

**Metrics:** SA = 188.5 cm² · l = 10 cm · hat = 188.5 cm²

### Step 8 · The ball's skin · insight

**Title:** Surface of a sphere: $4\pi r^2$

**Scene:** An orange (`isoSphere`, radius 6 cm) beside four flat circles of radius 6 cm drawn on paper. The peel comes off in small pieces and is pressed flat into the circles, filling all four. Then the ball is placed inside a tin that fits it (radius 6 cm, height 12 cm); thin horizontal bands are sliced at the same heights through both, and each ball band is shown to have the same area as the tin band beside it. `panel`: "sphere = 4 × πr²", "= tin's curved side = 2πr × 2r = 4πr²", "r = 6: 4π × 36 = 144π ≈ 452.4 cm²".

**Body:**

A sphere has no net, so you can't unfold it. But peel an orange and press the peel flat: it fills <b>four circles</b> as wide as the orange. A sphere's surface area is <b>$4\pi r^2$</b>.

Archimedes proved this exactly. The ball's surface equals the curved side of a tin that fits it, $2\pi r \times 2r = 4\pi r^2$. Near the top, a band of the ball is a small ring, but it is tilted, so it is wider along its slope. The two effects cancel exactly. For radius 6: 144π ≈ <b>452.4 cm²</b>.

**Changes:** `− hat and fan` · `+ orange peel filling four circles` · `+ ball in tin with matching bands`

**Metrics:** SA = 452.4 cm² · l = — · hat = 188.5 cm²

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Small cards: the cuboid net, the prism's long rectangle, the can's label, the hat's fan with its right triangle, and the orange peel in four circles.

**Body:**

- Surface area = total area of the outside = area of the net. Units: cm², m².
- Prism: 2 × end area + perimeter of end × length.
- Cylinder: $2\pi r h + 2\pi r^2$ (a rectangle and two circles).
- Cone: find the slant height with Pythagoras, $l^2 = r^2 + h^2$. Curved area $= \pi r l$; add $\pi r^2$ for the base.
- Sphere: $4\pi r^2$, four circles of the same radius.

**Callout (next):** Next: not the skin but the space inside. Volume, by stacking layers and pouring water.

**Changes:** `+ summary cards`

**Metrics:** SA = — · l = 10 cm · hat = 188.5 cm²

## Recap

- Surface area is the area of the net, in square units.
- Prism: two ends plus one long rectangle (perimeter × length).
- Cylinder: $2\pi rh + 2\pi r^2$.
- Cone: $l = \sqrt{r^2 + h^2}$; curved area $\pi r l$; total $\pi r l + \pi r^2$.
- Sphere: $4\pi r^2$.

## Practice

1. Find the surface area of a cube with sides of 5 cm. — **Answer:** 150 cm² — _Why:_ 6 faces of $5 \times 5 = 25$, and $6 \times 25 = 150$.
2. A cuboid is 5 cm by 4 cm by 3 cm. Find its surface area. — **Answer:** 94 cm² — _Why:_ $2 \times (5 \times 4) + 2 \times (5 \times 3) + 2 \times (4 \times 3) = 40 + 30 + 24 = 94$.
3. A closed cylinder has radius 7 cm and height 10 cm. Find its surface area, using π ≈ 22/7. — **Answer:** about 748 cm² — _Why:_ curved part $2 \times \frac{22}{7} \times 7 \times 10 = 440$; ends $2 \times \frac{22}{7} \times 7 \times 7 = 308$; $440 + 308 = 748$.
4. A cone has base radius 5 cm and height 12 cm. Find its curved surface area. — **Answer:** $65\pi \approx 204.2$ cm² — _Why:_ $l^2 = 25 + 144 = 169$, so $l = 13$; $\pi \times 5 \times 13 = 65\pi$.
5. A dome is half a sphere with radius 3 m. One tin of paint covers 5 m². How many tins are needed to paint the curved outside? — **Answer:** 12 tins — _Why:_ half of $4\pi r^2$ is $2\pi \times 9 = 18\pi \approx 56.5$ m²; $56.5 \div 5 \approx 11.3$, so 11 tins are not enough and you need 12.

## Visuals needed

- `isoPrism`: cuboid and triangular prism that unfold into nets (fold amount 0–1); faces coloured in matching pairs.
- `net`: cuboid net with a `grid` of 1 cm squares on each face; prism net with the side faces as one long rectangle.
- `isoCylinder`: label that peels and unrolls into a rectangle; ends that pop off as circles; can contain an `isoSphere`.
- `isoCone`: open party-hat style; cut along a slant line and unroll into a `sector`; vertical slice through the tip showing the right triangle (height, radius, slant height).
- `sector`: with a ghost full circle of the same radius behind it.
- `isoSphere`: orange-peel pieces that flatten into four circles; horizontal band slicing shared with a cylinder.
- `panel`.

## Next up

`volume`: From the outside skin to the space inside: stack layers to find the volume of prisms and cylinders, then pour water to compare a cone and a sphere.
