---
id: radians
module: 08-trigonometry
title: Radian measure
summary: Wrap a circle's own radius around its edge, and you get a natural way to measure any angle.
level: intermediate
minutes: 9
requires: [circles-and-pi]
curricula:
  [
    CBSE 11,
    ICSE 11,
    IGCSE Additional Maths,
    A-level Maths (Year 1),
    IB DP Maths SL,
    Common Core HSF-TF.A.1
  ]
---

# Radian measure

## Why this matters

A full turn is 360°. But 360 was chosen by people long ago; it is not part of the circle. There is a way to measure angles that comes from the circle itself, and it makes formulas for arcs, waves and calculus much simpler.

## Goals

1. Say what one radian is, using the radius wrapped around the circle (ticks at step 2)
2. Show that a full turn is 2π radians, and convert between degrees and radians (ticks at steps 5–6)
3. Find an arc length with s = rθ (ticks at step 8)

## Misconceptions this lesson fixes

- **π = 180** → π is still 3.14159…; "π radians = 180°" is a unit swap like "1 m = 100 cm" (step 7, warn).
- **A radian is bigger on a bigger circle** → the predict step shows the angle stays the same (step 3).
- **A radian is tiny, like a degree** → 1 radian ≈ 57.3° (step 5).

## Metrics (HUD)

| key    | label        | meaning                            |
| ------ | ------------ | ---------------------------------- |
| radii  | Radii around | how many radii fit around the edge |
| oneRad | 1 radian     | one radian in degrees              |
| arc    | Arc length   | distance along the edge            |

## Storyboard

Coordinates: stage 800 × 500 px. Circle centre O at stage (300, 260), radius r = 150 px unless stated. Angles measured anticlockwise from the rightward radius.

### Step 1 · The wheel · problem

**Title:** How big is this turn?

**Scene:** `circle` wheel centre O, radius 150 px, label "radius 30 cm". `point` A on the rim at angle 0 (stage (450, 260)) with a red paint dot. `arc` path from A anticlockwise along the rim, label "30 cm" (tone given), ending at B. `segment`s OA and OB. `angle` AOB at O, label "?" (tone unknown).

**Body:**

A bicycle wheel has a radius of 30 cm. You turn it until the paint dot on the rim has travelled exactly <b>30 cm</b> along the edge, the same as the radius.

How big is the angle the wheel turned through?

**Changes:** `+ wheel` · `+ paint dot` · `+ arc of 30 cm` · `+ angle ?`

**Metrics:** radii = ? · oneRad = ? · arc = 30 cm

### Step 2 · Wrap the radius · explore

**Title:** Bend the radius around the edge

**Scene:** A copy of radius OA (orange `segment`, length 150 px) lifts off, swings so one end sits at A, and bends along the rim until it lies on the arc AB. The `angle` AOB gets the label "1 radian".

**Body:**

Take a piece of string as long as the radius. Lay it along the edge of the circle, starting at A, so it bends to follow the curve.

The angle at the centre that this string spans is called <b>1 radian</b>. That is exactly the turn our wheel made.

**Callout (concept):** One radian is the angle you get when the arc is as long as the radius.

**Changes:** `+ orange radius-string` · `~ string bends onto the rim` · `~ angle ? → 1 radian`

**Metrics:** radii = 1 · oneRad = ? · arc = 30 cm

### Step 3 · A bigger wheel · predict

**Title:** Is a radian bigger on a bigger wheel?

**Scene:** A second `circle` with the same centre and radius 220 px is added, with its own orange radius-string wrapped from its rightward point. Before the reveal, its angle is shown as "?". After the reveal, the two strings' end-rays from O lie on top of each other.

**Body:**

Now use a wheel with a bigger radius, and wrap its own radius around it. Is the angle bigger, smaller, or the same?

After the reveal: the string is longer, but the circle is bigger in the same proportion. The two angles line up exactly. <b>One radian is the same angle on every circle.</b>

**Callout (insight):** A radian depends on a ratio (arc ÷ radius), so the size of the circle does not matter.

**Changes:** `+ bigger circle with its own wrapped radius`

**Metrics:** radii = 1 · oneRad = ? · arc = 30 cm

**Interaction:** `predict`: Choices: "The same angle" (correct) · "A bigger angle" (hint: "The string is longer, but the edge is longer too. Compare the two rays at the centre.") · "A smaller angle" (hint: "Scale the small picture up. Every length grows by the same factor, and angles never change when you scale.")

### Step 4 · Keep wrapping · explore

**Title:** How many radii fit around the circle?

**Scene:** Bigger circle removed. Orange radius-strings are laid end to end around the rim, one by one, each a different shade, numbered 1 to 6. After 6, a small gap remains before A, filled by a short grey piece labelled "0.28". Counter label at the top: "6 and a bit".

**Body:**

Keep laying radius-strings around the edge, end to end. One, two, three, four, five, six…

Six fit, with a small gap left over. The gap is about 0.28 of a radius. So about <b>6.28</b> radii go all the way around.

**Changes:** `+ six radius-strings around the rim` · `+ leftover piece 0.28`

**Metrics:** radii = 6.28 · oneRad = ? · arc = 30 cm

### Step 5 · Where 2π comes from · derive

**Title:** A full turn is 2π radians

**Scene:** `panel` lines revealed one at a time: "circumference = 2πr", "radii around = 2πr ÷ r = 2π ≈ 6.283", "full turn: 360° = 2π radians", "half turn: 180° = π radians", "1 radian = 180° ÷ π ≈ 57.3°". The six strings fade; the 1-radian angle from step 2 returns with label "≈ 57.3°".

**Body:**

You already know the circumference (the distance around) is $2\pi r$. Divide by the length of one radius: $\dfrac{2\pi r}{r} = 2\pi$. That is the 6.28 we counted.

So a full turn is <b>2π radians</b>, and a half turn is π radians. Then 1 radian = $\dfrac{180^\circ}{\pi} \approx 57.3^\circ$.

**Changes:** `− radius-strings` · `+ panel` · `~ 1 radian ≈ 57.3°`

**Metrics:** radii = 2π ≈ 6.283 · oneRad = 57.3° · arc = 30 cm

### Step 6 · Converting · technique

**Title:** From degrees to radians and back

**Scene:** `table` conv with rows: 360° ↔ 2π · 180° ↔ π · 90° ↔ π⁄2 · 60° ↔ π⁄3 · 45° ↔ π⁄4 · 30° ↔ π⁄6. Each row lights the matching `sector` on the circle as it appears. `panel`: "degrees → radians: × π⁄180", "radians → degrees: × 180⁄π", "example: 90 × π⁄180 = π⁄2 ≈ 1.571".

**Body:**

Since 180° = π radians, each degree is $\dfrac{\pi}{180}$ radians. To change degrees into radians, <b>multiply by π⁄180</b>. To go back, multiply by 180⁄π.

So a right angle, 90°, is $\dfrac{\pi}{2} \approx 1.571$ radians. Most angles are written as fractions of π, because that keeps them exact.

**Callout (tip):** "rad" is short for radians. Often it is left out: an angle with no ° sign is in radians.

**Changes:** `+ conversion table` · `+ sectors light up per row`

**Metrics:** radii = 2π ≈ 6.283 · oneRad = 57.3° · arc = 30 cm

### Step 7 · π is not 180 · insight

**Title:** π radians is 180°, but π is still 3.14…

**Scene:** Two `text` lines side by side. Left: "100 cm = 1 m" with a `segment` ruler 1 m long showing both labels. Right: "π rad = 180°" with a half-circle `arc` labelled both ways. Below, a crossed-out `text`: "π = 180" (tone wrong).

**Body:**

"100 cm = 1 m" does not mean 100 = 1. It means two units measure the <b>same length</b>.

In the same way, "π radians = 180°" means two units measure the same turn. The number π is still 3.14159…

**Callout (warn):** Never write π = 180. Write π rad = 180°, keeping the units.

**Changes:** `− table` · `+ unit comparison` · `+ crossed-out π = 180`

**Metrics:** radii = 2π ≈ 6.283 · oneRad = 57.3° · arc = 30 cm

### Step 8 · Arc length · derive

**Title:** Radians make arc length simple to find

**Scene:** Back to the wheel: `circle` with radius label "r". `sector` with angle θ = 2 radians shaded; its `arc` made from two orange radius-strings end to end. `panel`: "each radian → one radius of arc", "θ radians → θ radii of arc", "s = rθ", "r = 5 cm, θ = 2 → s = 10 cm".

**Body:**

Each radian of turning moves you <b>one radius</b> along the edge. That was the definition. So θ radians move you θ radii.

That gives the arc length $s = r\theta$. A circle of radius 5 cm, turned through 2 radians: $s = 5 \times 2 = 10$ cm. No 360 and no π needed.

**Callout (insight):** In degrees the same rule is $s = \frac{\theta}{360} \times 2\pi r$. Radians remove the clutter.

**Changes:** `− comparison` · `+ 2-radian sector with two radius-strings`

**Metrics:** radii = 2π ≈ 6.283 · oneRad = 57.3° · arc = 10 cm

**Interaction:** `slider` bound to θ from 0 to 2π (step π⁄12). The sector and arc grow; the panel shows θ (in radians and degrees) and s = 5θ to 2 d.p. At θ = 2π, s = 31.42 cm, the full circumference.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The wheel with one radius wrapped (1 rad ≈ 57.3°), the conversion table beside it.

**Body:**

- 1 radian: the angle where the arc equals the radius. About 57.3°, on any circle.
- 2π radii fit around a circle, so 360° = 2π rad and 180° = π rad.
- Degrees → radians: × π⁄180. Radians → degrees: × 180⁄π.
- π rad = 180°, but π itself is still 3.14159…
- Arc length: s = rθ, with θ in radians.

**Callout (next):** Next: the unit circle, where radians and trigonometry meet and sin and cos work for any angle.

**Changes:** `+ summary picture and table`

**Metrics:** radii = 2π ≈ 6.283 · oneRad = 57.3° · arc = 10 cm

## Recap

- 1 radian: the angle where the arc equals the radius. About 57.3°, on any circle.
- 2π radii fit around a circle, so 360° = 2π rad and 180° = π rad.
- Degrees → radians: × π⁄180. Radians → degrees: × 180⁄π.
- π rad = 180°, but π itself is still 3.14159…
- Arc length: s = rθ, with θ in radians.

## Practice

1. Write 180° in radians. — **Answer:** π — _Why:_ half a turn is half of 2π.
2. Write π⁄3 radians in degrees. — **Answer:** 60° — _Why:_ (π⁄3) × (180⁄π) = 180⁄3 = 60.
3. Write 135° in radians. — **Answer:** 3π⁄4 (≈ 2.356) — _Why:_ 135 × π⁄180 = 3π⁄4.
4. A circle has radius 4 cm. How long is the arc for an angle of 1.5 radians? — **Answer:** 6 cm — _Why:_ s = rθ = 4 × 1.5 = 6.
5. A pizza has radius 15 cm. A slice has 10 cm of crust. What angle is the tip of the slice, in radians and degrees? — **Answer:** 2⁄3 rad ≈ 38.2° — _Why:_ θ = s ÷ r = 10 ÷ 15 = 2⁄3, and 2⁄3 × 180⁄π ≈ 38.2°.

## Visuals needed

- `circle`, `arc`, `sector`: circle with a "radius-string" animation: a copy of the radius lifts off and bends along the rim (new behaviour for `arc`: animate from straight segment to arc of equal length).
- `angle`: label switching between "?", "1 radian" and "≈ 57.3°".
- `table`: degree ↔ radian table whose rows light matching sectors.
- `text`: crossed-out wrong statement (tone wrong).
- `slider` on θ updating sector, arc and panel.

## Next up

`the-unit-circle`: put a circle of radius 1 on a grid, and read sin and cos as coordinates for any angle.
