---
id: projectile-motion
module: 07-vectors-and-2d-motion
title: 'Projectiles: two motions at once'
summary: Flick one marble off a terrace and drop another at the same instant. Which lands first? The answer explains every throw, kick and six.
level: intermediate
minutes: 9
requires: [resolving-vectors, free-fall]
curricula: [CBSE 11, ISC 11, TN 11, A-level]
---

# Projectiles: two motions at once

## Why this matters

A thrown ball, a kicked football and a cricket ball hit for six all follow the same curved path. It looks complicated, but it is two simple motions happening at once: a steady motion across, and a free fall down. Split the motion in two and you can work out how long a ball stays up, how far it goes and how high it climbs.

## Goals

1. See that a thrown object and a dropped object fall together (ticks at step 2)
2. Treat the across and down motions separately, sharing one clock (ticks at step 4)
3. Split a launch velocity to find the time in the air, the range and the height (ticks at step 5)
4. See how the launch angle changes the range (ticks at step 6)
5. Know the velocity at the top of the path (ticks at step 7)

## Misconceptions this lesson fixes

- **A ball thrown sideways stays up longer than one that is dropped** → the flicked and dropped marbles land together, after 1.0 s (steps 2 and 3).
- **Something keeps pushing a thrown ball forward** → once it leaves the hand, the only force is gravity, straight down; the speed across stays the same because nothing changes it (step 3).
- **At the top of its path a ball stops for an instant** → only the upward part of its velocity is 0; it still moves across at 17.3 m/s (step 7).

## Metrics (HUD)

| key | label  | meaning                                                                     |
| --- | ------ | --------------------------------------------------------------------------- |
| t   | Time   | time since the launch (or the whole time in the air)                        |
| x   | Across | distance travelled across since the launch (or the range, where it lands)   |
| y   | Height | height above the ground (for a kick: the highest point, or where it is now) |

Model: no air resistance, $g = 9.8\ \text{m/s}^2$, marbles and ball treated as dots. Checked values (python3). Terrace: $h = 4.9$ m, flick at 3 m/s: $t = \sqrt{2 \times 4.9 / 9.8} = 1.0$ s, across $3 \times 1.0 = 3.0$ m. At $t$ = 0.2, 0.4, 0.6, 0.8, 1.0 s: across 0.6, 1.2, 1.8, 2.4, 3.0 m; fallen $4.9t^2$ = 0.196, 0.784, 1.764, 3.136, 4.9 m; height 4.70, 4.12, 3.14, 1.76, 0 m; speed down $9.8t$ = 1.96, 3.92, 5.88, 7.84, 9.8 m/s. Kick at 20 m/s, 30°: $u_x = 17.32$ m/s, $u_y = 10.00$ m/s, time up $10/9.8 = 1.020$ s, in the air 2.041 s, range $17.32 \times 2.041 = 35.35$ m ≈ 35.3 m, top $10^2/19.6 = 5.10$ m at 17.7 m across. Any angle, $R = u^2 \sin 2\theta / g$, $H = (u \sin\theta)^2 / 2g$, $T = 2u\sin\theta / g$: 10° → 14.0 m, 0.62 m, 0.71 s; 15° → 20.4 m, 1.37 m, 1.06 s; 30° → 35.3 m, 5.10 m, 2.04 s; 45° → 40.8 m, 10.2 m, 2.89 s; 60° → 35.3 m, 15.3 m, 3.53 s; 75° → 20.4 m, 19.0 m, 3.94 s; 80° → 14.0 m, 19.8 m, 4.02 s. Up part along the 30° kick at $t$ = 0, 0.51, 1.02, 1.53, 2.04 s: +10, +5, 0, −5, −10 m/s.

## Storyboard

### Step 1 · Flick or drop? · problem

**Title:** Which marble lands first?

**Scene:** Side view, 64 scene units per metre. Ground (`segment`, y 400) on the left half. A house (`polygon`, muted, x 40–136, y 86–400) whose flat terrace is 4.9 m up, with a dimension arrow "4.9 m" inside it. Kabir (`counter` person) on the terrace. Two marbles (`counter`) just past the edge: a teal one labelled "dropped" and an orange one with a short arrow "3 m/s" pointing away from the house. On the right: `text` "Which marble lands first?", "Lands how far out?" and a big "? m" (tone `unknown`).

**Body:**

Kabir stands on a flat terrace 4.9 m above the lane, holding two marbles past the edge. At the same instant he <b>flicks one straight out sideways at 3 m/s</b> and lets the other one drop.

Which marble reaches the ground first? And how far out from where he let go does the flicked one land?

**Callout (concept):** A thrown object moving under gravity alone is called a projectile. Marbles are small and heavy, so we ignore air resistance.

**Changes:** `+ terrace 4.9 m high, Kabir and two marbles` · `+ a flick of 3 m/s` · `+ the questions`

**Metrics:** t = ? · x = ? · y = 4.9 m

### Step 2 · Your guess · predict

**Title:** Which lands first?

**Scene:** As step 1; the questions go and `text` "Which lands first? ?" appears. After the reveal: both marbles sit on the ground (dropped one at the foot of the wall, flicked one 3 m further out), faint copies stay at the start, the flicked marble's path is a dashed curve, and `text` "both land after 1.0 s" (tone `result`).

**Body:**

The flicked marble has a long curved trip. The dropped one falls straight down. Make a guess.

After the reveal:

<b>They land together</b>, after 1.0 s. Moving sideways does not change how fast a thing falls. The flicked marble falls exactly like the dropped one, while it also moves across.

**Changes:** `− the questions` · `+ "Which lands first?"` · `~ (after you answer) both marbles land together`

**Metrics:** t = ? (after the answer: 1.0 s) · x = ? · y = 4.9 m (after the answer: 0 m)

**Interaction:** `predict`: "Which marble reaches the ground first?" Choices: (a) "The dropped one: the flicked one has further to go" (b) "The flicked one: it is moving faster" (c) "They land together" ✔. Hint for (a): "The extra distance is all sideways. Down is still 4.9 m for both, and gravity pulls both the same." Hint for (b): "Its speed is all sideways. At the start neither marble is moving downwards at all."

### Step 3 · Frame by frame · explore

**Title:** Across and down, at the same time

**Scene:** Strobe picture: faint copies of both marbles every 0.2 s up to the chosen time, the marbles themselves at that time, and a dashed `segment` joining them (they are always at the same height). The flicked marble's whole path is a faint dashed curve. On the right a `panel` "After 0.6 s": "Both have fallen 1.76 m", "Across: 1.8 m", "Speed across: 3 m/s, always", "Speed down: 5.9 m/s" (highlighted). A slider picks the time.

**Body:**

Drag the slider to step through the fall. Look along the dashed line: the two marbles are <b>always at the same height</b>.

The flicked marble's copies are equally spaced across, 0.6 m every 0.2 s, because it keeps its 3 m/s sideways. Downwards the gaps grow, exactly as for the dropped marble, because it gains 9.8 m/s of downward speed every second.

**Callout (warn):** Nothing pushes the marble forward once it leaves Kabir's fingers. The only force on it is gravity, straight down. It keeps its 3 m/s across because no force changes it: Newton's first law.

**Changes:** `− the question` · `+ strobe copies every 0.2 s` · `+ time slider and readout`

**Metrics:** t = 0.6 s · x = 1.8 m · y = 3.14 m (live: 0.2 s → 0.6 m, 4.70 m; 1.0 s → 3.0 m, 0 m)

**Interaction:** `slider`: "Time (s)", 0.2 to 1.0 in steps of 0.1, starts at 0.6. The marbles, the joining line, the copies, the panel and the metrics update.

### Step 4 · Two motions, one clock · derive

**Title:** Find the time from the fall, then the distance across

**Scene:** Both marbles on the ground; the flicked marble's path drawn solid (tone `result`). A dimension arrow along the ground from below the release point to the landing point: "3.0 m". On the right a `panel` "Two motions, one clock": "Down: $h = \tfrac12 g t^2$", "$4.9 = 4.9\,t^2$, so $t = 1.0$ s", "Across, steady: $x = u t$", "$x = 3 \times 1.0 = 3.0$ m" (highlighted).

**Body:**

Treat the two motions separately. <b>The fall decides the time.</b> Down, the marble is in free fall from 4.9 m: $4.9 = \tfrac12 \times 9.8 \times t^2$, so $t^2 = 1$ and $t = 1.0$ s.

Across, it moves at a steady 3 m/s for that same 1.0 s: $x = 3\ \text{m/s} \times 1.0\ \text{s} = 3.0$ m. The two motions share only the clock.

**Callout (tip):** Flick it twice as hard, at 6 m/s, and it still lands after 1.0 s, but 6.0 m out.

**Changes:** `− strobe copies and slider` · `+ the whole path and the 3.0 m landing distance` · `+ working`

**Metrics:** t = 1.0 s · x = 3.0 m · y = 0 m

### Step 5 · A kick at an angle · derive

**Title:** Split the kick into across and up

**Scene:** Everything goes. A football field, side view, 10.5 scene units per metre: ground (`segment`, y 390), a player (`counter` person) at the left and the ball at the launch point. The ball's path for a 30° kick (`plot`, tone `result`), a dashed line from the top of the path down to the ground, `text` "top 5.10 m" above it, and a dimension arrow along the ground "35.3 m". Top left, `text` "The kick, split" and a velocity triangle (scale 5.2 units per m/s): the kick `vector` 20 m/s at 30° (accent), with dashed components labelled "17.3 m/s" (across) and "10.0 m/s" (up). On the right a `panel` "Kick: 20 m/s at 30°": "$u_x = 20\cos 30° = 17.3$ m/s", "$u_y = 20\sin 30° = 10.0$ m/s", "Time: $2 \times \dfrac{10.0}{9.8} = 2.04$ s", "Range: $17.3 \times 2.04 = 35.3$ m" (highlighted), "Top: $\dfrac{10.0^2}{2 \times 9.8} = 5.10$ m".

**Body:**

Meera kicks a football at 20 m/s, 30° above the grass. Split the velocity into parts at right angles: <b>17.3 m/s across and 10.0 m/s up</b>.

The up part acts like a ball thrown straight up at 10.0 m/s: it rises for 10.0 ÷ 9.8 = 1.02 s and falls for the same time, so the ball is in the air for 2.04 s. All that time it moves across at a steady 17.3 m/s: 17.3 × 2.04 = 35.3 m.

**Changes:** `− terrace and marbles` · `+ a football kicked at 20 m/s, 30°` · `+ the kick split into parts` · `+ working`

**Metrics:** t = 2.04 s · x = 35.3 m · y = 5.10 m

### Step 6 · Change the angle · explore

**Title:** Which angle kicks furthest?

**Scene:** The velocity triangle goes. The path, the top marker and the range arrow follow the slider. The `panel` becomes "Kick at 20 m/s": "Angle: 30°", "In the air: 2.04 s", "Range: 35.3 m" (highlighted), "Top: 5.10 m".

**Body:**

Same speed, 20 m/s, but now you choose the angle. Drag the slider and watch where the ball lands.

Low kicks are fast across but come down quickly. High kicks stay up long but move across slowly. <b>45° goes furthest: 40.8 m.</b> And 30° and 60° land at the same spot, 35.3 m away, though the 60° kick climbs three times as high.

**Callout (tip):** Two angles that add up to 90°, like 30° and 60° or 15° and 75°, give the same range. With real air the best angle is a little less than 45°, and the path comes down more steeply than it went up.

**Changes:** `− the velocity triangle` · `+ angle slider` · `~ path, range and height follow the angle`

**Metrics:** t = 2.04 s · x = 35.3 m · y = 5.10 m (live: 15° → 1.06 s, 20.4 m, 1.37 m; 45° → 2.89 s, 40.8 m, 10.2 m; 60° → 3.53 s, 35.3 m, 15.3 m; 80° → 4.02 s, 14.0 m, 19.8 m)

**Interaction:** `slider`: "Kick angle (°)", 10 to 80 in steps of 5, starts at 30. The path, the top marker, the range arrow, the panel and the metrics update.

### Step 7 · At the top · predict

**Title:** How fast is the ball moving at the top?

**Scene:** Back to the 30° path. The ball at the top of the path (17.7 m across, 5.10 m up), with a big "?" beside it (tone `unknown`). On the right a `panel` "At the top": "up part: ?", "across part: ?", "speed: ?". After the reveal: faint copies of the ball at 0, 0.51, 1.53 and 2.04 s, each with its velocity `vector` and dashed components (the across parts all the same length; the up parts +10, +5, −5, −10 m/s), a flat arrow "17.3 m/s" at the top, and the panel reads "up part: 0 m/s", "across part: 17.3 m/s", "speed: 17.3 m/s" (highlighted), "acceleration: 9.8 m/s² down".

**Body:**

At the top of its path the ball stops rising and starts to come down. At that instant, what is its velocity?

After the reveal:

At the top the up part has run out, but the across part is still <b>17.3 m/s</b>: the ball moves straight across, at its slowest speed of the whole flight. Its acceleration is still 9.8 m/s² downwards, as in any free fall.

**Callout (insight):** On the way down the up part comes back, now pointing down. The ball lands at 20 m/s, 30° below the horizontal: the kick in a mirror.

**Changes:** `− angle slider` · `+ the ball at the top` · `~ (after you answer) velocity arrows along the path`

**Metrics:** t = 1.02 s · x = 17.7 m · y = 5.10 m

**Interaction:** `predict`: "At the very top, the ball's velocity is…" Choices: (a) "0 m/s: it stops for an instant" (b) "17.3 m/s, straight across" ✔ (c) "10.0 m/s, straight up" (d) "20 m/s: the speed never changes". Hint for (a): "Only the upward part of the velocity runs out. Nothing has changed the across part." Hint for (c): "At the top the ball has stopped rising, so its up part is 0 there." Hint for (d): "The up part shrinks on the way up, so the ball slows down until it reaches the top."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The 30° path with the velocity arrows from step 7 on the left, beside a `panel` of rules.

**Body:**

- A projectile does <b>two motions at once</b>: steady across, free fall down.
- A ball thrown sideways and a ball dropped from the same height <b>land together</b>.
- The fall decides the time. Then distance across = speed across × time.
- Split a launch velocity: $u_x = u\cos\theta$ across, $u_y = u\sin\theta$ up.
- With no air, 45° gives the longest range; 30° and 60° land at the same place.
- At the top, the velocity is not zero: it is the across part.

**Callout (next):** Next: a path that curves for ever without landing. Moving in a circle.

**Changes:** `− top-of-path readout` · `+ recap card`

**Metrics:** t = 2.04 s · x = 35.3 m · y = 5.10 m

## Recap

- Projectile = steady motion across + free fall down, sharing one clock.
- Thrown sideways and dropped from the same height → they land together.
- Time from the vertical motion; range = $u_x \times t$.
- $u_x = u\cos\theta$, $u_y = u\sin\theta$; time in the air $= 2u_y / g$; top $= u_y^2 / 2g$.
- 45° goes furthest (no air); angles adding to 90° share a range.
- At the top, velocity = $u_x$, acceleration = $g$ down.

## Practice

1. A ball rolls off a table 1.225 m high at 2 m/s. How long does it fall, and how far from the table does it land? — **Answer:** 0.5 s; 1.0 m — _Why:_ $1.225 = 4.9t^2$ gives $t^2 = 0.25$, $t = 0.5$ s; across $2 \times 0.5 = 1.0$ m.
2. A stone is thrown horizontally at 10 m/s from a cliff 19.6 m high. When and where does it land? — **Answer:** after 2.0 s, 20 m from the foot of the cliff — _Why:_ $19.6 = 4.9t^2$ gives $t^2 = 4$, $t = 2.0$ s; across $10 \times 2.0 = 20$ m.
3. A ball kicked at 15° lands 20 m away. Which other angle, at the same speed, lands it in the same place? — **Answer:** 75° — _Why:_ angles that add up to 90° give the same range (no air).
4. A batter hits a cricket ball at 30 m/s, 30° above the ground. How long is it in the air, and does it clear a boundary 70 m away? (Ignore air and the bat's height.) — **Answer:** 3.06 s; yes, it lands 79.5 m away — _Why:_ $u_y = 30\sin 30° = 15$ m/s, time $2 \times 15 / 9.8 = 3.06$ s; $u_x = 30\cos 30° = 26.0$ m/s, range $26.0 \times 3.06 = 79.5$ m.
5. A ball is thrown at 20 m/s, 60° above the horizontal. What is its speed at the top of its path? — **Answer:** 10 m/s — _Why:_ at the top only the across part is left: $20\cos 60° = 10$ m/s.

## Visuals needed

- `counter`: Kabir and the footballer (style person), the two marbles and the football, faint copies for strobe pictures (stable ids `mD`, `mF`, `ball`; copies `gD0`–`gD4`, `gF0`–`gF4`, `g0`–`g4`).
- `polygon`: the house; `segment`: ground, dimension arrows, the "same height" line.
- `plot`: projectile paths on a metre frame (the terrace frame, 64 units per m; the field frame, 10.5 units per m).
- `vector`: the kick split into components; velocity arrows with dashed components along the path (on a scene-unit frame).
- `panel`: the strobe readout, the two-motions working, the kick working, the angle readout, the top-of-path readout, recap.
- `body` and `trail` (future kit `physics-2d`): projectiles with strobe trails. Until then, counters with `alpha`.

## Next up

`circular-motion`: a path that curves for ever without landing: the velocity keeps turning, and the speed is measured as an angle per second.
