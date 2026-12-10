---
id: area-of-a-circle
module: 06-geometry-and-measurement
title: Unrolling a circle; sectors
summary: Slice a pizza into thin wedges, line them up, and the circle turns into a rectangle. Its area is πr².
level: intermediate
minutes: 9
requires: [circles-and-pi, exponents]
curricula: [CBSE 7, CBSE 10, ICSE 8, IGCSE, IB MYP 3, Common Core 7.G.B.4]
---

# Unrolling a circle; sectors

## Why this matters

One large 30 cm pizza, or two medium 20 cm pizzas, for the same price? Two sounds like more. To know for sure, you need the area of a circle, and a circle has no straight sides to multiply. So we will cut it up and turn it into a shape that does.

## Goals

1. Estimate a circle's area as a little more than 3 "radius squares" (ticks at step 2)
2. Derive $A = \pi r^2$ by rearranging sectors into a near-rectangle (ticks at step 5)
3. Avoid mixing up $r^2$, $2r$ and the diameter (ticks at step 6)
4. Find the area and arc length of a sector (ticks at step 8)

## Misconceptions this lesson fixes

- **$r^2$ means $2 \times r$** → $r^2$ is a square with side $r$: $r \times r$ (step 6).
- **Put the diameter into $\pi r^2$** → you must halve the diameter first; using it gives 4 times the area (step 6).
- **Two 20 cm pizzas beat one 30 cm pizza** → areas grow with $r \times r$, so the one big pizza wins (step 7).

## Metrics (HUD)

| key    | label  | meaning                        |
| ------ | ------ | ------------------------------ |
| slices | Slices | number of equal sectors        |
| w      | Width  | width of the rearranged shape  |
| h      | Height | height of the rearranged shape |
| A      | Area   | area of the circle             |

## Storyboard

Stage is 800 × 500, origin top-left, y grows downward.

### Step 1 · Pizza deal · problem

**Title:** One big pizza or two medium?

**Scene:** Left: one `circle` pizza labelled "30 cm across". Right: two `circle` pizzas, each labelled "20 cm across" (drawn to scale: 1 cm = 6 px, so radii 90 px and 60 px). Each has a price tag showing the same amount. `text`: "Which gives more pizza?" with `?` areas.

**Body:**

A shop sells one large pizza, 30 cm across, or two medium pizzas, 20 cm across each. Same price.

Two pizzas is 40 cm of "across" against 30 cm. But you eat the <b>area</b>, not the width. Which deal really gives more?

**Changes:** `+ one large and two medium pizzas`

**Metrics:** slices = ? · w = ? · h = ? · A = ?

### Step 2 · Squares of radius · predict

**Title:** How many radius squares fit in a circle?

**Scene:** `circle` c, centre (400, 250), r = 150 px. A small square with side r (150 × 150) is drawn on the top-right quarter, from the centre to the edge, labelled "$r \times r$". Ghost hints: a big square around the circle (side 2r) and a tilted square inside the circle with corners on it.

**Body:**

Draw a square whose side is the radius. Its area is $r \times r$, written <b>$r^2$</b> ("r squared"). Call it a radius square.

The big square around the circle holds exactly 4 radius squares. The tilted square inside holds 2. How many radius squares does the circle hold?

**Changes:** `− pizzas` · `+ circle with one radius square`

**Metrics:** slices = ? · w = ? · h = ? · A = between 2 and 4 radius squares

**Interaction:** `predict`: "The circle's area is about…" Choices: 2 radius squares; a little more than 3; 4 radius squares. Correct: a little more than 3. Hint for 2: "The tilted square sits inside the circle, with space left over around it." Hint for 4: "The big square has empty corners outside the circle." After answering, the outer and inner squares appear: the circle is between $2r^2$ and $4r^2$, and "a little more than 3" is highlighted.

### Step 3 · Cut into wedges · derive

**Title:** Slice it like a pizza

**Scene:** Circle c is cut into 8 equal `sector`s, alternately coloured (4 top-coloured, 4 bottom-coloured). Half the circumference is coloured blue on the top-coloured sectors, the other half red on the others. The sectors slide out and line up in a row, top-coloured ones pointing down and bottom-coloured ones pointing up, interlocking. The result is a wavy, slanted shape: blue bumps along the bottom, red bumps along the top.

**Body:**

Cut the circle into 8 equal slices. Each slice, between two radii, is called a <b>sector</b>.

Line them up, point down, point up, point down... They fit together into a bumpy shape. Half the circle's edge (blue) runs along the bottom. The other half (red) runs along the top.

**Changes:** `~ circle cut into 8 sectors and rearranged`

**Metrics:** slices = 8 · w = ? · h = ? · A = ?

### Step 4 · More, thinner slices · derive

**Title:** The bumps flatten out

**Scene:** A `slider` sets slices to 8, 16, 32, 64. Each time, the circle is re-cut and the sectors line up again. With more slices, the bumps get smaller, the slanted ends get straighter, and the shape gets closer to a rectangle. A ghost rectangle outline is overlaid. Height labelled $r$ (the slice's side), width labelled "half the circumference".

**Body:**

Cut more, thinner slices. The bumps get smaller and the ends stand up straight. The shape gets <b>closer and closer to a rectangle</b>.

Its height is the length of a slice's side: the radius, $r$. Its width is the bottom edge, which is <b>half the circumference</b>.

**Changes:** `~ more sectors; shape becomes almost a rectangle`

**Metrics:** slices = live · w = ½ C · h = r · A = ?

**Interaction:** `slider`: slices 8 → 16 → 32 → 64. The rearranged shape and its fit to the ghost rectangle update.

### Step 5 · Read the rectangle · derive

**Title:** Area = π × r × r

**Scene:** The near-rectangle with labels: height $r$, width $\frac{1}{2} \times 2\pi r = \pi r$. `panel`: "width = half of $2\pi r$ = $\pi r$", "height = $r$", "area = $\pi r \times r = \pi r^2$".

**Body:**

The whole circumference is $2\pi r$, so half of it is <b>$\pi r$</b>. That is the width. The height is $r$.

A rectangle's area is width × height: $\pi r \times r$. So the area of a circle is <b>$A = \pi r^2$</b>. That is π radius squares: a little more than 3, as you predicted.

**Changes:** `+ width and height labels` · `+ formula`

**Metrics:** slices = 64 · w = πr · h = r · A = πr²

### Step 6 · Common slips · insight

**Title:** $r^2$ is not $2r$

**Scene:** A circle with r = 3 cm. Two cards side by side: "✓ $r^2 = 3 \times 3 = 9$, $A = \pi \times 9 \approx 28.3$ cm²" and "✗ $2r = 6$, $\pi \times 6 \approx 18.8$". Then a third card: "✗ using the diameter 6: $\pi \times 36 \approx 113.1$, which is 4 times too big". A 3 × 3 `grid` of squares shows what $r^2$ means.

**Body:**

$r^2$ means $r \times r$: the area of a square with side $r$. For $r = 3$, that is 9, not 6. The area is $\pi \times 9 \approx$ <b>28.3 cm²</b>.

$\pi \times 2r$ is a different thing: it is the <b>circumference</b>, a length. And if you put in the diameter instead of the radius, you get 4 times the right area.

**Callout (warn):** Check that you have the radius. If you are given the diameter, halve it first. Then square it: multiply it by itself.

**Changes:** `− the rectangle` · `+ worked cards for r = 3`

**Metrics:** slices = — · w = — · h = — · A = 28.3 cm²

### Step 7 · Settle the pizza deal · technique

**Title:** Big pizza wins

**Scene:** The pizzas from step 1. `panel`: "large: r = 15, A = π × 225 ≈ 706.9 cm²", "medium: r = 10, A = π × 100 ≈ 314.2 cm² each", "two medium ≈ 628.3 cm²", "difference ≈ 78.5 cm²". The two medium pizzas are cut and overlaid on the large one; a crescent of the large pizza is left uncovered.

**Body:**

Large: radius 15 cm, so $A = \pi \times 15 \times 15 \approx 706.9$ cm². Medium: radius 10 cm, so $A \approx 314.2$ cm² each, or 628.3 cm² for two.

The <b>one large pizza has about 78.5 cm² more</b>. Doubling the radius makes the area 4 times as big, because the radius is used twice.

**Changes:** `− r = 3 cards` · `+ pizzas with areas`

**Metrics:** slices = — · w = — · h = — · A = 706.9 vs 628.3 cm²

### Step 8 · Part of a circle · explore

**Title:** Sectors and arcs

**Scene:** A circle, r = 10 cm. A `sector` with angle 72° is shaded, with its `arc` highlighted. A `slider` sets the angle from 0° to 360°. `panel`: "fraction of the circle = 72 ÷ 360 = 1/5", "sector area = 1/5 × π × 100 ≈ 62.8 cm²", "arc length = 1/5 × 2 × π × 10 ≈ 12.6 cm".

**Body:**

A sector with angle 72° is $\frac{72}{360} = \frac{1}{5}$ of the full turn, so it is $\frac{1}{5}$ of the circle. Its area is $\frac{1}{5}$ of $\pi r^2$, and its curved edge, the <b>arc</b>, is $\frac{1}{5}$ of the circumference.

In general: sector area = $\frac{\theta}{360} \times \pi r^2$ and arc length = $\frac{\theta}{360} \times 2\pi r$, where θ (the Greek letter theta) is the angle at the centre.

**Changes:** `− pizzas` · `+ sector with adjustable angle`

**Metrics:** slices = 1 sector · w = — · h = — · A ≈ 62.8 cm²

**Interaction:** `slider`: angle θ from 0° to 360°. The fraction, sector area and arc length update live.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The circle cut into sectors next to the near-rectangle ($\pi r$ by $r$), and the 72° sector.

**Body:**

- Cut a circle into thin sectors and rearrange: you get a near-rectangle $\pi r$ wide and $r$ tall.
- Area of a circle: $A = \pi r^2$ (about 3.14 radius squares).
- $r^2 = r \times r$, not $2r$. Halve a diameter before using it.
- Sector area = $\frac{\theta}{360} \times \pi r^2$. Arc length = $\frac{\theta}{360} \times 2\pi r$.

**Callout (next):** Later: wrap a label round a tin can. Circle areas help you find the whole outside of a 3D shape.

**Changes:** `+ summary`

**Metrics:** slices = 64 · w = πr · h = r · A = πr²

## Recap

- Area of a circle $= \pi r^2$, from sectors rearranged into a rectangle $\pi r \times r$.
- $r^2$ means $r \times r$.
- Use the radius: halve the diameter first.
- A sector of angle θ is $\frac{\theta}{360}$ of the circle: area and arc length scale the same way.

## Practice

1. Find the area of a circle with radius 10 cm. Use π ≈ 3.14. — **Answer:** about 314 cm² — _Why:_ $3.14 \times 10 \times 10 = 314$.
2. Find the area of a circle with diameter 14 cm. Use π ≈ 22/7. — **Answer:** about 154 cm² — _Why:_ $r = 7$, and $\frac{22}{7} \times 7 \times 7 = 154$.
3. Find the area of a semicircle (half a circle) with radius 4 cm. — **Answer:** $8\pi \approx 25.1$ cm² — _Why:_ $\frac{1}{2} \times \pi \times 16 = 8\pi$.
4. A sector has angle 60° and radius 6 cm. Find its area and its arc length. — **Answer:** $6\pi \approx 18.8$ cm² and $2\pi \approx 6.28$ cm — _Why:_ $\frac{60}{360} = \frac{1}{6}$; $\frac{1}{6} \times 36\pi = 6\pi$ and $\frac{1}{6} \times 12\pi = 2\pi$.
5. A round flower bed has radius 7 m. A path 1 m wide goes all round it. Find the area of the path. — **Answer:** $15\pi \approx 47.1$ m² — _Why:_ outer radius 8 m; $\pi \times 64 - \pi \times 49 = 15\pi$.

## Visuals needed

- `circle`, `sector`, `arc`: circle cut into n equal sectors (n = 8, 16, 32, 64) with alternating colours; sectors animate into an interlocking row; arc portions coloured to show the two halves of the circumference.
- Ghost rectangle overlay on the rearranged sectors.
- `grid`: radius square ($r \times r$), inscribed and circumscribed squares for the estimate.
- `sector`: single sector with draggable/slider angle and live labels.
- `panel`.

## Next up

`surface-area`: Unfold a cylinder or cone into flat pieces; its circles and sectors use the area rules from this lesson.
