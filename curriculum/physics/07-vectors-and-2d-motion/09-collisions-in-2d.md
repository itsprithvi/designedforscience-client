---
id: collisions-in-2d
module: 07-vectors-and-2d-motion
title: Elastic and inelastic collisions
summary: A cue ball clips a red ball, and the two fly apart at exactly 90°. Momentum and kinetic energy together explain why.
level: intermediate
minutes: 10
requires: [conservation-of-momentum, kinetic-energy, resolving-vectors]
curricula: [CBSE 11, ISC 11, TN 11, A-level]
---

# Elastic and inelastic collisions

## Why this matters

On a pool or snooker table, a cue ball that clips a still ball off-centre sends both rolling away at an angle. Good players know the two paths are almost exactly at right angles. Two cars that crash at a junction slide off together in a slanted direction. Momentum, used in two directions at once, and kinetic energy, which is sometimes kept and sometimes not, explain both.

## Goals

1. Use momentum and kinetic energy together to predict a head-on bouncy collision (ticks at step 2)
2. Tell elastic, inelastic and perfectly inelastic collisions apart (ticks at step 3)
3. Use conservation of momentum in two directions at once (ticks at step 4)
4. Explain why two equal balls fly apart at 90° after a glancing bouncy hit (ticks at step 6)
5. Solve a crash at an angle where the two bodies stick together (ticks at step 7)

## Misconceptions this lesson fixes

- **Momentum alone tells you what happens, so the balls share the speed** → sharing the speed keeps the momentum but throws away half the kinetic energy; hard pool balls don't do that (step 2).
- **In an inelastic collision some momentum is lost** → momentum is kept in every collision; only kinetic energy goes missing, into heat, sound and dents (step 3).
- **Kinetic energy is always kept in a collision, like momentum** → only in an elastic collision; sticky collisions lose the most (step 3).
- **Momenta at an angle add like plain numbers** → 15 000 and 15 000 kg·m/s at right angles make about 21 213 kg·m/s, not 30 000 (step 7).

## Metrics (HUD)

| key  | label          | meaning                                                       |
| ---- | -------------- | ------------------------------------------------------------- |
| p    | Total momentum | the momentum of everything, the same before and after         |
| ke   | KE after       | the total kinetic energy after the collision                  |
| lost | KE lost        | kinetic energy turned into heat, sound and bending in the hit |

Model: pool balls of 0.16 kg each, sliding on smooth cloth (ignore friction and spin). Checked numbers (python3): cue ball 3 m/s: $p = 0.16 \times 3 = 0.48$ kg·m/s, $KE = \tfrac12 \times 0.16 \times 3^2 = 0.72$ J. Head-on: elastic → cue 0, red 3 m/s, KE 0.72 J; partly bouncy → cue 0.75, red 2.25 m/s, $p = 0.12 + 0.36 = 0.48$, $KE = 0.08 \times (0.5625 + 5.0625) = 0.45$ J, lost 0.27 J; sticky → both 1.5 m/s, $KE = \tfrac12 \times 0.32 \times 1.5^2 = 0.36$ J, lost 0.36 J. Glancing, red at angle $\theta$: red $3\cos\theta$, cue $3\sin\theta$ at $90° - \theta$ the other side; $\theta = 30°$: red 2.598 m/s, cue 1.5 m/s; across $0.16 \times 2.598 \times \cos 30° = 0.36$ and $0.16 \times 1.5 \times \cos 60° = 0.12$, total 0.48; up–down $\pm 0.208$, total 0; $2.598^2 + 1.5^2 = 6.75 + 2.25 = 9$. Every $\theta$ (0°, 15°, …, 75°) gives across 0.48, up–down 0, KE 0.72 J. Junction: car A 1000 kg east at 15 m/s (15 000 kg·m/s), car B 1500 kg north at 10 m/s (15 000 kg·m/s); total $\sqrt{15\,000^2 + 15\,000^2} = 21\,213$ kg·m/s at 45°; wreck 2500 kg at $21\,213 \div 2500 = 8.49$ m/s; KE before $112\,500 + 75\,000 = 187\,500$ J, after $\tfrac12 \times 2500 \times 8.485^2 = 90\,000$ J, lost 97 500 J (52%).

## Storyboard

### Step 1 · A glancing shot · problem

**Title:** Where does the cue ball go?

**Scene:** A pool table seen from above (`rect`, x 40–490, y 60–400, tone `teal`, light fill). The cue ball (`circle`, r 14, filled) at (100, 250) with a velocity arrow "3 m/s" to the right. The red ball (`circle`, tone `error`, filled) touching the cue ball's path at the point of impact, slightly above it. The red's path (dashed `segment`) going up-right at 30°, with an `angle` mark "30°" and "? m/s". Beside the impact point, "cue ball: ?" (tone `unknown`). On the right: `text` "The red goes off at 30°.", "Cue ball: which way?", "How fast is each ball?" (tone `unknown`).

**Body:**

You hit the white cue ball at 3 m/s. It clips a still red ball off-centre. Both balls have the same mass, 0.16 kg. The red rolls off at 30° to the cue ball's path.

<b>Where does the cue ball go, and how fast does each ball move?</b> (Ignore friction with the cloth and spin.)

**Changes:** `+ pool table, cue ball and red ball` · `+ the red's path at 30°` · `+ the questions`

**Metrics:** p = 0.48 kg·m/s · ke = ? · lost = ?

### Step 2 · Head-on first · predict

**Title:** A head-on hit between equal balls

**Scene:** The table goes. A side view: a track (`segment`, y 300, x 40–760). The cue ball (`circle`, r 22, "cue") at x 200 with "3 m/s →" above, and the red (`circle`, r 22, tone `error`, "red") at x 420 with "still" above. At the top: `text` "Head-on. What happens next?" (tone `unknown`). After the reveal: the cue ball sits at x 376 (where it hit) with "stopped" above; the red is at x 620 with "3 m/s →"; a `panel` at the top reads "momentum: $0.16 \times 3 = 0.48$ kg·m/s, before and after" and "kinetic energy: $\tfrac12 \times 0.16 \times 3^2 = 0.72$ J, before and after".

**Body:**

Start with the simplest case. The cue ball (0.16 kg, 3 m/s) hits the still red ball (0.16 kg) dead centre. Pool balls are hard and bouncy. What happens next?

After the reveal:

The cue ball <b>stops dead</b> and the red rolls on at 3 m/s. Momentum is kept: $0.16 \times 3 = 0.48$ kg·m/s before and after. So is the kinetic energy: 0.72 J before and after.

Sharing the speed (both at 1.5 m/s) would also keep the momentum, but it would leave only 0.36 J of kinetic energy. Bouncy balls don't throw away half their energy.

**Changes:** `− the table` · `+ a head-on hit, seen from the side` · `~ (after you answer) the cue ball stops, the red rolls on`

**Metrics:** p = 0.48 kg·m/s · ke = ? · lost = ? (after the answer: ke = 0.72 J · lost = 0 J)

**Interaction:** `predict`: "After the head-on hit…" Choices: (a) "both roll on together at 1.5 m/s: they share the speed" (b) "the cue ball stops, and the red rolls on at 3 m/s" ✔ (c) "the cue ball bounces back at 3 m/s; the red stays still" (d) "both roll on at 3 m/s". Hint for (a): "That keeps the momentum, but it loses half the kinetic energy. That is what sticky balls do, not bouncy ones." Hint for (c): "Then the momentum would turn from +0.48 to −0.48 kg·m/s. Something must push the red forwards." Hint for (d): "That would double the momentum and the energy, out of nowhere."

### Step 3 · Bouncy or sticky · explore

**Title:** Three kinds of collision

**Scene:** The panel and question go. Two rows on the left (x 40–520): "before" (track y 170): the cue ball at x 110 "3 m/s →", the red at x 300 "still"; "after" (track y 340), set by the `toggle`. On the right a `panel` named after the kind of collision, with "momentum: 0.48 kg·m/s ✓", "KE: 0.72 J → 0.72 J", "lost: 0 J".

- **Elastic:** cue at x 256 "stopped", red at x 480 "3 m/s →"; KE 0.72 J → 0.72 J, lost 0 J.
- **Inelastic:** cue at x 301 "0.75 m/s →", red at x 435 "2.25 m/s →"; KE 0.72 J → 0.45 J, lost 0.27 J.
- **Perfectly inelastic:** the balls stuck together at x 346 and 390, "stuck: 1.5 m/s →"; KE 0.72 J → 0.36 J, lost 0.36 J.

**Body:**

Switch between three balls: hard and bouncy, a bit soft, and coated in sticky putty. The hit is the same 3 m/s each time.

When no kinetic energy is lost, the collision is <b>elastic</b>. When some is lost, it is <b>inelastic</b>. When the bodies stick together, the most is lost: <b>perfectly inelastic</b>. The lost energy turns into heat, sound and dents.

**Callout (warn):** Inelastic does not mean momentum is lost. The total momentum is 0.48 kg·m/s every time. Only kinetic energy can go missing.

**Changes:** `+ before and after rows` · `+ three kinds of collision` · `+ momentum and energy card`

**Metrics:** p = 0.48 kg·m/s · ke = 0.72 J · lost = 0 J (inelastic: 0.45 J · 0.27 J; perfectly inelastic: 0.36 J · 0.36 J)

**Interaction:** `toggle`: "Elastic", "Inelastic", "Perfectly inelastic" (starts on elastic). The after row, the card and the metrics update.

### Step 4 · Momentum is a vector · derive

**Title:** Keep the momentum in each direction

**Scene:** The rows go and the table returns, after the 30° hit: a faint ghost of the cue ball's start with its 3 m/s arrow; the red moving off at 30° ("2.6 m/s", tone `error`), the cue ball moving off at 60° the other side ("1.5 m/s"). On the right, the momenta tip to tail (450 units per kg·m/s): "before: 0.48" across (dashed, tone `result`), the red's 0.42 at 30° up, then the cue ball's 0.24 at 60° down, ending exactly at the end of "before". Under it a `panel` "Momentum, kg·m/s": "across: $0.36 + 0.12 = 0.48$" (highlighted), "up–down: $+0.21 - 0.21 = 0$".

**Body:**

Momentum is a vector, like force. So it is kept in each direction <b>separately</b>. Before the hit: 0.48 kg·m/s across, and 0 up–down. Afterwards the two balls must add up, tip to tail, to exactly that.

Filmed from above, the red moves at 2.6 m/s and the cue ball at 1.5 m/s, at 60° on the other side. Across: $0.36 + 0.12 = 0.48$. Up–down: the red's $+0.21$ and the cue ball's $-0.21$ cancel ✓.

**Changes:** `− before and after rows` · `+ the table after the 30° hit` · `+ the momenta tip to tail` · `+ momentum in each direction`

**Metrics:** p = 0.48 kg·m/s · ke = 0.72 J · lost = 0 J

### Step 5 · Change the angle · explore

**Title:** Try any angle

**Scene:** As step 4. The `slider` sets the red's angle $\theta$; the red's speed is $3\cos\theta$, the cue ball's $3\sin\theta$ at $90° - \theta$ on the other side. Both paths, the tip-to-tail triangle and the panel follow: "red: 2.6 m/s at 30°", "cue: 1.5 m/s at 60° the other side", "angle between them: 90°" (highlighted). At 0° the cue ball stops: "head-on: the cue ball stops".

**Body:**

Drag the slider to change where the cue ball clips the red. A thin clip sends the red off at a big angle, slowly. A fuller hit sends it nearly straight on, fast.

Whatever the angle, the two paths make <b>a right angle, 90°</b>, and the triangle of momenta always closes on the same 0.48 kg·m/s.

**Callout (tip):** Snooker players use this. After a clean hit with no spin, the cue ball leaves at right angles to the ball it struck.

**Changes:** `+ slider for the red's angle` · `~ paths, triangle and card follow it`

**Metrics:** p = 0.48 kg·m/s · ke = 0.72 J · lost = 0 J (the same at every angle)

**Interaction:** `slider`: "Red ball's angle (°)", 0 to 75 in steps of 15, starts at 30. The paths, speeds, triangle and card update live.

### Step 6 · Why 90° · prove

**Title:** Why do they always split at 90°?

**Scene:** The table goes. The triangle stays, now labelled with velocities: "$u$ = 3 m/s", "$v_1$ = 2.6 m/s" (red), "$v_2$ = 1.5 m/s" (cue), with a right-angle mark where $v_1$ and $v_2$ meet and a dashed semicircle on $u$. On the left a `panel` "Equal masses, elastic": "momentum: $mu = mv_1 + mv_2$, tip to tail", "÷ $m$: $u = v_1 + v_2$, a triangle", "energy: $\tfrac12 mu^2 = \tfrac12 mv_1^2 + \tfrac12 mv_2^2$", "÷ $\tfrac12 m$: $u^2 = v_1^2 + v_2^2$", "Pythagoras: a right angle between $v_1$ and $v_2$" (highlighted), "$2.598^2 + 1.5^2 = 6.75 + 2.25 = 9 = 3^2$ ✓".

**Body:**

Divide the momenta by the mass (the same for both balls): the velocities $u = v_1 + v_2$ add tip to tail into a triangle. Kinetic energy is kept too, and after dividing by $\tfrac12 m$ it says $u^2 = v_1^2 + v_2^2$.

That is Pythagoras. A triangle whose sides obey it <b>must have a right angle</b>, between $v_1$ and $v_2$. So the speeds are $3\cos 30° = 2.6$ m/s and $3\sin 30° = 1.5$ m/s, and the cue ball goes off at 60° on the other side.

**Changes:** `− the table` · `+ velocities on the triangle` · `+ the proof`

**Metrics:** p = 0.48 kg·m/s · ke = 0.72 J · lost = 0 J

### Step 7 · A junction crash · technique

**Title:** Two cars crash and stick

**Scene:** The triangle and proof go. A crossroads from above (two `rect` roads). Car A (`rect`, tone `accent`, "1000 kg") comes from the west, "15 m/s →"; car B (`rect`, tone `teal`, "1500 kg") from the south, "10 m/s ↑". From the crash point, a dashed path at 45° with "? m/s" (tone `unknown`). On the right, the momenta tip to tail (0.008 units per kg·m/s): A's 15 000 across, B's 15 000 up, and the total along the diagonal. Under it a `panel` "Momentum, kg·m/s": "east: $1000 \times 15 = 15\,000$", "north: $1500 \times 10 = 15\,000$", "total: $\sqrt{15\,000^2 + 15\,000^2} \approx 21\,213$", "wreck: 2500 kg, $v$ = ? m/s". After the answer: "$v = 21\,213 \div 2500 \approx 8.49$ m/s" and the path label "8.49 m/s".

**Body:**

A 1000 kg car going east at 15 m/s and a 1500 kg van going north at 10 m/s crash at a junction and lock together. Add the momenta tip to tail: 15 000 kg·m/s east and 15 000 kg·m/s north make about 21 213 kg·m/s, at 45°.

The wreck has a mass of 2500 kg. How fast does it slide off?

After the reveal:

$v = 21\,213 \div 2500 \approx$ <b>8.49 m/s</b>, at 45° north of east. The kinetic energy drops from 187 500 J to 90 000 J: <b>97 500 J</b>, more than half, goes into crumpling metal, heat and sound. That is the job of a car's crumple zones.

**Changes:** `− the triangle and proof` · `+ two cars at a junction` · `+ their momenta tip to tail` · `~ (after you answer) the wreck's speed`

**Metrics:** p = 21 213 kg·m/s · ke = ? · lost = ? (after the answer: ke = 90 000 J · lost = 97 500 J)

**Interaction:** `input`: "The wreck slides off at … m/s." Answer 8.49, tolerance 0.02. Hint for 12: "30 000 ÷ 2500 adds the momenta as plain numbers, but they are at right angles." Hint for 12.5: "That averages the two speeds. Use the momentum instead." Hint for 6: "15 000 ÷ 2500 is only the east part (or only the north part)." Any other answer: "Total momentum ÷ total mass: 21 213 ÷ 2500."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The pool table after the 30° hit, as in step 4, beside a `panel` "Collisions": "Momentum: always kept", "Kept in each direction", "Elastic: KE kept too", "Inelastic: some KE lost", "Stuck together: most KE lost", "Equal balls, elastic: 90°".

**Body:**

- In every collision the <b>total momentum is kept</b>, in each direction separately.
- <b>Elastic</b>: kinetic energy is kept too. <b>Inelastic</b>: some turns into heat, sound and dents.
- <b>Perfectly inelastic</b>: the bodies stick together, and the most kinetic energy is lost.
- Equal balls, head-on and elastic: the first stops and the second takes its speed.
- Equal balls, glancing and elastic: they fly apart at <b>90°</b>.

**Callout (next):** Next: forces that turn things. Why is a door easy to push at the handle and hard to push near the hinge?

**Changes:** `− the junction` · `+ the pool table` · `+ recap card`

**Metrics:** p = 0.48 kg·m/s · ke = 0.72 J · lost = 0 J

## Recap

- Momentum is kept in every collision, in each direction separately.
- Elastic: kinetic energy kept. Inelastic: some lost. Perfectly inelastic: they stick, most lost.
- Head-on, equal masses, elastic: the speeds swap.
- Glancing, equal masses, elastic: the paths split at 90°.
- At an angle, add momenta tip to tail.

## Practice

1. A 2 kg trolley at 4 m/s hits a still 2 kg trolley and they stick. How fast do they move, and how much kinetic energy is lost? — **Answer:** 2 m/s; 8 J — _Why:_ $2 \times 4 = 8$ kg·m/s, $8 \div 4 = 2$ m/s; KE $\tfrac12 \times 2 \times 4^2 = 16$ J before, $\tfrac12 \times 4 \times 2^2 = 8$ J after.
2. A snooker ball at 2 m/s hits an identical still ball head-on, elastically. What happens? — **Answer:** the first ball stops; the second moves off at 2 m/s — _Why:_ that is the only result that keeps both the momentum and the kinetic energy.
3. A 1 kg ball at 6 m/s hits a still 2 kg ball. Afterwards the 1 kg ball bounces back at 2 m/s and the 2 kg ball moves on at 4 m/s. Is the collision elastic? — **Answer:** yes — _Why:_ momentum $6 = -2 + 8$ ✓; KE before $\tfrac12 \times 1 \times 36 = 18$ J, after $2 + 16 = 18$ J, so no kinetic energy is lost.
4. A cue ball at 4 m/s clips a still, equal ball, which goes off at 60° to the cue ball's path. Ignoring spin, where does the cue ball go, and how fast does each move? — **Answer:** cue ball at 30° on the other side, 3.46 m/s; the other ball 2 m/s — _Why:_ they split at 90°; $4\cos 60° = 2$ m/s and $4\sin 60° \approx 3.46$ m/s.
5. A 1200 kg car going east at 20 m/s and a 2000 kg van going north at 9 m/s crash and stick. Find the wreck's speed and direction. — **Answer:** 9.375 m/s, at 36.9° north of east — _Why:_ east $24\,000$, north $18\,000$ kg·m/s; total $\sqrt{24\,000^2 + 18\,000^2} = 30\,000$; $30\,000 \div 3200 = 9.375$ m/s; $\tan\theta = 18\,000 \div 24\,000$, $\theta = 36.9°$.

## Visuals needed

- `body` (future kit `physics-2d`): pool balls (`circle`, filled), cars (`rect`), a pool table and crossroads (`rect`), with stable ids (`cue`, `red`) so the balls slide between steps.
- `vector`: velocity arrows on the table, and momenta added tip to tail (`segment` arrows in scene units), with a right-angle `angle` mark and a dashed `arc` semicircle.
- `trail`: dashed paths after the hit.
- `panel`: head-on check; kind of collision; momentum in each direction; live angle card; the 90° proof; the junction working; recap.

## Next up

`torque`: the next module turns from forces that push things along to forces that turn them.
