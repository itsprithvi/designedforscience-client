---
id: inclined-planes
module: 07-vectors-and-2d-motion
title: Forces on a slope
summary: A crate of mangoes is let go halfway up a loading ramp. Will it stay or slide back down? Split its weight in two and find out.
level: intermediate
minutes: 9
requires: [resolving-vectors, friction, free-body-diagrams]
curricula: [CBSE 11, ISC 11, TN 11, A-level]
---

# Forces on a slope

## Why this matters

Ramps into trucks, playground slides, hill roads and ski slopes: on all of them, gravity pulls straight down but the motion goes along the slope. Something on a slope can stay put, creep or race down, and the angle decides which. The trick is to split the weight into two parts, one along the slope and one into it.

## Goals

1. Draw the forces on a crate on a slope: weight, normal reaction and friction (ticks at step 2)
2. Split the weight into parts down the slope and into the slope (ticks at step 4)
3. Explain why the normal reaction on a slope is less than the weight (ticks at step 4)
4. Find the angle at which something starts to slide (ticks at step 6)
5. Work out the acceleration down a smooth or rough slope (ticks at step 7)

## Misconceptions this lesson fixes

- **The normal reaction always equals the weight** → on a 30° slope it is 84.9 N for a 98 N crate (steps 2 and 4).
- **The weight on a slope points into the slope** → weight always points straight down; only part of it presses into the slope (step 3).
- **A heavier crate needs a steeper slope before it slides** → the weight cancels: every crate on this ramp starts to slide at 26.6° (step 6).
- **Down the slope is $W\cos\theta$** → it is $W\sin\theta$: on a flat floor nothing pulls along it, and $\sin 0° = 0$ (step 4).

## Metrics (HUD)

| key  | label           | meaning                                                  |
| ---- | --------------- | -------------------------------------------------------- |
| W    | Weight          | Earth's pull on the crate, straight down                 |
| down | Down the slope  | the part of the weight that pulls along the slope        |
| R    | Normal reaction | the ramp's push on the crate, at right angles to it      |
| a    | Acceleration    | how fast the crate speeds up down the slope (0 if still) |

Checked numbers (python3), $g = 9.8$ m/s². Crate 10 kg: $W = 98$ N. At 30°: down the slope $98 \sin 30° = 49$ N; into the slope $98 \cos 30° = 84.87 \approx 84.9$ N, so $R = 84.9$ N. Grip limit (fraction 0.5) $0.5 \times 84.87 = 42.4$ N < 49 N, so it slides; sliding friction (fraction 0.3) $0.3 \times 84.87 = 25.5$ N; resultant $49 - 25.46 = 23.5$ N; $a = 2.35$ m/s². Smooth ramp: $a = 49 \div 10 = 4.9$ m/s² $= 9.8 \sin 30°$. Slider (down / R / grip): 0° 0 / 98 / 49 holds; 10° 17.0 / 96.5 / 48.3 holds; 20° 33.5 / 92.1 / 46.0 holds; 25° 41.4 / 88.8 / 44.4 holds; 30° 49.0 / 84.9 / 42.4 slides; 35° 56.2 / 80.3 / 40.1 slides; 45° 69.3 / 69.3 / 34.6 slides. Sliding angle $\tan^{-1} 0.5 = 26.57°$. Scene: ramp foot at (50, 325), ramp 420 units long; crate 86 × 60 with its centre 215 units up the ramp; force arrows 1.3 units per newton (98 N = 127.4 units, 84.9 N = 110.3 units, 49 N = 63.7 units).

## Storyboard

### Step 1 · Halfway up the ramp · problem

**Title:** Will the crate stay put or slide back down?

**Scene:** Ground (`segment`, y 390). A wooden ramp (`polygon`, triangle, tone `given`, light fill) from its foot at (50, 325), 420 units long, at 30°, up to the bed of a truck (`rect`, muted) on the right of it. An `angle` "30°" at the foot. A crate (`polygon`, 86 × 60, tilted with the ramp, tone `accent`) halfway up, with "10 kg crate of mangoes" above it. On the right: `text` "Will it slide?" and "?" (tone `unknown`), and "Push of the ramp?" with "? N" (tone `unknown`).

**Body:**

A 10 kg crate of mangoes is being pushed up a wooden ramp into a truck. The ramp is tilted at 30°. Halfway up, the loaders let go. The crate's weight is $W = 10 \times 9.8 = 98$ N.

<b>Will the crate stay put, or slide back down?</b> And how hard does the ramp push on it?

**Changes:** `+ ramp at 30° and truck` · `+ the crate` · `+ the questions`

**Metrics:** W = 98 N · down = ? · R = ? · a = ?

### Step 2 · The ramp's push · predict

**Title:** How hard does the ramp push on the crate?

**Scene:** The questions go. The weight arrow (accent, 127.4 units) straight down from the crate’s centre, labelled "$W$" (its 98 N shows in the HUD). `text` on the right: "The ramp's push $R$ = ? N". After the reveal: an arrow (blue, 110.3 units) from the crate's centre at right angles to the ramp, labelled "$R$", and the right text reads "$R$ is less than 98 N".

**Body:**

The ramp pushes on the crate with a <b>normal reaction</b> $R$, at right angles to its surface (that is what "normal" means). On a flat floor, $R$ balances the weight. How big is $R$ on this 30° ramp?

After the reveal:

<b>Less than 98 N.</b> The ramp can only push at right angles to its surface, and only part of the weight presses into the ramp. The rest of the weight pulls the crate down the slope.

$R$ only has to balance the part that presses in. To find how big that part is, split the weight in two. (Friction, along the slope, comes in step 5.)

**Changes:** `− the questions` · `+ the weight, 98 N straight down` · `~ (after you answer) + the normal reaction R`

**Metrics:** W = 98 N · down = ? · R = ? (after the answer: less than 98 N) · a = ?

**Interaction:** `predict`: "On the 30° ramp, the normal reaction R is…" Choices: (a) "98 N: the normal reaction always equals the weight" (b) "less than 98 N" ✔ (c) "more than 98 N: the slope adds to the push" (d) "it depends on whether the crate slides". Hint for (a): "That is true on a flat floor. On a slope the weight doesn't press straight into the surface." Hint for (c): "The ramp pushes back only as hard as the crate presses into it, and only part of the weight presses in." Hint for (d): "Sliding or not, the crate never moves into or away from the ramp, so the forces at right angles to it balance either way."

### Step 3 · Split the weight · technique

**Title:** Split the weight along and into the slope

**Scene:** As step 2 after the reveal. Two dashed arrows (accent) split the weight, tip to tail: from the crate's centre, the part into the slope (at right angles to the ramp, 110.3 units), then from its tip the part down the slope (63.7 units), ending at the tip of $W$. A right-angle mark where they meet. An `angle` "30°" at the crate's centre between $W$ and the into-slope part. Labels "into the slope" and "down the slope". On the right, a `panel` "Tilted directions": "along the slope", "at right angles to the slope", "Split $W$ into these two".

**Body:**

The weight always points <b>straight down</b>. But the crate can only move along the slope, and $R$ is at right angles to it. So split the weight into two components in those directions, as in the lesson on resolving vectors: one <b>down the slope</b> and one <b>into the slope</b>.

Look at the angle between the weight and the into-slope part: it is 30°, the same as the ramp's angle. Tilt the ramp more and both angles grow together.

**Callout (tip):** Why the same angle: the into-slope line is at 90° to the ramp, and the weight is at 90° to the ground. Turn both lines by 90° and the angle between them does not change.

**Changes:** `+ the two parts of the weight, tip to tail` · `+ the 30° angle at the crate` · `+ along and across directions`

**Metrics:** W = 98 N · down = ? · R = less than 98 N · a = ?

### Step 4 · Sin down, cos in · derive

**Title:** Down the slope $W\sin\theta$, into it $W\cos\theta$

**Scene:** As step 3; the parts are labelled "$W\sin\theta$" and "$W\cos\theta$" (their sizes are in the panel), and $R$ is labelled "$R$ = 84.9 N". The panel becomes "Right-angled triangle": "Down the slope: $W\sin\theta$", "$= 98 \times \sin 30° = 49\ \text{N}$", "Into the slope: $W\cos\theta$", "$= 98 \times \cos 30° = 84.9\ \text{N}$", "So $R = 84.9\ \text{N}$" (highlighted).

**Body:**

The weight and its two parts make a right-angled triangle, with $W$ as the longest side. The side opposite the angle θ is $W\sin\theta$; the side next to it is $W\cos\theta$.

Down the slope: $98 \times \sin 30° = 49$ N. Into the slope: $98 \times \cos 30° = 84.9$ N. The crate doesn't sink into the ramp, so the ramp pushes back with <b>$R = 84.9$ N</b>, less than its weight.

**Callout (warn):** Don't mix up sin and cos. Check with a flat floor, θ = 0°: nothing pulls along it, and $\sin 0° = 0$; all the weight presses in, and $\cos 0° = 1$.

**Changes:** `~ the parts get their sizes` · `~ R = 84.9 N` · `+ sin and cos working`

**Metrics:** W = 98 N · down = 49 N · R = 84.9 N · a = ?

### Step 5 · Tilt the ramp · explore

**Title:** Steeper: more pull down, less grip

**Scene:** The parts of the weight go. The crate shows $W$, $R$ and friction $F$ (tone `error`) from its up-slope face, up the slope. On the right a `panel` "Ramp at 30°": "down: $98 \sin 30° = 49.0$ N", "grip: $0.5 \times 84.9 = 42.4$ N", "49.0 N > 42.4 N: it slides" (highlighted). Above the crate: "slides ↙" or "holds". A slider tilts the ramp; the ramp, the truck, the crate, the arrows, the angle and the panel follow. While it holds, $F$ equals the pull down the slope; once it slides, $F$ drops to sliding friction, $0.3 \times R$.

**Body:**

This ramp's grip limit is 0.5 of how hard the surfaces press together, so it is $0.5 \times R$ (the rule from the friction lesson). Drag the slider to tilt the ramp.

Steeper means a bigger pull down the slope <b>and</b> a smaller $R$, so less grip. At 25° the crate holds. At 30° the pull down the slope, 49 N, beats the grip limit, 42.4 N, so <b>the crate slides</b>.

**Changes:** `− the parts of the weight` · `+ friction up the slope` · `+ grip panel` · `+ slider for the ramp's angle`

**Metrics:** W = 98 N · down = 49 N · R = 84.9 N · a = ? (live: 0° → 0 N, 98 N, 0 m/s²; 25° → 41.4 N, 88.8 N, 0 m/s²; 45° → 69.3 N, 69.3 N, ?)

**Interaction:** `slider`: "Ramp angle (°)", 0 to 45 in steps of 5, starts at 30. The ramp, the crate, the arrows, the panel, the label and the metrics update live.

### Step 6 · The sliding angle · derive

**Title:** It slides when $\tan\theta$ beats the grip fraction

**Scene:** The ramp tilts to 26.6°, with "26.6°" at its foot; the crate shows $W$, $R$ and $F$. Above it: "about to slide". The panel becomes "On the edge of sliding": "$W\sin\theta = 0.5 \times W\cos\theta$", "so $\tan\theta = 0.5$", "$\theta = 26.6°$, for any mass" (highlighted).

**Body:**

Exactly where does the crate start to slide? When the pull down the slope equals the grip limit: $W\sin\theta = 0.5 \times W\cos\theta$. Divide both sides by $W\cos\theta$, and the weight cancels: $\tan\theta = 0.5$, so $\theta = 26.6°$.

The weight cancelled, so a full crate and an empty one start to slide at the <b>same angle</b>. In general, things start to slide when $\tan\theta$ reaches the grip fraction $\mu$.

**Callout (tip):** This is a way to measure $\mu$: tilt a board slowly until a block on it starts to slide, and find tan of that angle.

**Changes:** `~ ramp at 26.6°` · `~ the panel shows the sliding angle`

**Metrics:** W = 98 N · down = 43.8 N · R = 87.7 N · a = 0 m/s²

### Step 7 · Sliding down · technique

**Title:** How fast does it speed up?

**Scene:** The ramp back at 30°. The crate shows $W$ and $R$; on the rough ramp also $F$ = 25.5 N up the slope. A dashed arrow (tone `result`) from the crate's down-slope face, along the slope, shows the resultant. On the right a `panel`. A `toggle`:

- **Smooth ramp:** no friction arrow; resultant "49 N"; panel "Smooth ramp": "down the slope: 49 N", "friction: 0 N", "resultant: 49 N", "$a = 49 \div 10 = 4.9\ \text{m/s}^2$".
- **Rough ramp:** friction arrow "$F$ = 25.5 N"; resultant "23.5 N"; panel "Rough ramp": "down the slope: 49 N", "friction: $0.3 \times 84.9 = 25.5$ N", "resultant: $49 - 25.5 = 23.5$ N", "$a = 23.5 \div 10 = 2.35\ \text{m/s}^2$".

**Body:**

At 30° the crate slides. Add up the forces along the slope, counting down the slope as +. On a smooth ramp only the 49 N part of the weight acts, so $a = 49 \div 10 = 4.9$ m/s².

On the rough ramp, sliding friction is $0.3 \times 84.9 = 25.5$ N up the slope. The resultant is $49 - 25.5 = 23.5$ N, so $a = 23.5 \div 10 = 2.35$ m/s². Across the slope, $R$ and the into-slope part still cancel.

**Callout (insight):** On a smooth slope, $a = W\sin\theta \div m = g\sin\theta$ for any mass. At 90° that is $g$: free fall. At 0° it is zero.

**Changes:** `~ ramp back to 30°` · `+ the resultant along the slope` · `+ toggle: smooth or rough ramp`

**Metrics:** W = 98 N · down = 49 N · R = 84.9 N · a = 2.35 m/s² (smooth: a = 4.9 m/s²)

**Interaction:** `toggle`: "Smooth ramp", "Rough ramp" (starts here). The friction arrow, the resultant, the panel and the metrics update.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The crate on the 30° ramp with $W$, its two dashed parts and $R$ (as step 4) on the left, beside a `panel` of rules.

**Body:**

- On a slope, split the weight into a part <b>down the slope</b>, $W\sin\theta$, and a part <b>into the slope</b>, $W\cos\theta$.
- The normal reaction balances the part pressing in: $R = W\cos\theta$, <b>less than the weight</b>.
- Friction acts along the slope. The grip limit is $\mu R$.
- It starts to slide when $\tan\theta$ reaches $\mu$, whatever the mass.
- Sliding: resultant $= W\sin\theta -$ friction, and $a = $ resultant $\div m$. Smooth: $a = g\sin\theta$.

**Callout (next):** Next: tie the crate to a rope over a pulley, and follow two bodies that move together.

**Changes:** `− the toggle` · `+ the split weight again` · `+ recap card`

**Metrics:** W = 98 N · down = 49 N · R = 84.9 N · a = 2.35 m/s²

## Recap

- Weight on a slope: $W\sin\theta$ down it, $W\cos\theta$ into it.
- $R = W\cos\theta$ (less than $W$).
- Slides when $\tan\theta > \mu$; the mass cancels.
- Smooth slope: $a = g\sin\theta$.

## Practice

1. A 5 kg box sits on a smooth slope at 30°. How big is the part of its weight down the slope, and what is its acceleration? — **Answer:** 24.5 N; 4.9 m/s² — _Why:_ $W = 5 \times 9.8 = 49$ N; $49 \times \sin 30° = 24.5$ N; $a = 24.5 \div 5 = 4.9$ m/s² $= 9.8 \times \sin 30°$.
2. A 20 kg trunk rests on a ramp at 45°. How hard does the ramp push on it? — **Answer:** 138.6 N — _Why:_ $R = W\cos\theta = 20 \times 9.8 \times \cos 45° = 196 \times 0.707 = 138.6$ N.
3. A box weighing 50 N stays still on a slope at 20°. How big is the friction on it, and which way does it point? — **Answer:** 17.1 N, up the slope — _Why:_ it is still, so friction balances the part down the slope: $50 \times \sin 20° = 17.1$ N.
4. You tilt a book slowly. A coin on it starts to slide when the book is at 35°. What is the grip fraction $\mu$? — **Answer:** 0.70 — _Why:_ it starts to slide when $\tan\theta = \mu$, and $\tan 35° = 0.70$.
5. A 4 kg block slides down a 30° slope. The sliding friction fraction is 0.2. What is its acceleration? — **Answer:** 3.20 m/s² — _Why:_ down the slope $4 \times 9.8 \times \sin 30° = 19.6$ N; $R = 39.2 \times \cos 30° = 33.9$ N; friction $0.2 \times 33.9 = 6.79$ N; resultant $19.6 - 6.79 = 12.81$ N; $a = 12.81 \div 4 = 3.20$ m/s².

## Visuals needed

- `surface` (future kit `physics-2d`): a ramp whose angle tweens, rough or smooth, with a truck bed at its top. Until then: `polygon` triangle, `rect` and `segment`.
- `body` (future kit): a crate that tilts and sits on the ramp at any angle. Until then: a `polygon` whose corners are computed from the angle (stable id so it turns with the ramp).
- `force` (future kit): weight, normal reaction, friction and resultant from the crate's centre, 1.3 units per newton; the dashed parts of the weight, tip to tail. Until then: `segment` with `arrow: 'end'` + `text`.
- `angle`: the ramp's angle at its foot; the same angle between $W$ and the into-slope part; the right-angle mark.
- `panel`: tilted directions; sin and cos working; grip check; sliding angle; acceleration; recap.

## Next up

`connected-bodies`: a rope over a pulley joins two bodies, and you use these slope forces with tension to find how they move together.
