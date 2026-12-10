---
id: distance-time-graphs
module: 01-motion
title: Reading motion from a distance-time graph
summary: One line on a graph tells the whole story of Asha's bike ride. Learn to read when she was fast, when she stopped and when she turned for home.
level: beginner
minutes: 9
requires: [velocity, graphs-of-data]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE]
---

# Reading motion from a distance-time graph

## Why this matters

A fitness app, a bus tracker and a crash investigator all draw the same kind of picture: how far from the start, against time. One line holds the whole journey. Once you can read its steepness, you can see at a glance when something was fast, slow, stopped or heading back.

## Goals

1. Read how far from home Asha is at any time (ticks at step 2)
2. Find velocity as the gradient of a distance-time graph (ticks at step 3)
3. Tell fast, slow and stopped apart by steepness (ticks at step 5)
4. Read a line going down as coming back, with a negative velocity (ticks at step 6)
5. Read a curve as a speed that is changing (ticks at step 7)

## Misconceptions this lesson fixes

- **The graph is a picture of the road, so a steep part is a hill** → the road is flat; up the graph means farther from home, and steep means fast (step 4).
- **A flat line means moving at a steady speed** → flat means the distance from home doesn't change: she is stopped (step 5).
- **A line going down means slowing down** → it means getting closer to home: she rides back at 7 m/s (step 6).
- **The up axis is the step counter, so it can never go down** → the up axis is how far from home she is now, not the whole distance ridden (steps 2, 6).

## Metrics (HUD)

| key  | label     | meaning                                         |
| ---- | --------- | ----------------------------------------------- |
| time | Time      | seconds since Asha left home                    |
| from | From home | how far from home she is at that moment         |
| vel  | Velocity  | gradient of the graph: m/s, + away, − back home |

Asha's ride (time in s → distance from home in m): (0, 0) → (60, 300) → (90, 300) → (140, 700) → (240, 0). Checked (python3): part A 300 m ÷ 60 s = +5 m/s; part B 0 m ÷ 30 s = 0 m/s; part C 400 m ÷ 50 s = +8 m/s (steepest); part D (0 m − 700 m) ÷ 100 s = −7 m/s, speed 7 m/s. Slider readings: 30 s → 150 m, 60 s → 300 m, 80 s → 300 m, 120 s → 540 m, 140 s → 700 m, 200 s → 280 m. Whole ride: 700 m out + 700 m back = 1400 m ridden, displacement 0 m. Step 7 curves (0–10 s, 0–100 m): steady $d = 10t$; speeding up $d = t^2$ (0, 1, 4, 9 … 100 m); slowing down $d = 20t - t^2$ (0, 19, 36, 51 … 100 m); all three reach 100 m at 10 s.

## Storyboard

### Step 1 · Asha's ride · problem

**Title:** What does one line say about a whole ride?

**Scene:** Top: a flat road strip (thick muted `segment`, y 70, x 70–530) with "Home" (`text`, x 90, y 96) at 0 m and "Post box" (x 458) at 700 m. Asha (`counter`, style `person`) stands at home. Below: `axes` (x 90–510, y 150–380), "time (s)" across 0–240 in steps of 20, "distance from home (m)" up 0–800 in steps of 100. Asha's ride as a `plot` through (0, 0), (60, 300), (90, 300), (140, 700), (240, 0), with letters A, B, C, D beside the four parts. Right: three `text` questions in tone `unknown`: "When was she fastest?", "When did she stop?", "When did she turn back?".

**Body:**

Asha cycles along a flat, straight road to post a letter, then rides home. Her phone drew this graph of the ride.

Across the bottom is time. Up the side is <b>how far from home</b> she is. When was she riding fastest? When did she stop? When did she turn back? It is all in this one line.

**Changes:** `+ road with Asha at home` · `+ graph of the ride, parts A to D` · `+ three questions`

**Metrics:** time = ? · from = ? · vel = ?

### Step 2 · Read a moment · explore

**Title:** Every point is one moment

**Scene:** The questions go. A `point` (tone `accent`) on the line with dashed guides to both axes. Right: readout `text` "60 s → 300 m from home". Asha on the road strip moves to the same distance. The slider moves the point, the guides, the readout and Asha together.

**Body:**

Pick a time on the bottom axis. Go up to the line, then across: that is how far from home Asha is at that moment.

Drag the slider and watch Asha ride. The point on the graph and Asha on the road always <b>tell the same story</b>.

**Callout (concept):** The up axis is her distance from home right now, not a step counter. That is why the line can come back down.

**Changes:** `− questions` · `+ point with guides` · `+ time slider` · `+ readout`

**Metrics:** time = 60 s · from = 300 m · vel = ? (live: 30 s → 150 m, 80 s → 300 m, 120 s → 540 m, 200 s → 280 m)

**Interaction:** `slider`: "Time (s)", 0 to 240 in steps of 10, starts at 60. The point, guides, readout, Asha and the time and from metrics update live.

### Step 3 · Slope is velocity · derive

**Title:** How steep is part A?

**Scene:** The slider, point and readout go; Asha waits at 300 m. On part A, a gradient triangle (`segment`s, tone `accent`, dashed): across from (0 s, 0 m) to (60 s, 0 m) labelled "60 s", up from (60 s, 0 m) to (60 s, 300 m) labelled "300 m". Right: `panel` "Part A": "up ÷ across", "= 300 m ÷ 60 s", "= 5 m/s".

**Body:**

In part A the line rises 300 m while 60 s go by. You found gradients in the graphs lesson: up ÷ across. Here that is $300\ \text{m} \div 60\ \text{s} = 5\ \text{m/s}$.

But change in distance from home ÷ time taken is her velocity. So <b>the gradient of a distance-time graph is the velocity</b>: +5 m/s, away from home.

**Callout (tip):** The units work themselves out: metres ÷ seconds = metres per second, m/s.

**Changes:** `− slider, point and readout` · `+ gradient triangle on part A` · `+ working`

**Metrics:** time = 60 s · from = 300 m · vel = +5 m/s

### Step 4 · Steep part C · predict

**Title:** What was Asha doing in part C?

**Scene:** The triangle and panel go. Part C is drawn again on top, thick, in tone `accent`. After the reveal: a triangle on part C, across "50 s" from (90 s, 300 m) to (140 s, 300 m) and up "400 m" to (140 s, 700 m), and a `panel` "Part C": "400 m ÷ 50 s", "= 8 m/s". Beside the road strip: `text` "flat road: no hills" (tone `result`).

**Body:**

Part C is the steepest part of the graph. What was Asha doing then?

After the reveal:

She was riding <b>fastest</b>: 400 m in 50 s is 8 m/s. She hurried because the post box was about to be emptied.

The road is flat the whole way. The graph is not a picture of the road. Steep means <b>fast</b>, not uphill.

**Callout (warn):** Before you read any graph, read both axis labels. Ask yourself: what does "up" mean on this graph? Here up means farther from home.

**Changes:** `− triangle on part A` · `~ part C highlighted` · `~ (after you answer) + triangle on part C and "8 m/s"`

**Metrics:** time = 140 s · from = 700 m · vel = ? (after the answer: +8 m/s)

**Interaction:** `predict`: "In part C, Asha was…" Choices: (a) "riding up a steep hill" (b) "riding faster than in any other part" ✔ (c) "slowing down". Hint for (a): "The graph shows distance from home against time, not the shape of the road. Her road is flat." Hint for (c): "Steeper means more metres every second. Is that slower or faster?"

### Step 5 · Steep, gentle, flat · explore

**Title:** Steeper means faster; flat means stopped

**Scene:** As step 4 after the reveal, but a `toggle` picks part A, B or C. The highlight, the triangle, the `panel` and Asha (at the end of that part) change:

- **Part A:** "up ÷ across", "= 300 m ÷ 60 s", "= 5 m/s".
- **Part B:** across "30 s" only, no rise; "0 m ÷ 30 s", "= 0 m/s: stopped".
- **Part C:** "400 m ÷ 50 s", "= 8 m/s".

**Body:**

Switch between the parts. The steeper the line, the more metres she covers each second, so the <b>faster</b> she goes.

Part B is flat. Time passes, but her distance from home stays at 300 m. A gradient of zero means a velocity of zero: she was <b>stopped</b> at a red light for 30 s.

**Callout (insight):** Flat on a distance-time graph means stopped, not "moving steadily". Moving steadily is a straight sloping line, like part A.

**Changes:** `+ toggle: part A, B or C`

**Metrics:** time = 60–90 s · from = 300 m · vel = 0 m/s (live: part A 0–60 s, 300 m, +5 m/s; part C 90–140 s, 700 m, +8 m/s)

**Interaction:** `toggle`: "Part A", "Part B" (starts here), "Part C". The highlight, triangle, panel, Asha and all three metrics update to the values above.

### Step 6 · Heading home · predict

**Title:** What is her velocity on the way home?

**Scene:** The toggle goes. Part D is highlighted. A triangle on it: across "100 s" from (140 s, 700 m) to (240 s, 700 m), down "−700 m" from (240 s, 700 m) to (240 s, 0 m). Asha is back at home on the road strip. After the answer: `panel` "Part D": "(0 m − 700 m) ÷ 100 s", "= −7 m/s".

**Body:**

In part D the line goes <b>down</b>. Her distance from home shrinks from 700 m to 0 m in 100 s. What is her velocity?

After the reveal:

<b>−7 m/s</b>. The gradient is (0 m − 700 m) ÷ 100 s. The minus sign means she is riding back towards home. Her speed is 7 m/s.

Down the graph doesn't mean slowing down. It means <b>coming back</b>.

**Callout (insight):** Asha rode 700 m out and 700 m back: 1400 m in all. But she ends at home, so her displacement is 0 m.

**Changes:** `− toggle` · `~ part D highlighted` · `+ falling triangle` · `~ Asha rides home` · `~ (after you answer) + working`

**Metrics:** time = 240 s · from = 0 m · vel = ? (after the answer: −7 m/s)

**Interaction:** `input`: "Asha's velocity on the way home is … m/s." Answer −7, tolerance 0. Hint for 7: "7 m/s is her speed. Which way is she riding? Towards home is the − direction." Hint for 700 or −700: "That is how far she rode back. Divide it by the time it took, 100 s." Hint for 100: "That is the time. Divide the change in distance by it." Any other answer: "Gradient = (end − start) ÷ time, with the start at 700 m and the end at 0 m."

### Step 7 · Curved lines · insight

**Title:** A curve means the speed is changing

**Scene:** The big graph and road go. Three small `axes` side by side (each about 170 wide, y 125–275, time 0–10 s, distance 0–100 m), each with a title above and two caption lines below, and a `plot` with dots every 2 s:

- **Steady:** a straight line from (0, 0) to (10 s, 100 m). Caption: "Same steepness" / "same speed".
- **Speeding up:** the curve $d = t^2$ through (0, 0) and (10 s, 100 m). Caption: "Getting steeper" / "speeding up".
- **Slowing down:** the curve $d = 20t - t^2$, steep at first, flat at 10 s. Caption: "Getting flatter" / "slowing down".

**Body:**

Asha's graph was made of straight pieces, so her speed in each part stayed the same. Real journeys often curve.

A line that gets <b>steeper</b> means the speed is growing: the dots get farther apart. A line that gets <b>flatter</b> means the speed is dropping. All three journeys go 100 m in 10 s, in very different ways.

**Changes:** `− ride graph and road` · `+ three small graphs: steady, speeding up, slowing down`

**Metrics:** time = 10 s · from = 100 m · vel = ?

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The ride graph and road come back, with each part labelled by its velocity ("+5 m/s", "0 m/s", "+8 m/s", "−7 m/s"). Right: a `panel` of rules.

**Body:**

- On a distance-time graph, time goes across and <b>distance from home</b> goes up. Each point is one moment.
- The <b>gradient</b> (up ÷ across) is the velocity: 300 m ÷ 60 s = 5 m/s.
- Steeper means faster. Flat means stopped.
- Going down means coming back, with a negative velocity.
- A curve means the speed is changing: steeper and steeper means speeding up.

**Callout (next):** Next: a changing speed has a name. How fast velocity changes is called acceleration.

**Changes:** `− small graphs` · `+ ride graph labelled with velocities` · `+ recap card`

**Metrics:** time = 240 s · from = 0 m · vel = −7 m/s

## Recap

- Distance-time graph: time across, distance from the start up.
- Gradient = up ÷ across = velocity, in m/s.
- Steeper = faster; flat = stopped.
- Line going down = coming back (negative velocity).
- Curve = changing speed; getting steeper = speeding up.

## Practice

1. A distance-time line goes straight from (0 s, 0 m) to (20 s, 100 m). What is the velocity? — **Answer:** 5 m/s — _Why:_ gradient = 100 m ÷ 20 s = 5 m/s.
2. A distance-time graph is flat at 200 m from 30 s to 50 s. What is happening? — **Answer:** stopped for 20 s, 200 m from the start — _Why:_ the distance doesn't change, so the gradient and the velocity are 0 m/s.
3. Line P rises 120 m in 40 s. Line Q rises 150 m in 60 s. Which shows the faster motion? — **Answer:** P — _Why:_ P: 120 m ÷ 40 s = 3 m/s; Q: 150 m ÷ 60 s = 2.5 m/s. P is steeper.
4. A line falls from 600 m at 100 s to 0 m at 250 s. What is the velocity, and what is happening? — **Answer:** −4 m/s; heading back to the start at 4 m/s — _Why:_ (0 m − 600 m) ÷ (250 s − 100 s) = −600 m ÷ 150 s = −4 m/s.
5. Ravi runs 300 m in 60 s, rests for 40 s, then jogs a further 200 m in 100 s, all in the same direction. Find his velocity in each part, and his average speed for the whole run. Which part is steepest on the graph? — **Answer:** 5 m/s, 0 m/s, 2 m/s; average speed 2.5 m/s; the first part — _Why:_ 300 ÷ 60 = 5, 0 ÷ 40 = 0, 200 ÷ 100 = 2; total 500 m ÷ 200 s = 2.5 m/s.

## Visuals needed

- `axes` + `plot`: the ride (five corners), a thick highlight `plot` over one part (two points, tweening between parts).
- `point` with `guides`: the moment read from the graph, bound to a time slider.
- `segment` (dashed) + `text`: gradient triangles on parts A, B, C and D with "60 s", "300 m" labels.
- `panel`: gradient working; recap rules.
- `counter` (style `person`) on a road strip (`segment`) with "Home" and "Post box": Asha's place on the road, moving with the slider.
- Three small `axes` + `plot` (with `dots`) for steady, speeding-up and slowing-down journeys.
- `track` (future kit `physics-2d`): a road strip whose rider follows the graph. Until then: `segment` + `counter` + `text`.

## Next up

`acceleration`: the curved graphs showed speeds that change; next you measure how fast velocity changes, in m/s every second.
