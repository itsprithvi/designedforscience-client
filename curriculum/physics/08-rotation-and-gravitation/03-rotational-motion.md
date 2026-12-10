---
id: rotational-motion
module: 08-rotation-and-gravitation
title: Angular velocity and angular acceleration
summary: Switch on a ceiling fan and it takes a few seconds to reach full speed. How many turns does it make on the way?
level: intermediate
minutes: 9
requires: [circular-motion, equations-of-motion]
curricula: [CBSE 11, ISC 11, TN 11, A-level]
---

# Angular velocity and angular acceleration

## Why this matters

Fans, wheels, washing-machine drums and potter's wheels all speed up and slow down as they spin. You already know how to describe a car speeding up along a road. Turning works the same way: swap distance for angle, and the three equations of motion you know already describe every spinning thing.

## Goals

1. Find the angular acceleration $\alpha = \Delta\omega / \Delta t$, in rad/s² (ticks at step 3)
2. Give angular velocity a direction: which way something turns (ticks at step 3)
3. Use the equations of motion for turning, in radians (ticks at step 5)
4. Link spin to a point's motion: $v = \omega r$ and $a = \alpha r$ (ticks at step 6)

## Misconceptions this lesson fixes

- **Angle turned = top angular velocity × time** → the fan was slower for most of the 6 s, so it turns 90 rad, not 180 rad (step 4).
- **Points farther out spin up faster** → every point shares one $\omega$ and one $\alpha$; only their speeds differ, $v = \omega r$ (step 6).
- **Turns or degrees work in the equations** → the rotational equations need radians; convert to turns at the end (step 5).

## Metrics (HUD)

| key   | label                | meaning                                        |
| ----- | -------------------- | ---------------------------------------------- |
| t     | Time                 | time since the switch was flicked, in seconds  |
| w     | Angular velocity     | how fast the fan turns, $\omega$, in rad/s     |
| alpha | Angular acceleration | how fast $\omega$ changes, $\alpha$, in rad/s² |
| theta | Angle turned         | the angle turned since the switch, in radians  |

Fan seen from below: centre (190, 225), blade tips 0.60 m out drawn at 150 scene units (250 units per metre). Speeding up: $\omega_0 = 0$, $\omega = 30$ rad/s after $t = 6$ s. Checked values (python3): full speed $30 \times 60 \div 2\pi = 286$ turns a minute. $\alpha = (30 - 0) \div 6 = 5$ rad/s². $\omega = 5t$: 0, 5, 10, 15, 20, 25, 30 rad/s at $t$ = 0–6 s. $\theta = \tfrac12 \times 5 \times t^2$: 0, 2.5, 10, 22.5, 40, 62.5, 90 rad (0, 0.40, 1.59, 3.58, 6.37, 9.95, 14.32 turns). Area under the graph $\tfrac12 \times 6 \times 30 = 90$ rad; wrong guess $30 \times 6 = 180$ rad (28.6 turns). Check $\omega^2 = 0 + 2 \times 5 \times 90 = 900$, $\omega = 30$ rad/s. At $t = 2$ s ($\omega = 10$ rad/s): $v = 10r$ and $a = 5r$; $r$ = 0.2 → 2.0 m/s, 1.0 m/s²; 0.3 → 3.0, 1.5; 0.4 → 4.0, 2.0; 0.5 → 5.0, 2.5; 0.6 → 6.0 m/s, 3.0 m/s². Stopping: 30 rad/s to 0 in 15 s, $\alpha = -2$ rad/s²; $0 = 900 - 4\theta$, $\theta = 225$ rad $= 35.8$ turns; area $\tfrac12 \times 15 \times 30 = 225$ rad; $225 \div 90 = 2.5$.

## Storyboard

### Step 1 · Fan switched on · problem

**Title:** How many turns does the fan make while it speeds up?

**Scene:** A ceiling fan seen from below (`circle` hub at (190, 225), three blade `polygon`s 0.60 m long, one blade tone `accent` so you can follow it), labelled "seen from below". On the right, `text` "From rest to 30 rad/s in 6 s" and "Turns on the way: ?" (tone `unknown`).

**Body:**

Meena switches on the ceiling fan. It starts from rest and speeds up steadily, reaching full speed, 30 rad/s (radians per second), after 6 s. That is about 286 turns a minute.

<b>How many turns does the fan make while it is speeding up?</b>

**Callout (concept):** Remember radians from circular motion: one full turn is $2\pi$ rad, about 6.28 rad.

**Changes:** `+ ceiling fan, seen from below` · `+ the question`

**Metrics:** t = 6 s · w = 30 rad/s · alpha = ? · theta = ?

### Step 2 · Speeding up · explore

**Title:** Watch the angular velocity grow

**Scene:** The question text goes. On the right, `axes` "time (s)" 0–6 and "ω (rad/s)" 0–30, with a `plot` line from (0, 0) to the slider's time and a `point` at its end. Below, a `panel` "After 2 s": "$\omega$ = 10 rad/s", "gain: 5 rad/s every second". The fan blades turn to the angle reached at that time.

**Body:**

Drag the slider to run time forward. Every second, the fan's angular velocity grows by the same amount: <b>5 rad/s every second</b>.

On a graph of angular velocity against time this makes a straight line, like the velocity of a car speeding up steadily.

**Changes:** `− question` · `+ ω–t graph` · `+ time slider`

**Metrics:** t = 2 s · w = 10 rad/s · alpha = ? · theta = ? (live: 0 s → 0, 4 s → 20, 6 s → 30 rad/s)

**Interaction:** `slider`: time, 0–6 s in steps of 1 s (starts at 2 s). The fan, the line, its end point, the panel and the metrics update live.

### Step 3 · Angular acceleration · derive

**Title:** Angular acceleration = change in ω ÷ time

**Scene:** The slider goes; the line runs all the way to (6 s, 30 rad/s). A slope triangle (dashed `segment`s) from (2 s, 10 rad/s) to (6 s, 10 rad/s) to (6 s, 30 rad/s), labelled "4 s" and "20 rad/s". A curved `arc` arrow round the fan (anticlockwise) labelled "ω". The `panel` becomes "Angular acceleration": "$\alpha = \dfrac{\Delta\omega}{\Delta t}$", "$= \dfrac{20\ \text{rad/s}}{4\ \text{s}} = 5\ \text{rad/s}^2$", "the slope of the ω–t graph".

**Body:**

How fast the angular velocity changes is the <b>angular acceleration</b>, $\alpha$ (the Greek letter alpha): $\alpha = \Delta\omega \div \Delta t$. For the fan, $\alpha = (30 - 0) \div 6 = 5$ rad/s². It is the slope of the graph.

Angular <b>velocity</b> also has a direction: which way it turns. Call anticlockwise positive and clockwise negative. When a fan slows down, $\alpha$ has the opposite sign to $\omega$.

**Callout (concept):** Physicists draw $\omega$ as an arrow along the axle. Curl the fingers of your right hand the way it turns: your thumb points along $\omega$. This fan turns anticlockwise as you look up at it, so $\omega$ points down, towards you.

**Changes:** `− slider` · `+ slope triangle` · `+ turning arrow ω` · `+ angular acceleration working`

**Metrics:** t = 6 s · w = 30 rad/s · alpha = 5 rad/s² · theta = ?

### Step 4 · Your guess · predict

**Title:** How many turns in those 6 s?

**Scene:** The slope triangle goes. The `panel` becomes "In 6 s": "start: 0 rad/s", "end: 30 rad/s", "angle turned: ? rad". After the reveal: the triangle under the line is shaded (`polygon`, tone `result`) and labelled "90 rad", and the panel reads "average: (0 + 30) ÷ 2 = 15 rad/s", "angle: 15 × 6 = 90 rad", "turns: 90 ÷ 2π = 14.3".

**Body:**

The fan went from 0 to 30 rad/s in 6 s. Through what angle did it turn?

After the reveal:

Its average angular velocity is $(0 + 30) \div 2 = 15$ rad/s, so in 6 s it turns $15 \times 6 = 90$ rad. That is the <b>area under the graph</b>, the shaded triangle.

In turns: $90 \div 2\pi =$ <b>14.3 turns</b>.

**Changes:** `− slope triangle` · `+ angle turned: ?` · `~ (after you answer) the area under the graph is shaded: 90 rad`

**Metrics:** t = 6 s · w = 30 rad/s · alpha = 5 rad/s² · theta = ? (after the answer: 90 rad)

**Interaction:** `predict`: "While speeding up for 6 s, the fan turns through…" Choices: (a) "180 rad (about 29 turns): 30 rad/s for 6 s" (b) "90 rad (about 14 turns)" ✔ (c) "30 rad (about 5 turns): its top angular velocity". Hint for (a): "It only reached 30 rad/s at the very end. For most of the 6 s it was turning slower." Hint for (c): "30 rad/s says how fast it turns, not how far. The angle also depends on how long it turned."

### Step 5 · Same equations · derive

**Title:** The equations of motion, for turning

**Scene:** The graph goes. On the right, a `table` "Straight line | Turning": "$v = u + at$ | $\omega = \omega_0 + \alpha t$", "$s = ut + \tfrac12 at^2$ | $\theta = \omega_0 t + \tfrac12 \alpha t^2$", "$v^2 = u^2 + 2as$ | $\omega^2 = \omega_0^2 + 2\alpha\theta$". Below it, a `panel` "Check with the fan": "$\theta = 0 + \tfrac12 \times 5 \times 6^2 = 90$ rad ✓", "$\omega^2 = 0 + 2 \times 5 \times 90 = 900$", "$\omega = 30$ rad/s ✓".

**Body:**

Turning with a steady angular acceleration works like moving in a line with a steady acceleration. Swap the letters: distance $s$ → angle $\theta$, velocities $u, v$ → $\omega_0, \omega$, and acceleration $a$ → $\alpha$.

Check with the fan: $\theta = \tfrac12 \times 5 \times 6^2 = 90$ rad, the same as the area. And $\omega^2 = 2 \times 5 \times 90 = 900$, so $\omega = 30$ rad/s ✓.

**Callout (warn):** Use radians in these equations, not degrees or turns. Convert at the end: turns = $\theta \div 2\pi$.

**Changes:** `− graph` · `+ table: straight line and turning` · `+ check with the fan`

**Metrics:** t = 6 s · w = 30 rad/s · alpha = 5 rad/s² · theta = 90 rad

### Step 6 · Hub or tip? · explore

**Title:** Same spin, different speeds

**Scene:** The table and check go. The fan is shown 2 s after switching on, with the marked blade pointing right. A dot (`counter`) on that blade at the slider's distance $r$ from the centre, its circle (dashed `circle`), and a velocity arrow (`segment`, 20 units per m/s) along the circle, labelled with its speed. On the right, a `panel` "At t = 2 s": "Every point: $\omega$ = 10 rad/s", "and $\alpha$ = 5 rad/s²", "This point: r = 0.40 m", "speed $v = \omega r$ = 4.0 m/s", "$a = \alpha r$ = 2.0 m/s²".

**Body:**

Every point on the fan turns through the same angle, so they all share one $\omega$ and one $\alpha$. But a point farther out goes round a bigger circle.

Its speed is $v = \omega r$, and that speed grows by $a = \alpha r$ each second: its <b>tangential acceleration</b>, along the way it is moving. At the 0.60 m tip: $v = 10 \times 0.6 = 6$ m/s, growing by 3 m/s each second.

**Callout (insight):** $a = \alpha r$ comes straight from $v = \omega r$: if $\omega$ grows by 5 rad/s each second, $v$ grows by $5 \times r$ m/s each second.

**Changes:** `− table and check` · `+ a point on the blade` · `+ its speed arrow` · `+ distance slider`

**Metrics:** t = 2 s · w = 10 rad/s · alpha = 5 rad/s² · theta = 10 rad

**Interaction:** `slider`: distance from the centre, 0.20–0.60 m in steps of 0.10 m (starts at 0.40 m). The dot, its circle, the arrow and the panel update live; the metrics stay the same for every point.

### Step 7 · Switching off · technique

**Title:** How far does the fan turn while stopping?

**Scene:** The point, arrow and circle go. On the right, new `axes` "time (s)" 0–15 and "ω (rad/s)" 0–30, with a line from (0, 30) down to (15, 0). Below, a `panel` "Switched off": "$\omega_0$ = 30 rad/s, $\omega$ = 0", "stops after 15 s", "$\alpha$ = (0 − 30) ÷ 15 = −2 rad/s²", "$\theta$ = ? rad". After the answer: the triangle under the line is shaded (tone `result`), labelled "225 rad", and the last panel line becomes "$\theta$ = 225 rad ≈ 35.8 turns".

**Body:**

Meena switches the fan off. It slows steadily from 30 rad/s and stops after 15 s. Its angular acceleration is $(0 - 30) \div 15 = -2$ rad/s²: negative, because it is slowing down.

Use $\omega^2 = \omega_0^2 + 2\alpha\theta$ to find the angle it turns while stopping.

After the answer:

$0 = 30^2 + 2 \times (-2) \times \theta$, so $4\theta = 900$ and $\theta =$ <b>225 rad</b>, about 35.8 turns. That is 2.5 times as many turns as it made speeding up.

**Callout (tip):** Check with the area: the triangle under the graph is $\tfrac12 \times 15 \times 30 = 225$ rad.

**Changes:** `− point and arrow` · `+ ω–t graph for stopping` · `+ the working, angle unknown`

**Metrics:** t = 15 s · w = 0 rad/s · alpha = −2 rad/s² · theta = ? (after the answer: 225 rad)

**Interaction:** `input`: "While stopping, the fan turns through … rad". Answer 225, tolerance 1. Hint for 450: "That's 30 rad/s for the whole 15 s. The fan slows down all the time, so its average is only 15 rad/s." Hint for 112.5: "Check the 2 in $2\alpha\theta$: $2 \times (-2) = -4$, so $4\theta = 900$." Hint for 35.8 (or 36): "That's the number of turns. The question asks for radians." Hint for −225: "The fan keeps turning the same way while it slows, so the angle is positive." Any other answer: "Put $\omega = 0$, $\omega_0 = 30$ and $\alpha = -2$ into $\omega^2 = \omega_0^2 + 2\alpha\theta$, then solve for $\theta$."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The fan with its turning arrow, and a `panel` "Rules" on the right: "$\alpha = \Delta\omega / \Delta t$, in rad/s²", "$\omega = \omega_0 + \alpha t$", "$\theta = \omega_0 t + \tfrac12 \alpha t^2$", "$\omega^2 = \omega_0^2 + 2\alpha\theta$", "$v = \omega r$, $a = \alpha r$".

**Body:**

- <b>Angular velocity</b> $\omega$ is the angle turned each second (rad/s), with a direction: which way it turns.
- <b>Angular acceleration</b> $\alpha = \Delta\omega / \Delta t$, in rad/s². When $\alpha$ and $\omega$ have opposite signs, it is slowing down.
- With a steady $\alpha$: $\omega = \omega_0 + \alpha t$, $\theta = \omega_0 t + \tfrac12\alpha t^2$, $\omega^2 = \omega_0^2 + 2\alpha\theta$, all <b>in radians</b>.
- Every point shares $\omega$ and $\alpha$; a point at radius $r$ has speed $v = \omega r$ and tangential acceleration $a = \alpha r$.
- The fan: 90 rad (14.3 turns) speeding up, 225 rad (35.8 turns) stopping.

**Callout (next):** Next: why is a heavy wheel hard to spin up? It depends on where its mass is: the moment of inertia.

**Changes:** `− stopping graph` · `+ recap card`

**Metrics:** t = 6 s · w = 30 rad/s · alpha = 5 rad/s² · theta = 90 rad

## Recap

- Angular velocity $\omega$ (rad/s) has a size and a direction (anticlockwise or clockwise; along the axle by the right-hand rule).
- Angular acceleration $\alpha = \Delta\omega / \Delta t$ (rad/s²): the slope of the ω–t graph. The area under it is the angle turned.
- $\omega = \omega_0 + \alpha t$; $\theta = \omega_0 t + \tfrac12\alpha t^2$; $\omega^2 = \omega_0^2 + 2\alpha\theta$ (radians).
- At radius $r$: $v = \omega r$, tangential $a = \alpha r$.

## Practice

1. A wheel speeds up from 4 rad/s to 16 rad/s in 3 s. What is its angular acceleration? — **Answer:** 4 rad/s² — _Why:_ $\alpha = (16 - 4) \div 3 = 4$ rad/s².
2. A potter's wheel starts from rest with $\alpha = 2$ rad/s². What is its angular velocity after 5 s, and through what angle has it turned? — **Answer:** 10 rad/s; 25 rad — _Why:_ $\omega = 0 + 2 \times 5 = 10$ rad/s; $\theta = \tfrac12 \times 2 \times 5^2 = 25$ rad.
3. A grinding wheel turning at 50 rad/s is switched off and stops steadily in 10 s. How many turns does it make while stopping? — **Answer:** about 40 turns — _Why:_ average $25$ rad/s × 10 s = 250 rad; $250 \div 2\pi = 39.8$ turns.
4. A bicycle wheel of radius 0.35 m has $\alpha = 4$ rad/s². What is the tangential acceleration of a point on the tyre? How fast is that point moving when $\omega = 10$ rad/s? — **Answer:** 1.4 m/s²; 3.5 m/s — _Why:_ $a = \alpha r = 4 \times 0.35 = 1.4$ m/s²; $v = \omega r = 10 \times 0.35 = 3.5$ m/s.
5. A washing-machine drum speeds up steadily from rest to 1200 turns a minute in 10 s. Find its angular acceleration and the number of turns it makes. — **Answer:** about 12.6 rad/s²; 100 turns — _Why:_ $\omega = 1200 \times 2\pi \div 60 = 125.7$ rad/s; $\alpha = 125.7 \div 10 = 12.6$ rad/s²; $\theta = \tfrac12 \times 125.7 \times 10 = 628$ rad $= 628 \div 2\pi = 100$ turns.

## Visuals needed

- `fan` (new, for kit `physics-2d`): a ceiling fan seen from below, a hub and three blades turned by an angle, one blade marked. Until it exists: `circle` (hub), `polygon` blades turned with `turn` + `origin`.
- `axes`, `plot`, `point`: ω–t graphs for speeding up (0–6 s) and stopping (0–15 s); `polygon` on the frame for the shaded area; dashed `segment`s for the slope triangle.
- `arc` with arrow: the turning direction, labelled ω.
- `counter`, dashed `circle` and arrowed `segment`: a point on the blade, its path and its velocity.
- `table` and `panel`: straight-line and turning equations side by side; live readouts; working; recap.

## Next up

`moment-of-inertia`: what makes an object hard to spin up: the same torque gives a smaller $\alpha$ when the mass is farther from the axle.
