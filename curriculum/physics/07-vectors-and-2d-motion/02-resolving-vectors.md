---
id: resolving-vectors
module: 07-vectors-and-2d-motion
title: Splitting a vector into components
summary: Meera drags her suitcase with 50 N on a slanting strap. How much of that pull really moves it forward?
level: intermediate
minutes: 8
requires: [vectors-in-physics]
curricula: [CBSE 11, ISC 11, TN 11, A-level]
---

# Splitting a vector into components

## Why this matters

Forces and velocities rarely point exactly the way things move. A strap pulls a suitcase at a slant, a cricket ball flies off at an angle, a car sits on a slope. Splitting each slanted vector into two parts at right angles, one along the motion and one across it, turns every one of these into two easy straight-line problems.

## Goals

1. Split a vector into two components at right angles, tip to tail backwards (ticks at step 2)
2. Find the components with $F\cos\theta$ and $F\sin\theta$ (ticks at step 4)
3. See how the angle shares a vector between its components (ticks at step 5)
4. Split a velocity the same way as a force (ticks at step 6)

## Misconceptions this lesson fixes

- **All of a slanted pull drags the case forward** → only 43.3 N of the 50 N pulls forward; 25 N pulls up (step 3).
- **A slanted pull is shared equally between forward and up** → that happens only at 45°; at 30° most of it pulls forward (steps 3 and 5).
- **The two components add up to the whole vector** → 43.3 N + 25 N = 68.3 N, not 50 N; they add tip to tail, by Pythagoras (step 4).

## Metrics (HUD)

| key   | label       | meaning                                                       |
| ----- | ----------- | ------------------------------------------------------------- |
| whole | Whole       | the size of the vector being split: the pull, or the velocity |
| ang   | Angle       | its angle above the floor or ground                           |
| fx    | Across part | the component along the floor or ground                       |
| fy    | Up part     | the component straight up                                     |

Forces are drawn on the same frame as `vectors-in-physics`: 4 scene units per newton (x −20 to 80 N, y −20 to 60 N, top-left (80, 60), 400 × 320), so the suitcase sits at the origin, scene (160, 300), and graph-paper squares are 10 N. Checked (python3): $50\cos 30° = 43.30$ N, $50\sin 30° = 25.00$ N; $43.3 + 25 = 68.3$; $43.30^2 + 25^2 = 1875 + 625 = 2500 = 50^2$. Slider (50 N): 0° → 50.0, 0.0; 15° → 48.3, 12.9; 30° → 43.3, 25.0; 45° → 35.4, 35.4; 60° → 25.0, 43.3; 75° → 12.9, 48.3; 90° → 0.0, 50.0 N. Cricket ball: $20\cos 30° = 17.32$ m/s, $20\sin 30° = 10.00$ m/s, $17.32^2 + 10^2 = 400 = 20^2$.

## Storyboard

### Step 1 · A slanting strap · problem

**Title:** How much of the pull moves the suitcase forward?

**Scene:** The floor (`segment`, muted, y 321, x 40–480). Meera's suitcase (`counter`, style suitcase, r 24) at the origin, scene (160, 300). Her strap (`segment`, thin, muted) runs from the suitcase up at 30° to Meera (`counter` person, r 20) at about (390, 167), with "Meera" on her right. Over the strap, the pull `vector` from the suitcase: 50 N at 30° (to (43.3, 25) N, scene (333, 200), tone `result`, label "50 N" above). An `angle` mark at the suitcase from the floor to the strap, "30°". On the right: `text` "Pulls it forward: ? N" and "Lifts it up: ? N".

**Body:**

Meera drags her suitcase along a railway platform. She pulls its strap with a force of 50 N, slanting up at 30° above the floor.

Part of that pull drags the case forward. Part of it tries to lift the case. <b>How much of the 50 N pulls forward, and how much pulls up?</b>

**Callout (concept):** The angle is measured from the floor, the direction the suitcase moves.

**Changes:** `+ suitcase, strap and Meera` · `+ the 50 N pull at 30°` · `+ the two questions`

**Metrics:** whole = 50 N · ang = 30° · fx = ? · fy = ?

### Step 2 · Two parts · insight

**Title:** One slanted pull = a forward pull + an up pull

**Scene:** The questions go. Two new arrows, tip to tail, ending at the tip of the 50 N pull: a forward `vector` along the floor from the suitcase to (43.3, 0) N (tone `blue`), with "forward: ? N" below the floor, and an up `vector` from there to (43.3, 25) N (tone `teal`), with "up: ? N" on its right. A right-angle mark where they meet.

**Body:**

In the last lesson, two arrows drawn tip to tail made one resultant. Now run it backwards. Draw one arrow along the floor and one straight up, so that tip to tail they end exactly at the tip of the 50 N pull.

These two arrows are the <b>components</b> of the pull: its forward part and its up part. Together they do the same job as the strap. Splitting a vector like this is called <b>resolving</b> it.

**Changes:** `− the questions` · `+ forward arrow along the floor` · `+ up arrow at its tip, with a right angle`

**Metrics:** whole = 50 N · ang = 30° · fx = ? · fy = ?

### Step 3 · Your guess · predict

**Title:** How big is the forward part?

**Scene:** As step 2. After the reveal: graph paper (`grid`, 8 × 10 squares of 40 units, from (80, 60)) appears behind, with `text` "1 square = 10 N" above it, and the labels become "forward: 43.3 N" and "up: 25 N".

**Body:**

The forward arrow is the part of Meera's pull that moves the suitcase along the platform. How big is it?

After the reveal:

Lay graph paper behind it. The forward arrow is about 4.3 squares long, so the forward part is <b>43.3 N</b>. The up arrow is 2.5 squares: 25 N.

Most of Meera's pull drags the case forward. The 25 N part takes a little of the suitcase's weight off the floor.

**Changes:** `~ (after you answer) graph paper appears` · `~ (after you answer) forward: 43.3 N, up: 25 N`

**Metrics:** whole = 50 N · ang = 30° · fx = ? · fy = ? (after the answer: fx = 43.3 N · fy = 25 N)

**Interaction:** `predict`: "The forward part of the 50 N pull is…" Choices: (a) "50 N: the whole pull drags it forward" (b) "25 N: the pull is shared equally between forward and up" (c) "about 43 N: most of it, but not all" ✔. Hint for (a): "Part of the pull goes into lifting the case. Look: the forward arrow is shorter than the 50 N arrow." Hint for (b): "An equal share needs a strap at 45°. At 30° the strap is closer to the floor, so more of the pull goes forward."

### Step 4 · Cos and sin · derive

**Title:** Cos and sin give the components

**Scene:** The strap and Meera fade (alpha 0.35). The `angle` mark stays at the suitcase. On the right a `panel` "Right-angled triangle": "$F_x = F\cos\theta$", "$= 50 \times \cos 30°$", "$= 50 \times 0.866 = 43.3$ N", "$F_y = F\sin\theta$", "$= 50 \times \sin 30°$", "$= 50 \times 0.5 = 25$ N".

**Body:**

The pull and its components make a right-angled triangle. The 50 N pull is the longest side, the hypotenuse. The forward part $F_x$ is the side next to the 30° angle; the up part $F_y$ is the side opposite it.

In a right-angled triangle, $\cos\theta$ = adjacent ÷ hypotenuse and $\sin\theta$ = opposite ÷ hypotenuse. Multiply each by the hypotenuse: <b>$F_x = F\cos\theta$ and $F_y = F\sin\theta$</b>.

**Callout (warn):** The components don't add up to the whole as plain numbers: 43.3 N + 25 N = 68.3 N, not 50 N. They add tip to tail, and Pythagoras gives back the whole: $43.3^2 + 25^2 = 2500 = 50^2$.

**Changes:** `~ strap and Meera fade` · `+ cos and sin working`

**Metrics:** whole = 50 N · ang = 30° · fx = 43.3 N · fy = 25 N

### Step 5 · Change the angle · explore

**Title:** The angle shares out the pull

**Scene:** The strap and Meera go. The 50 N pull turns with the slider; the forward and up arrows, their labels, the right-angle mark and the `angle` mark follow. On the right a `panel` "50 N pull": "Angle: 30°", "Forward: 43.3 N", "Up: 25.0 N". At 0° there is no up arrow (it shrinks to a dot) and no right-angle mark; at 90° there is no forward arrow.

**Body:**

Drag the slider to change the angle of the strap. The pull stays 50 N, but the way it is shared changes.

Along the floor (0°), all 50 N pulls forward. Straight up (90°), all of it lifts and none pulls forward. At 45° the parts are equal, 35.4 N each. <b>The lower the strap, the bigger the forward part.</b>

**Callout (tip):** $\cos 0° = 1$ and $\sin 0° = 0$; $\cos 90° = 0$ and $\sin 90° = 1$. The formulas agree with the picture at both ends.

**Changes:** `− strap and Meera` · `+ angle slider`

**Metrics:** whole = 50 N · ang = 30° · fx = 43.3 N · fy = 25 N (live: 0° → 50 N, 0 N; 45° → 35.4 N, 35.4 N; 60° → 25 N, 43.3 N; 90° → 0 N, 50 N)

**Interaction:** `slider`: "Strap angle (°)", 0°–90° in steps of 15° (starts at 30°). The pull, both components, their labels, the marks, the panel and the metrics update.

### Step 6 · A cricket shot · technique

**Title:** Velocities split the same way

**Scene:** The suitcase, floor and forces go. The ground (`segment`, muted, y 292, x 40–480). A cricket ball (`counter`, tone `error`, r 9) at scene (120, 280), on a velocity frame of 10 scene units per m/s. The velocity `vector` 20 m/s at 30° (tone `result`, "20 m/s" above it), an `angle` mark "30°", the across `vector` 17.3 m/s along the ground (tone `blue`, "across: 17.3 m/s" below the ground) and the up `vector` 10 m/s (tone `teal`, "up: ? m/s" on its right; after the answer "up: 10 m/s"). On the right a `panel` "Split the velocity": "across $= 20\cos 30°$", "$= 20 \times 0.866 = 17.3$ m/s", "up $= 20\sin 30°$", "= ? m/s" (after the answer "$= 20 \times 0.5 = 10$ m/s").

**Body:**

Velocities are vectors too, so they split the same way. A batter hits a cricket ball at 20 m/s, 30° above the ground.

Its across part, $20\cos 30° = 17.3$ m/s, carries it towards the boundary. <b>How fast does it start moving upwards?</b>

After the reveal:

$20 \times \sin 30° = 20 \times 0.5 = 10$ m/s. The ball moves 17.3 m/s across and 10 m/s up, both at once.

Gravity pulls only downwards, so it changes the up part and leaves the across part alone. That is why splitting a velocity is so useful.

**Callout (tip):** Check: $17.3^2 + 10^2 = 400 = 20^2$, so the two parts rebuild the 20 m/s.

**Changes:** `− suitcase and forces` · `+ cricket ball and its velocity` · `+ across and up parts` · `~ (after you answer) up: 10 m/s`

**Metrics:** whole = 20 m/s · ang = 30° · fx = 17.3 m/s · fy = ? (after the answer: 10 m/s)

**Interaction:** `input`: "Up part of the velocity = … m/s". Answer 10, tolerance 0.1. Hint for 17.3: "That is the across part, next to the angle. The up part is opposite the 30° angle, so use sin." Hint for 20: "That is the whole velocity, along the slant. The up part is smaller." Hint for 0.5: "$\sin 30° = 0.5$. Now multiply it by the 20 m/s." Any other answer: "Up part = 20 m/s × sin 30°."

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The suitcase triangle from step 4 (graph paper, suitcase, the 50 N pull, its two components, the 30° mark) on the left, beside a `panel` "Rules": "Split into two parts at 90°", "Across: $F\cos\theta$", "Up: $F\sin\theta$", "50 N at 30° → 43.3 N + 25 N", "Parts rebuild by Pythagoras".

**Body:**

- Any vector can be split into two <b>components</b> at right angles, such as across and up. Tip to tail, they rebuild the vector.
- With the angle $\theta$ measured from the across direction: across part $= F\cos\theta$, up part $= F\sin\theta$.
- Meera's 50 N at 30° gives 43.3 N forward and 25 N up.
- Components don't add as plain numbers (43.3 + 25 is not 50). Pythagoras rebuilds the whole.
- The smaller the angle, the bigger the across part. Velocities split the same way.

**Callout (next):** Next: back to graphs. A slope gives a velocity at one instant, and an area gives a distance, even when the graph curves.

**Changes:** `− cricket ball` · `+ suitcase triangle` · `+ rules card`

**Metrics:** whole = 50 N · ang = 30° · fx = 43.3 N · fy = 25 N

## Recap

- Resolving: split a vector into two components at right angles.
- $F_x = F\cos\theta$ (next to the angle), $F_y = F\sin\theta$ (opposite it).
- The components rebuild the vector tip to tail: $F^2 = F_x^2 + F_y^2$.
- Components are not shares of the size: they don't add to $F$ as plain numbers.
- Forces and velocities resolve the same way.

## Practice

1. A force of 10 N pulls at 60° above the horizontal. What are its horizontal and vertical components? — **Answer:** 5 N horizontal, 8.7 N vertical — _Why:_ $10\cos 60° = 10 \times 0.5 = 5$ N; $10\sin 60° = 10 \times 0.866 = 8.66$ N.
2. A plane climbs at 80 m/s along a path 10° above the horizontal. How fast is it gaining height? — **Answer:** 13.9 m/s — _Why:_ gaining height is the up part: $80\sin 10° = 80 \times 0.174 = 13.9$ m/s.
3. A force has components 6 N east and 8 N north. How big is it, and which way does it point? — **Answer:** 10 N, at 53.1° north of east — _Why:_ $\sqrt{6^2 + 8^2} = \sqrt{100} = 10$ N; $\tan\theta = 8 \div 6$, so $\theta = 53.1°$.
4. A kite string pulls with 20 N at 45° above the ground. What are its components, and do they add up to 20 N? — **Answer:** 14.1 N across and 14.1 N up; as plain numbers they make 28.3 N, not 20 N — _Why:_ $20\cos 45° = 20\sin 45° = 14.1$ N; tip to tail, $14.1^2 + 14.1^2 \approx 400 = 20^2$.
5. Ravi pushes a garden roller with 120 N along its handle, which slopes down at 30° below the horizontal. How hard does he push it forward, and how hard into the ground? — **Answer:** 103.9 N forward, 60 N into the ground — _Why:_ $120\cos 30° = 120 \times 0.866 = 103.9$ N; $120\sin 30° = 120 \times 0.5 = 60$ N, pointing down because the handle slopes down.

## Visuals needed

- `vector`: the slanted pull and its two components tip to tail, on the force frame of `vectors-in-physics`; arrows that turn with a slider (stable ids `vF`, `vFx`, `vFy`); a velocity on its own frame.
- `angle`: the strap angle at the suitcase and the right-angle mark where the components meet.
- `grid`: graph paper, 10 N squares, after the reveal.
- `counter` (suitcase, person, ball), `segment`: suitcase, strap, Meera, floor and ground (until `body` and `surface` exist in `physics-2d`).
- `panel`: cos and sin working; the live angle card; the cricket working; recap.

## Next up

`calculus-of-motion`: back to graphs, to read a velocity at one instant as a slope and a distance as an area. Components return in `projectile-motion`, where the across and up parts of a ball's velocity move independently.
