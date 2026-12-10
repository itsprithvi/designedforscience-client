---
id: calculus-of-motion
module: 07-vectors-and-2d-motion
title: Velocity as a slope, distance as an area
summary: An auto-rickshaw speeds away from a signal. How fast is it going at exactly 4 s, when its speed never stays the same for a moment?
level: intermediate
minutes: 10
requires: [velocity-time-graphs]
curricula: [CBSE 11, ISC 11, TN 11, A-level]
---

# Velocity as a slope, distance as an area

## Why this matters

A speedometer shows your speed at one instant, yet speed is distance ÷ time, and in one instant you travel no distance in no time. The way out is one of the biggest ideas in science: shrink the time gap and watch what the average settles to. The same idea, run backwards, finds how far something went from a velocity graph that curves, where no rectangle or triangle fits.

## Goals

1. Read the average velocity over a time gap as the slope of a chord (ticks at step 2)
2. Find the velocity at one instant as the slope of the tangent, $v = \dfrac{dx}{dt}$ (ticks at step 5)
3. Build a velocity-time graph from the slopes of a distance-time graph (ticks at step 6)
4. Find the distance from a curved velocity-time graph by adding thin strips, $x = \int v\,dt$ (ticks at step 8)

## Misconceptions this lesson fixes

- **Velocity at an instant is the distance so far ÷ the time so far** → 16 m ÷ 4 s = 4 m/s is the average over the first 4 s; at 4 s the auto is doing 8 m/s (steps 3 and 5).
- **The velocity at an instant can't exist, because in no time you go no distance** → shrink the gap and the averages settle at 8 m/s; they never fall to 0 or grow without limit (steps 3 and 4).
- **Area under a velocity graph only works for straight lines** → thin strips find the area under any curve: about 100 m for the sprinter (steps 7 and 8).

## Metrics (HUD)

| key | label    | meaning                                                           |
| --- | -------- | ----------------------------------------------------------------- |
| t   | Time     | the moment being looked at                                        |
| x   | Distance | distance from the start at that moment (or the area so far)       |
| v   | Velocity | the velocity at that moment: the slope of the distance-time graph |

Auto: $x = t^2$ (x in m, t in s), so 0, 1, 4, 9, 16, 25, 36 m at 0–6 s. Checked (python3): chord 4 s → 6 s: $(36 - 16) \div 2 = 10$ m/s. Gaps after 4 s: 2 s → 20 m, 10 m/s; 1 s → 9 m, 9 m/s; 0.5 s → 4.25 m, 8.5 m/s; 0.2 s → 1.64 m, 8.2 m/s; 0.1 s → 0.81 m, 8.1 m/s; 0.01 s → 0.0801 m, 8.01 m/s. Algebra: $(4 + \Delta t)^2 - 16 = 8\Delta t + \Delta t^2$, so the average is $8 + \Delta t$. Slope at time $t$: $v = 2t$ (0, 2, 4, 6, 8, 10, 12 m/s), so $a = 2$ m/s². Wrong guess: $16 \div 4 = 4$ m/s. Area under $v = 2t$ from 0 to 4 s: $\tfrac12 \times 4 \times 8 = 16$ m $= 4^2$. Sprinter: velocity $v = 11(1 - e^{-t/0.9})$ m/s (formula not shown), 7.4 m/s at 1 s, 9.8 at 2 s, 10.9 at 4 s, 11.0 at 10 s; exact distance in 10 s $= 11(10 - 0.9(1 - e^{-11.1})) = 100.1$ m. Strips over 0–10 s, each using the velocity at the start of its slice: 2 → 54.8 m, 5 → 85.3 m, 10 → 93.6 m, 20 → 97.1 m, 50 → 99.0 m, 100 → 99.5 m.

## Storyboard

### Step 1 · From the signal · problem

**Title:** How fast is the auto going at exactly 4 s?

**Scene:** A straight road (thick muted `segment`, y 250, x 40–760) with a traffic signal (`segment` pole and a red `counter` light) at the left end. Strobe dots (`counter`, tone `accent`, r 7) on the road where the auto was each second, at 26 scene units per metre from x 70: 0, 1, 4, 9, 16 and 25 m, labelled "0 s" to "5 s" below the road. The auto-rickshaw (`polygon`, tone `accent`) above the 5 s dot. At the top: `text` "How fast is it going at exactly 4 s?" and a big "? m/s" (tone `unknown`). At the bottom a `table`: "Time (s) | 0 | 1 | 2 | 3 | 4 | 5" and "Distance (m) | 0 | 1 | 4 | 9 | 16 | 25".

**Body:**

An auto-rickshaw pulls away from a traffic signal. A roadside camera marks where it is every second: 0 m, 1 m, 4 m, 9 m, 16 m, 25 m.

The gaps grow every second, so its speed never stays the same. The auto's speedometer is broken. <b>How fast is it going at exactly 4 s?</b>

**Callout (concept):** Treat the auto as a dot on a straight road. Its distance from the signal, in metres, is the time in seconds squared: $x = t^2$, so 4 s gives 16 m.

**Changes:** `+ road, signal and auto` · `+ a dot for every second` · `+ table of distances` · `+ the question`

**Metrics:** t = 4 s · x = 16 m · v = ?

### Step 2 · A curved graph · insight

**Title:** The slope of a chord is the average velocity

**Scene:** The road, dots, table and question go. `axes` (frame x 80–460, y 60–360; time 0–6 s, a tick every 1 s; distance 0–40 m, a tick every 10 m), labelled "time (s)" and "distance (m)". The curve $x = t^2$ (`plot`, tone `accent`), with `point`s at (4 s, 16 m) and (6 s, 36 m). The chord between them (`segment`, tone `blue`) and a dashed slope triangle: "2 s" across, "20 m" up. On the right a `panel` "Average velocity": "from 4 s to 6 s", "$36 - 16 = 20$ m", "$20\ \text{m} \div 2\ \text{s}$", "= 10 m/s".

**Body:**

Plot distance against time and the points lie on a curve that gets steeper: the auto is speeding up. On a distance-time graph, steeper means faster.

From 4 s to 6 s the auto goes $36 - 16 = 20$ m in 2 s: an average of 10 m/s. That is the slope of the <b>chord</b>, the straight line joining the two points. But 10 m/s is an average over 2 s, not the speed at 4 s.

**Changes:** `− road, dots, table and question` · `+ distance-time graph: a curve` · `+ chord from 4 s to 6 s` · `+ average velocity card`

**Metrics:** t = 4 s · x = 16 m · v = ?

### Step 3 · Your guess · predict

**Title:** What happens as the gap shrinks?

**Scene:** As step 2, without the slope triangle. The `panel` becomes "Gap after 4 s → average": "2 s → 10 m/s", "1 s → ? m/s", "0.5 s → ? m/s", "0.1 s → ? m/s", "0.01 s → ? m/s". After the reveal it fills in: 9 m/s, 8.5 m/s, 8.1 m/s, 8.01 m/s (last line highlighted).

**Body:**

To get closer to the speed at 4 s, use a shorter gap: 4 s to 5 s, then 4 s to 4.5 s, and so on. Make the gap smaller and smaller. What happens to the average velocity over it?

After the reveal:

The averages creep towards <b>8 m/s</b>: 10, 9, 8.5, 8.1, 8.01. They never fall to 0 and never shoot up. The distance and the time shrink together, and their ratio settles.

That value, 8 m/s, is the auto's velocity at the instant 4 s: its <b>instantaneous velocity</b>, what a working speedometer would show.

**Changes:** `− slope triangle` · `~ card: shorter and shorter gaps` · `~ (after you answer) the averages fill in`

**Metrics:** t = 4 s · x = 16 m · v = ? (after the answer: 8 m/s)

**Interaction:** `predict`: "As the gap after 4 s shrinks, the average velocity over it…" Choices: (a) "falls towards 0 m/s: in almost no time it goes almost nowhere" (b) "grows without limit: you divide by a tinier and tinier time" (c) "settles down to one steady value" ✔ (d) "is always 4 m/s: 16 m ÷ 4 s". Hint for (a): "The distance shrinks, but so does the time. Try a 0.1 s gap: 0.81 m ÷ 0.1 s = 8.1 m/s, nowhere near 0." Hint for (b): "The time gets tiny, but so does the distance. A tiny distance ÷ a tiny time can be an ordinary number." Hint for (d): "16 m ÷ 4 s is the average over the first 4 s, when the auto was still slow. Around 4 s it is moving faster than that."

### Step 4 · Shrink the gap · explore

**Title:** The chord turns into the tangent

**Scene:** The card's table goes. The point at 4 s stays; the second point sits at 4 s + gap on the curve. The chord becomes a full `line` through both points, across the graph (tone `blue`). A faint dashed `line` of slope 8 through (4 s, 16 m) (tone `result`). On the right a `panel` "Shrink the gap": "gap: 2 s", "distance: 20 m", "average: 10 m/s", updating live.

**Body:**

Drag the slider to shrink the time gap. The second point slides down the curve towards the first, and the chord turns.

When the gap is tiny, the chord lies along the curve at 4 s. That line, touching the curve at one point and running the same way as it there, is the <b>tangent</b>. Its slope is 8 m/s.

**Callout (tip):** Zoom in far enough on any smooth curve and it looks straight. The tangent is that straight piece, stretched out.

**Changes:** `~ chord becomes a full line` · `+ the tangent, faint` · `+ gap slider`

**Metrics:** t = 4 s · x = 16 m · v = 8 m/s (the card shows the average: 2 s → 10 m/s, 1 s → 9 m/s, 0.5 s → 8.5 m/s, 0.2 s → 8.2 m/s, 0.1 s → 8.1 m/s)

**Interaction:** `slider`: "Time gap (s)", stops at 0.1, 0.2, 0.5, 1 and 2 (starts at 2). The second point, the chord and the card update.

### Step 5 · Slope of the tangent · derive

**Title:** Velocity is the slope of the tangent

**Scene:** The chord and second point go. The tangent at 4 s turns solid (tone `result`), with a dashed slope triangle on it: "1 s" across, "8 m" up. On the right a `panel` "A tiny gap after 4 s": "$\Delta x = (4 + \Delta t)^2 - 16$", "$= 8\,\Delta t + \Delta t^2$", "$\dfrac{\Delta x}{\Delta t} = 8 + \Delta t$", "$\Delta t \to 0$: $v = 8$ m/s", "$v = \dfrac{dx}{dt}$".

**Body:**

Algebra shows why the averages settle. Write $\Delta t$ for the gap ($\Delta$, "delta", means "change in"). In it the auto goes $\Delta x = (4 + \Delta t)^2 - 16 = 8\,\Delta t + \Delta t^2$ metres. Divide by the time: the average is $8 + \Delta t$.

As $\Delta t$ shrinks to nothing, only 8 m/s is left. <b>Velocity is the slope of the tangent</b>, written $v = \dfrac{dx}{dt}$: how fast the distance is changing. Finding a slope like this is called differentiation.

**Callout (warn):** Velocity at an instant is not distance ÷ total time. 16 m ÷ 4 s = 4 m/s is the average over the first 4 s. At 4 s the auto is doing 8 m/s, twice that.

**Changes:** `− chord and second point` · `~ tangent turns solid, with a slope triangle` · `+ the algebra`

**Metrics:** t = 4 s · x = 16 m · v = 8 m/s

### Step 6 · Every moment · explore

**Title:** The slopes build the velocity-time graph

**Scene:** The card goes and the distance-time graph shrinks to the left (frame x 70–370, y 70–350). A `point` rides the curve at the slider's time, with its tangent (`line`, tone `result`). On the right, a velocity-time graph (`axes`, frame x 500–760, y 70–350; time 0–6 s; velocity 0–14 m/s, a tick every 2 m/s): a `point` at (t, 2t) with guides, and the line traced from 0 up to it (`plot`, tone `result`).

**Body:**

Drag the slider to move through time. At each moment the slope of the tangent is the velocity, and the right-hand graph plots it.

The slope is always twice the time: $v = 2t$. So the velocity-time graph is a straight line, rising 2 m/s every second. Its slope is the acceleration: <b>2 m/s²</b>, the same at every moment.

**Changes:** `− the algebra card` · `~ distance-time graph moves left` · `+ velocity-time graph` · `+ time slider`

**Metrics:** t = 4 s · x = 16 m · v = 8 m/s (live: 0 s → 0 m, 0 m/s; 2 s → 4 m, 4 m/s; 5 s → 25 m, 10 m/s; 6 s → 36 m, 12 m/s)

**Interaction:** `slider`: "Time (s)", 0 to 6 in steps of 1 (starts at 4). Both points, the tangent, the traced line and the metrics update.

### Step 7 · Thin strips · explore

**Title:** From velocity back to distance

**Scene:** Both graphs go. A new velocity-time graph (`axes`, frame x 80–480, y 60–360; time 0–10 s; velocity 0–12 m/s, a tick every 2 m/s). A sprinter's velocity (`plot`, tone `accent`): it rises steeply, then levels off near 11 m/s. Under it, thin strips (`riemann`, tone `blue`), each as tall as the velocity at the start of its slice. On the right a `panel` "Strips under the curve": "strips: 5", "each: 2 s wide", "total area: 85.3 m" (highlighted).

**Body:**

Now go the other way. A speed gun follows a sprinter, Arjun, and draws his velocity: it rises fast, then holds near 11 m/s. <b>How far does he run in 10 s?</b> The graph curves, so no rectangle or triangle fits.

Cut the time into strips. Each strip's area is a velocity × a short time: a distance. Add them up. Drag the slider to make the strips thinner and watch the total.

**Changes:** `− both graphs of the auto` · `+ the sprinter's velocity-time graph` · `+ strips under the curve` · `+ strips slider`

**Metrics:** t = 10 s · x = 85.3 m · v = 11 m/s (live x: 2 strips → 54.8 m, 10 → 93.6 m, 20 → 97.1 m, 50 → 99 m, 100 → 99.5 m)

**Interaction:** `slider`: "Number of strips", stops at 2, 5, 10, 20, 50 and 100 (starts at 5). The strips, the card and the distance update.

### Step 8 · Area is distance · derive

**Title:** The area under the curve is the distance

**Scene:** The strips merge into one shaded area under the curve (`polygon` on the frame, tone `blue`), labelled "about 100 m". The `panel` becomes "Area = distance": "each strip: $v \times \Delta t$", "add them all: the area", "$x = \int v\,dt \approx 100$ m", "auto: $\tfrac12 \times 4 \times 8 = 16$ m".

**Body:**

The thinner the strips, the less they miss, and the total settles at about <b>100 m</b>: the area under the curve. Arjun runs 100 m in 10 s.

Adding thinner and thinner strips is called integration, written $x = \int v\,dt$ (the ∫ is a stretched S, for "sum"). It undoes the slope. For the auto, the area under $v = 2t$ up to 4 s is $\tfrac12 \times 4 \times 8 = 16$ m: exactly its distance at 4 s.

**Callout (insight):** Slope and area are opposites. The slope of the distance-time graph gives the velocity; the area under the velocity-time graph gives back the distance.

**Changes:** `~ strips become one shaded area: about 100 m` · `~ card: area = distance`

**Metrics:** t = 10 s · x = 100 m · v = 11 m/s

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The two graphs of the auto from step 6, at 4 s: the distance-time curve with its tangent (slope 8) on the left; the velocity-time line $v = 2t$ on the right, with the triangle under it up to 4 s shaded and labelled "16 m". Between them, an arrow to the right labelled "slope" and an arrow to the left labelled "area".

**Body:**

- Average velocity over a gap = the slope of the <b>chord</b> on a distance-time graph.
- Shrink the gap and the chord becomes the <b>tangent</b>. Its slope is the velocity at that instant: $v = \dfrac{dx}{dt}$.
- For $x = t^2$, $v = 2t$: 8 m/s at 4 s, not 16 ÷ 4 = 4 m/s.
- Distance is the <b>area</b> under a velocity-time graph, even a curved one: add thin strips, $x = \int v\,dt$.
- Slope and area undo each other.

**Callout (next):** Next: projectiles. A ball's across and up motions, each read with slopes and areas, at the same time.

**Changes:** `− sprinter graph` · `+ the auto's two graphs, joined by slope and area`

**Metrics:** t = 4 s · x = 16 m · v = 8 m/s

## Recap

- Chord slope = average velocity over a gap.
- Tangent slope = instantaneous velocity, $v = \dfrac{dx}{dt}$.
- The slope of a velocity-time graph is the acceleration.
- Area under a velocity-time graph = distance, $x = \int v\,dt$; thin strips find it under any curve.
- Slope (differentiation) and area (integration) undo each other.

## Practice

1. The auto's distance is $x = t^2$. What is its average velocity from 2 s to 3 s? — **Answer:** 5 m/s — _Why:_ $(9 - 4)\ \text{m} \div 1\ \text{s} = 5$ m/s.
2. What is the auto's velocity at exactly 3 s? — **Answer:** 6 m/s — _Why:_ $v = 2t = 2 \times 3 = 6$ m/s (check: the gap average $(3 + \Delta t)^2 - 9$ over $\Delta t$ is $6 + \Delta t$).
3. The tangent to a distance-time graph at 2 s passes through (2 s, 10 m) and (4 s, 30 m). What is the velocity at 2 s? — **Answer:** 10 m/s — _Why:_ slope of the tangent $= (30 - 10)\ \text{m} \div (4 - 2)\ \text{s} = 10$ m/s.
4. A scooter's velocity is 0, 3, 5 and 6 m/s at 0, 1, 2 and 3 s, and 6.5 m/s at 4 s. Estimate how far it goes in the 4 s with 1 s strips, each using the velocity at the start of its second. — **Answer:** about 14 m (a little less than the real distance) — _Why:_ $(0 + 3 + 5 + 6)\ \text{m/s} \times 1\ \text{s} = 14$ m; the scooter speeds up within each second, so the strips fall a little short.
5. A stone dropped from a bridge has fallen $x = 4.9t^2$ metres after $t$ seconds (ignore air resistance). How fast is it falling at 2 s? — **Answer:** 19.6 m/s — _Why:_ $\Delta x = 4.9\big((2 + \Delta t)^2 - 4\big) = 19.6\,\Delta t + 4.9\,\Delta t^2$, so the average is $19.6 + 4.9\,\Delta t \to 19.6$ m/s, which is $9.8\ \text{m/s}^2 \times 2$ s.

## Visuals needed

- `axes` + `plot` + `point`: the distance-time curve $x = t^2$; a second point that slides along it; a point that rides the curve.
- `line` (`lineThrough` and slope–intercept): the chord stretched across the graph, and the tangent, both clipped to the frame.
- `segment` (dashed): slope triangles with "across" and "up" labels.
- `riemann`: strips under the sprinter's curve, 2 to 100 of them, each using the left-end velocity.
- `polygon` with `frame`: the shaded area under the curve and the 16 m triangle.
- `counter`, `segment`, `polygon`, `table`: road, signal, strobe dots, auto-rickshaw and the distance table (until `body` and `trail` exist in `physics-2d`).
- `panel`: the averages card, the live gap card, the algebra, the strips card.

## Next up

`projectile-motion`: a ball's across and up motions happen at the same time, and each is read with the slopes and areas of this lesson and the components of `resolving-vectors`.
