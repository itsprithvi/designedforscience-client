---
id: trig-graphs
module: 08-trigonometry
title: Unrolling the circle into waves
summary: Let a point go round the unit circle, plot its height, and watch the sine wave appear.
level: intermediate
minutes: 10
requires: [the-unit-circle, graph-transformations]
curricula:
  [
    CBSE 11,
    ICSE 11,
    IGCSE Additional Maths,
    A-level Maths (Year 1),
    IB DP Maths SL,
    Common Core HSF-TF.B.5,
    Common Core HSF-IF.C.7e
  ]
---

# Unrolling the circle into waves

## Why this matters

A Ferris wheel seat rises and falls, again and again. So do tides, sound and the swing of a pendulum. All of these follow one shape, and you can build it from a point going round the unit circle.

## Goals

1. Build the graph of y = sin θ from the height of a point on the unit circle (ticks at step 2)
2. Read amplitude and period, and explain why the wave repeats (ticks at step 4)
3. Draw y = cos θ and y = tan θ, and stretch waves with y = a sin(bθ) (ticks at steps 5, 6 and 8)

## Misconceptions this lesson fixes

- **y = sin 2θ is twice as tall as y = sin θ** → the 2 inside squashes the wave sideways; its height is still 1 (step 8, warn).
- **The sine graph is a series of joined-up hills (pointy at the axis)** → tracing the circle shows a smooth curve crossing the axis at a slant (step 2).
- **cos and sin are unrelated graphs** → cos is the same wave slid 90° to the left (step 5).

## Metrics (HUD)

| key    | label     | meaning                                |
| ------ | --------- | -------------------------------------- |
| theta  | θ         | the angle turned so far                |
| amp    | Amplitude | how far the wave goes above its middle |
| period | Period    | how long before the wave repeats       |

## Storyboard

Coordinates: unit circle on the left, centre stage (140, 260), radius 90 px. Graph `axes` on the right: θ from 0° to 360° along stage x 280 → 760 (1° = 1.333 px), y from −1.5 to 1.5 with y = 0 at stage y 260 and 90 px per unit, matching the circle. Ticks at 90°, 180°, 270°, 360° with radian labels π⁄2, π, 3π⁄2, 2π.

### Step 1 · The Ferris wheel · problem

**Title:** What shape does a Ferris wheel make in time?

**Scene:** `circle` wheel (radius 90 px) on the left with a `counter` seat on its rim at the right-hand side, level with the centre. Empty `axes` on the right: x-axis "time", y-axis "height". `text` q above the axes: "graph = ?" (tone unknown).

**Body:**

A seat on a Ferris wheel starts level with the centre and goes round, anticlockwise, again and again.

If you plot the seat's height against time, what shape do you get? A zigzag? Hills? Something smoother?

**Changes:** `+ wheel with seat` · `+ empty graph`

**Metrics:** theta = 0° · amp = ? · period = ?

### Step 2 · Trace the height · explore

**Title:** Carry the height across to a graph

**Scene:** The wheel becomes the unit `circle` with `point` P at θ = 0 (the seat). As θ grows from 0° to 360°, a dashed horizontal `segment` links P to a moving `dot` on the graph at (θ, sin θ). The dot leaves a `plot` trail y = sin θ. Pauses with labels: 90° → 1, 180° → 0, 270° → −1, 360° → 0.

**Body:**

The height of P above the centre is its y-coordinate, sin θ. As P turns, carry that height across to the graph at the matching angle.

Up to 1 at 90°, back to 0 at 180°, down to −1 at 270°, and back to 0 at 360°. The trail is a smooth wave called the <b>sine curve</b>.

**Changes:** `~ wheel → unit circle with P` · `+ link line` · `+ traced sine curve`

**Metrics:** theta = 360° · amp = ? · period = ?

**Interaction:** `slider` bound to θ from 0° to 720°. P turns, the dot moves, and the curve is drawn up to θ. The θ metric updates, and the dot's label shows sin θ to 3 d.p.

### Step 3 · Where is the top? · predict

**Title:** Where does the wave peak?

**Scene:** The traced curve is hidden except for its start at θ = 0. Three candidate `dot`s on the graph at θ = 45°, 90° and 180° with "?" labels. After the reveal, the curve redraws and the dot at (90°, 1) glows, with P at the top of the circle.

**Body:**

Without looking at the curve, at which angle is the wave highest?

After the reveal: P is highest at the top of the circle, a quarter turn round. So the peak is at <b>θ = 90°</b> (π⁄2), where sin θ = 1.

**Changes:** `− curve (temporarily)` · `+ three candidate dots` · `~ peak at 90° confirmed`

**Metrics:** theta = 90° · amp = ? · period = ?

**Interaction:** `predict`: Choices: "90°" (correct) · "45°" (hint: "At 45°, P is still climbing. Where is the very top of the circle?") · "180°" (hint: "At 180°, P is on the left, level with the centre. Its height is 0.")

### Step 4 · Why it repeats · prove

**Title:** Amplitude and period

**Scene:** Curve extended from 0° to 720° (axes rescale: 1° = 0.667 px). A vertical double-arrow from y = 0 to y = 1 labelled "amplitude 1". A horizontal double-arrow under one full wave from 0° to 360° labelled "period 360° = 2π". On the circle, P at θ and a ghost P at θ + 360° sit on the same spot.

**Body:**

The wave never goes higher than 1 or lower than −1, because P stays on a circle of radius 1. Its greatest distance from the middle line is called the <b>amplitude</b>: here, 1.

After a full turn, P is back where it started. So $\sin(\theta + 360^\circ) = \sin\theta$, and the wave repeats every 360° (2π). That length is the <b>period</b>.

**Callout (insight):** Every repeat of the wave is one more lap of the circle.

**Changes:** `~ graph extended to 720°` · `+ amplitude arrow` · `+ period arrow`

**Metrics:** theta = 720° · amp = 1 · period = 360°

### Step 5 · The cosine wave · derive

**Title:** Cos is the same wave, slid along

**Scene:** Second `plot` y = cos θ (blue) traced from the circle's x-coordinate: the circle view turns 90° so that the x-shadow becomes a height. Then the sine curve (orange) slides 90° to the left and lands exactly on the cosine curve. `table` below: θ | 0° | 90° | 180° | 270° with rows "cos θ: 1, 0, −1, 0" and "sin(θ + 90°): 1, 0, −1, 0".

**Body:**

Now plot the x-coordinate, cos θ. It starts at 1, falls to −1 at 180°, and climbs back. Same shape as sine, starting from the top.

Why? Turn P a further quarter turn. The quarter turn swings its old x-shadow up to vertical, so P's new height equals its old x. So $\cos\theta = \sin(\theta + 90^\circ)$: the cos curve is the sin curve <b>slid 90° to the left</b>.

**Changes:** `+ cosine curve` · `~ sine curve slides left 90° onto it` · `+ check table`

**Metrics:** theta = 0° · amp = 1 · period = 360°

### Step 6 · The tangent graph · explore

**Title:** tan θ shoots off to infinity

**Scene:** Sine and cosine curves dimmed. `plot` y = tan θ (purple) for 0° to 360°, y-range rescaled to −4 to 4. Dashed vertical `line`s at θ = 90° and 270° labelled "no value". On the circle, near 90°, P's x-shadow shrinks to almost nothing as tan grows.

**Body:**

tan θ = sin θ ÷ cos θ. Near 90°, cos θ gets very close to 0, and dividing by a tiny number gives a huge result. At exactly 90° there is <b>no value</b>.

So the tan graph climbs up a wall at 90° and 270°. These walls are called <b>asymptotes</b>: lines the graph gets closer and closer to but never touches. Tan repeats every 180°.

**Changes:** `~ sine and cosine dimmed` · `+ tangent curve` · `+ asymptotes at 90° and 270°`

**Metrics:** theta = 90° · amp = – · period = 180°

### Step 7 · Taller and shorter · technique

**Title:** y = a sin θ: stretch up and down

**Scene:** Tan removed. Sine curve on axes from −3 to 3 (60 px per unit), 0° to 360°. A ghost of y = sin θ stays behind in grey. `slider` a. The curve updates to y = a sin θ; the amplitude arrow tracks |a|.

**Body:**

Multiply the whole sine by a number a: $y = a\sin\theta$. Every height is multiplied by a, so the wave gets taller or shorter.

With a = 3, the wave goes from −3 to 3: the amplitude is 3. The period does not change; the peaks stay at the same angles.

**Changes:** `− tangent` · `+ slider a` · `~ curve stretches vertically`

**Metrics:** theta = – · amp = 3 · period = 360°

**Interaction:** `slider` bound to a from −3 to 3, step 0.5. Amplitude metric shows |a|. A negative a flips the wave upside down (tip shown when a < 0: "A minus sign reflects the wave in the θ-axis").

### Step 8 · Squash it sideways · predict

**Title:** What does the 2 do in y = sin 2θ?

**Scene:** a reset to 1. Grey ghost y = sin θ. Before reveal, the new curve is hidden. After reveal, `plot` y = sin 2θ (orange) appears: two full waves in 0°–360°, peaks at 45° and 225°, still between −1 and 1. Period arrow from 0° to 180°.

**Body:**

In $y = \sin 2\theta$, the angle is doubled before taking the sine. What is its period?

After the reveal: P now goes round <b>twice as fast</b>, so it finishes a lap by θ = 180°. The period is 360° ÷ 2 = <b>180°</b>, and the height is still 1. In general, $y = a\sin(b\theta)$ (with b positive) has amplitude |a| and period 360° ÷ b.

**Callout (warn):** sin 2θ is not 2 sin θ. At θ = 45°: sin 90° = 1, but 2 × sin 45° ≈ 1.41. A number inside squashes the wave sideways; a number outside stretches it up and down.

**Changes:** `+ curve y = sin 2θ` · `~ period arrow 360° → 180°`

**Metrics:** theta = 45° · amp = 1 · period = 180°

**Interaction:** `predict`: "What is the period of y = sin 2θ?" Choices: "180°" (correct) · "720°" (hint: "Doubling the angle makes P go round faster, not slower. Faster laps mean shorter repeats.") · "360°, but twice as tall" (hint: "The 2 is inside the sine. It changes the angle, not the height.")

### Step 9 · Back to the wheel · technique

**Title:** A formula for the Ferris wheel

**Scene:** Ferris wheel from step 1 returns: radius 10 m, centre 12 m above the ground, one turn every 60 seconds. Graph axes: t from 0 to 120 s, h from 0 to 24 m. `plot` h = 12 + 10 sin(6t°). Dashed `line` midline at h = 12. Labels: max 22 m at t = 15 s, min 2 m at t = 45 s. `panel`: "one turn = 60 s → θ = 6t degrees", "height = 12 + 10 sin θ", "h = 12 + 10 sin(6t°)".

**Body:**

The wheel has radius 10 m, its centre is 12 m up, and it turns once every 60 s. Each second it turns 360° ÷ 60 = 6°, so after t seconds the angle is 6t degrees.

The seat's height is the centre's height plus 10 × sin of the angle: $h = 12 + 10\sin(6t^\circ)$. It peaks at <b>22 m</b> after 15 s and dips to 2 m at 45 s.

**Callout (tip):** The + 12 slides the whole wave up (a translation), as in graph transformations.

**Changes:** `− squash demo` · `+ wheel model graph`

**Metrics:** theta = 6t° · amp = 10 m · period = 60 s

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** Unit circle with P linked to three small graphs: sine, cosine and tangent, each with its period marked.

**Body:**

- The height of a point going round the unit circle traces y = sin θ; its x-coordinate traces y = cos θ.
- Both waves have amplitude 1 and period 360° (2π), because a full turn brings P back.
- cos θ = sin(θ + 90°): the cos wave is the sin wave slid 90° left.
- tan θ has period 180° and no value at 90°, 270°, … (asymptotes).
- y = a sin(bθ): amplitude |a|, period 360° ÷ b. sin 2θ ≠ 2 sin θ.

**Callout (next):** Next: use the unit circle and Pythagoras to prove sin²θ + cos²θ = 1.

**Changes:** `+ three mini graphs`

**Metrics:** theta = – · amp = 1 · period = 360°

## Recap

- The height of a point going round the unit circle traces y = sin θ; its x-coordinate traces y = cos θ.
- Both waves have amplitude 1 and period 360° (2π), because a full turn brings P back.
- cos θ = sin(θ + 90°): the cos wave is the sin wave slid 90° left.
- tan θ has period 180° and no value at 90°, 270°, … (asymptotes).
- y = a sin(bθ): amplitude |a|, period 360° ÷ b. sin 2θ ≠ 2 sin θ.

## Practice

1. What are the largest and smallest values of y = sin θ? — **Answer:** 1 and −1 — _Why:_ the height of a point on a circle of radius 1 stays between −1 and 1.
2. Find the amplitude and period of y = 4 sin 3θ. — **Answer:** amplitude 4, period 120° — _Why:_ |a| = 4 and 360° ÷ 3 = 120°.
3. For which angles between 0° and 360° does tan θ have no value? — **Answer:** 90° and 270° — _Why:_ there cos θ = 0, and you cannot divide by 0.
4. Find every θ between 0° and 360° with sin θ = 0.5. — **Answer:** 30° and 150° — _Why:_ the line y = 0.5 crosses the sine curve twice: at 30°, and at its mirror image 180° − 30°.
5. A seat's height is h = 12 + 10 sin(6t°) metres after t seconds. How high is it after 35 s? — **Answer:** 7 m — _Why:_ 6 × 35 = 210, sin 210° = −0.5, so h = 12 − 5 = 7.

## Visuals needed

- Linked `circle` + `plot`: a point P on the unit circle and a dot on the graph joined by a horizontal link line; the graph traces as θ grows (sync of two entities on one slider).
- `plot`: sine, cosine, tangent curves; animated horizontal slide of one curve onto another; asymptote lines; amplitude and period double-arrows.
- `axes` with dual degree/radian tick labels; ability to rescale x range (0–360°, 0–720°) and y range.
- `slider` for a in y = a sin θ with ghost of the original curve.
- `counter`: Ferris wheel seat.
- `table`: small check table for cos θ = sin(θ + 90°).

## Next up

`trig-identities`: Pythagoras on the unit circle gives sin²θ + cos²θ = 1, and other facts that are true for every angle.
