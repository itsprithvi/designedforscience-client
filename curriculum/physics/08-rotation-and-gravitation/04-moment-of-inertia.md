---
id: moment-of-inertia
module: 08-rotation-and-gravitation
title: 'Moment of inertia: why mass far out is harder to spin'
summary: Two rods carry the same two 2 kg balls and get the same twist. Why does one spin up four times faster than the other?
level: intermediate
minutes: 9
requires: [rotational-motion, torque]
curricula: [CBSE 11, ISC 11, TN 11, A-level]
---

# Moment of inertia: why mass far out is harder to spin

## Why this matters

Mass tells you how hard something is to speed up in a straight line. For spinning, the amount of mass is not enough: where it sits matters even more. Flywheels, potter's wheels, wheels on a racing bicycle and a tightrope walker's long pole all depend on one quantity, the moment of inertia. With it, the turning version of $F = ma$ becomes $\tau = I\alpha$.

## Goals

1. See that the same mass, placed farther from the axle, is harder to spin up (ticks at step 2)
2. See that twice the distance gives a quarter of the angular acceleration (ticks at step 3)
3. Derive $I = \sum m r^2$ and $\tau = I\alpha$ (ticks at step 4)
4. Compare a ring, a disc and a ball, and see that $I$ depends on the axis (ticks at step 6)
5. Use $\tau = I\alpha$ to find how fast a potter's wheel spins up (ticks at step 7)

## Misconceptions this lesson fixes

- **Same mass, same resistance to spinning** → both rods carry 4 kg, yet rod B spins up 4 times more slowly (steps 2–3).
- **Mass farther out helps, like a longer lever** → the twist is the same; the far balls have to move faster, so they need more torque (steps 2 and 4).
- **An object has one moment of inertia** → the same rod has 1.0 kg·m² about its middle and 2.0 kg·m² about one end (step 6).

## Metrics (HUD)

| key   | label                | meaning                                                |
| ----- | -------------------- | ------------------------------------------------------ |
| tau   | Torque               | the steady twist on the axle, in N·m                   |
| mass  | Mass                 | the total mass that spins, in kg                       |
| I     | Moment of inertia    | how hard it is to spin up, $\sum m r^2$, in kg·m²      |
| alpha | Angular acceleration | how many rad/s the spin rate gains each second, rad/s² |

Top view; a light 1 m rod (its own mass ignored) turns on an axle at its middle; two 2 kg balls, one each side, at distance $r$. Scene scale 300 units per metre. Torque 2 N·m; friction ignored. Checked values (python3): $I = 2 \times 2 \times r^2 = 4r^2$, $\alpha = 2 \div I$. $r$ = 0.10 → 0.04 kg·m², 50.0 rad/s²; 0.15 → 0.09, 22.2; 0.20 → 0.16, 12.5; 0.25 → 0.25, 8.0; 0.30 → 0.36, 5.6; 0.35 → 0.49, 4.1; 0.40 → 0.64, 3.1; 0.45 → 0.81, 2.5; 0.50 → 1.00, 2.0. Angle turned in the first 0.5 s, $\tfrac12\alpha t^2$: 0.25 m → 1 rad = 57°; 0.50 m → 0.25 rad = 14°; 0.10 m → 358°. Spin rate after 1 s: 8 and 2 rad/s. Shapes, $M = 2$ kg, $R = 0.3$ m: ring $MR^2 = 0.18$, disc $\tfrac12 MR^2 = 0.09$, solid ball $\tfrac25 MR^2 = 0.072$ kg·m²; with 2 N·m: 11.1, 22.2, 27.8 rad/s². Rod B about its middle: $2 \times 0.5^2 + 2 \times 0.5^2 = 1.0$; about one end: $2 \times 0^2 + 2 \times 1^2 = 2.0$ kg·m²; with 2 N·m: 2 and 1 rad/s². Potter's wheel: 20 kg disc, $R = 0.3$ m, $I = \tfrac12 \times 20 \times 0.09 = 0.9$ kg·m²; 15 N at the rim → $\tau = 15 \times 0.3 = 4.5$ N·m; $\alpha = 4.5 \div 0.9 = 5$ rad/s²; after 2 s, $\omega = 10$ rad/s $= 1.59$ turns/s ≈ 95 turns a minute.

## Storyboard

### Step 1 · Same balls, same twist · problem

**Title:** Which rod spins up faster?

**Scene:** Two rods seen from above, side by side. Rod A centred at (200, 190), rod B at (600, 190); each a light rod (`segment`, 300 units = 1 m) on an axle (`counter`, muted). On A the two balls (`counter`, accent, r 16) sit 0.25 m from the axle (75 units); on B they sit at the ends, 0.5 m out (150 units). A curved arrow (`arc`) round each axle labelled "2 N·m". Below each: "A: balls 0.25 m out" and "B: balls 0.5 m out". At the top: "each ball 2 kg". At the bottom: `text` "Which spins up faster?".

**Body:**

Two light rods turn on axles at their middles. Each carries the same two 2 kg balls, so each has <b>4 kg</b> to spin. On rod A the balls sit 0.25 m from the axle; on rod B they sit at the ends, 0.5 m out.

A small motor gives each axle the same steady twist: a torque of 2 N·m. Ignore friction and the rods' own mass.

**Callout (concept):** Recall: angular acceleration, $\alpha$ (alpha), is how fast the spin rate grows: how many rad/s it gains each second. Its unit is rad/s².

**Changes:** `+ two rods, seen from above` · `+ two 2 kg balls on each` · `+ the same 2 N·m twist on each`

**Metrics:** tau = 2 N·m · mass = 4 kg · I = ? · alpha = ?

### Step 2 · Your guess · predict

**Title:** Same mass, same twist: same spin?

**Scene:** As step 1; the question text goes. After the reveal: both rods turn from rest for 0.5 s; a dashed start line and an `angle` mark show what each turned. Under A: "turned 57° in 0.5 s" and "after 1 s: 8 rad/s"; under B: "turned 14° in 0.5 s" and "after 1 s: 2 rad/s" (tone `result`).

**Body:**

Both rods start at rest and get the same 2 N·m. Which spins up faster?

After the reveal:

<b>Rod A, four times faster.</b> In the first half second it turns 57°; rod B turns only 14°. After 1 s, A spins at 8 rad/s and B at 2 rad/s.

Same mass, same twist, yet B is four times harder to spin up. For turning, it matters <b>where</b> the mass is, not only how much there is.

**Changes:** `− the question` · `~ (after you answer) both rods turn for 0.5 s`

**Metrics:** tau = 2 N·m · mass = 4 kg · I = ? · alpha = ? (after the answer: A 8, B 2 rad/s²)

**Interaction:** `predict`: "Which rod spins up faster?" Choices: (a) "both the same: they have the same mass" (b) "rod B: balls far out act like longer levers" (c) "rod A, with the balls near the axle" ✔. Hint for (a): "The mass is the same, but in B it sits farther from the axle. For turning, that matters." Hint for (b): "A longer lever helps the force that twists. Here the twist is the same 2 N·m. Balls far out have farther to go each turn."

### Step 3 · Slide the balls · explore

**Title:** Twice as far out, four times harder

**Scene:** One rod, centred at (250, 210), with the balls at the slider's distance; rod B's twin and the labels go. The rod is shown turned by the angle it turns in the first 0.5 s (dashed start line, `angle` mark). On the right a `panel` (x 470) titled "Torque 2 N·m": "Balls from the axle: 0.25 m", "Turns in 0.5 s: 57°", "Angular acceleration: 8.0 rad/s²" (highlighted).

**Body:**

Drag the slider to move both balls along the rod. The torque stays 2 N·m.

At 0.25 m the rod gains 8 rad/s every second; at 0.5 m, only 2. <b>Twice the distance, a quarter of the angular acceleration.</b> At 0.1 m it nearly makes a full turn in the first half second.

**Changes:** `− rod A` · `~ one rod, balls at the slider's distance` · `+ distance slider`

**Metrics:** tau = 2 N·m · mass = 4 kg · I = ? · alpha = 8.0 rad/s² (live: 0.10 m → 50.0, 0.50 m → 2.0 rad/s²)

**Interaction:** `slider`: "Balls from the axle (m)", 0.10–0.50 in steps of 0.05, starts at 0.25. The balls, the turned rod, the angle mark, the panel and alpha update live.

### Step 4 · Why r squared · derive

**Title:** $\tau = I\alpha$, with $I = \sum m r^2$

**Scene:** The slider goes. Rod B (balls at 0.5 m) at (250, 210), level. On the right ball a force arrow (`segment`, accent) pointing up the page, at right angles to the rod, labelled "$F$". A dashed `arc` from the ball shows its circular path, labelled "$a = \alpha r$". On the right a `panel` "One ball, mass $m$, at $r$": "along its path: $a = \alpha r$", "force needed: $F = ma = m\alpha r$", "torque needed: $\tau = F r = m r^2 \alpha$", "two balls: $\tau = (\sum m r^2)\,\alpha$", "$I = \sum m r^2$, so $\tau = I\alpha$" (highlighted).

**Body:**

Each ball moves round a circle. If the spin rate gains $\alpha$ each second, the ball's speed gains $\alpha r$ (from $v = \omega r$). Twice as far out, it must speed up twice as much, so it needs twice the force: $F = m\alpha r$.

That force acts at distance $r$, so its torque is $F r = m r^2 \alpha$. <b>One $r$ for the extra speed, one for the lever.</b> Add up every ball and $\tau = I\alpha$, where $I = \sum m r^2$ is the <b>moment of inertia</b>, in kg·m².

Rod A: $I = 2 \times 2 \times 0.25^2 = 0.25$ kg·m², $\alpha = 2 \div 0.25 = 8$ rad/s². Rod B: $I = 1.0$, $\alpha = 2$ rad/s².

**Callout (insight):** $\tau = I\alpha$ is $F = ma$ for turning: torque in place of force, angular acceleration in place of acceleration, moment of inertia in place of mass.

**Changes:** `− distance slider` · `+ force on one ball and its path` · `+ working: $I = \sum m r^2$`

**Metrics:** tau = 2 N·m · mass = 4 kg · I = 1.0 kg·m² · alpha = 2.0 rad/s²

### Step 5 · Ring, disc or ball · explore

**Title:** Same mass, different shapes

**Scene:** The rod goes. One shape at (250, 220), radius 0.3 m drawn as 150 units, chosen by a toggle: a ring (`circle`, thick, with 16 small `counter`s on the rim), a disc (`circle`, filled, with `counter`s spread evenly over it) or a solid ball (`circle`, filled, `counter`s bunched towards the middle as seen from above). A dot at the centre marks the axle, and "2 kg, radius 0.3 m" underneath. On the right a `panel`: "Ring: $I = MR^2$", "$I = 2 \times 0.3^2 = 0.18$ kg·m²", "With 2 N·m: $\alpha$ = 11.1 rad/s²".

**Body:**

Each shape has mass 2 kg and radius 0.3 m, spinning about an axle through its centre. Switch between them.

In a ring every bit of mass is at the rim, so $I = MR^2$. A disc has much of its mass nearer the middle: adding up $m r^2$ for all its bits (a job for calculus) gives $I = \tfrac12 MR^2$, half as much. A solid ball has even more mass near the axle: $I = \tfrac25 MR^2$.

**Callout (concept):** Moment of inertia measures how the mass is spread out around the axis, not only how much mass there is.

**Changes:** `− the rod` · `+ ring, disc or ball, 2 kg` · `+ toggle`

**Metrics:** tau = 2 N·m · mass = 2 kg · I = 0.18 kg·m² · alpha = 11.1 rad/s² (live: disc 0.09 kg·m², 22.2 rad/s²; ball 0.072 kg·m², 27.8 rad/s²)

**Interaction:** `toggle`: "Shape": ring / disc / solid ball (starts on ring). The shape, the dots, the panel and the metrics update.

### Step 6 · Which axle? · insight

**Title:** Change the axle, change $I$

**Scene:** The shape goes. Rod B twice, side by side and level: on the left (centred at 200, 190) turning about its middle, on the right (axle at 470, 190, rod reaching to 770) turning about one end, each with a curved arrow round its axle. Under the left: "about the middle", "$2 \times 0.5^2 + 2 \times 0.5^2 = 1.0$ kg·m²"; under the right: "about one end", "$2 \times 0^2 + 2 \times 1^2 = 2.0$ kg·m²". At the bottom: "Same 2 N·m: 2 rad/s² and 1 rad/s²".

**Body:**

Take rod B and move the axle to one end. The ball at the axle now has $r = 0$ and adds nothing; the other is 1 m out and adds $2 \times 1^2 = 2$ kg·m².

About its middle the rod has $I = 1.0$ kg·m²; about one end, <b>2.0 kg·m²</b>. The same 2 N·m now gives only 1 rad/s².

**Callout (warn):** An object doesn't have one moment of inertia, the way it has one mass. $I$ depends on the axis it turns about, so always say which axis.

**Changes:** `− shapes` · `+ rod B about its middle` · `+ rod B about one end`

**Metrics:** tau = 2 N·m · mass = 4 kg · I = 2.0 kg·m² (about one end) · alpha = 1.0 rad/s²

### Step 7 · A potter's wheel · technique

**Title:** How fast does the potter's wheel spin up?

**Scene:** The rods go. Top view of a potter's wheel: a solid stone disc (`circle`, filled, muted) at (230, 220), radius 0.3 m drawn as 150 units, with a lump of clay (`counter`, accent) in the middle and an axle dot. A force arrow (`segment`, accent) along the rim at the right edge, pointing up the page: "15 N". A radius line labelled "0.3 m". A curved arrow shows the wheel turning. On the right a `panel` (x 450): "$I = \tfrac12 \times 20 \times 0.3^2 = 0.9$ kg·m²", "$\tau = F r = 15 \times 0.3 = 4.5$ N·m", "$\alpha = \tau \div I = 4.5 \div 0.9 = 5$ rad/s²", "after 2 s: $\omega = 5 \times 2 = 10$ rad/s", "≈ 1.6 turns each second" (highlighted).

**Body:**

A potter's wheel is a solid stone disc of 20 kg and radius 0.3 m. The potter pushes its rim with 15 N, along the edge. Ignore friction.

Its moment of inertia is $\tfrac12 MR^2 = 0.9$ kg·m². The push gives $\tau = 15 \times 0.3 = 4.5$ N·m, so $\alpha = 4.5 \div 0.9 = 5$ rad/s². The spin rate grows by 5 rad/s every second: after 2 s it is <b>10 rad/s</b>, about 95 turns a minute.

**Callout (tip):** Units check: N·m ÷ kg·m² = (kg·m/s²)·m ÷ (kg·m²) = 1/s², which is rad/s² (a radian has no real unit).

**Changes:** `− rods` · `+ potter's wheel with a 15 N push` · `+ working`

**Metrics:** tau = 4.5 N·m · mass = 20 kg · I = 0.9 kg·m² · alpha = 5 rad/s²

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Rods A and B side by side as in step 1, with "8 rad/s²" under A and "2 rad/s²" under B, and a `panel` of rules underneath.

**Body:**

- For turning, <b>where</b> the mass is matters, not only how much.
- Moment of inertia: $I = \sum m r^2$, in kg·m². Twice as far out, four times the $I$.
- Turning version of $F = ma$: $\tau = I\alpha$.
- Ring $MR^2$, disc $\tfrac12 MR^2$, solid ball $\tfrac25 MR^2$, each about its centre.
- $I$ depends on the axis: rod B has 1.0 kg·m² about its middle, 2.0 about one end.

**Callout (next):** Next: what happens when a spinning thing pulls its mass inwards? The spinning skater.

**Changes:** `− potter's wheel` · `+ rods A and B` · `+ recap card`

**Metrics:** tau = 2 N·m · mass = 4 kg · I = 0.25 and 1.0 kg·m² · alpha = 8 and 2 rad/s²

## Recap

- $I = \sum m r^2$ (kg·m²): mass far from the axis counts much more.
- $\tau = I\alpha$, the turning version of $F = ma$.
- Ring $MR^2$, disc $\tfrac12 MR^2$, solid ball $\tfrac25 MR^2$.
- $I$ depends on the axis.

## Practice

1. A 3 kg ball sits on a light rod 0.4 m from the axle. What is its moment of inertia? — **Answer:** 0.48 kg·m² — _Why:_ $I = m r^2 = 3 \times 0.4^2 = 3 \times 0.16 = 0.48$ kg·m².
2. A wheel has $I = 0.5$ kg·m². A torque of 2 N·m acts on it. What is its angular acceleration? — **Answer:** 4 rad/s² — _Why:_ $\alpha = \tau \div I = 2 \div 0.5 = 4$ rad/s².
3. Two 1 kg balls sit 0.2 m either side of an axle. They are moved out to 0.6 m. How many times bigger is $I$? — **Answer:** 9 times — _Why:_ $I$ goes from $2 \times 1 \times 0.2^2 = 0.08$ to $2 \times 1 \times 0.6^2 = 0.72$ kg·m²; 3 times the distance gives $3^2 = 9$ times the $I$.
4. A ring and a disc each have mass 4 kg and radius 0.5 m. Find each moment of inertia about the centre. — **Answer:** ring 1.0 kg·m², disc 0.5 kg·m² — _Why:_ ring $MR^2 = 4 \times 0.25 = 1.0$; disc $\tfrac12 MR^2 = 0.5$ kg·m².
5. A merry-go-round is a solid disc of 200 kg and radius 1.5 m. A child pushes its rim, along the edge, with 50 N. Ignoring friction, how fast is it spinning after 6 s from rest? — **Answer:** 2 rad/s — _Why:_ $I = \tfrac12 \times 200 \times 1.5^2 = 225$ kg·m²; $\tau = 50 \times 1.5 = 75$ N·m; $\alpha = 75 \div 225 = \tfrac13$ rad/s²; $\omega = \alpha t = \tfrac13 \times 6 = 2$ rad/s.

## Visuals needed

- `body` (rod with balls, from math-2d pieces): a `segment` rod on a `counter` axle with two `counter` balls, all turned together with `turn` + `origin`.
- `arc` with arrow: the twist round each axle; the ball's circular path.
- `angle` + dashed `segment`: the angle turned from the start line.
- `circle` + `counter`s: ring, disc and ball with dots showing where the mass is; the potter's wheel.
- `panel`: live readouts, derivation, worked example, recap.

## Next up

`angular-momentum`: with no outside torque, $I\omega$ stays the same, so a skater who pulls her arms in (smaller $I$) must spin faster.
