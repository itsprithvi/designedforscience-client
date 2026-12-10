---
id: stopping-distance
module: cases
category: transport
uses: [equations-of-motion, kinetic-energy]
title: Twice the speed, four times the stop
summary: At 50 km/h a car stops in about 35 m. At 100 km/h it is not 70 m but nearly 100 m. Find out where the extra distance comes from.
level: beginner
minutes: 6
requires: []
---

# Twice the speed, four times the stop

## Why this matters

Speed limits, the gap you leave behind the car in front, and 30 km/h zones near schools all come from one fact: a car's stopping distance grows much faster than its speed. Two lines of physics explain why.

## Metrics (HUD)

| key   | label    | meaning                                         |
| ----- | -------- | ----------------------------------------------- |
| v     | Speed    | the car's speed when the driver sees the danger |
| think | Thinking | distance covered before the brakes go on        |
| brake | Braking  | distance covered while the brakes slow the car  |
| total | Stopping | thinking + braking                              |

## Storyboard

Model for the whole case (typical values, said in the text): the driver takes 1.5 s to react; the brakes then slow the car at a steady 7 m/s² (a dry road); level road. Road: `rect` strips (tone `muted`) with a dashed "sees the danger" line at x 110. 5 scene units per metre. Cars: side-view `rect` body, `polygon` cabin, two `circle` wheels, as in the kinetic-energy lesson; a faint copy (alpha 0.35) marks where each one stops. Under each road, a thin strip shows the thinking distance (tone `blue`) and then the braking distance (tone `accent`).

### Step 1 · Twice as fast · problem

**Title:** Twice as fast: how much further to stop?

**Scene:** Two lanes. Top lane: car at 50 km/h, its faint copy 34.6 m ahead, "50 km/h: 34.6 m". Bottom lane: car at 100 km/h, "100 km/h: ? m" (tone `unknown`), no faint copy.

**Body:**

A driver going at 50 km/h sees a child step into the road. From that moment, the car needs about <b>35 m</b> to stop: as long as three buses parked end to end.

The same driver on a highway at 100 km/h sees a problem ahead. Twice the speed: how far does the car go before it stops?

**Changes:** `+ two lanes` · `+ car at 50 km/h, stops in 34.6 m` · `+ car at 100 km/h, ? m`

**Metrics:** v = 50 km/h · think = ? · brake = ? · total = 34.6 m

### Step 2 · Two parts · insight

**Title:** A stop has two parts

**Scene:** Top lane: the strip under the road appears: blue 20.8 m, then orange 13.8 m. Under it: "thinking 20.8 m + braking 13.8 m".

**Body:**

First you have to notice and move your foot to the brake. That takes about <b>1.5 s</b> (a typical figure). The car keeps going at full speed: that is the <b>thinking distance</b>.

Then the brakes slow the car. On a dry road, good brakes take away about 7 m/s of speed every second: a deceleration of about <b>7 m/s²</b>. The distance this takes is the <b>braking distance</b>.

**Callout (concept):** Stopping distance = thinking distance + braking distance. At 50 km/h: 20.8 m + 13.8 m = 34.6 m.

**Changes:** `+ thinking and braking strips under the top lane`

**Metrics:** v = 50 km/h · think = 20.8 m · brake = 13.8 m · total = 34.6 m

### Step 3 · Your guess · predict

**Title:** How far at 100 km/h?

**Scene:** As step 2.

**Body:**

Same driver, same brakes, same road. Only the speed changes: from 50 km/h to 100 km/h.

**Interaction:** `predict`

- Question: "How far does the car go before it stops at 100 km/h?"
- "About 69 m: twice the speed, twice the distance" — hint: "The thinking part does double. But the brakes need far more than twice the distance to take away twice the speed."
- "About 97 m" ✓
- "About 35 m: the brakes are just as good" — hint: "Good brakes take away the same speed each second. With twice the speed to lose, they need longer, and the car covers more ground meanwhile."
- "About 138 m: four times as far" — hint: "Only the braking part grows four times. The thinking part only doubles."

**After the reveal:** "<b>About 97 m</b>: 41.7 m of thinking and 55.1 m of braking. The next step shows why." The bottom lane gets its faint copy, its strips and "100 km/h: 96.8 m".

**Changes:** `~ (after you answer) the 100 km/h car stops`

**Metrics:** v = 100 km/h · think = ? · brake = ? · total = ? (after the reveal: 41.7 m · 55.1 m · 96.8 m)

### Step 4 · Work it out · derive

**Title:** Thinking doubles, braking grows four times

**Scene:** − the lanes. `panel` (left, title "Two parts"): "50 km/h = 13.89 m/s; 100 km/h = 27.78 m/s", "thinking: $s = v \times t$", "$13.89 \times 1.5 = 20.8$ m; $27.78 \times 1.5 = 41.7$ m", "braking: $0 = u^2 - 2as$, so $s = \dfrac{u^2}{2a}$", "$\dfrac{13.89^2}{14} = 13.8$ m; $\dfrac{27.78^2}{14} = 55.1$ m". Right: `table` with columns 50 km/h and 100 km/h, rows thinking, braking, total; under it "thinking × 2, braking × 4".

**Body:**

Thinking distance is speed × time: $27.78 \times 1.5 = 41.7$ m. Twice the speed, twice the distance.

For braking, use $v^2 = u^2 + 2as$ with the end speed $v = 0$ and $a = -7$ m/s²: $s = u^2 \div 2a$. The speed is <b>squared</b>, so twice the speed gives four times the braking distance: $55.1$ m instead of $13.8$ m.

**Callout (warn):** The trap is to think "twice the speed, twice the stop". Kinetic energy is $\tfrac12 mv^2$: twice the speed is four times the energy, and brakes pushing with the same force need four times the distance to remove it.

**Changes:** `− lanes` · `+ the two parts worked out` · `+ table of both speeds`

**Metrics:** v = 100 km/h · think = 41.7 m · brake = 55.1 m · total = 96.8 m

### Step 5 · Any speed · explore

**Title:** Drag the speed

**Scene:** One lane. The car at x 110, its faint copy at the stopping point; the blue and orange strips under the road; three lines below: "thinking distance: … m", "braking distance: … m", "stopping distance: … m". Top left: the speed in km/h and m/s.

**Body:**

Drag the slider. The blue thinking part grows steadily with speed. The orange braking part starts small, then grows faster and faster.

Below about 75 km/h, most of the stop is thinking. Above it, braking takes over: at 120 km/h it is about 79 m, more than the whole stop at 70 km/h.

**Interaction:** `slider` speed, 20 to 120 km/h, step 10, start 50. The faint car, both strips, the three lines and the metrics update. Thinking $= v \times 1.5$, braking $= v^2 \div 14$, with $v$ in m/s.

**Changes:** `− panel and table` · `+ one lane with a speed slider`

**Metrics:** v = live · think = live · brake = live · total = live

### Step 6 · Near a school · insight

**Title:** Why 30 km/h near schools

**Scene:** Two lanes again, 12 scene units per metre. A child (`counter` person, tone `error`) 20 m past the line. Top lane: 30 km/h car, faint copy stopped at 17.5 m, "30 km/h: stops in 17.5 m" (tone `result`). Bottom lane: 50 km/h car, faint copy at 20 m, "50 km/h: at 20 m, not even braking yet" (tone `error`).

**Body:**

A child steps out 20 m ahead. At <b>30 km/h</b> you need 12.5 m to react and 5.0 m to brake: 17.5 m. You stop with 2.5 m to spare.

At <b>50 km/h</b>, thinking alone takes 20.8 m. After 20 m your foot has not yet reached the brake, and the car reaches the child at the full 50 km/h.

**Callout (tip):** On a wet road the tyres grip less, so the braking part gets longer still. Slow down in the rain and leave a bigger gap.

**Changes:** `− slider` · `+ two lanes at 30 and 50 km/h` · `+ a child 20 m ahead`

**Metrics:** v = 30 km/h · think = 12.5 m · brake = 5.0 m · total = 17.5 m

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The step 3 lanes after the reveal, and a `panel` "thinking: $v \times 1.5$ s", "braking: $v^2 \div 2a$".

**Body:**

- Stopping distance = thinking distance + braking distance.
- Thinking distance = speed × reaction time: twice the speed, twice as far.
- Braking distance = $u^2 \div 2a$: twice the speed, four times as far.
- 50 km/h: about 35 m. 100 km/h: about 97 m.
- Physics used: the equations of motion; kinetic energy.

**Callout (insight):** That is why a few km/h matter so much near schools, and why drivers leave a gap of at least two seconds behind the car in front.

**Changes:** `− child` · `+ both lanes` · `+ the two rules`

**Metrics:** v = 100 km/h · think = 41.7 m · brake = 55.1 m · total = 96.8 m

## Visuals needed

- Cars and road from math-2d `rect`, `polygon`, `circle` and `segment`, as in the kinetic-energy lesson; a faint copy (alpha 0.35) marks the stop.
