---
id: vectors-in-physics
module: 07-vectors-and-2d-motion
title: 'Vectors: adding forces and velocities tip to tail'
summary: Two friends pull one box with 30 N and 40 N. Why is the total pull 50 N, and not 70 N?
level: intermediate
minutes: 9
requires: [what-is-a-force, velocity]
curricula: [CBSE 11, ISC 11, TN 11, A-level]
---

# Vectors: adding forces and velocities tip to tail

## Why this matters

At school, 30 + 40 is always 70. In physics it often isn't: two pulls of 30 N and 40 N can add up to anything from 10 N to 70 N, depending on their directions. Forces, velocities and displacements all have a size and a direction, and adding them needs one new idea, tip to tail. Every lesson in this module (projectiles, slopes, circles, collisions) is built on it.

## Goals

1. Tell a vector (size and direction) from a scalar (size only) (ticks at step 2)
2. Add two vectors by drawing them tip to tail (ticks at step 4)
3. See how the angle between two vectors changes their total (ticks at step 5)
4. Work out a resultant at right angles with Pythagoras and tan (ticks at step 6)
5. Add velocities the same way as forces (ticks at step 7)

## Misconceptions this lesson fixes

- **30 N and 40 N always make 70 N** → at right angles they make 50 N, and the total can be anything from 10 N to 70 N (steps 3 and 5).
- **The stronger pull wins, so the box moves the way Ravi pulls** → both pulls count, and the box goes off at a slant between them (step 3).
- **A river current slows a boat that crosses it** → the crossing still takes 20 s; the current only carries the boat downstream (step 7).

## Metrics (HUD)

| key   | label     | meaning                                              |
| ----- | --------- | ---------------------------------------------------- |
| v1    | Vector 1  | the first vector: rope A, or the boat's rowing speed |
| v2    | Vector 2  | the second vector: rope B, or the river's current    |
| total | Resultant | size of the total (the resultant)                    |
| dir   | Direction | direction of the resultant                           |

Forces are drawn at 4 scene units per newton on one frame (x −20 to 80 N, y −20 to 60 N, top-left (80, 60), 400 × 320), so the box sits at the origin, scene (160, 300), and graph-paper squares are 10 N. Checked values: $\sqrt{30^2 + 40^2} = \sqrt{2500} = 50$ N; $\tan^{-1}(40/30) = 53.13°$; for an angle $\theta$ between the ropes, $R = \sqrt{30^2 + 40^2 + 2 \cdot 30 \cdot 40\cos\theta}$: 0° → 70.0 N, 30° → 67.7 N, 60° → 60.8 N, 90° → 50.0 N, 120° → 36.1 N, 150° → 20.5 N, 180° → 10.0 N. Boat: $\sqrt{4^2 + 3^2} = 5$ m/s, $\tan^{-1}(3/4) = 36.87°$, 80 m ÷ 4 m/s = 20 s, 3 m/s × 20 s = 60 m, path $\sqrt{80^2 + 60^2} = 100$ m = 5 m/s × 20 s.

## Storyboard

### Step 1 · Two ropes, one box · problem

**Title:** How hard is the box pulled, and which way?

**Scene:** A box (`polygon`, square, 36 units, centred at (160, 300)). Asha (`counter` person) at (390, 300) holds a rope (`segment`, thin) from the box; Ravi (`counter` person) at (160, 95) holds a rope going straight up. Over each rope, a force `vector` drawn from the box: A, 30 N east (to (280, 300), blue, label "30 N" below), and B, 40 N north (to (160, 140), teal, label "40 N" on the left). Names "Asha" and "Ravi" by the people. A small north arrow "N" at the top right of the picture. On the right: `text` "Total pull on the box?", a big "? N" in tone `unknown` and "Which way? ?".

**Body:**

Asha and Ravi pull one heavy box across a smooth floor. Asha pulls east with a force of 30 N (newtons). Ravi pulls north with 40 N.

The box can only move one way. <b>How hard is it pulled altogether, and in which direction?</b>

**Callout (concept):** A force arrow starts on the object it acts on. Its length shows the size of the force, and it points the way the force pulls.

**Changes:** `+ box, two ropes, Asha and Ravi` · `+ force arrows: 30 N east, 40 N north` · `+ the question`

**Metrics:** v1 = 30 N · v2 = 40 N · total = ? · dir = ?

### Step 2 · Size and direction · explore

**Title:** A vector has a size and a direction

**Scene:** The question goes. Graph paper (`grid`, 8 × 10 squares of 40 units, from (80, 60)) appears behind the box, with `text` "1 square = 10 N" above it. Arrow A is 3 squares long, arrow B is 4 squares. On the right two `panel`s: "Vectors: size and direction" with "force: 30 N east", "velocity: 4 m/s north", "displacement: 5 m west"; and "Scalars: size only" with "mass: 5 kg", "time: 3 s", "temperature: 20 °C".

**Body:**

To describe a force you need two things: <b>how big</b> it is and <b>which way</b> it points. A quantity like this is called a <b>vector</b>. Velocity (speed in a direction) and displacement (distance in a direction) are vectors too.

A quantity with a size but no direction, like mass or time, is called a <b>scalar</b>. On graph paper, a vector is an arrow drawn to scale: here each square is 10 N.

**Changes:** `− the question` · `+ graph paper: 1 square = 10 N` · `+ vectors and scalars`

**Metrics:** v1 = 30 N · v2 = 40 N · total = ? · dir = ?

### Step 3 · Your guess · predict

**Title:** What is the total pull?

**Scene:** The panels go. On the right: `text` "Total pull = ? N" (the "?" in tone `unknown`). After the reveal: a thick `vector` R from the box to (30 N, 40 N), scene (280, 140), tone `result`, label "50 N", and the text becomes "Total pull = 50 N" / "between the two ropes".

**Body:**

Scalars add like ordinary numbers: 5 kg and 3 kg make 8 kg. Do these two forces add up the same way? How hard do the two ropes pull the box altogether?

After the reveal:

Hook a newton meter (a spring balance) to the box and pull back until the box stays still. It reads <b>50 N</b>, pulling back along a slant between the two ropes.

So one rope pulling 50 N along that slant would do exactly the same job as Asha and Ravi together. That single equal force is called the <b>resultant</b>.

**Changes:** `− vector and scalar panels` · `+ "Total pull = ? N"` · `~ (after you answer) the 50 N resultant appears`

**Metrics:** v1 = 30 N · v2 = 40 N · total = ? (after the answer: 50 N) · dir = ?

**Interaction:** `predict`: "Together, the two ropes pull the box with…" Choices: (a) "70 N, because 30 + 40 = 70" (b) "10 N, because 40 − 30 = 10" (c) "40 N northwards: the stronger pull wins" (d) "50 N, at a slant between the ropes" ✔. Hint for (a): "Adding the sizes works only when both ropes pull the same way. These ropes pull at right angles." Hint for (b): "Subtracting works only when the ropes pull in opposite directions." Hint for (c): "Both pulls count. Asha's 30 N still drags the box east while Ravi drags it north."

### Step 4 · Tip to tail · derive

**Title:** Add vectors tip to tail

**Scene:** The people and ropes fade (alpha 0.35). Arrow B slides, without turning, from the box to start at A's tip: from (30, 0) to (30, 40) N, scene (280, 300) → (280, 140), label "40 N" on its right. A faint dashed ghost of B stays at its old place. The resultant R joins the start of A to the end of B. On the right a `panel` "Tip to tail": "1. Draw A.", "2. Put B's tail on A's tip.", "3. Join start to end: R.", "R = 5 squares = 50 N".

**Body:**

Here is how to add two vectors. Slide arrow B, without turning it, until its tail sits on the tip of arrow A. This is called adding them <b>tip to tail</b>.

Now draw an arrow from the start of A to the end of B. That arrow is the resultant. Lay a ruler along it: it is 5 squares long, so it is 50 N, the reading on the newton meter.

**Callout (tip):** The order doesn't matter. Draw B first and then A, and you get the same resultant.

**Changes:** `~ people and ropes fade` · `~ arrow B slides to the tip of A` · `+ tip-to-tail steps`

**Metrics:** v1 = 30 N · v2 = 40 N · total = 50 N · dir = ?

### Step 5 · Change the angle · explore

**Title:** The angle decides the total

**Scene:** The people, ropes and ghost go. Arrow A from the box (30 N east), arrow B (40 N) tip to tail at an angle $\theta$ from A's direction, with an `angle` mark at A's tip labelled "90°", and the resultant R (thick, `result`) from the box to the end of B. On the right a `panel` "Two ropes": "Angle: 90°", "Total pull: 50.0 N" (highlighted). At 0° the angle mark is hidden (the arrows lie in one line). The slider turns B; the angle mark, R and the panel follow.

**Body:**

Now Ravi can pull in any direction. Drag the slider to change the angle between the two ropes and watch the resultant.

At 0° both ropes pull the same way: 30 N + 40 N = 70 N. At 180° they pull against each other: 40 N − 30 N = 10 N. Every other angle gives a total <b>between 10 N and 70 N</b>.

**Callout (warn):** Adding vectors is not adding their sizes. 30 N and 40 N make 70 N only when they point the same way. At right angles they make 50 N.

**Changes:** `− people, ropes and ghost` · `+ angle between the ropes` · `+ angle slider`

**Metrics:** v1 = 30 N · v2 = 40 N · total = 50 N (live: 0° → 70 N, 60° → 60.8 N, 120° → 36.1 N, 180° → 10 N) · dir = ?

**Interaction:** `slider`: angle between the ropes, 0°–180° in steps of 15° (starts at 90°). Arrow B, the angle mark, R, the panel and the total update live.

### Step 6 · Calculate it · derive

**Title:** Pythagoras gives the size, tan gives the direction

**Scene:** Back to 90°. The tip-to-tail arrows form a right-angled triangle: a right-angle mark at A's tip, and an `angle` mark at the box labelled "53.1°" between A and R. On the right a `panel` "Right-angled triangle": "$R^2 = 30^2 + 40^2$", "$R^2 = 900 + 1600 = 2500$", "$R = \sqrt{2500} = 50\ \text{N}$", "$\tan\theta = \dfrac{40}{30}$", "$\theta = 53.1°$ from rope A".

**Body:**

You don't need graph paper. When the two vectors are at right angles, tip to tail makes a right-angled triangle, and the resultant is its longest side. Pythagoras gives its size: $R^2 = 30^2 + 40^2 = 2500$, so $R = 50$ N.

For the direction, use tan: in a right-angled triangle, $\tan\theta$ = opposite side ÷ adjacent side. Here $\tan\theta = 40 \div 30$, so $\theta = 53.1°$. The box is pulled <b>50 N, at 53.1° from Asha's rope towards Ravi's</b>.

**Changes:** `~ angle back to 90°` · `+ right-angle mark and 53.1° angle` · `+ Pythagoras and tan working`

**Metrics:** v1 = 30 N · v2 = 40 N · total = 50 N · dir = 53.1° from A

### Step 7 · Crossing a river · technique

**Title:** Velocities add the same way

**Scene:** Everything goes. Left: a river (`polygon`, blue, x 40–470, y 110–390) between two banks (`segment`), with a dimension arrow "80 m" across it. A boat (`polygon`, pointing straight across) at the near bank, and its dashed path (`segment`) to the far bank, a landing dot and a label. Right, on its own frame (40 units per m/s, origin (560, 360)): `text` "Velocities, tip to tail", the rowing `vector` 4 m/s (blue, straight up), the current `vector` 3 m/s (teal, tip to tail, pointing downstream) and the resultant 5 m/s (`result`). A `toggle` switches the current off and on.

- **Still water:** no current arrow; path straight across, "lands straight across"; resultant 4 m/s.
- **Flowing river:** small current arrows "current 3 m/s" in the water; path slants to 60 m downstream, "lands 60 m downstream"; resultant 5 m/s.

**Body:**

Velocities are vectors too. A boat rows at 4 m/s straight across a river 80 m wide. Switch the river's current on and off.

With a 3 m/s current, add the velocities tip to tail: the boat really moves at <b>5 m/s</b>, slanting 36.9° downstream. It still takes 80 m ÷ 4 m/s = 20 s to cross, but the river carries it 3 m/s × 20 s = 60 m downstream.

**Callout (insight):** The current doesn't slow the crossing at all. It pushes sideways, so the boat still covers the 80 m across at 4 m/s.

**Changes:** `− box and forces` · `+ river, boat and its path` · `+ velocity triangle` · `+ current on/off`

**Metrics:** v1 = 4 m/s · v2 = 3 m/s · total = 5 m/s · dir = 36.9° downstream (still water: v2 = 0 m/s · total = 4 m/s · dir = straight across)

**Interaction:** `toggle`: "Still water", "Flowing river" (starts on flowing). The current arrows, the path, the landing label, the velocity triangle and the metrics update.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The force triangle from step 6 (graph paper, box, A, B tip to tail, R) on the left, beside a `panel` of rules.

**Body:**

- A <b>vector</b> has a size and a direction (force, velocity, displacement). A <b>scalar</b> has only a size (mass, time).
- Add vectors <b>tip to tail</b>: the resultant joins the start of the first to the end of the last.
- 30 N and 40 N can make anything from 10 N to 70 N. <b>The angle decides.</b>
- At right angles: size by Pythagoras, direction by tan. 30 N and 40 N make 50 N at 53.1°.
- Velocities add the same way: 4 m/s across a 3 m/s current gives 5 m/s.

**Callout (next):** Next: run tip to tail backwards, and split one vector into two parts at right angles.

**Changes:** `− river and boat` · `+ recap card`

**Metrics:** v1 = 30 N · v2 = 40 N · total = 50 N · dir = 53.1° from A

## Recap

- Vector: size and direction. Scalar: size only.
- Add vectors tip to tail; the resultant goes from the first tail to the last tip.
- The total depends on the angle: between the difference and the sum of the sizes.
- At right angles: $R = \sqrt{a^2 + b^2}$, $\tan\theta = b/a$.
- Velocities add like forces.

## Practice

1. Forces of 5 N and 12 N pull a cart at right angles to each other. How big is the resultant? — **Answer:** 13 N — _Why:_ $5^2 + 12^2 = 25 + 144 = 169$, and $\sqrt{169} = 13$.
2. Two forces of 6 N and 8 N act on one object. What are the biggest and smallest resultants they can make? — **Answer:** 14 N and 2 N — _Why:_ the same direction gives 6 + 8 = 14 N; opposite directions give 8 − 6 = 2 N.
3. You walk 3 km east and then 4 km north. How far have you walked, and how far are you from where you started? — **Answer:** 7 km walked; 5 km from the start — _Why:_ distance is a scalar, 3 + 4 = 7 km; displacement is a vector, $\sqrt{3^2 + 4^2} = 5$ km.
4. A plane flies north at 120 m/s through air moving east at 50 m/s. What is its speed over the ground, and its direction? — **Answer:** 130 m/s, 22.6° east of north — _Why:_ $\sqrt{120^2 + 50^2} = \sqrt{16900} = 130$ m/s; $\tan\theta = 50 \div 120$, so $\theta = 22.6°$.
5. Two ropes each pull a boat with 20 N, with 120° between them. What is the resultant? — **Answer:** 20 N, pointing halfway between the ropes — _Why:_ tip to tail, the two arrows and the resultant make a triangle with all its angles 60°, so all three sides are 20 N (check: $20^2 + 20^2 + 2 \times 20 \times 20 \times \cos 120° = 400$, and $\sqrt{400} = 20$).

## Visuals needed

- `vector`: force and velocity arrows on a frame, with labels on either side; a dashed ghost copy; arrows that slide (B moves tip to tail) and turn (slider) with stable ids.
- `grid`: graph paper behind the forces, 10 N squares.
- `angle`: the angle between the ropes at A's tip; the right-angle mark; the 53.1° angle at the box.
- `polygon`, `counter` (person), `segment`: box, Asha and Ravi with ropes; river, banks and boat (until a `body` entity exists in `physics-2d`).
- `panel`: vectors and scalars; tip-to-tail steps; the live angle and total; Pythagoras and tan working; recap.

## Next up

`resolving-vectors`: tip to tail run backwards splits one vector into two parts at right angles, so a slanted force or velocity can be handled one direction at a time.
