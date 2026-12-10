---
id: distance-time-graphs
module: 05-functions-and-graphs
title: Distance-time and speed-time graphs
summary: Read a whole journey from one line, where slope means speed, and discover that the area under a speed graph is the distance travelled.
level: intermediate
minutes: 10
requires: [rates-and-speed, slope]
curricula: [CBSE 9 Science, ICSE 9 Physics, IGCSE, IB MYP 3, Common Core 8.F.B.5]
---

# Distance-time and speed-time graphs

## Why this matters

A cycling app shows your ride as a graph. When were you fastest? When did you stop for a drink? How far did you go? A distance-time graph answers the first two with its slope. A speed-time graph answers the last one in a surprising way: with an area.

## Goals

1. Read a distance-time graph: position at a time, stops, and returning home (ticks at step 6)
2. Show that the slope of a distance-time graph is the speed (ticks at step 3)
3. Show that the area under a speed-time graph is the distance travelled (ticks at step 9)

## Misconceptions this lesson fixes

- **"The graph is a picture of the route, so a slope means a hill"** → it shows distance from home against time, not the shape of the road (step 7).
- **"A flat line on a speed-time graph means stopped"** → it means steady speed; stopped is a line along the time axis at 0 (step 8).
- **"Distance is the height of the speed-time graph"** → the height is speed; distance is the area under it (step 8).

## Metrics (HUD)

| key   | label    | meaning                           |
| ----- | -------- | --------------------------------- |
| time  | Time     | time from the start               |
| dist  | Distance | distance from home (or travelled) |
| speed | Speed    | speed during the current part     |

## Storyboard

### Step 1 · The question · problem

**Title:** What does this graph say about Meera's ride?

**Scene:** `axes` id `ax`: x-axis "time (hours)" from 0 to 4, y-axis "distance from home (km)" from 0 to 22. `plot` id `ride`, piecewise straight: (0, 0) → (1, 10) → (1.5, 10) → (2, 20) → (4, 0). Parts labelled A, B, C, D. `text` id `q`: "When was she fastest? When did she stop?", tone `unknown`.

**Body:**

Meera went for a bike ride. Her app drew this graph of her <b>distance from home</b> over time.

When was she riding fastest? Did she ever stop? When did she come home? Everything is in the graph.

**Changes:** `+ axes with units` · `+ journey graph, parts A to D` · `+ questions`

**Metrics:** time = ? · dist = ? · speed = ?

### Step 2 · Reading a point · explore

**Title:** Where was she after 1 hour?

**Scene:** A `point` at (1, 10) with dashed guides down to "1 h" and across to "10 km". A small bike icon on a horizontal road strip above the graph sits at the 10 km mark.

**Body:**

Each point on the graph is a moment. Go to 1 hour on the time axis, up to the graph, then across: <b>10 km</b>. After 1 hour, Meera was 10 km from home.

Time goes across. Distance from home goes up.

**Changes:** `+ point (1, 10) with guides` · `+ road strip with bike icon`

**Metrics:** time = 1 h · dist = 10 km · speed = ?

**Interaction:** `slider`: time from 0 to 4 h; a point runs along the graph and the bike moves along the road strip; time and dist update live.

### Step 3 · Slope is speed · derive

**Title:** Rise over run, in km per hour

**Scene:** On part A, a slope triangle: run "1 h", rise "10 km". `panel`:

1. "slope = rise ÷ run = 10 km ÷ 1 h"
2. "= 10 km per hour"
3. "speed = distance ÷ time = 10 km ÷ 1 h = 10 km/h"

**Body:**

In part A, the graph rises 10 km over a run of 1 hour. Its slope is 10 ÷ 1 = 10, in <b>kilometres per hour</b>.

But distance ÷ time is exactly how we work out speed. So the slope of a distance-time graph <b>is the speed</b>. In part A, Meera rode at 10 km/h.

**Changes:** `+ slope triangle on part A` · `+ panel`

**Metrics:** time = 1 h · dist = 10 km · speed = 10 km/h

### Step 4 · Fastest part · predict

**Title:** Which part was fastest?

**Scene:** Slope triangles on parts C and D appear with "?" until the reveal. C: run 0.5 h, rise 10 km → "20 km/h". D: run 2 h, fall 20 km → "10 km/h". Part C glows.

**Body:**

Which part shows the fastest riding? Look for the steepest line.

Part C rises 10 km in half an hour: 10 ÷ 0.5 = <b>20 km/h</b>. It is the steepest, so it is the fastest. Steeper line, faster speed.

**Changes:** `+ triangles on C and D` · `~ part C highlighted`

**Metrics:** time = 2 h · dist = 20 km · speed = 20 km/h

**Interaction:** `predict`: "Which part of the ride was fastest?" Choices: "Part A" (hint: "Compare slopes: A is 10 km in 1 h. Is any part steeper?"), "Part C" (correct), "Part D" (hint: "D is long, but it takes 2 hours for 20 km. Find its slope.").

### Step 5 · Flat line · insight

**Title:** A flat line means standing still

**Scene:** Part B glows: from (1, 10) to (1.5, 10). A slope label "0 km ÷ 0.5 h = 0 km/h". The bike icon stays still on the road strip while a small clock runs.

**Body:**

In part B the line is flat. Time passes (half an hour) but the distance from home stays at 10 km.

Rise 0, so slope 0, so <b>speed 0</b>. Meera stopped, maybe for a drink, from 1 h to 1.5 h.

**Changes:** `~ part B highlighted` · `+ zero slope label`

**Metrics:** time = 1.5 h · dist = 10 km · speed = 0 km/h

### Step 6 · Heading home · explore

**Title:** A line going down means coming back

**Scene:** Part D glows: from (2, 20) to (4, 0). Triangle: run 2 h, fall 20 km, labelled "slope −10, speed 10 km/h". The bike icon rides back along the road strip toward "home".

**Body:**

In part D the line goes <b>down</b>: her distance from home shrinks from 20 km to 0. She is riding back home.

The slope is −20 ÷ 2 = −10. The minus sign means "towards home"; her <b>speed</b> is 10 km/h. She arrives home at 4 hours, having ridden 20 km out and 20 km back: 40 km in all.

**Changes:** `~ part D highlighted` · `+ falling triangle` · `~ bike rides home`

**Metrics:** time = 4 h · dist = 0 km · speed = 10 km/h

### Step 7 · Not a map · insight

**Title:** The graph is not a picture of the road

**Scene:** Next to the graph, a crossed-out drawing of a bike climbing a hill shaped like the graph. Below it, the true road: a straight flat road strip from "home" to "20 km".

**Body:**

It is tempting to read part C as "riding up a steep hill". But the graph does not show the shape of the road at all. Meera's road could be perfectly flat.

The height of the graph is <b>distance from home</b>, and its steepness is speed. A steep part means fast, not uphill.

**Callout (warn):** Before reading any graph, read the labels on both axes. Ask: what does "up" mean here?

**Changes:** `+ crossed-out hill drawing` · `+ flat road strip`

**Metrics:** time = 2 h · dist = 20 km · speed = 20 km/h

### Step 8 · Speed-time graph · derive

**Title:** Area under the speed graph is distance

**Scene:** New `axes` id `ax2`: x-axis "time (s)" 0 to 10, y-axis "speed (m/s)" 0 to 14. `plot` id `car`: horizontal line at speed 10 m/s from t = 0 to t = 5. The rectangle under it (from the time axis up to the line) is shaded and gridded, 5 wide and 10 tall. `panel`:

1. "distance = speed × time"
2. "= 10 m/s × 5 s = 50 m"
3. "rectangle area = width × height = 5 × 10 = 50"

**Body:**

A different kind of graph: <b>speed</b> up, time across. A car drives at a steady 10 metres per second for 5 seconds. The line is flat, but the car is moving: flat here means steady speed.

Distance = speed × time = 10 × 5 = 50 m. The shaded rectangle under the line is 5 wide and 10 tall, so its area is also 50. The <b>area under a speed-time graph is the distance travelled</b>.

**Callout (warn):** On a speed-time graph, flat means "steady speed", not "stopped". Stopped is a line lying along the time axis, at speed 0.

**Changes:** `− journey graph` · `+ speed-time axes` · `+ flat line at 10 m/s` · `+ shaded rectangle` · `+ panel`

**Metrics:** time = 5 s · dist = 50 m · speed = 10 m/s

### Step 9 · Speeding up · technique

**Title:** A triangle is half a rectangle

**Scene:** `plot` changes: speed rises in a straight line from (0, 0) to (4, 10). The triangle under it is shaded. A dashed rectangle 4 × 10 is drawn around it, split along its diagonal into two equal triangles. `panel`:

1. "rectangle: 4 × 10 = 40"
2. "triangle = half: 40 ÷ 2 = 20 m"
3. "or: average speed (0 + 10) ÷ 2 = 5 m/s, × 4 s = 20 m"
4. "slope = 10 ÷ 4 = 2.5: speed grows 2.5 m/s every second"

**Body:**

Now a car starts from rest and speeds up steadily to 10 m/s in 4 seconds. The area under the line is a triangle. Two copies of it make a 4 × 10 rectangle, so the triangle is <b>half</b> of 40: 20 m.

The same answer comes from its average speed: halfway between 0 and 10 is 5 m/s, for 4 s, gives 20 m. And the slope, 2.5, tells how quickly the speed grows each second. This is called <b>acceleration</b>.

**Changes:** `~ line rises from 0 to 10 m/s` · `+ shaded triangle` · `+ dashed rectangle split in two` · `+ panel`

**Metrics:** time = 4 s · dist = 20 m · speed = 0 → 10 m/s

**Interaction:** `slider`: time t from 0 to 4 s; the shaded area grows up to t and the dist metric shows the area so far (for example, 5 m at t = 2 s).

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** Side by side: Meera's distance-time graph with parts A–D labelled by speed, and the speed-time triangle with its area shaded.

**Body:**

- On a <b>distance-time</b> graph, the <b>slope is the speed</b>. Steeper means faster.
- Flat means stopped. Going down means heading back.
- The graph shows distance against time, not the shape of the road.
- On a <b>speed-time</b> graph, the <b>area under the line is the distance</b>. Its slope is the acceleration.
- A triangle's area is half the rectangle around it.

**Callout (next):** Later, calculus uses this same "slope means rate" idea on curved graphs, where the speed keeps changing.

**Changes:** `+ both graphs side by side`

**Metrics:** time = — · dist = — · speed = —

## Recap

- Distance-time: slope = speed; flat = stopped; falling = returning.
- Speed-time: area under = distance; slope = acceleration; flat = steady speed.
- Area of a triangle under a straight speed line = half the rectangle = average speed × time.
- Always read both axis labels first.

## Practice

1. A distance-time line goes from $(0\text{ h}, 0\text{ km})$ to $(2\text{ h}, 60\text{ km})$. What is the speed? — **Answer:** 30 km/h — _Why:_ $60 ÷ 2 = 30$.
2. A distance-time graph is flat from 3 h to 4 h. What is happening? — **Answer:** stopped for 1 hour (speed 0) — _Why:_ the distance does not change.
3. Which is faster: rising 15 km in 0.5 h, or 20 km in 1 h? — **Answer:** 15 km in 0.5 h — _Why:_ $15 ÷ 0.5 = 30$ km/h beats $20 ÷ 1 = 20$ km/h.
4. A speed-time graph is flat at 8 m/s for 6 s. How far does the object travel? — **Answer:** 48 m — _Why:_ rectangle area $8 × 6 = 48$.
5. A car speeds up steadily from 0 to 12 m/s in 6 s, then holds 12 m/s for 10 s. How far does it go in total? — **Answer:** 156 m — _Why:_ triangle $\tfrac12 × 6 × 12 = 36$ plus rectangle $12 × 10 = 120$.

## Visuals needed

- `axes` with unit labels on both axes ("time (hours)", "distance from home (km)"; "time (s)", "speed (m/s)").
- `plot`: piecewise straight journey with part labels; per-part highlight.
- Slope triangles (`polygon`) with unit-bearing labels ("10 km", "1 h").
- **New: `track`** — a horizontal road strip from "home" to a max distance, with a moving icon (bike/car) bound to the current distance from the graph.
- `plot` with shaded area under it up to a time t (rectangle and triangle), grid inside the area, dashed bounding rectangle split along its diagonal.
- Crossed-out "hill" illustration; `panel`; time slider.

## Next up

`derivative-as-slope`: turns "slope is speed" into a tool for curved graphs, where the speed keeps changing from moment to moment.
