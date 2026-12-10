---
id: the-unit-circle
module: 08-trigonometry
title: The unit circle
summary: Put a circle of radius 1 on a grid, and sin and cos work for every angle, even 150° or −30°.
level: intermediate
minutes: 10
requires: [trig-ratios, radians, the-cartesian-plane]
curricula:
  [
    CBSE 11,
    ICSE 11,
    IGCSE Additional Maths,
    A-level Maths (Year 1),
    IB DP Maths SL,
    Common Core HSF-TF.A.2,
    Common Core HSF-TF.A.3
  ]
---

# The unit circle

## Why this matters

A right triangle can only hold angles less than 90°. Yet a calculator happily gives sin 150° = 0.5, and wheels, clocks and waves turn far past 90°. The unit circle gives sin and cos a meaning for any angle at all.

## Goals

1. Show that a point on the unit circle at angle θ is (cos θ, sin θ) (ticks at step 3)
2. Find sin and cos of angles past 90° using mirror images (ticks at step 5)
3. Know the signs of sin, cos and tan in each quarter of the grid (ticks at step 7)

## Misconceptions this lesson fixes

- **sin and cos only exist for angles under 90°** → the circle definition works all the way round (step 4).
- **sin and cos are always positive** → coordinates left of or below the centre are negative (steps 6–7).
- **The calculator is wrong when sin 30 = −0.988** → it is in radian mode and found sin of 30 radians (step 9, warn).

## Metrics (HUD)

| key   | label | meaning                            |
| ----- | ----- | ---------------------------------- |
| theta | θ     | the angle from the positive x-axis |
| cos   | cos θ | the x-coordinate of P              |
| sin   | sin θ | the y-coordinate of P              |

## Storyboard

Coordinates: `axes` from −1.5 to 1.5 on both axes, centre at stage (320, 260), 160 px per unit. The unit circle is centred at the origin O with radius 1. θ is measured anticlockwise from the positive x-axis.

### Step 1 · An impossible triangle · problem

**Title:** What is sin 150°?

**Scene:** `text` calc at (560, 120): "sin 150° = 0.5" (calculator display). Beside it a `polygon` attempt: a triangle with a 150° angle and a right angle, drawn with sides that fail to meet, crossed out (tone wrong). `text` q: "What does this 0.5 mean?" (tone unknown).

**Body:**

A calculator says sin 150° = 0.5. But sine was "opposite ÷ hypotenuse" in a right triangle.

A triangle's angles add up to 180°. A 150° angle plus a 90° angle is already 240°. So no right triangle has a 150° angle. What is the calculator measuring?

**Changes:** `+ calculator display` · `+ impossible triangle`

**Metrics:** theta = 150° · cos = ? · sin = ?

### Step 2 · A circle of radius 1 · explore

**Title:** The unit circle

**Scene:** Calculator and triangle fade. `axes` appear with ticks at −1, −0.5, 0.5, 1. `circle` unit centred at O, radius 1. `point` P on the circle at θ = 35°. `segment` OP labelled "1". `angle` θ at O from the positive x-axis to OP, label "35°".

**Body:**

Draw a circle with radius 1, centred at the origin of a grid. It is called the <b>unit circle</b> ("unit" means one).

A point P sits on the circle. The angle θ is measured from the positive x-axis, turning <b>anticlockwise</b>.

**Changes:** `− calculator and triangle` · `+ axes` · `+ unit circle` · `+ point P at 35°`

**Metrics:** theta = 35° · cos = ? · sin = ?

### Step 3 · P = (cos θ, sin θ) · derive

**Title:** P = (cos θ, sin θ)

**Scene:** From P, a dashed `segment` drops straight down to the x-axis at foot F = (0.819, 0). `polygon` tri OFP shaded, right angle at F. Sides: OP "1" (hypotenuse), OF "x" (adjacent, green), FP "y" (opposite, orange). `panel` lines: "cos θ = adjacent ÷ hypotenuse = x ÷ 1 = x", "sin θ = opposite ÷ hypotenuse = y ÷ 1 = y", "so P = (cos θ, sin θ)", "θ = 35°: P ≈ (0.819, 0.574)".

**Body:**

Drop a line from P down to the x-axis. You get a right triangle with hypotenuse 1.

So $\cos\theta = \dfrac{x}{1} = x$ and $\sin\theta = \dfrac{y}{1} = y$. Dividing by 1 changes nothing. The <b>x-coordinate of P is cos θ</b> and the <b>y-coordinate is sin θ</b>.

**Changes:** `+ drop line and right triangle` · `+ panel`

**Metrics:** theta = 35° · cos = 0.819 · sin = 0.574

### Step 4 · A new definition · insight

**Title:** Let the point keep going

**Scene:** Triangle fades; P stays, with live coordinate label "(cos θ, sin θ)". Two moving `segment` shadows: a green one on the x-axis from O to P's x, an orange one parallel to the y-axis from the x-axis up to P. `panel` shows "cos θ = x of P", "sin θ = y of P", "tan θ = y ÷ x".

**Body:**

Here is the big idea. For <b>any</b> angle, we define cos θ as the x-coordinate of P and sin θ as its y-coordinate. And tan θ = y ÷ x, as before.

For angles below 90°, this matches the triangle exactly. Above 90°, the triangle is gone, but the point still has coordinates.

**Callout (concept):** On the unit circle: cos θ = x, sin θ = y, tan θ = y ÷ x.

**Changes:** `− triangle` · `+ green x-shadow and orange y-shadow` · `+ definition panel`

**Metrics:** theta = 35° · cos = 0.819 · sin = 0.574

**Interaction:** `drag` P around the circle (snaps every 15°). The shadows and metrics update live, to 3 d.p.

### Step 5 · 150°, solved · explore

**Title:** sin 150° is a mirror image

**Scene:** P moves to θ = 150°: P ≈ (−0.866, 0.5). A faint ghost point Q at 30°: (0.866, 0.5). A dashed `line` mirror along the y-axis; Q and P flash as reflections. `angle` 30° between OP and the negative x-axis, labelled "30° (reference angle)".

**Body:**

Turn to 150°. P lands at about (−0.866, 0.5). So <b>sin 150° = 0.5</b> and cos 150° ≈ −0.866. That is what the calculator meant.

P is the mirror image of the 30° point across the y-axis. Same height, so same sine; opposite side, so cosine changes sign. The 30° between OP and the x-axis is called the <b>reference angle</b>.

**Changes:** `~ θ 35° → 150°` · `+ ghost point at 30°` · `+ mirror line` · `+ reference angle 30°`

**Metrics:** theta = 150° · cos = −0.866 · sin = 0.5

### Step 6 · Into the third quarter · predict

**Title:** Is cos 240° positive or negative?

**Scene:** Ghost and mirror removed. P waits at 150° while the question shows. After the reveal, P turns to 240°: P = (−0.5, −0.866). Green x-shadow points left, orange y-shadow points down, both labelled with their signs.

**Body:**

Keep turning P until θ = 240°. Is cos 240° positive or negative?

After the reveal: at 240°, P is <b>left of</b> and <b>below</b> the centre. So cos 240° = −0.5 and sin 240° ≈ −0.866. Both are negative, and tan 240° = (−0.866) ÷ (−0.5) ≈ 1.73 is positive.

**Changes:** `~ θ 150° → 240°`

**Metrics:** theta = 240° · cos = −0.5 · sin = −0.866

**Interaction:** `predict`: Choices: "Negative" (correct) · "Positive" (hint: "Cos is the x-coordinate. Is P to the left or right of the y-axis?") · "Zero" (hint: "Cos is zero only when P is on the y-axis, at 90° or 270°.")

### Step 7 · Signs in each quarter · insight

**Title:** Which ratios are positive where

**Scene:** The four quarters of the grid (quadrants) are tinted lightly and numbered I, II, III, IV anticlockwise from the top right. Labels appear in each: I "all +", II "sin +", III "tan +", IV "cos +". Then the letters A, S, T, C sit large in quadrants I, II, III, IV.

**Body:**

The axes split the grid into four <b>quadrants</b> (quarters). In quadrant I, x and y are both positive, so all three ratios are positive.

In II, only y is positive, so only sin. In III, x and y are both negative, so tan = y ÷ x is positive. In IV, only x is positive, so only cos.

**Callout (tip):** Memory aid, read anticlockwise from quadrant I: A, S, T, C (All, Sin, Tan, Cos). Many people call it the CAST diagram, read from IV.

**Changes:** `+ quadrant tints and labels` · `+ A S T C letters`

**Metrics:** theta = 240° · cos = −0.5 · sin = −0.866

### Step 8 · Past 360° and backwards · explore

**Title:** Angles bigger than 360° and less than 0°

**Scene:** P spins anticlockwise from 0° past 360° to 405° (trail arc shows more than one full lap), landing on the same spot as 45°: (0.707, 0.707). Then a clockwise arrow takes P from 0° to −30°, landing at the same spot as 330°: (0.866, −0.5). The angle labels show both radians and degrees: "405° = 9π⁄4", "−30° = −π⁄6".

**Body:**

Keep turning past a full circle: 405° is one full turn plus 45°, so it lands where 45° does. sin 405° = sin 45° ≈ 0.707.

A <b>negative angle</b> means turning clockwise. −30° lands where 330° does, so sin(−30°) = −0.5. In radians, a full turn is 2π, so adding 2π never changes sin or cos.

**Changes:** `~ θ → 405°` · `~ θ → −30°` · `+ trail arcs` · `+ radian labels`

**Metrics:** theta = −30° · cos = 0.866 · sin = −0.5

### Step 9 · Degrees or radians? · insight

**Title:** Why your calculator says sin 30 = −0.988

**Scene:** `text` two calculator displays: left "DEG: sin 30 = 0.5", right "RAD: sin 30 = −0.988". On the circle, P spins through 30 radians (about 4.8 turns, 1718.9°), leaving a coiled trail, and stops at about 278.9°, in quadrant IV, below the x-axis.

**Body:**

The number 30 alone could mean 30 degrees or 30 <b>radians</b>. In radian mode, the calculator turns 30 radians: almost five full turns. It stops below the x-axis, so the sine is negative.

Both answers are right. They answer different questions.

**Callout (warn):** Before any trig on a calculator, check the mode: D/DEG for degrees, R/RAD for radians. Test with sin 30: degree mode gives 0.5.

**Changes:** `+ two calculator displays` · `~ P spins 30 radians`

**Metrics:** theta = 30 rad · cos = 0.154 · sin = −0.988

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** Unit circle with P at 150°, quadrant letters A S T C, the coordinate label (cos θ, sin θ).

**Body:**

- On the unit circle, the point at angle θ is (cos θ, sin θ). tan θ = sin θ ÷ cos θ.
- This works for every angle: past 90°, past 360°, and negative (clockwise).
- Use the reference angle to the x-axis, then fix the sign by the quadrant: All, Sin, Tan, Cos.
- Adding a full turn (360° or 2π) does not change sin or cos.
- Check your calculator mode: degrees or radians.

**Callout (next):** Next: let P go round and round, and plot its height. You get a wave.

**Changes:** `− calculators` · `+ summary picture`

**Metrics:** theta = 150° · cos = −0.866 · sin = 0.5

## Recap

- On the unit circle, the point at angle θ is (cos θ, sin θ). tan θ = sin θ ÷ cos θ.
- This works for every angle: past 90°, past 360°, and negative (clockwise).
- Use the reference angle to the x-axis, then fix the sign by the quadrant: All, Sin, Tan, Cos.
- Adding a full turn (360° or 2π) does not change sin or cos.
- Check your calculator mode: degrees or radians.

## Practice

1. What are the coordinates of the point at 90° on the unit circle? What are sin 90° and cos 90°? — **Answer:** (0, 1); sin 90° = 1, cos 90° = 0 — _Why:_ a quarter turn anticlockwise lands at the top of the circle.
2. Is sin 200° positive or negative? — **Answer:** negative — _Why:_ 200° is in quadrant III, below the x-axis, so y < 0.
3. Find sin 150° from the 30° point. — **Answer:** 0.5 — _Why:_ the reference angle is 30°, quadrant II has sin positive, and sin 30° = 0.5.
4. Find cos 240° from its reference angle. — **Answer:** −0.5 — _Why:_ reference angle 240° − 180° = 60°, quadrant III has cos negative, and cos 60° = 0.5.
5. A Ferris wheel has radius 10 m and its centre is 12 m above the ground. A seat starts level with the centre, on the right, and turns 210° anticlockwise. How high is it now? — **Answer:** 7 m — _Why:_ height = 12 + 10 × sin 210° = 12 + 10 × (−0.5) = 7.

## Visuals needed

- `axes` with a unit `circle`; `point` P draggable along the circle, snapping every 15°, with live coordinate label.
- Green x-shadow and orange y-shadow `segment`s that follow P and show signs.
- `angle` from the positive x-axis, able to show more than 360° as a spiral trail and negative angles as clockwise arcs; label in degrees and radians.
- Reference-angle arc to the nearest x-axis; mirror `line` with ghost point.
- Quadrant tints with I–IV labels and A/S/T/C letters.
- `text` calculator displays (DEG / RAD).

## Next up

`trig-graphs`: unroll the unit circle in time, and the height of P traces the sine wave.
