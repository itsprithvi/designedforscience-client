---
id: torque
module: 08-rotation-and-gravitation
title: 'Torque: the turning effect of a force'
summary: Rohan pushes as hard as he can and the stuck nut won't move. Without pushing any harder, how can he turn it?
level: intermediate
minutes: 9
requires: [what-is-a-force, simple-machines]
curricula: [CBSE 11, ISC 11, TN 11, A-level]
---

# Torque: the turning effect of a force

## Why this matters

Door handles sit far from the hinges, wheel spanners have long handles, and you can't open a door by pushing on its hinges. All of these come from one rule: how well a force turns something depends on its size, on how far from the pivot it acts, and on which way it points. That turning effect, torque, is the starting point for everything that spins, balances or orbits.

## Goals

1. See that a force turns more the farther from the pivot it acts (ticks at step 3)
2. Calculate torque as force × distance, in N·m (ticks at step 4)
3. See that a push along the spanner gives no turning (ticks at step 5)
4. Use the perpendicular distance: $\tau = F r \sin\theta$ (ticks at step 6)

## Misconceptions this lesson fixes

- **Only a bigger force can turn a stuck nut** → the same 200 N turns it when it acts farther out (steps 2–3).
- **Pushing near the pivot, where it is stuck, works best** → nearer the pivot needs more force, not less (steps 3 and 7).
- **A force always has the same turning effect, whichever way it points** → tilting the push shrinks it, and a push along the spanner gives none (step 5).

## Metrics (HUD)

| key    | label          | meaning                                          |
| ------ | -------------- | ------------------------------------------------ |
| force  | Force          | the push, in newtons                             |
| dist   | Distance       | how far from the pivot the push acts, in metres  |
| angle  | Angle          | angle between the push and the spanner (or door) |
| torque | Turning effect | the torque, in newton metres                     |

The nut needs a torque of 50 N·m to turn. Scene scale: 900 units per metre from the nut at (630, 150), so a push $d$ metres out is at $x = 630 - 900d$; force arrows are 0.45 units per newton. Checked values: force needed $= 50 \div d$: 0.15 m → 333 N, 0.20 m → 250 N, 0.25 m → 200 N, 0.30 m → 167 N, 0.40 m → 125 N, 0.50 m → 100 N. Rohan: 200 × 0.20 = 40 N·m. With the pipe: 200 × 0.30 = 60 N·m. Tilted push, $200 \times 0.30 \times \sin\theta$: 0° → 0, 15° → 15.5, 30° → 30.0, 45° → 42.4, 60° → 52.0, 75° → 58.0, 90° → 60.0 N·m. At 30°, $d_\perp = 0.30 \times 0.5 = 0.15$ m. Door: 4 N·m ÷ 0.8 m = 5 N, ÷ 0.4 m = 10 N, ÷ 0.1 m = 40 N.

## Storyboard

### Step 1 · A stuck nut · problem

**Title:** How can Rohan turn the nut without pushing harder?

**Scene:** A nut (`polygon`, hexagon) at (630, 150) inside the ring of a spanner (`circle`), with the spanner's handle (`polygon`) reaching left to 0.22 m. A force `vector` pointing down at 0.20 m from the nut (x 450), 200 N, labelled "200 N". A dimension line above (`segment`, arrows at both ends) from the push to the nut: "0.20 m". Under the nut: "nut (pivot)" and, in tone `error`, "stuck". At the bottom: `text` "How can Rohan turn it" / "without pushing harder?".

**Body:**

Rohan's bicycle wheel is held on by a stuck nut. He fits a spanner (a wrench) and pushes down on its end, 0.20 m from the nut, as hard as he can: 200 N (newtons).

The nut doesn't move, and he can't push any harder. <b>Is there a way to make the same 200 N turn the nut?</b>

**Callout (concept):** The point something turns about is called the pivot. Here the pivot is the centre of the nut.

**Changes:** `+ nut and spanner` · `+ Rohan's 200 N push, 0.20 m from the nut` · `+ the question`

**Metrics:** force = 200 N · dist = 0.20 m · angle = 90° · torque = ?

### Step 2 · Your guess · predict

**Title:** What will turn the nut?

**Scene:** As step 1, with a metal pipe (`polygon`, grey) lying on the floor under the spanner, labelled "a metal pipe". The question text goes. After the reveal: the pipe slides onto the handle (reaching 0.50 m from the nut), the push moves out to 0.30 m (x 360), the dimension line reads "0.30 m", a curved `arc` arrow appears round the nut (turning anticlockwise), and "stuck" becomes "it turns!" (tone `result`).

**Body:**

Rohan finds a metal pipe that fits over the spanner's handle. He still can't push harder than 200 N. What will make the nut turn?

After the reveal:

He slides the pipe over the handle and pushes the same 200 N at right angles, 0.30 m from the nut. <b>The nut turns.</b>

The same force, farther from the pivot, has a bigger turning effect. That is why wheel spanners have long handles.

**Changes:** `+ a metal pipe` · `~ (after you answer) the pipe goes on the handle and the push moves out to 0.30 m`

**Metrics:** force = 200 N · dist = 0.20 m (after the answer: 0.30 m) · angle = 90° · torque = ?

**Interaction:** `predict`: "With the same 200 N, Rohan should…" Choices: (a) "push nearer the nut, where it is stuck" (b) "push along the spanner, straight towards the nut" (c) "put the pipe on the handle and push at right angles, farther out" ✔ (d) "give up: only a bigger force can turn it". Hint for (a): "Pushing nearer the pivot turns it less, not more. Try opening a door by pushing next to its hinges." Hint for (b): "A push aimed straight at the pivot only shoves the nut sideways. It can't turn it." Hint for (d): "The size of a force isn't the only thing that matters. Where you push matters too."

### Step 3 · Farther out · explore

**Title:** How hard must you push?

**Scene:** The pipe stays on the handle; the arc and status text go. A down `vector` at the slider's distance, as long as the force needed to turn the nut (0.45 units per newton), labelled with that force. A dashed `segment` at the length of a 200 N arrow (y 254) across the picture, labelled "Rohan's limit (200 N)". The dimension line follows the push. Below, a `panel`: "Distance from the nut: 0.25 m", "Force needed: 200 N", and "Rohan can do it ✓" (or "Too hard for Rohan ✗" in tone `error` when the force needed is more than 200 N).

**Body:**

Drag the slider to push at different distances from the nut. The arrow shows the force needed to turn the nut, measured with a force meter.

The farther out you push, the <b>less force</b> you need. From 0.25 m outwards, Rohan's 200 N is enough. Nearer the nut, it isn't.

**Changes:** `− curved arrow` · `+ arrow for the force needed` · `+ Rohan's 200 N limit` · `+ distance slider`

**Metrics:** force = 200 N · dist = 0.25 m · angle = 90° · torque = ? (live: 0.15 m → 333 N, 0.20 m → 250 N, 0.50 m → 100 N)

**Interaction:** `slider`: distance from the nut, 0.15–0.50 m in steps of 0.05 m (starts at 0.25 m). The arrow, its label, the dimension line, the panel and the metrics update live.

### Step 4 · Force × distance · derive

**Title:** Turning effect = force × distance

**Scene:** The slider, limit line and dimension line go. Three down arrows on the pipe at once: 100 N at 0.50 m, 200 N at 0.25 m, 250 N at 0.20 m, each labelled. Below, a `table`: "Distance | Force needed | Force × distance" with rows "0.50 m | 100 N | 50 N·m", "0.25 m | 200 N | 50 N·m", "0.20 m | 250 N | 50 N·m". On the right a big `text` "$\tau = F \times d$".

**Body:**

Multiply each force by its distance from the pivot. Every time you get the same answer: <b>50</b>. Half the distance needs twice the force.

So the turning effect of a force is force × distance. It is called the <b>moment</b> of the force, or the <b>torque</b>: $\tau = F \times d$ ($\tau$ is the Greek letter tau). Its unit is the newton metre (N·m).

Rohan's first push gave 200 N × 0.20 m = 40 N·m. The nut needs 50 N·m, so it stayed stuck.

**Callout (concept):** A newton metre has the same units as a joule, but torque is not energy. Always write torque in N·m.

**Changes:** `− slider and limit line` · `+ three pushes that turn the nut` · `+ table: force × distance = 50 N·m` · `+ $\tau = F \times d$`

**Metrics:** force = 200 N · dist = 0.20 m · angle = 90° · torque = 40 N·m (Rohan's first push)

### Step 5 · Which way you push · explore

**Title:** The angle matters too

**Scene:** The three arrows and the table go. One 200 N `vector` from the pipe at 0.30 m (x 360), drawn from the spanner's centre line at an angle $\theta$ to the spanner (90° points straight down; 0° points along the spanner towards the nut), with an `angle` mark and label "90°". The dimension line "0.30 m" above. Below, a `panel`: "Angle to the spanner: 90°", "Turning effect: 60.0 N·m", "It turns ✓" (or "Stuck ✗" in tone `error` below 50 N·m).

**Body:**

Rohan pushes 200 N at 0.30 m again, but now he tilts his push. Drag the slider to change the angle between his push and the spanner.

At 90° (right angles) the turning effect is 60 N·m. As the push tilts towards the nut, it shrinks. Pushing along the spanner (0°) gives <b>no turning at all</b>.

**Callout (warn):** A bigger force doesn't always turn more. A push aimed straight along the spanner has zero turning effect, however hard you push.

**Changes:** `− three arrows and table` · `+ one 200 N push at 0.30 m` · `+ angle slider`

**Metrics:** force = 200 N · dist = 0.30 m · angle = 90° · torque = 60 N·m (live: 60° → 52.0 N·m, 45° → 42.4 N·m, 30° → 30.0 N·m, 0° → 0 N·m)

**Interaction:** `slider`: angle between the push and the spanner, 0°–90° in steps of 15° (starts at 90°). The arrow, the angle mark, the panel and the metrics update live.

### Step 6 · The distance that counts · derive

**Title:** Use the distance at right angles to the push

**Scene:** The angle is fixed at 30°. A dashed `segment` continues the push (its line of action) down to the right. A `segment` from the pivot meets it at right angles (right-angle mark, `angle`), labelled "$d_\perp$ = 0.15 m". The dimension line "r = 0.30 m" above. Bottom left, a `panel`: "$\tau = F \times d_\perp$", "$d_\perp = r\sin\theta = 0.30 \times \sin 30°$", "$d_\perp = 0.15\ \text{m}$", "$\tau = 200 \times 0.15 = 30\ \text{N·m}$".

**Body:**

Why does tilting the push weaken it? Draw a dashed line along the push: its <b>line of action</b>. The distance that counts is the shortest distance from the pivot to that line, which meets it at right angles.

At 30° that distance is $0.30 \times \sin 30° = 0.15$ m, so the torque is $200 \times 0.15 = 30$ N·m. In general, <b>$\tau = F\,r\sin\theta$</b>. ($\sin\theta$ is the side opposite the angle ÷ the longest side of a right-angled triangle.)

**Callout (tip):** At 90°, $\sin 90° = 1$, so you get the full $F \times r$. At 0°, $\sin 0° = 0$: no turning.

**Changes:** `~ angle fixed at 30°` · `+ line of action` · `+ perpendicular distance 0.15 m` · `+ working`

**Metrics:** force = 200 N · dist = 0.30 m · angle = 30° · torque = 30 N·m

### Step 7 · Doors and handles · insight

**Title:** Why door handles are far from the hinges

**Scene:** The spanner goes. A door seen from above: a wall (`segment`), a hinge (`counter`) at (110, 200), the door (`polygon`, 0.8 m drawn as 560 units) and its handle near the far edge, with "seen from above" and "hinge" labels. A small dashed `arc` arrow shows the door swinging. Three down pushes at right angles to the door, 5 units per newton: 5 N at 0.8 m (`result`), 10 N at 0.4 m, 40 N at 0.1 m, each labelled with its force below and its distance above the door. At the bottom: "Every push gives 4 N·m".

**Body:**

The same rule explains doors. Suppose this door needs a torque of 4 N·m to swing open.

Push at the handle, 0.8 m from the hinges, and you need 4 ÷ 0.8 = <b>5 N</b>. Push in the middle, 0.4 m out: 10 N. Push 0.1 m from the hinges: 40 N, eight times harder than at the handle.

**Callout (insight):** Steering wheels, bottle openers, taps and see-saws all use the same idea: a force far from the pivot turns more.

**Changes:** `− spanner and nut` · `+ door seen from above` · `+ three pushes, each 4 N·m`

**Metrics:** force = 5 N · dist = 0.8 m · angle = 90° · torque = 4 N·m

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The spanner with the pipe and the 200 N push at 0.30 m (as at the end of step 2), and a `panel` of rules below it.

**Body:**

- <b>Torque</b> (the moment of a force) is its turning effect about a pivot.
- $\tau = F \times d$, where $d$ is the distance from the pivot at right angles to the force. Unit: N·m.
- Farther from the pivot, you need <b>less force</b> for the same torque.
- A tilted push gives $\tau = F\,r\sin\theta$. A push along the spanner gives no torque.
- Rohan: 200 N × 0.20 m = 40 N·m (stuck); 200 N × 0.30 m = 60 N·m (turns).

**Callout (next):** Next: when do two turning effects cancel? Balancing see-saws and finding the centre of mass.

**Changes:** `− door` · `+ recap card`

**Metrics:** force = 200 N · dist = 0.30 m · angle = 90° · torque = 60 N·m

## Recap

- Torque = turning effect of a force about a pivot.
- $\tau = F \times d_\perp$ (N·m); $d_\perp$ is the perpendicular distance from the pivot to the line of the force.
- Same torque: double the distance, half the force.
- $\tau = F r \sin\theta$; a force through the pivot gives zero torque.

## Practice

1. A 40 N force pushes at right angles to a spanner, 0.5 m from the nut. What is the torque? — **Answer:** 20 N·m — _Why:_ $\tau = F \times d = 40 \times 0.5 = 20$ N·m.
2. A bolt needs a torque of 30 N·m. Your spanner is 0.25 m long. What force must you push with at its end, at right angles? — **Answer:** 120 N — _Why:_ $F = \tau \div d = 30 \div 0.25 = 120$ N.
3. A child weighing 300 N sits 2 m from the pivot of a see-saw. What torque does the child's weight give about the pivot? — **Answer:** 600 N·m — _Why:_ the weight acts straight down, at right angles to the level plank: $300 \times 2 = 600$ N·m.
4. You push a door with 50 N, 0.6 m from the hinges, but at 30° to the door instead of at right angles. What is the torque? — **Answer:** 15 N·m — _Why:_ $\tau = F r \sin\theta = 50 \times 0.6 \times \sin 30° = 50 \times 0.6 \times 0.5 = 15$ N·m.
5. Rohan's nut needs 50 N·m. If he pushes 200 N at 45° to the pipe, how far from the nut must he push? — **Answer:** about 0.35 m — _Why:_ $r = \tau \div (F\sin\theta) = 50 \div (200 \times 0.707) = 0.354$ m. (At 0.30 m and 45° he gets only 42.4 N·m.)

## Visuals needed

- `spanner` (new, for kit `physics-2d`): a ring around a hexagon nut, a handle of given length and direction, an optional pipe over the handle, pivot marker. Until it exists: `polygon` (nut, handle, pipe), `circle` (ring), `counter` (hinge).
- `vector` / `segment` with arrows: force arrows at a distance and angle; dimension lines with arrows at both ends; the dashed line of action and the perpendicular from the pivot.
- `angle`: the angle between push and spanner; right-angle mark.
- `arc` with arrow: the nut turning; the door swinging.
- `table` and `panel`: force × distance table; live readouts; working; recap.

## Next up

`equilibrium-and-centre-of-mass`: when the clockwise and anticlockwise torques on something are equal, it balances; that explains see-saws, cranes and why things topple.
