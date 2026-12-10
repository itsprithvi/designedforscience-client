---
id: equilibrium-and-centre-of-mass
module: 08-rotation-and-gravitation
title: 'Balancing: equilibrium and the centre of mass'
summary: Priya weighs twice as much as her little brother. Where must she sit so the see-saw balances, and why does a tall almirah topple over?
level: intermediate
minutes: 9
requires: [torque, balanced-forces]
curricula: [CBSE 11, ISC 11, TN 11, A-level]
---

# Balancing: equilibrium and the centre of mass

## Why this matters

A see-saw balances, a waiter carries a tray on one hand, a crane lifts a load without falling over, and a tall cupboard topples if you tilt it too far. All of these follow two rules: the forces must cancel, and the turning effects must cancel. The point where an object's weight seems to act, its centre of mass, tells you where to hold it and when it will tip.

## Goals

1. Balance a see-saw: anticlockwise torque = clockwise torque (ticks at step 3)
2. State the two conditions for equilibrium: no net force and no net torque (ticks at step 4)
3. Find the centre of mass of two bodies (ticks at step 6)
4. Tell when an object topples: its centre of mass passes over the edge of its base (ticks at step 7)

## Misconceptions this lesson fixes

- **The heavier person's side always goes down** → Priya, twice as heavy, balances Arjun by sitting half as far out (steps 2–3).
- **If the forces balance, nothing moves** → equal and opposite pushes on a steering wheel cancel, yet it turns; the torques must cancel too (step 4).
- **The centre of mass is always in the middle** → a cricket bat or a hammer balances nearer its heavy end (step 5).

## Metrics (HUD)

| key   | label          | meaning                                                 |
| ----- | -------------- | ------------------------------------------------------- |
| anti  | Anticlockwise  | the torque turning the plank anticlockwise (Arjun's)    |
| clock | Clockwise      | the torque turning the plank clockwise (Priya's)        |
| cm    | Centre of mass | where the weight acts                                   |
| tilt  | Tilt           | how far the almirah is tilted onto its edge, in degrees |

See-saw: pivot (top of the triangle) at (290, 272), 100 scene units per metre, plank 4.4 m long (x 70–510), the children 2 m out at most; weight arrows 0.15 units per newton. An unbalanced plank is drawn tilted 6° towards the side with the bigger torque. Checked values (python3): Arjun $200 \times 2 = 400$ N·m. Priya at $d$: $400d$ N·m; 0.50 m → 200, 0.75 → 300, 1.00 → 400 (balanced), 1.25 → 500, 1.50 → 600, 1.75 → 700, 2.00 → 800 N·m. Pivot push $200 + 400 = 600$ N. Centre of mass from Arjun: $(200 \times 0 + 400 \times 3) \div 600 = 2$ m, right above the pivot. Almirah: 0.6 m wide, 1.6 m tall, centre of mass 0.8 m up, 150 units per metre, tipping about its right bottom edge at (300, 390). Horizontal position of the centre of mass from the edge at tilt $\theta$: $-0.3\cos\theta + 0.8\sin\theta$ m: 0° → −0.300, 5° → −0.229, 10° → −0.157, 15° → −0.083, 20° → −0.008 (falls back), 25° → +0.066, 30° → +0.140 (topples). Tipping angle $\tan^{-1}(0.3 \div 0.8) = 20.6°$; with the centre of mass 0.6 m up, $\tan^{-1}(0.3 \div 0.6) = 26.6°$.

## Storyboard

### Step 1 · A see-saw · problem

**Title:** Where must Priya sit to balance the see-saw?

**Scene:** A see-saw: a plank (`polygon` rect, x 70–510) on a triangle pivot (`polygon`, apex (290, 272)) on the ground (`segment`, y 370). The plank is tilted 6° anticlockwise: Arjun's end is down. Arjun (`counter`, person, tone `blue`) sits on the left end, 2 m from the pivot, labelled "Arjun · 200 N". A dimension line (`segment`, arrows at both ends) above the plank from Arjun to the pivot: "2 m". Priya (`counter`, person, tone `teal`, bigger) stands on the ground at the right (x 540), labelled "Priya · 400 N". Top right, `text` "Where must Priya sit" / "so it balances?".

**Body:**

Arjun weighs 200 N (newtons). He sits on the end of a see-saw, 2 m from the pivot, and his end goes down.

His big sister Priya weighs 400 N, twice as much. <b>Where must she sit so the see-saw balances level?</b>

**Callout (concept):** Our model: the plank's own weight is ignored for now, and each child's weight acts at the spot where they sit.

**Changes:** `+ see-saw` · `+ Arjun on the left end, 2 m from the pivot` · `+ Priya, waiting` · `+ the question`

**Metrics:** anti = ? · clock = ? · cm = ? · tilt = ?

### Step 2 · Your guess · predict

**Title:** Where should Priya sit?

**Scene:** As step 1, with tick marks every 0.5 m along the plank (`segment`s that tilt with it). The question text goes. After the reveal: Priya moves onto the plank 1 m right of the pivot, the plank turns level, a second dimension line "1 m" appears, and `text` "balanced" (tone `result`) appears at the top right.

**Body:**

Priya can sit anywhere on her side of the pivot. Where will the see-saw balance level?

After the reveal:

Priya sits <b>1 m</b> from the pivot, half as far out as Arjun, and the see-saw balances level.

Twice the weight at half the distance: $400\ \text{N} \times 1\ \text{m} = 400$ N·m, the same as Arjun's $200\ \text{N} \times 2\ \text{m} = 400$ N·m.

**Changes:** `+ marks every 0.5 m` · `~ (after you answer) Priya sits 1 m from the pivot and the plank levels`

**Metrics:** anti = ? · clock = ? (after the answer: anti = 400 N·m · clock = 400 N·m) · cm = ? · tilt = ?

**Interaction:** `predict`: "Priya (400 N) should sit…" Choices: (a) "at the other end, 2 m out, the same distance as Arjun" (b) "1 m from the pivot, half as far out as Arjun" ✔ (c) "nowhere: the heavier side always goes down". Hint for (a): "Equal distances balance only equal weights. At 2 m, Priya's end would go down." Hint for (c): "Weight isn't the only thing that counts. Remember the spanner: distance from the pivot counts too."

### Step 3 · Slide Priya · explore

**Title:** Turning effects on each side

**Scene:** Priya sits at the slider's distance. Weight arrows (`segment`, pointing down from each seat, 0.15 units per newton) labelled "200 N" and "400 N". Two dimension lines above, from the pivot to each child. The plank is level when the torques are equal, else tilted 6° towards the bigger one. On the right, a `panel` "Turning effects": "Anticlockwise (Arjun):", "200 × 2 = 400 N·m", "Clockwise (Priya):", "400 × 1.50 = 600 N·m", and below it a status `text`: "Priya's side goes down" / "Balanced ✓" (tone `result`) / "Arjun's side goes down" (tone `error`).

**Body:**

Drag the slider to move Priya. Arjun's weight turns the plank anticlockwise; Priya's turns it clockwise.

The see-saw balances only when the two turning effects are equal: <b>anticlockwise torque = clockwise torque</b>. This is the <b>principle of moments</b> you met with levers.

**Changes:** `+ weight arrows` · `+ distance slider` · `+ turning effects on each side`

**Metrics:** anti = 400 N·m · clock = 600 N·m (live: 0.50 m → 200, 1.00 m → 400, 2.00 m → 800 N·m) · cm = ? · tilt = ?

**Interaction:** `slider`: Priya's distance from the pivot, 0.50–2.00 m in steps of 0.25 m (starts at 1.50 m). Priya, her arrow, her dimension line, the tilt, the panel and the metrics update live.

### Step 4 · Two conditions · derive

**Title:** Balanced means no turning and no shove

**Scene:** The slider goes; Priya sits at 1 m and the plank is level. A new arrow (tone `result`) points up from the plank at the pivot, labelled "600 N". The panel becomes "Equilibrium": "Torques: 200 × 2 = 400 × 1", "net torque = 0 ✓", "Forces: 600 N up, 200 N + 400 N down", "net force = 0 ✓".

**Body:**

The plank isn't moving at all, so the forces on it must balance too. The pivot pushes up on the plank with $200 + 400 =$ <b>600 N</b>.

An object is in <b>equilibrium</b> when two things are true: the forces on it add up to zero (no net force) <b>and</b> the torques on it add up to zero (no net torque).

**Callout (warn):** Balanced forces are not enough. Push a steering wheel up on one side and down on the other, equally hard: the forces cancel, yet the wheel turns.

**Changes:** `− slider` · `~ Priya at 1 m, level` · `+ the pivot's 600 N push` · `+ both conditions`

**Metrics:** anti = 400 N·m · clock = 400 N·m · cm = ? · tilt = ?

### Step 5 · Centre of mass · explore

**Title:** The point where all the weight seems to act

**Scene:** The see-saw goes. One object lies level across the middle of the stage, balanced on a finger (`polygon` triangle, tone `teal`, labelled "your finger"). A dot (`counter`, tone `result`) marks its centre of mass, labelled "centre of mass" above it, with a dashed `segment` from the label to the dot. The fingertip sits right under the dot. Below, a `text` line. A `toggle` picks:

- **Metre ruler** (`polygon` rect, 0–100 cm): balances at the 50 cm mark. Text: "A ruler balances at its middle."
- **Cricket bat** (thin handle `polygon` and a wide blade `polygon`): balances near the blade. Text: "A bat balances nearer its heavy blade."
- **Hammer** (long thin handle `polygon` and a heavy head `polygon`): balances close to the head. Text: "A hammer balances close to its heavy head."

**Body:**

Balance a ruler on one finger: it balances only at its middle. Gravity pulls on every bit of it, but the ruler acts as if all its weight were at one point, its <b>centre of mass</b> (also called its centre of gravity).

Try the bat and the hammer. Their centre of mass is <b>nearer the heavy end</b>, so that is where they balance.

**Callout (concept):** Hold an object right under its centre of mass and its weight passes through your finger. Then the weight has no turning effect, so it balances.

**Changes:** `− see-saw` · `+ an object balanced on a finger` · `+ its centre of mass` · `+ toggle: ruler, bat, hammer`

**Metrics:** cm = at the middle (live: bat → nearer the blade; hammer → close to the head)

**Interaction:** `toggle`: Metre ruler / Cricket bat / Hammer (starts on Metre ruler). The object, the finger, the dot and the text update.

### Step 6 · Finding it · derive

**Title:** Where is Arjun and Priya's centre of mass?

**Scene:** The object and finger go; the see-saw comes back level with Arjun at 2 m and Priya at 1 m, their weight arrows below. The dimension lines are replaced by one below the ground, from Arjun to Priya: "3 m". A dot (`counter`, tone `result`) above the pivot, labelled "centre of mass", with a dashed `segment` down to the pivot. On the right, a `panel` "Measured from Arjun": "$x = \dfrac{W_A x_A + W_P x_P}{W_A + W_P}$", "$= \dfrac{200 \times 0 + 400 \times 3}{200 + 400}$", "$= \dfrac{1200}{600} = 2\ \text{m}$", "right over the pivot".

**Body:**

The centre of mass of two weights is their balance point. Measure every distance from Arjun. Multiply each weight by its distance, add these up, and divide by the total weight.

Priya is 3 m from Arjun, so $x = (200 \times 0 + 400 \times 3) \div 600 = 2$ m: <b>right above the pivot</b>. Their 600 N acts through the pivot and has no turning effect. That's why the see-saw balanced.

**Callout (tip):** Weight is mass × $g$, and $g$ cancels top and bottom. So you can use masses instead: $x = \dfrac{m_1 x_1 + m_2 x_2}{m_1 + m_2}$.

**Changes:** `− object and finger` · `+ see-saw, balanced` · `+ their centre of mass, 2 m from Arjun`

**Metrics:** anti = 400 N·m · clock = 400 N·m · cm = 2 m from Arjun · tilt = ?

### Step 7 · Tipping over · explore

**Title:** When does an almirah topple?

**Scene:** The see-saw goes. A tall steel almirah (`polygon` rect, 0.6 m wide and 1.6 m tall, 150 units per metre) stands on the floor (`segment`, y 390), tilted onto its right bottom edge (`counter`, labelled "edge") by the slider's angle. A dot at its centre of mass, 0.8 m up, with a short weight `segment` arrow "W" and a dashed line straight down to the floor. On the right, a `panel` "Almirah": "0.6 m wide, 1.6 m tall", "Tilt: 10°", "Its weight line lands", "inside the base", "It falls back ✓" (or "outside the base", "It topples ✗" in tone `error`).

**Body:**

Someone tilts an almirah (a tall cupboard) onto one edge and lets go. Drag the slider to tilt it further.

While the line straight down from the centre of mass lands <b>inside the base</b>, the weight turns the almirah back. Once that line passes the edge, the weight turns it the other way, and it topples. Here that happens beyond about 21°.

**Callout (tip):** Put heavy things on the bottom shelves. If the centre of mass drops from 0.8 m to 0.6 m high, the almirah can tilt up to about 27° before it topples.

**Changes:** `− see-saw` · `+ almirah on its edge` · `+ line down from its centre of mass` · `+ tilt slider`

**Metrics:** anti = ? · clock = ? · cm = 0.8 m up · tilt = 10° (live: 0°–20° falls back, 25°–30° topples)

**Interaction:** `slider`: tilt, 0°–30° in steps of 5° (starts at 10°). The almirah, its centre of mass, the dashed line, the panel and the metrics update live.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The balanced see-saw (Priya at 1 m, the weight arrows and the pivot's 600 N push), and a `panel` "Rules" on the right: "Turning effects cancel", "Forces cancel too", "Weight: centre of mass", "Past the edge, it topples".

**Body:**

- A see-saw balances when <b>anticlockwise torque = clockwise torque</b> (the principle of moments).
- <b>Equilibrium</b> needs both: no net force and no net torque.
- An object's weight acts at its <b>centre of mass</b>: $x = \dfrac{m_1 x_1 + m_2 x_2}{m_1 + m_2}$.
- It balances when supported right under its centre of mass, and <b>topples</b> once that point passes over the edge of its base.
- Priya: 400 N × 1 m = Arjun's 200 N × 2 m; the pivot pushes up 600 N.

**Callout (next):** Next: how fast things spin, and how fast that spin changes: angular velocity and angular acceleration.

**Changes:** `− almirah` · `+ see-saw` · `+ recap card`

**Metrics:** anti = 400 N·m · clock = 400 N·m · cm = 2 m from Arjun · tilt = ?

## Recap

- Principle of moments: total anticlockwise torque = total clockwise torque.
- Equilibrium: net force = 0 and net torque = 0.
- Centre of mass: $x = (m_1 x_1 + m_2 x_2) \div (m_1 + m_2)$; the weight acts there.
- An object topples when the line down from its centre of mass falls outside its base.

## Practice

1. A 300 N child sits 1.5 m from a see-saw's pivot. Where must a 450 N adult sit on the other side to balance? — **Answer:** 1 m from the pivot — _Why:_ $300 \times 1.5 = 450$ N·m, and $450 \div 450 = 1$ m.
2. A metre ruler balances at its 50 cm mark. A 2 N weight hangs at the 20 cm mark. Where must a 3 N weight hang to balance it? — **Answer:** at the 70 cm mark — _Why:_ anticlockwise $2 \times 0.30 = 0.6$ N·m; $0.6 \div 3 = 0.20$ m to the right of 50 cm.
3. A 2 kg mass and a 6 kg mass sit at the two ends of a light rod 1.2 m long. Where is their centre of mass? — **Answer:** 0.9 m from the 2 kg mass (0.3 m from the 6 kg mass) — _Why:_ $x = (2 \times 0 + 6 \times 1.2) \div 8 = 7.2 \div 8 = 0.9$ m.
4. A box is 0.5 m wide with its centre of mass 1.0 m above the floor, in the middle. How far can you tilt it onto one edge before it topples? — **Answer:** about 14° — _Why:_ it topples when the centre of mass is right above the edge: $\tan\theta = 0.25 \div 1.0$, $\theta = 14.0°$.
5. A uniform plank 4 m long weighs 200 N. It rests on a pivot 1.5 m from its left end. What weight at the left end balances it, and how hard does the pivot push up? — **Answer:** about 67 N; about 267 N — _Why:_ the plank's weight acts at its middle, 0.5 m right of the pivot: $200 \times 0.5 = 100$ N·m clockwise. $W \times 1.5 = 100$, so $W = 66.7$ N. Pivot: $200 + 66.7 = 266.7$ N.

## Visuals needed

- `seesaw` (new, for kit `physics-2d`): a plank on a triangle pivot that tilts towards the bigger torque, with seats that carry bodies. Until it exists: `polygon` (plank, ticks and pivot) turned with `turn` + `origin`, and person `counter`s placed at the turned seat points.
- `segment` with arrows: weight arrows, the pivot's push, dimension lines.
- Balanced objects (ruler, bat, hammer) from `polygon`s, a triangle finger, a `counter` for the centre of mass.
- Almirah: a `polygon` rect turned about its bottom edge, a centre-of-mass `counter`, a weight arrow and a dashed line to the floor.
- `panel`: turning effects, equilibrium conditions, centre-of-mass working, almirah readout, recap.

## Next up

`rotational-motion`: from balancing to spinning: angular velocity, angular acceleration and the equations of motion for turning.
