---
id: velocity-time-graphs
module: 01-motion
title: 'Velocity-time graphs: slope and area'
summary: A metro train runs between two stations. One graph of its speedometer tells you how hard it sped up and how far apart the stations are.
level: beginner
minutes: 9
requires: [acceleration, distance-time-graphs]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE]
---

# Velocity-time graphs: slope and area

## Why this matters

A train's speedometer only tells you how fast it is going right now. Write the readings down and draw them as a graph, and that one picture tells you much more: how quickly the train sped up, and how far it went. Engineers, drivers and crash investigators read motion from graphs like this every day.

## Goals

1. Read a velocity-time graph, and tell it apart from a distance-time graph (ticks at step 3)
2. Find acceleration as the slope of a velocity-time graph (ticks at step 4)
3. Find the distance travelled as the area under the graph (ticks at step 6)
4. Count area below the time axis as displacement backwards (ticks at step 8)

## Misconceptions this lesson fixes

- **A flat line means the train has stopped** → that is true on a distance-time graph. On a velocity-time graph, flat means a steady velocity: here 20 m/s (step 3).
- **The height of the graph is how far it has gone** → height is velocity; how far it has gone is the area underneath (steps 5–7).
- **A steeper line means faster** → on a velocity-time graph, steeper means velocity is changing faster: a bigger acceleration (step 4).
- **A line sloping down means moving backwards** → the ball slows down on a line sloping down, but it only moves backwards once the line goes below the time axis (step 8).

## Metrics (HUD)

| key  | label        | meaning                                              |
| ---- | ------------ | ---------------------------------------------------- |
| v    | Velocity     | the velocity read off the graph at that moment       |
| a    | Acceleration | the slope of the graph: change in velocity ÷ time    |
| disp | Displacement | the area under the graph so far (distance, with a ±) |

Metro trip: speedometer 0 m/s at 0 s, 20 m/s at 20 s, 20 m/s at 60 s, 0 m/s at 80 s, in straight lines. Checked (python3): slope speeding up 20 ÷ 20 = 1 m/s² (and 10 m/s ÷ 10 s = 1 m/s² for the drawn triangle from 5 s to 15 s); braking −20 ÷ 20 = −1 m/s² (−10 m/s ÷ 10 s, 65 s to 75 s); flat part 0 m/s². Areas: speeding up ½ × 20 × 20 = 200 m; steady 20 × 40 = 800 m; braking ½ × 20 × 20 = 200 m; total 1200 m = 1.2 km. Area so far at time t: t²/2 up to 20 s (10 s → 50 m), then 200 + 20(t − 20) up to 60 s (30 s → 400 m, 40 s → 600 m), then 1000 + 20(t − 60) − (t − 60)²/2 (70 s → 1150 m, 80 s → 1200 m). Ball on a slope (no friction): +6 m/s at 0 s down to −6 m/s at 6 s in a straight line, slope −12 ÷ 6 = −2 m/s², stops at 3 s; area above ½ × 3 × 6 = +9 m, below −9 m; displacement 0 m, distance 18 m.

## Storyboard

### Step 1 · Between two stations · problem

**Title:** How far apart are the stations?

**Scene:** A question `text` at the top (y 70, tone `unknown`): "How quickly does it speed up? How far apart are the stations?". A straight track (thick muted `segment`, y 250, x 40–760). Two station buildings (`polygon` boxes, tone `given`, y 170–220) at x 60–190 "Station A" and x 610–740 "Station B". The metro train (`polygon` box, tone `accent`) on the track at Station A. Under the track, a two-headed arrow (`segment`, tone `unknown`, y 300) from A to B with `text` "? m apart" above it. At the bottom, a `table` of speedometer readings: "Time (s) | 0 | 20 | 60 | 80" and "Velocity (m/s) | 0 | 20 | 20 | 0".

**Body:**

A metro train leaves Station A and stops at Station B. Its speedometer was read four times: 0 m/s (metres per second) at the start, 20 m/s after 20 s, still 20 m/s at 60 s, and 0 m/s when it stops at 80 s.

How quickly did it speed up? And <b>how far apart are the stations</b>? Nobody measured the track. The readings are enough.

**Callout (concept):** We treat the train as a dot moving along a straight track, always forwards. So its distance and its displacement are the same here.

**Changes:** `+ track, two stations and the train` · `+ table of speedometer readings` · `+ the two questions`

**Metrics:** v = ? · a = ? · disp = ?

### Step 2 · A velocity-time graph · insight

**Title:** Plot velocity against time

**Scene:** The track, stations and questions go. `axes` on the left (frame x 80–480, y 70–350; time 0–80 s across, a tick every 10 s; velocity 0–25 m/s up, a tick every 5 m/s), labelled "time (s)" and "velocity (m/s)". Four `point`s at (0 s, 0 m/s), (20 s, 20 m/s), (60 s, 20 m/s), (80 s, 0 m/s), joined by a `plot` line (tone `accent`). The table turns upright and moves to the right (x 530, y 90): "Time (s) | Velocity (m/s)", rows 0 | 0, 20 | 20, 60 | 20, 80 | 0.

**Body:**

Put time across the bottom and velocity up the side. Each reading becomes a point. The driver changed speed smoothly, so we join the points with straight lines.

This is a <b>velocity-time graph</b>. It looks like a distance-time graph, but the height now means velocity: how fast, and in which direction.

**Changes:** `− track, stations and questions` · `~ table turns upright, moves right` · `+ axes: time across, velocity up` · `+ four points joined by lines`

**Metrics:** v = ? · a = ? · disp = ?

### Step 3 · The flat part · predict

**Title:** What is the train doing from 20 s to 60 s?

**Scene:** As step 2. After the reveal, the flat part of the line (20 s to 60 s) is drawn thick in tone `result`, with `text` "steady 20 m/s" above it.

**Body:**

From 20 s to 60 s the line is flat. What is the train doing?

After the reveal:

It is moving at a <b>steady 20 m/s</b>. Flat means the velocity is not changing. The train covers 20 m every second.

**Callout (warn):** Don't read a velocity-time graph like a distance-time graph. On a distance-time graph, flat means stopped. On a velocity-time graph, flat means a steady velocity. Stopped is a line along the time axis, at 0 m/s.

**Changes:** `~ (after you answer) flat part highlighted: steady 20 m/s`

**Metrics:** v = 20 m/s · a = ? · disp = ?

**Interaction:** `predict`: "From 20 s to 60 s, the train is…" Choices: (a) "standing still at a station" (b) "moving at a steady 20 m/s" ✔ (c) "slowing down". Hint for (a): "That is how you read a distance-time graph. Here the height is velocity, and it stays at 20 m/s." Hint for (c): "The line stays at the same height, so the velocity stays the same. Slowing down would be a line going down."

### Step 4 · Slope is acceleration · derive

**Title:** The slope is the acceleration

**Scene:** The flat-part highlight and the table go. Two slope triangles (dashed `segment`s, tone `blue`) on the sloping parts. Speeding up: across from (5 s, 5 m/s) to (15 s, 5 m/s), labelled "10 s" below; up to (15 s, 15 m/s), labelled "10 m/s". Braking: across from (65 s, 15 m/s) to (75 s, 15 m/s), labelled "10 s" above; down to (75 s, 5 m/s), labelled "−10 m/s". A `panel` on the right (x 530, title "Slope = up ÷ across") with the calculations: "Speeding up:", "10 m/s ÷ 10 s", "= 1 m/s²", "Steady: 0 m/s²", "Braking:", "−10 m/s ÷ 10 s", "= −1 m/s²".

**Body:**

Acceleration is how fast velocity changes: change in velocity ÷ time. On this graph, change in velocity is how far the line goes <b>up</b>, and time is how far it goes <b>across</b>. Up ÷ across is the slope.

Speeding up, the velocity rises 10 m/s in 10 s: $10\ \text{m/s} \div 10\ \text{s} = 1\ \text{m/s}^2$. While braking it falls 10 m/s in 10 s: $-1\ \text{m/s}^2$. The flat part has slope 0: no acceleration.

**Callout (tip):** Metres per second, divided by seconds, gives metres per second per second: m/s². The units of the slope are the units of acceleration.

**Changes:** `− highlight and table` · `+ two slope triangles` · `+ slope card`

**Metrics:** v = 20 m/s · a = 1 m/s² · disp = ?

### Step 5 · Area is distance · derive

**Title:** The area under the flat part

**Scene:** The slope triangles go. Under the flat part, a shaded rectangle (`polygon` on the graph frame, tone `blue`) from 20 s to 60 s and from 0 to 20 m/s, labelled "800 m" in the middle. The `panel` changes to: "distance = velocity × time", "= 20 m/s × 40 s", "= 800 m", "height × width = area!"

**Body:**

From 20 s to 60 s the train goes a steady 20 m/s for 40 s. It covers $20\ \text{m/s} \times 40\ \text{s} = 800\ \text{m}$.

Look at the graph. 20 m/s is the height of the shaded rectangle, and 40 s is its width. Height × width is its area. So <b>the area under a velocity-time graph is the distance travelled</b>.

**Callout (tip):** Units cancel like numbers: $\text{m/s} \times \text{s} = \text{m}$. The seconds cancel, so the area comes out in metres, as a distance should.

**Changes:** `− slope triangles` · `+ shaded rectangle under the flat part: 800 m` · `~ card: distance = velocity × time`

**Metrics:** v = 20 m/s · a = 1 m/s² · disp = ?

### Step 6 · The sloping parts · predict

**Title:** How far while speeding up?

**Scene:** As step 5, plus a shaded triangle (tone `accent`) under the first part, (0 s, 0) to (20 s, 0) to (20 s, 20 m/s), labelled "? m" (tone `unknown`). The `panel`: "triangle area = ½ × base × height", "base = 20 s", "height = 20 m/s". After the answer: the triangle reads "200 m", a matching triangle appears under the braking part (60 s to 80 s, "200 m"), and the panel shows "speeding up: 200 m", "steady: 800 m", "braking: 200 m", "total: 1200 m".

**Body:**

From 0 s to 20 s the train speeds up from 0 to 20 m/s. The area under this part is a triangle. How far does the train go while speeding up?

After the reveal:

$\tfrac12 \times 20\ \text{s} \times 20\ \text{m/s} = 200\ \text{m}$. Its average velocity was 10 m/s, halfway between 0 and 20, for 20 s. Braking is the same shape: another 200 m.

So the stations are $200 + 800 + 200 = 1200\ \text{m}$ apart: <b>1.2 km</b>.

**Changes:** `+ shaded triangle under the speeding-up part` · `~ (after you answer) "? m" → "200 m"` · `~ (after you answer) + braking triangle: 200 m, total 1200 m`

**Metrics:** v = 20 m/s · a = 1 m/s² · disp = ? (after the answer: 1200 m)

**Interaction:** `input`: "Distance while speeding up = … m". Answer 200, tolerance 0. Hint for 400: "That would be 20 m/s for the whole 20 s. The train started at 0 m/s, so it only covered half of that rectangle." Hint for 20: "20 m/s is its top velocity. The distance is the area of the triangle, in metres." Hint for 10: "10 m/s is its average velocity. Multiply it by the time, 20 s." Any other answer: "Area of a triangle = ½ × base × height. The base is 20 s and the height is 20 m/s."

### Step 7 · Watch the area grow · explore

**Title:** Run the trip second by second

**Scene:** The rectangle, triangles and their labels go. A `point` (tone `result`, with guides to both axes) sits on the line at the slider's time. The area under the line from 0 s up to that time is shaded (one `polygon`, tone `result`). The `panel` reads "time = 30 s", "velocity = 20 m/s", "area so far = 400 m", updating live.

**Body:**

Drag the slider to run the train's trip. The point shows the velocity at that moment, and the shaded area shows how far the train has gone so far.

The area grows slowly at first, fastest during the flat part, then slowly again while braking. At 80 s it reaches <b>1200 m</b>, and the train is at Station B.

**Changes:** `− rectangle and triangles` · `+ time slider` · `+ point on the line` · `+ area so far, shaded`

**Metrics:** v = 20 m/s · a = 0 m/s² · disp = 400 m (live: 10 s → 10 m/s, 1 m/s², 50 m; 40 s → 20 m/s, 0 m/s², 600 m; 70 s → 10 m/s, −1 m/s², 1150 m; 80 s → 0 m/s, −1 m/s², 1200 m)

**Interaction:** `slider`: "Time (s)", 0 to 80 in steps of 5, starts at 30. The point, the shaded area, the card and all three metrics update. The acceleration is the slope of the part the time is in: 1 m/s² before 20 s, 0 m/s² from 20 s, −1 m/s² from 60 s.

### Step 8 · Below the time axis · explore

**Title:** A ball that comes back

**Scene:** The metro graph and the slider go. New `axes` (same place; time 0–6 s, a tick every 1 s; velocity −8 to 8 m/s, a tick every 2 m/s, with the time axis across the middle). A straight `plot` line (tone `accent`) from (0 s, +6 m/s) to (6 s, −6 m/s), crossing the time axis at 3 s. Shaded triangles: above the axis from 0 to 3 s ("+9 m", tone `blue`) and below it from 3 to 6 s ("−9 m", tone `error`). On the right, a `panel` "Areas": "Above the axis: +9 m", "Below the axis: −9 m", "Displacement: 0 m", "Distance: 18 m", and under it a small slope (`polygon`) with the ball (`counter`, marble). The toggle shows one triangle or both, and highlights the matching line of the card; the ball sits near the top of the slope after "Up the slope" and at the bottom otherwise.

**Body:**

You roll a ball up a smooth slope at 6 m/s (ignore friction). It slows down, stops at 3 s, then rolls back down. Velocity up the slope is +, down the slope is −. Switch between the parts of its trip.

Below the time axis the velocity is negative: the ball moves backwards. Area there counts as <b>negative displacement</b>. Up +9 m, back −9 m: displacement 0 m, though it rolled 18 m.

**Callout (warn):** A line sloping down does not mean moving backwards. From 0 s to 3 s the line slopes down but the ball still moves up the slope, getting slower. It moves backwards only below the time axis.

**Changes:** `− metro graph and slider` · `+ new graph: a ball rolled up a slope` · `+ areas above and below the axis` · `+ toggle: up, down, whole trip`

**Metrics:** v = −6 m/s · a = −2 m/s² · disp = 0 m (live: up the slope v = 0 m/s, disp = +9 m; back down v = −6 m/s, disp = −9 m)

**Interaction:** `toggle`: "Up the slope (0–3 s)", "Back down (3–6 s)", "Whole trip" (starts here). The shaded triangles, the card highlight, the ball and the metrics update. The slope stays −2 m/s² the whole time, even at 3 s when the ball is stopped for an instant.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The ball graph goes. The metro graph comes back with its three shaded areas ("200 m", "800 m", "200 m"), and a `panel` "Rules" on the right: "Up the side: velocity", "Flat: steady velocity", "Slope = acceleration", "Area under = displacement", "Below the axis: backwards".

**Body:**

- On a <b>velocity-time graph</b>, the height is the velocity. Flat means steady velocity, not stopped.
- The <b>slope</b> (up ÷ across) is the acceleration, in m/s². Sloping down means slowing down, or speeding up backwards.
- The <b>area under</b> the graph is the displacement, in metres: velocity × time.
- Area below the time axis counts as negative: moving backwards.

**Callout (next):** Next: the metro's graph is made of straight lines. Their slopes and areas give three equations that work for any steady acceleration.

**Changes:** `− ball graph` · `+ metro graph with its three areas` · `+ rules card`

**Metrics:** v = 0 m/s · a = −1 m/s² · disp = 1200 m

## Recap

- Velocity-time graph: height = velocity; flat = steady velocity (not stopped).
- Slope = change in velocity ÷ time = acceleration (m/s²).
- Area under the graph = displacement (m/s × s = m).
- Area below the time axis = displacement backwards (negative).
- Distance = all the areas added as positive; displacement = above minus below.

## Practice

1. A car's velocity-time graph is a flat line at 15 m/s from 0 s to 10 s. What is its acceleration, and how far does it go? — **Answer:** 0 m/s²; 150 m — _Why:_ flat means the velocity does not change; area = 15 m/s × 10 s = 150 m.
2. A bike's graph is a straight line from 0 m/s at 0 s to 12 m/s at 4 s. What is its acceleration? — **Answer:** 3 m/s² — _Why:_ slope = 12 m/s ÷ 4 s = 3 m/s².
3. How far does that bike go in those 4 s? — **Answer:** 24 m — _Why:_ the area is a triangle: ½ × 4 s × 12 m/s = 24 m.
4. A line slopes down from 20 m/s at 0 s to 5 m/s at 5 s. What is the acceleration? Is the object moving backwards? — **Answer:** −3 m/s²; no — _Why:_ slope = (5 − 20) m/s ÷ 5 s = −3 m/s². The velocity is still positive (above the axis), so it moves forwards, slowing down.
5. A bus speeds up from 0 to 10 m/s in 10 s, drives at 10 m/s for 30 s, then stops steadily in 5 s. How far does it travel? — **Answer:** 375 m — _Why:_ triangle ½ × 10 × 10 = 50 m, rectangle 10 × 30 = 300 m, triangle ½ × 5 × 10 = 25 m; 50 + 300 + 25 = 375 m.

## Visuals needed

- `axes` + `plot` + `point`: a velocity-time graph (time 0–80 s, velocity 0–25 m/s), the line through the four readings, and a moving point with guides.
- `polygon` with `frame`: shaded rectangles and triangles under the line, and the growing "area so far" (always five corners, so it reshapes smoothly).
- `segment` (dashed): slope triangles with "up" and "across" labels.
- `axes` with negative velocities: the time axis across the middle, for the ball that comes back.
- `table`, `panel`: speedometer readings; worked slope and area cards.
- `body`/`surface` (future kit `physics-2d`): the train on a track and the ball on a slope. Until the kit exists: `polygon` boxes, a `segment` track and a `counter` marble.

## Next up

`equations-of-motion`: the slope and the area of a straight-line velocity-time graph give the three equations of motion.
