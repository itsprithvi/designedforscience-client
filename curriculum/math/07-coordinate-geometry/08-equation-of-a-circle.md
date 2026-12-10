---
id: equation-of-a-circle
module: 07-coordinate-geometry
title: The equation of a circle
summary: A circle is every point at one fixed distance from a centre, and the distance formula turns that sentence into an equation.
level: intermediate
minutes: 8
requires: [distance-formula, circles-and-pi]
curricula: [CBSE 11, ISC 11, IGCSE Additional Mathematics, IB MYP 5, Common Core HSG-GPE.A.1]
---

# The equation of a circle

## Why this matters

A garden sprinkler at the origin sprays water exactly 5 m in every direction. Which spots are on the edge of the wet patch, which are inside, which stay dry? You do not need to draw anything. One short equation sorts every point on the map.

## Goals

1. Derive $x^2 + y^2 = r^2$ from the distance formula (ticks at step 3)
2. Use the equation to tell if a point is on, inside or outside a circle (ticks at step 5)
3. Write and read $(x − a)^2 + (y − b)^2 = r^2$ for any centre (ticks at step 8)

## Misconceptions this lesson fixes

- **"In (x − 2)² + (y + 1)² = 9 the centre is (−2, 1)"** → the signs flip: the centre is (2, −1) (step 8).
- **"x² + y² = 25 has radius 25"** → the right side is radius squared, so the radius is 5 (step 3).

## Metrics (HUD)

| key    | label  | meaning                              |
| ------ | ------ | ------------------------------------ |
| centre | Centre | the circle's centre                  |
| r      | Radius | distance from the centre to the edge |
| test   | Point  | value of the left side for a point   |

## Storyboard

### Step 1 · The question · problem

**Title:** Which spots are on the edge?

**Scene:** `axes` id `ax`, x from −7 to 7, y from −7 to 7, equal scale, 1 unit = 1 m. A sprinkler icon (`point` id `O`) at the origin. Three test `point`s: A (3, 4), B (4, 2), C (5, 5), each labelled with a "?" tag, tone `unknown`. No circle yet.

**Body:**

A sprinkler at the origin (0, 0) wets the ground up to exactly 5 m away, in every direction.

Is the point A (3, 4) on the edge of the wet patch? What about B (4, 2) and C (5, 5)? Let's find a rule that answers it for <b>any</b> point.

**Changes:** `+ axes` · `+ sprinkler at origin` · `+ three test points`

**Metrics:** centre = (0, 0) · r = 5 · test = ?

### Step 2 · Same distance · explore

**Title:** A circle is all points at one distance

**Scene:** Four `point`s appear at (5, 0), (0, 5), (−5, 0), (0, −5), each with a `segment` from O labelled "5". Then a `circle` id `C1` with centre O, radius 5, draws itself around, tone `given`.

**Body:**

The edge of the wet patch is every point exactly 5 m from the sprinkler. The quickest ones to find are (5, 0), (0, 5), (−5, 0) and (0, −5).

Joining all such points makes a <b>circle</b>. The fixed point is the <b>centre</b>, and the fixed distance is the <b>radius</b>.

**Changes:** `+ four points at distance 5` · `+ circle radius 5`

**Metrics:** centre = (0, 0) · r = 5 · test = ?

### Step 3 · Distance to equation · derive

**Title:** Pythagoras around the circle

**Scene:** A general `point` P (x, y) on the circle, draggable along it. A right triangle from O: across side "x", up side "y", hypotenuse "5". `panel` id `calc`:

1. "distance from (0, 0) to (x, y) = √((x − 0)² + (y − 0)²)"
2. "√(x² + y²) = 5"
3. "square both sides: x² + y² = 25"
4. "any radius r: x² + y² = r²"

**Body:**

Take any point P (x, y) on the circle. The distance formula says its distance from the origin is $\sqrt{x^2 + y^2}$. That distance must be 5.

If the square root of a number is 5, that number is 5 × 5 = 25. So $x^2 + y^2 = 25$. For any radius r: <b>$x^2 + y^2 = r^2$</b>. Drag P around: the triangle changes but $x^2 + y^2$ stays 25.

**Callout (warn):** The 25 is the radius <b>squared</b>. The radius of $x^2 + y^2 = 25$ is $\sqrt{25} = 5$, not 25.

**Changes:** `+ moving point P with triangle` · `+ derivation panel`

**Metrics:** centre = (0, 0) · r = 5 · test = 25

**Interaction:** `drag`: P slides along the circle; the triangle and the line "x² + y² = …" update live, always 25 (to two decimal places).

### Step 4 · Test a point · predict

**Title:** On, inside or outside?

**Scene:** Points A (3, 4) and B (4, 2) are highlighted. Panel: "A: 3² + 4² = 9 + 16 = 25 → on". B shows "?" until the reveal, then "B: 4² + 2² = 16 + 4 = 20 < 25 → inside". A segment from O to B labelled "√20 ≈ 4.47".

**Body:**

A (3, 4): $9 + 16 = 25$. It fits the equation exactly, so A is <b>on</b> the circle.

Now B (4, 2). Work out $4^2 + 2^2$ and predict where B is.

**Changes:** `+ check for A` · `+ check for B`

**Metrics:** centre = (0, 0) · r = 5 · test = 20

**Interaction:** `predict`: "Is B (4, 2) on, inside or outside the circle?" Choices: "On" (hint: "On means x² + y² is exactly 25. What is 16 + 4?"), "Inside" (correct), "Outside" (hint: "Is 20 more or less than 25?").

### Step 5 · Wet or dry · insight

**Title:** Less, equal or more than r²

**Scene:** C (5, 5) checked: "5² + 5² = 50 > 25 → outside", segment O to C "√50 ≈ 7.07". The inside of the circle is tinted blue (wet), outside left plain.

**Body:**

C (5, 5) gives 25 + 25 = 50, which is more than 25. C is <b>outside</b>, about 7.07 m away. It stays dry.

So: if $x^2 + y^2$ is less than $r^2$, the point is inside. Equal: on the circle. More: outside.

**Changes:** `+ check for C` · `+ inside tint`

**Metrics:** centre = (0, 0) · r = 5 · test = 50

### Step 6 · Move the centre · derive

**Title:** A circle centred anywhere

**Scene:** The sprinkler moves to (2, 1). A new `circle` id `C2`, centre (2, 1), radius 3. Points (5, 1), (2, 4), (−1, 1), (2, −2) labelled. A general point P (x, y) with a right triangle from the centre: across "x − 2", up "y − 1", hypotenuse "3". Panel:

1. "distance from (2, 1) to (x, y) = √((x − 2)² + (y − 1)²)"
2. "= 3"
3. "(x − 2)² + (y − 1)² = 9"
4. "centre (a, b): (x − a)² + (y − b)² = r²"

**Body:**

Now the centre is at (2, 1) and the radius is 3. The across side of the triangle is no longer x; it is <b>x − 2</b>, the distance from the centre's x. The up side is y − 1.

The distance formula gives $(x − 2)^2 + (y − 1)^2 = 9$. For any centre (a, b) and radius r: <b>$(x − a)^2 + (y − b)^2 = r^2$</b>.

**Changes:** `− circle C1` · `~ centre to (2, 1)` · `+ circle C2 radius 3` · `+ new derivation`

**Metrics:** centre = (2, 1) · r = 3 · test = 9

### Step 7 · Drag the circle · explore

**Title:** Watch the equation follow the centre

**Scene:** The centre of `C2` is draggable (snap to whole numbers, −4..4) and a radius slider (1 to 3), so the circle always stays on the axes. `text` id `eq` shows the equation live, e.g. "(x − 2)² + (y − 1)² = 9", "(x + 3)² + (y − 2)² = 4".

**Body:**

Drag the centre around. When the centre's x is positive, you see $(x − \ldots)$. When it moves to a negative x, like −3, the bracket becomes $(x − (−3)) = (x + 3)$.

Change the radius: the number on the right is always the radius <b>squared</b>.

**Changes:** `~ centre draggable` · `+ radius slider` · `+ live equation`

**Metrics:** centre = (2, 1) · r = 3 · test = 9

**Interaction:** `drag` (centre) with a `slider` (radius 1–3); the circle, the live equation and the metrics update.

### Step 8 · Read it backwards · insight

**Title:** Find the centre from the equation

**Scene:** `text` shows "(x − 2)² + (y + 1)² = 9". Arrows point from "− 2" to "x = 2" and from "+ 1" to "y = −1". The circle with centre (2, −1) and radius 3 is drawn; a wrong ghost circle at (−2, 1) is shown crossed out.

**Body:**

Given $(x − 2)^2 + (y + 1)^2 = 9$, where is the centre? Write it as $(x − 2)^2 + (y − (−1))^2 = 3^2$. The centre is <b>(2, −1)</b> and the radius is 3.

**Callout (warn):** The centre's coordinates have the <b>opposite signs</b> to the numbers in the brackets. $(x − 2)$ means centre x = 2; $(y + 1)$ means centre y = −1.

**Changes:** `+ equation to read` · `+ circle centre (2, −1)` · `+ crossed-out ghost circle`

**Metrics:** centre = (2, −1) · r = 3 · test = 9

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Both circles: $x^2 + y^2 = 25$ at the origin and $(x − 2)^2 + (y + 1)^2 = 9$, each with centre and one radius drawn.

**Body:**

- A <b>circle</b> is every point at distance r (the radius) from a centre.
- Centre (0, 0): $x^2 + y^2 = r^2$, straight from the distance formula.
- Centre (a, b): $(x − a)^2 + (y − b)^2 = r^2$.
- Less than $r^2$: inside. Equal: on. More: outside.
- The bracket signs are opposite to the centre's signs. The right side is r squared.

**Callout (next):** Next: a circle is one slice of a cone. Tilt the slice and you get three more curves.

**Changes:** `− drag controls` · `+ both circles`

**Metrics:** centre = (2, −1) · r = 3 · test = 9

## Recap

- Circle, centre origin, radius $r$: $x^2 + y^2 = r^2$.
- Circle, centre $(a, b)$, radius $r$: $(x − a)^2 + (y − b)^2 = r^2$.
- Point test: compare $(x − a)^2 + (y − b)^2$ with $r^2$.
- Centre signs are opposite to the bracket signs; radius is $\sqrt{\text{right side}}$.

## Practice

1. Write the equation of the circle with centre $(0, 0)$ and radius 7. — **Answer:** $x^2 + y^2 = 49$ — _Why:_ $r^2 = 7^2 = 49$.
2. What is the radius of $x^2 + y^2 = 36$? — **Answer:** 6 — _Why:_ $\sqrt{36} = 6$.
3. Give the centre and radius of $(x − 3)^2 + (y + 4)^2 = 25$. — **Answer:** centre $(3, −4)$, radius 5 — _Why:_ signs flip; $\sqrt{25} = 5$.
4. Is $(6, 8)$ on $x^2 + y^2 = 100$? — **Answer:** yes — _Why:_ $36 + 64 = 100$.
5. A circle has centre $(1, 2)$ and passes through $(4, 6)$. Write its equation. — **Answer:** $(x − 1)^2 + (y − 2)^2 = 25$ — _Why:_ radius $= \sqrt{3^2 + 4^2} = 5$, so $r^2 = 25$.

## Visuals needed

- `axes`: −7..7 square, **equal scale** so circles look round.
- `circle`: centre + radius, draggable centre, radius bound to a slider; optional inside tint.
- `point`: constrained to move along a circle (angle parameter).
- `polygon`: right triangle from centre to a moving point, with live side labels ("x − 2" or numbers).
- `text`: live equation that writes $(x + 3)$ instead of $(x − −3)$ and drops brackets for a 0 coordinate.
- `panel`.

## Next up

`conic-sections`: shows the circle as one of four curves you get by slicing a cone.
