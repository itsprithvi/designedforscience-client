---
id: ramp-slope
module: cases
category: world
uses: [slope, ratios, trig-ratios]
title: How steep can a wheelchair ramp be?
summary: A ramp rule of "1 in 12" turns four small steps into a 7.2 m ramp. Slope, ratio and tangent explain why.
level: intermediate
minutes: 6
requires: []
---

# How steep can a wheelchair ramp be?

## Why this matters

A few steps are nothing for some people and a wall for others. A ramp must be gentle enough to push up and safe to roll down, and building guidelines put that in one ratio. With slope and a little trigonometry you can design one yourself.

## Metrics (HUD)

| key   | label | meaning                                   |
| ----- | ----- | ----------------------------------------- |
| rise  | Rise  | how high the ramp climbs                  |
| run   | Run   | how far it goes along the ground          |
| slope | Slope | rise : run, written as 1 : something      |
| angle | Angle | the angle between the ramp and the ground |

## Storyboard

Doorway scene, drawn to scale at 60 units per metre: pavement (`segment`) at y 360. A library (`polygon`s) on the right, x 700–780, with its door on a plinth 0.6 m high (floor at y 324). Four steps (`polygon`), each 0.15 m high and 0.3 m deep, lead up to the door. A wheelchair user built from `circle`s (wheels), `segment`s (frame) and a `counter` (style `person`) waits on the left.

### Step 1 · Four steps · problem

**Title:** A ramp for the front door

**Scene:** The doorway scene with the steps. A vertical dimension `segment` at the steps labelled "0.6 m". A dashed outline of a ramp from the door down to the pavement, its length along the ground labelled "run = ?" (tone `unknown`).

**Body:**

A library's front door is up 4 steps, <b>0.6 m</b> above the pavement. Someone in a wheelchair cannot use steps, so the library will build a ramp.

Too steep, and the ramp is hard to push up and dangerous to roll down. How long must the ramp be?

**Changes:** `+ library and steps` · `+ wheelchair user` · `+ 0.6 m rise` · `+ ramp ?`

**Metrics:** rise = 0.6 m · run = ? · slope = ? · angle = ?

### Step 2 · Rise and run · insight

**Title:** What "1 : 12" means

**Scene:** − the doorway. A `grid` 1 row × 12 columns (cell 50, x 80–680, y 310–360) under a ramp triangle (`polygon`, tone `result`): along 12 squares, up 1 square. Labels "run = 12" under it, "rise = 1" above its right end, and a big `text` "1 : 12".

**Body:**

The <b>slope</b> of a ramp compares how far it goes up (the <b>rise</b>) with how far it goes along the ground (the <b>run</b>). Slope = rise ÷ run.

Building guidelines in many countries, India among them, say a wheelchair ramp may be no steeper than <b>1 : 12</b>: up 1 for every 12 along. As a fraction, that is a slope of $\frac{1}{12}$.

**Callout (concept):** A ratio like 1 : 12 works in any unit: 1 cm up for 12 cm along, or 1 m up for 12 m along.

**Changes:** `− doorway` · `+ 1 : 12 ramp on a grid`

**Metrics:** rise = 1 · run = 12 · slope = 1 : 12 · angle = ?

### Step 3 · Your guess · predict

**Title:** How long is the ramp?

**Scene:** Back to the doorway scene from step 1.

**Body:**

The door is 0.6 m up. The ramp must be no steeper than 1 : 12.

**Interaction:** `predict`

- Question: "How far along the ground must the ramp run?"
- "1.2 m" — hint: "That is 0.6 × 2, a slope of 1 : 2. You need 12 along for every 1 up."
- "About 5 m" — hint: "Check it: 0.6 ÷ 5 = 0.12, steeper than 1 ÷ 12 ≈ 0.083."
- "7.2 m" ✓
- "12 m" — hint: "That fits a 1 m rise. This rise is only 0.6 m."

**After the reveal:** "<b>7.2 m</b>: 12 times the rise. Much longer than most people expect for 4 steps." The ramp is drawn solid from the door to 7.2 m out, and "run = ?" becomes "run = 7.2 m" (tone `result`).

**Changes:** `~ ramp ? → 7.2 m`

**Metrics:** rise = 0.6 m · run = ? · slope = 1 : 12 · angle = ? (after the reveal: run = 7.2 m)

### Step 4 · Use the ratio · derive

**Title:** 12 times the rise

**Scene:** The 7.2 m ramp (`polygon`, tone `result`) in place at the doorway, with the wheelchair user at its foot. `panel` (top left, x 40, w 300): "rise : run = 1 : 12", "run = 12 × rise", "$= 12 \times 0.6$ m", "$= 7.2$ m".

**Body:**

Equal ratios: rise : run = 1 : 12, so the run is 12 times the rise. $12 \times 0.6 = 7.2$ m.

The sloping surface itself is a little longer than the run, about 7.22 m. Long ramps also need flat landings to rest on, so real ramps often turn back and forth.

**Changes:** `+ panel` · `~ ramp solid`

**Metrics:** rise = 0.6 m · run = 7.2 m · slope = 1 : 12 · angle = ?

### Step 5 · Try other ramps · explore

**Title:** Shorter means steeper

**Scene:** The doorway with a ramp whose run follows the slider. The ramp is tone `result` when it is 1 : 12 or gentler and tone `error` when it is steeper. An `angle` at its foot shows the angle in degrees. A `text` verdict: "OK: 1 : 12 or gentler" or "too steep".

**Body:**

Drag the slider to change the run. A shorter ramp saves space but gets steeper. Anything steeper than 1 : 12 turns red.

Watch the angle too. Even the 1 : 12 ramp tilts less than 5°.

**Interaction:** `slider` run, 1.2 to 10 m, step 0.1, start 7.2. The ramp, the angle, the verdict and the metrics update.

**Changes:** `~ ramp follows the slider` · `+ angle` · `+ verdict`

**Metrics:** rise = 0.6 m · run = live · slope = live (1 : run ÷ 0.6) · angle = live

### Step 6 · The angle · derive

**Title:** How steep is 1 : 12 in degrees?

**Scene:** − the doorway. The 1 : 12 triangle again, large (x 80–680, y 310–360), with the angle θ at its foot (`angle`, tone `given`), "adjacent = 12" under it and "opposite = 1" above its right end. `panel` (x 100, y 60, w 380): "$\tan \theta = \dfrac{\text{opposite}}{\text{adjacent}} = \dfrac{1}{12}$", "$\tan \theta \approx 0.083$", "$\theta = \tan^{-1}(0.083) \approx 4.8^\circ$".

**Body:**

In the right triangle, the rise is <b>opposite</b> the angle θ at the foot of the ramp, and the run is <b>adjacent</b> to it. So $\tan \theta = \frac{1}{12} \approx 0.083$.

Ask a calculator which angle has this tangent (the $\tan^{-1}$ key): <b>about 4.8°</b>. It looks gentle, but it is a long push for tired arms.

**Callout (warn):** 1 : 12 is not 12°, and not 12%. It is about 4.8°, or a rise of about 8.3 m for every 100 m along (8.3%).

**Changes:** `− doorway` · `+ triangle with angle θ` · `+ panel`

**Metrics:** rise = 1 · run = 12 · slope = 1 : 12 · angle = 4.8°

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The doorway with the 7.2 m ramp, the wheelchair user at the top by the door, and labels "0.6 m", "7.2 m" and "4.8°".

**Body:**

- Slope = rise ÷ run. A ramp rule of 1 : 12 means 1 up for every 12 along.
- A 0.6 m rise needs a run of $12 \times 0.6 = 7.2$ m.
- $\tan \theta = 1 \div 12$, so θ ≈ 4.8°.
- 1 : 12 is about 8.3%, not 12° or 12%.
- Maths used: slope; ratios; trig ratios.

**Callout (insight):** The same ratio thinking works for roads, roofs and railway lines: a sign saying "8%" on a hill means 8 m up for every 100 m along.

**Changes:** `~ wheelchair user at the door` · `+ labels`

**Metrics:** rise = 0.6 m · run = 7.2 m · slope = 1 : 12 · angle = 4.8°

## Visuals needed

- The library, steps and ramp are `polygon`s; the wheelchair user is two `circle` wheels, `segment`s for the frame and a `counter` person.
