---
id: acceleration
module: 01-motion
title: 'Acceleration: how fast velocity changes'
summary: The light turns green. A car reaches 20 m/s and a scooter only 12 m/s, yet the scooter has the bigger acceleration. Find out why.
level: beginner
minutes: 9
requires: [velocity]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE]
---

# Acceleration: how fast velocity changes

## Why this matters

When a traffic light turns green, some vehicles shoot away and others creep. Car adverts boast "0 to 100 km/h in 8 seconds". Both are about the same thing: not how fast you are going, but how quickly your velocity changes. That is acceleration, and it is the idea every force in physics will lean on.

## Goals

1. See velocity grow by the same amount every second (ticks at step 2)
2. Find acceleration as change in velocity ÷ time, in m/s² (ticks at step 3)
3. Tell a big acceleration from a big velocity (ticks at step 4)
4. Recognise speeding up, steady and slowing down by +, 0 and − (ticks at step 5)
5. Find a negative acceleration for slowing down (ticks at step 6)
6. Rearrange to find the time a change takes (ticks at step 7)

## Misconceptions this lesson fixes

- **The faster vehicle has the bigger acceleration** → the car ends at 20 m/s but gains 2 m/s each second; the scooter ends at 12 m/s but gains 3 m/s each second (step 4).
- **Going fast means accelerating** → a car at a steady 15 m/s has zero acceleration (step 5).
- **Acceleration only means speeding up** → the braking bus has an acceleration of −3 m/s² (step 6).
- **m/s² is a strange unit to memorise** → it is m/s gained every second: (m/s) ÷ s (step 3).

## Metrics (HUD)

| key | label        | meaning                                    |
| --- | ------------ | ------------------------------------------ |
| u   | Start        | velocity at the start, u                   |
| v   | End          | velocity at the end, v                     |
| t   | Time         | time the change takes, t                   |
| a   | Acceleration | change in velocity ÷ time, a = (v − u) ÷ t |

Checked (python3). Car from rest at 2 m/s²: velocity 0, 2, 4 … 20 m/s at 0, 1, 2 … 10 s; position $t^2$: 0, 1, 4, 9, 16, 25, 36, 49, 64, 81, 100 m. $a = (20 - 0) \div 10 = 2$ m/s². Scooter: $12 \div 4 = 3$ m/s²; after 4 s the car is at 8 m/s and 16 m, the scooter at 12 m/s and $\tfrac12 \times 3 \times 4^2 = 24$ m. Toggle over 5 s (all end at 75 m): speeding up 10 → 20 m/s, positions 0, 11, 24, 39, 56, 75 m (gaps 11, 13, 15, 17, 19 m), $a = (20 - 10) \div 5 = +2$ m/s²; steady 15 m/s, positions 0, 15, 30, 45, 60, 75 m, $a = 0$; slowing down 20 → 10 m/s, positions 0, 19, 36, 51, 64, 75 m (gaps 19, 17, 15, 13, 11 m), $a = (10 - 20) \div 5 = -2$ m/s². Bus 15 → 0 m/s in 5 s: velocity 15, 12, 9, 6, 3, 0 m/s; positions $15t - 1.5t^2$: 0, 13.5, 24, 31.5, 36, 37.5 m (gaps 13.5, 10.5, 7.5, 4.5, 1.5 m); $a = (0 - 15) \div 5 = -3$ m/s². Train: $t = (20 - 0) \div 0.5 = 40$ s.

## Storyboard

### Step 1 · Green light · problem

**Title:** Which one speeds up faster?

**Scene:** Top left: a green light (`circle`, filled, tone `result`) with `text` "Green light!". Two lanes (thick muted `segment`s, y 130 and y 240, x 40–760). In lane 1 a car (`rect` body and cabin, two `circle` wheels); in lane 2 a scooter (small `rect`, two wheels, rider `counter` style `person`), both at the left. Beside each lane: `text` "Car: 0 → 20 m/s in 10 s" and "Scooter: 0 → 12 m/s in 4 s". Below: `text` "Which one speeds up faster?" (tone `unknown`) and "The car ends up faster. Does that settle it?" (tone `muted`).

**Body:**

The light turns green. A car pulls away and reaches 20 m/s (metres per second) after 10 s. A scooter beside it reaches 12 m/s after only 4 s.

The car ends up going faster. But which one <b>speeds up faster</b>? To answer, you need a way to measure how quickly velocity changes.

**Callout (concept):** We treat both as moving in a straight line, in the + direction, and ignore their size.

**Changes:** `+ green light` · `+ car and scooter at the start` · `+ the question`

**Metrics:** u = 0 m/s · v = 20 m/s · t = 10 s · a = ?

### Step 2 · Watch the car · explore

**Title:** The velocity grows every second

**Scene:** The scooter, its lane and the light go. The car's road gets a scale (`numberLine` 0–100 m, labels every 20 m). At the top: readout `text` "t = 4 s · velocity = 8 m/s". The car sits at $t^2$ metres, with a faint ghost car (`rect`, alpha 0.35) at each earlier second. Below: a `table` "time (s)" 0 … 10 and "velocity (m/s)" with values filled in up to the slider's time.

**Body:**

Drag the slider to run the car second by second. Watch its velocity: 0, 2, 4, 6 m/s… Every second it goes <b>2 m/s faster</b>.

The ghost cars show where it was each second. The gaps grow, because each second it is moving faster than the second before.

**Changes:** `− scooter and light` · `+ road scale` · `+ ghost car each second` · `+ time slider` · `+ velocity table`

**Metrics:** u = 0 m/s · v = 8 m/s · t = 4 s · a = ? (live: v = 2 m/s × t, e.g. 0 m/s at 0 s, 20 m/s at 10 s)

**Interaction:** `slider`: "Time (s)", 0 to 10 in steps of 1, starts at 4. The car, ghosts, readout, table and the v and t metrics update live.

### Step 3 · Change per second · derive

**Title:** Acceleration: change in velocity ÷ time

**Scene:** The slider goes; the car is at 100 m and the table is full. Above the table, between each pair of columns: `text` "+2" (tone `accent`). Below: a `panel` "Acceleration": "a = (v − u) ÷ t", "= (20 m/s − 0 m/s) ÷ 10 s", "= 2 m/s every second = 2 m/s²" (highlighted).

**Body:**

The car's velocity went from 0 m/s to 20 m/s in 10 s. That is 20 m/s of change, shared out as <b>2 m/s every second</b>.

How fast velocity changes is called <b>acceleration</b>, $a$. Take the end velocity $v$, subtract the start velocity $u$, and divide by the time $t$: $a = (v - u) \div t$.

**Callout (tip):** The unit: (m/s) ÷ s = m/s per second, written m/s² and said "metres per second squared". It means "m/s gained every second".

**Changes:** `− slider` · `+ "+2" between columns` · `+ acceleration working`

**Metrics:** u = 0 m/s · v = 20 m/s · t = 10 s · a = 2 m/s²

### Step 4 · Car or scooter? · predict

**Title:** Which has the bigger acceleration?

**Scene:** The table and panel go; both lanes from step 1 come back, vehicles at the start, with their `text` "Car: 0 → 20 m/s in 10 s" and "Scooter: 0 → 12 m/s in 4 s". After the reveal: both slide to where they are after 4 s (car at 16 m, scooter at 24 m) with `text` "8 m/s" and "12 m/s" beside them, and a `panel`: "Car: 20 m/s ÷ 10 s = 2 m/s²", "Scooter: 12 m/s ÷ 4 s = 3 m/s²" (highlighted).

**Body:**

Back to the green light. The car goes from 0 to 20 m/s in 10 s. The scooter goes from 0 to 12 m/s in 4 s. Which has the bigger acceleration?

After the reveal:

The <b>scooter</b>: 12 m/s ÷ 4 s = 3 m/s², against the car's 2 m/s². After 4 s the scooter is already at 12 m/s and the car only at 8 m/s, so the scooter is ahead.

**Callout (warn):** A big acceleration is not the same as a big velocity. Acceleration says how quickly velocity changes, not how fast you are going.

**Changes:** `− table and working` · `+ both lanes again` · `~ (after you answer) both move on 4 s` · `~ (after you answer) + working for both`

**Metrics:** u = 0 m/s · v = 12 m/s · t = 4 s · a = ? (after the answer: 3 m/s²)

**Interaction:** `predict`: "Which has the bigger acceleration?" Choices: (a) "the car: it ends up faster" (b) "the scooter" ✔ (c) "they are the same: both start from 0 m/s". Hint for (a): "Ending faster isn't the same as speeding up faster. How much velocity does each gain every second?" Hint for (c): "They start the same, but gain velocity at different rates. Divide each change in velocity by its time."

### Step 5 · Up, steady, down · explore

**Title:** Speeding up, steady, slowing down

**Scene:** The scooter lane and panel go. One road with a `numberLine` 0–80 m. A car with ghost cars at 0, 1, 2, 3, 4 and 5 s, a time `text` above each ghost and the gap in metres under the road between ghosts. Below: a `table` of velocity each second and a `panel` with the working. A `toggle` picks one of three runs, all 75 m in 5 s:

- **Speeding up:** ghosts at 0, 11, 24, 39, 56, 75 m (gaps 11, 13, 15, 17, 19 m). Velocity 10, 12, 14, 16, 18, 20 m/s. "a = (20 m/s − 10 m/s) ÷ 5 s", "= +2 m/s²".
- **Steady:** ghosts at 0, 15, 30, 45, 60, 75 m (gaps all 15 m). Velocity 15 m/s each second. "a = (15 m/s − 15 m/s) ÷ 5 s", "= 0 m/s²".
- **Slowing down:** ghosts at 0, 19, 36, 51, 64, 75 m (gaps 19, 17, 15, 13, 11 m). Velocity 20, 18, 16, 14, 12, 10 m/s. "a = (10 m/s − 20 m/s) ÷ 5 s", "= −2 m/s²".

**Body:**

Switch between the three runs. Growing gaps mean speeding up, and the acceleration is <b>positive</b>. Equal gaps mean a steady velocity, and the acceleration is <b>zero</b>.

Shrinking gaps mean slowing down. The velocity falls, so $v - u$ is negative, and so is the acceleration.

**Callout (insight):** A car cruising at a steady 15 m/s has zero acceleration, however fast it goes. Velocity also has a direction, so turning a corner changes velocity too: that is acceleration as well, which you will meet later in the course.

**Changes:** `− scooter lane` · `+ ghost cars at each second with gaps` · `+ toggle: speeding up, steady, slowing down`

**Metrics:** u = 10 m/s · v = 20 m/s · t = 5 s · a = +2 m/s² (live: steady 15 m/s, 15 m/s, 5 s, 0 m/s²; slowing down 20 m/s, 10 m/s, 5 s, −2 m/s²)

**Interaction:** `toggle`: "Speeding up" (starts here), "Steady", "Slowing down". The ghosts, gaps, table, working and all four metrics update to the values above.

### Step 6 · The bus brakes · predict

**Title:** What is the acceleration of a braking bus?

**Scene:** The toggle goes. A bus (longer `rect` with windows, two wheels) replaces the car, with ghosts at 0, 13.5, 24, 31.5, 36 and 37.5 m on a road scale 0–40 m (gaps 13.5, 10.5, 7.5, 4.5, 1.5 m). The table shows velocity 15, 12, 9, 6, 3, 0 m/s. After the answer: `panel` "a = (0 m/s − 15 m/s) ÷ 5 s", "= −3 m/s²".

**Body:**

A bus moving at 15 m/s brakes and stops in 5 s. Its velocity drops by 3 m/s every second. What is its acceleration?

After the reveal:

<b>−3 m/s²</b>. The change in velocity is 0 m/s − 15 m/s = −15 m/s, and −15 m/s ÷ 5 s = −3 m/s².

The bus moves in the + direction, so a minus acceleration here means it is <b>slowing down</b>.

**Callout (warn):** In physics, slowing down is acceleration too. People often call it deceleration. Don't drop the minus sign: it tells you the velocity is going down.

**Changes:** `− toggle` · `~ car → bus` · `~ road scale 0–40 m` · `~ (after you answer) + working`

**Metrics:** u = 15 m/s · v = 0 m/s · t = 5 s · a = ? (after the answer: −3 m/s²)

**Interaction:** `input`: "The bus's acceleration is … m/s²." Answer −3, tolerance 0. Hint for 3: "Right size, but the velocity went down. The change is 0 − 15, which is negative." Hint for 15 or −15: "That is the change in velocity. Divide it by the time, 5 s." Any other answer: "a = (v − u) ÷ t, with u = 15 m/s, v = 0 m/s and t = 5 s."

### Step 7 · How long? · technique

**Title:** How long to reach 20 m/s?

**Scene:** The bus, ghosts and table go. A train (three `rect` carriages with wheels) on a track (`segment`) at the top, with `text` "a = 0.5 m/s²: +0.5 m/s every second" above it. Below: `panel` "Time": "a = (v − u) ÷ t", "so t = (v − u) ÷ a", "= (20 m/s − 0 m/s) ÷ 0.5 m/s²", "= 40 s" (highlighted).

**Body:**

A train pulls out of a station with an acceleration of 0.5 m/s². It gains 0.5 m/s every second. How long until it reaches 20 m/s?

It needs 20 m/s of change, at 0.5 m/s each second: $20 \div 0.5 = 40$ s. In symbols, swap $t$ and $a$ in the rule: $t = (v - u) \div a$.

**Callout (tip):** Check the units: (m/s) ÷ (m/s²) = s. If your units come out as seconds, you divided the right way round.

**Changes:** `− bus and table` · `+ train on a track` · `+ working for the time`

**Metrics:** u = 0 m/s · v = 20 m/s · t = 40 s · a = 0.5 m/s²

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The train goes. The car from step 3 on its road at 100 m, with its ghosts, beside a `panel` of rules below.

**Body:**

- <b>Acceleration</b> is how fast velocity changes: $a = (v - u) \div t$.
- Its unit is <b>m/s²</b>: metres per second gained every second.
- Speeding up: $a$ is +. Steady velocity: $a = 0$. Slowing down (moving in the + direction): $a$ is −.
- A big acceleration is not a big velocity: the scooter (3 m/s²) out-accelerates the car (2 m/s²).
- To find the time: $t = (v - u) \div a$.

**Callout (next):** Next: draw velocity against time. The steepness of that graph is the acceleration, and the area under it is the distance.

**Changes:** `− train` · `+ car with its ghosts` · `+ recap card`

**Metrics:** u = 0 m/s · v = 20 m/s · t = 10 s · a = 2 m/s²

## Recap

- Acceleration = change in velocity ÷ time: a = (v − u) ÷ t.
- Unit: m/s² (m/s gained per second).
- - speeding up, 0 steady, − slowing down (when moving in the + direction).
- Big acceleration ≠ big velocity.
- Time for a change: t = (v − u) ÷ a.

## Practice

1. A cyclist goes from 0 m/s to 6 m/s in 3 s. What is her acceleration? — **Answer:** 2 m/s² — _Why:_ (6 m/s − 0 m/s) ÷ 3 s = 2 m/s².
2. A car speeds up from 10 m/s to 25 m/s in 5 s. What is its acceleration? — **Answer:** 3 m/s² — _Why:_ (25 m/s − 10 m/s) ÷ 5 s = 15 m/s ÷ 5 s = 3 m/s².
3. A train travels at a steady 30 m/s along a straight track for 2 minutes. What is its acceleration? — **Answer:** 0 m/s² — _Why:_ its velocity doesn't change, so v − u = 0.
4. A ball rolling at 8 m/s comes to rest in 4 s. What is its acceleration? — **Answer:** −2 m/s² — _Why:_ (0 m/s − 8 m/s) ÷ 4 s = −2 m/s²; the minus sign shows it is slowing down.
5. A plane starts from rest on the runway and accelerates at 2.5 m/s². It needs 75 m/s to take off. How long does that take? — **Answer:** 30 s — _Why:_ t = (v − u) ÷ a = (75 m/s − 0 m/s) ÷ 2.5 m/s² = 30 s.

## Visuals needed

- `body` (future kit `physics-2d`): car, scooter, bus and train. Until then: `rect` bodies, `circle` wheels and a `person` `counter` for the rider, with stable ids so they slide.
- `trail` (future kit `physics-2d`): ghost copies at each second (strobe picture). Until then: faint `rect`s (alpha 0.35) with stable ids gh0…gh10.
- `numberLine`: road scales 0–100 m, 0–80 m and 0–40 m with "… m" labels.
- `table`: time against velocity, filling in with the slider.
- `text`: "+2" jumps between table columns; time labels above ghosts; gaps under the road.
- `panel`: acceleration working, the comparison, the rearranged rule, recap rules.

## Next up

`velocity-time-graphs`: plot the velocities from this lesson against time; the gradient is the acceleration and the area under the line is the distance.
