---
id: speed
module: 01-motion
title: 'Speed: distance per second'
summary: Riya walked farther, but Arjun was quicker. Find out how to compare any two trips, and why 72 km/h is the same as 20 m/s.
level: beginner
minutes: 8
requires: [position-and-distance]
curricula: [CBSE 7, CBSE 9, ICSE 9, TN 7, TN 9, IGCSE]
---

# Speed: distance per second

## Why this matters

Riya walked 700 m in 500 s. Arjun walked 400 m in 250 s. Riya went farther, Arjun finished sooner: so who is quicker? Neither the distance nor the time can tell you on its own. Speed puts them together, and it is the number on every speedometer, running app and weather report.

## Goals

1. Compare two trips by the distance covered in each second (ticks at step 3)
2. Work out speed = distance ÷ time, with the unit m/s (ticks at step 4)
3. Find average speed for a trip with stops, and tell steady from changing motion (ticks at step 5)
4. Change km/h to m/s and back (ticks at step 6)

## Misconceptions this lesson fixes

- **Whoever goes farther is faster** → Riya walks 700 m, Arjun only 400 m, but Arjun is quicker (steps 2–3).
- **You can't compare trips of different lengths** → metres in each second compares any two trips (steps 3–4).
- **Stops don't count in average speed** → Riya's 150 s in the shop is part of her 500 s (step 5).
- **A bigger number always means faster** → 20 m/s and 72 km/h are the same speed (step 6).
- **Average speed is the average of the two speeds** → 60 km/h then 30 km/h for equal distances averages 40 km/h, not 45 km/h (step 7).

## Metrics (HUD)

| key   | label               | meaning                                             |
| ----- | ------------------- | --------------------------------------------------- |
| riya  | Riya's speed        | Riya's whole walk: 700 m in 500 s                   |
| arjun | Arjun's speed       | Arjun's walk to the park: 400 m in 250 s            |
| bus   | Bus's average speed | the bus trip in step 7: total distance ÷ total time |

Checked numbers (python3): Riya 700 m ÷ 500 s = 1.4 m/s; Arjun 400 m ÷ 250 s = 1.6 m/s. Race (steady walking): after t seconds Riya has walked 1.4t m and Arjun 1.6t m until he reaches 400 m at t = 250 s; at 100 s: 140 m and 160 m; at 250 s: 350 m and 400 m; at 500 s: 700 m and 400 m. Real walk: 2 m/s for 200 s (400 m to the shop), 150 s in the shop, 2 m/s for 150 s (300 m back); total 500 s, 700 m; distances every 50 s: 0, 100, 200, 300, 400, 400, 400, 400, 500, 600, 700 m. Units: 1 km/h = 1000 m ÷ 3600 s; km/h ÷ 3.6 = m/s: 18 → 5, 36 → 10, 54 → 15, 72 → 20, 90 → 25, 108 → 30, 126 → 35 m/s; 1.4 m/s × 3.6 = 5.04 km/h. Bus: 30 km ÷ 60 km/h = 0.5 h; 30 km ÷ 30 km/h = 1 h; 60 km ÷ 1.5 h = 40 km/h.

## Storyboard

### Step 1 · Who is quicker? · problem

**Title:** Who walks faster?

**Scene:** Two "distance walked" bars, one above the other, on a shared `numberLine` (y 255, x 150–750, 0 m to 800 m, a tick every 100 m, labelled "0 m" … "800 m"). Names on the left (`text`, x 40): "Riya" (row y 100) and "Arjun" (row y 200). Riya's bar (thick `segment`, tone `accent`) runs 0 → 700 m with Riya (`counter`, style `person`) standing above its end; under it "700 m in 500 s". Arjun's bar (tone `teal`) runs 0 → 400 m with Arjun above its end; under it "400 m in 250 s". At the bottom: `text` "Who is faster? By how much?" in tone `unknown`.

**Body:**

Riya's walk to the shop and back to her friend's house was 700 m. It took her 500 s (seconds). Her cousin Arjun walks 400 m to the park in 250 s.

Riya went <b>farther</b>. Arjun finished <b>sooner</b>. So who walks faster?

**Callout (concept):** Each bar shows the distance walked: the whole path, like a step counter. Which way they walked doesn't matter here.

**Changes:** `+ Riya's walk: 700 m in 500 s` · `+ Arjun's walk: 400 m in 250 s` · `+ the question`

**Metrics:** riya = ? · arjun = ? · bus = ?

### Step 2 · Your guess · predict

**Title:** Farther, or sooner?

**Scene:** As step 1. The bottom question becomes "Faster: Riya or Arjun?" (tone `unknown`). After the reveal it reads "Arjun is faster" (tone `result`).

**Body:**

Think before you pick. Riya walked 300 m more than Arjun, but she also took 250 s longer.

After the reveal:

<b>Arjun</b> is faster. Riya's extra distance doesn't win, because she took twice as long. To compare, you need both numbers at once: <b>how many metres in each second</b>.

**Changes:** `~ question: who is faster?` · `~ (after you answer) "Arjun is faster"`

**Metrics:** riya = ? · arjun = ? · bus = ?

**Interaction:** `predict`: "Who walks faster?" Choices: (a) "Riya, because she went farther" (b) "Arjun" ✔ (c) "You can't compare walks of different lengths". Hint for (a): "Going farther doesn't make you faster if you also take much longer. Riya took twice Arjun's time." Hint for (c): "You can! Compare how far each one walks in the same time, such as one second."

### Step 3 · Race them · explore

**Title:** Start them together

**Scene:** The bars shrink to 0 and both walkers stand at 0 m. A clock `text` at the top (y 40): "time = 100 s". The slider sets the time; each bar grows to the distance walked so far, with its length written under it ("140 m", "160 m"). From 250 s Arjun's bar stays at 400 m and reads "400 m: at the park". Ignore the stop at the shop for now: treat both as walking steadily.

**Body:**

Drag the slider to start both walks at the same moment. Watch the bars.

Arjun is ahead at every moment, until he reaches the park. Look at 100 s: Riya has walked 140 m, Arjun 160 m. In each second Riya covers <b>1.4 m</b> and Arjun <b>1.6 m</b>.

**Callout (concept):** For now, treat both as walking at a steady pace the whole way. You will see what stops do in step 5.

**Changes:** `+ time slider` · `~ bars grow with time`

**Metrics:** riya = ? · arjun = ? · bus = ?

**Interaction:** `slider`: "Time (s)", 0 to 500 in steps of 25, starts at 100. Both bars, both walkers, the length readouts and the clock update live (Riya 1.4 m each second, up to 700 m; Arjun 1.6 m each second, up to 400 m).

### Step 4 · Metres per second · derive

**Title:** Speed = distance ÷ time

**Scene:** The slider and clock go; the bars are full again (700 m and 400 m). A `panel` below the number line, titled "Speed = distance ÷ time": "Riya: $700\ \text{m} \div 500\ \text{s} = 1.4\ \text{m/s}$", "Arjun: $400\ \text{m} \div 250\ \text{s} = 1.6\ \text{m/s}$", "$\text{m} \div \text{s} = \text{m/s}$".

**Body:**

To find the metres in one second, share the distance out over the seconds: divide. Riya: 700 m ÷ 500 s = <b>1.4 m/s</b>, said "1.4 metres per second". Arjun: 400 m ÷ 250 s = 1.6 m/s.

This is <b>speed</b>: the distance travelled in each unit of time. The unit comes out of the sum too: metres ÷ seconds = m/s.

**Callout (tip):** Turn it round when you need to. Distance = speed × time, and time = distance ÷ speed. At 1.6 m/s, 100 s carries Arjun 1.6 × 100 = 160 m.

**Changes:** `− slider and clock` · `+ speed working`

**Metrics:** riya = 1.4 m/s · arjun = 1.6 m/s · bus = ?

### Step 5 · Steady or not · explore

**Title:** Average speed counts the stops

**Scene:** Arjun, the bars and the panel go. One `numberLine` "distance walked" (y 230, x 80–720, 0 m to 700 m, a tick every 100 m). Above it, a dot (`counter`, small) every 50 s of Riya's walk, like flashes of a camera, each with its time over it. A `toggle` picks the walk:

- **Steady:** 11 dots, equally spaced every 70 m, "0 s" … "500 s". Under the line: "same distance every 50 s: steady (uniform) motion".
- **With a shop stop:** dots at 0, 100, 200, 300, 400 m (0 s to 200 s), one dot at 400 m labelled "200–350 s" with "in the shop", then 500, 600, 700 m (400 s, 450 s, 500 s). Under the line: "gaps change: changing (non-uniform) motion".

At the bottom, for both: "700 m ÷ 500 s = 1.4 m/s average", and "speed while walking: 1.4 m/s" (steady) or "2 m/s" (with a stop).

**Body:**

Riya didn't really walk at 1.4 m/s all the way. Switch to her real walk: she walked briskly at 2 m/s, and spent 150 s in the shop.

Both walks cover 700 m in 500 s, so both have the same <b>average speed</b>: total distance ÷ total time, stops and all. When equal distances take equal times, the motion is <b>uniform</b>. Otherwise it is non-uniform.

**Callout (concept):** A speedometer shows your speed at this instant. Average speed is for the whole trip. Riya's speed was 2 m/s, then 0 m/s, then 2 m/s again, but her average was 1.4 m/s.

**Changes:** `− Arjun, bars and panel` · `+ Riya's walk as a dot every 50 s` · `+ steady or with a stop`

**Metrics:** riya = 1.4 m/s · arjun = 1.6 m/s · bus = ?

**Interaction:** `toggle`: "Steady", "With a shop stop" (starts here). The dots, their time labels, the line under the number line and the "speed while walking" readout update.

### Step 6 · km/h and m/s · technique

**Title:** Kilometres per hour into metres per second

**Scene:** The number line and dots go. A road (thick muted `segment`, y 160) with a car (`polygon` body and cabin, two `circle` wheels) at the left. Its speedometer above it: "72 km/h". To the right of the car a ruler `numberLine` (y 210, x 200–725, 0 m to 35 m, a tick every 5 m) and an arrow (`segment`, tone `result`) along the road from 0 m to the distance the car moves in one second, labelled "in 1 s: 20 m". Below, a `panel` titled "Change the units": "$72\ \text{km/h}$ = 72,000 m in 3600 s", "$72{,}000\ \text{m} \div 3600\ \text{s} = 20\ \text{m/s}$", "km/h ÷ 3.6 = m/s".

**Body:**

Speedometers use <b>km/h</b>, kilometres per hour. Physics uses m/s. Drag the slider to change the car's speed and see both.

One hour is 3600 s and one kilometre is 1000 m. So 72 km/h is 72,000 m in 3600 s, which is 20 m in each second. Every time, <b>divide by 3.6</b>.

**Callout (tip):** To go back, multiply by 3.6. Riya's 1.4 m/s is 1.4 × 3.6 ≈ 5 km/h, a normal walking speed.

**Changes:** `− number line and dots` · `+ car with speedometer` · `+ "in 1 s" arrow and unit working`

**Metrics:** riya = 1.4 m/s · arjun = 1.6 m/s · bus = ?

**Interaction:** `slider`: "Speed (km/h)", 0 to 126 in steps of 18, starts at 72. The speedometer, the arrow (0 to 35 m), its label and the panel update: 18 → 5, 36 → 10, 54 → 15, 72 → 20, 90 → 25, 108 → 30, 126 → 35 m/s. At 0: "standing still".

### Step 7 · Fast, then slow · predict

**Title:** What is the bus's average speed?

**Scene:** The car and ruler go. A highway `numberLine` (y 250, x 100–700, 0 km to 60 km, a tick every 10 km). A bus (`polygon` with windows, two `circle` wheels) at 0 km. Two arrows above the line: 0 → 30 km "30 km at 60 km/h" (tone `accent`) and 30 → 60 km "30 km at 30 km/h" (tone `teal`). At the bottom: "average speed = ?" (tone `unknown`). After the reveal, the arrows gain their times ("30 min", "60 min") and a `panel` shows "total: 60 km in 1.5 h", "$60\ \text{km} \div 1.5\ \text{h} = 40\ \text{km/h}$".

**Body:**

A bus drives 30 km on an open highway at 60 km/h. Then it drives 30 km more through traffic at 30 km/h. What is its average speed for the whole 60 km?

After the reveal:

<b>40 km/h.</b> The first 30 km takes half an hour. The slow 30 km takes a whole hour. That's 60 km in 1.5 h, and 60 ÷ 1.5 = 40 km/h.

**Callout (warn):** Average speed is not the average of the speeds. The bus spends twice as long going slowly, so its average is pulled down toward 30 km/h. Always use total distance ÷ total time.

**Changes:** `− car and ruler` · `+ bus trip: fast, then slow` · `~ (after you answer) + times and working`

**Metrics:** riya = 1.4 m/s · arjun = 1.6 m/s · bus = ? (after the answer: 40 km/h)

**Interaction:** `predict`: "The bus's average speed is…" Choices: (a) "45 km/h" (b) "40 km/h" ✔ (c) "90 km/h". Hint for (a): "That's halfway between 60 and 30. But the bus doesn't spend equal time at each speed. How long does each part take?" Hint for (c): "Adding the two speeds gives no speed at all. Find the total distance and the total time."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The bus trip goes. A `panel` of rules at the top. Below it, Riya's and Arjun's bars come back with "1.4 m/s" and "1.6 m/s" written under them.

**Body:**

- <b>Speed</b> = distance ÷ time: the distance covered in each second (or hour).
- The unit tells you what it means: m/s is metres in each second.
- To compare trips, compare speeds, not distances or times alone.
- <b>Average speed</b> = total distance ÷ total time, stops included.
- km/h ÷ 3.6 = m/s, and m/s × 3.6 = km/h.

**Callout (next):** Next: speed says how fast, but not which way. Speed with a direction is called velocity.

**Changes:** `− bus trip` · `+ recap card` · `+ the two walks with their speeds`

**Metrics:** riya = 1.4 m/s · arjun = 1.6 m/s · bus = 40 km/h

## Recap

- Speed = distance ÷ time; unit m/s (or km/h).
- Compare speeds, not distances or times alone.
- Average speed = total distance ÷ total time, including stops.
- Uniform motion: equal distances in equal times.
- km/h ÷ 3.6 = m/s; m/s × 3.6 = km/h.

## Practice

1. A cheetah runs 300 m in 10 s. What is its speed? — **Answer:** 30 m/s — _Why:_ 300 m ÷ 10 s = 30 m/s.
2. A train travels 270 km in 3 h. What is its average speed in km/h, and in m/s? — **Answer:** 90 km/h; 25 m/s — _Why:_ 270 km ÷ 3 h = 90 km/h, and 90 ÷ 3.6 = 25 m/s.
3. You see lightning and hear the thunder 3 s later. Sound travels at 343 m/s. How far away was the lightning? — **Answer:** 1029 m, about 1 km — _Why:_ distance = speed × time = 343 m/s × 3 s = 1029 m (the light reaches you almost at once).
4. A fast bowler bowls a cricket ball at 144 km/h. The pitch is about 20 m long. How long does the ball take to reach the batter? — **Answer:** 0.5 s — _Why:_ 144 ÷ 3.6 = 40 m/s, and time = distance ÷ speed = 20 m ÷ 40 m/s = 0.5 s.
5. Dev cycles 6 km to his aunt's house at 12 km/h, stays 30 minutes, and cycles 6 km home at 12 km/h. What is his average speed for the whole outing? — **Answer:** 8 km/h — _Why:_ each ride takes 6 ÷ 12 = 0.5 h, so the total time is 0.5 + 0.5 + 0.5 = 1.5 h; 12 km ÷ 1.5 h = 8 km/h. The stop counts.

## Visuals needed

- `numberLine`: a shared 0–800 m distance scale for two bars; a 0–700 m strip for dots; a 0–35 m ruler; a 0–60 km highway.
- `segment` (thick): "distance walked" bars that grow with a time slider (stable ids `barR`, `barA`); arrows for the bus trip and the "in 1 s" distance.
- `counter` (style `person`): Riya and Arjun at the ends of their bars; small counters as strobe dots.
- `polygon` + `circle`: a car and a bus.
- `panel`: speed working, unit change, bus working, recap.
- `trail` / `body` (future kit `physics-2d`): a strobe motion diagram and vehicles. Until the kit exists: `counter`, `polygon`, `circle`.

## Next up

`velocity`: speed says how fast; velocity adds which way, so going east and going west at 2 m/s are different velocities.
