---
id: free-fall
module: 01-motion
title: 'Free fall: everything drops at 9.8 m/s²'
summary: Drop a hammer and a feather on the Moon and they land together. Find out why, and use falling to measure a bridge and your own reaction time.
level: beginner
minutes: 9
requires: [equations-of-motion]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE]
---

# Free fall: everything drops at 9.8 m/s²

## Why this matters

Almost everyone believes a heavy thing falls faster than a light one. An astronaut tested it on the Moon with a hammer and a feather, and they landed together. Once you know that every falling thing speeds up by the same 9.8 m/s each second, a stopwatch can tell you how high a bridge is, and a ruler can measure how quick you are.

## Goals

1. Say why heavy and light things fall together when there is no air (ticks at step 3)
2. Find a falling object's speed with $v = gt$ (ticks at step 4)
3. Find how far it has fallen with $s = \tfrac12 g t^2$ (ticks at step 6)
4. Measure a reaction time with a falling ruler (ticks at step 7)
5. Explain why the acceleration is still $g$ at the top of a throw (ticks at step 8)

## Misconceptions this lesson fixes

- **Heavier things fall faster** → a 4 kg shot put and a 160 g cricket ball dropped together land together (step 2), and so do a hammer and a feather on the Moon (step 3).
- **A feather falls slowly because it is light** → air pushes back on it; with no air it falls as fast as the hammer (step 3).
- **Falling things fall at a steady speed** → the speed grows by 9.8 m/s every second: 0, 9.8, 19.6, 29.4 m/s (step 4).
- **Twice the time means twice the distance** → the distances go 4.9 m, 19.6 m, 44.1 m: twice the time is 4 times the distance (step 5).
- **At the top of a throw the acceleration is zero** → the speed is zero for an instant, but it keeps changing by 9.8 m/s each second (step 8).

## Metrics (HUD)

| key | label    | meaning                                  |
| --- | -------- | ---------------------------------------- |
| t   | Time     | time since the object was let go         |
| v   | Speed    | how fast it is moving at that moment     |
| s   | Distance | how far it has moved since it was let go |

Checked values (python3), $g = 9.8$ m/s², starting from rest: $v = gt$ gives 0, 9.8, 19.6, 29.4 m/s at 0, 1, 2, 3 s; $s = \tfrac12 g t^2$ gives 0, 4.9, 19.6, 44.1 m (ratio 1 : 4 : 9). Bridge, 1.5 s: $s = 4.9 \times 2.25 = 11.025$ m ≈ 11.0 m; $v = 9.8 \times 1.5 = 14.7$ m/s $= 52.9$ km/h ≈ 53 km/h; forgetting the ½ gives 22.05 m; forgetting to square gives 7.35 m; estimate with $g = 10$: $5 \times 2.25 = 11.25$ m. Drop from 2 m: $t = \sqrt{4/9.8} = 0.639$ s ≈ 0.64 s; shot put / cricket ball = 4 / 0.16 = 25. Drop from 1.6 m: Earth $\sqrt{3.2/9.8} = 0.571$ s ≈ 0.57 s; Moon ($g = 1.62$ m/s²) $\sqrt{3.2/1.62} = 1.41$ s ≈ 1.4 s. Ruler, $t = \sqrt{2s/g}$: 5 cm 0.10 s, 10 cm 0.14 s, 12 cm 0.16 s, 15 cm 0.17 s, 20 cm 0.20 s, 25 cm 0.23 s, 30 cm 0.25 s; speed at the catch $\sqrt{2gs}$: 20 cm 1.98 m/s ≈ 2.0 m/s. Throw up at 19.6 m/s (up is +): $v = 19.6 - 9.8t$ gives +19.6, +9.8, 0, −9.8, −19.6 m/s and height $19.6t - 4.9t^2$ gives 0, 14.7, 19.6, 14.7, 0 m at t = 0–4 s. Practice: 1 s → 9.8 m/s and 4.9 m; 3 s → 44.1 m (sound back up takes 44.1 / 343 = 0.13 s, ignored); ruler 12 cm → $\sqrt{0.24/9.8} = 0.156$ s ≈ 0.16 s; thrown up at 9.8 m/s → stops after 1 s, $9.8^2 / (2 \times 9.8) = 4.9$ m high.

## Storyboard

### Step 1 · A stone off a bridge · problem

**Title:** How high is the bridge?

**Scene:** A footbridge on the left: a deck (`polygon`, x 40–300, y 100–118) on two pillars, with Priya (`counter`, style person) standing on it at x 250. A stone (`counter`, muted, r 10) just past the end of the deck at x 330, y 130. A river (`polygon`, blue, light fill) across the bottom (y 360–420). A dashed `segment` from the stone down to the water, labelled "height = ? m" (tone `unknown`). On the right, two `text` lines: "falls for 1.5 s" and "speed at the water = ? m/s" (tone `unknown`).

**Body:**

Priya drops a stone from a footbridge. Her friend times it with a stopwatch: the stone hits the river <b>1.5 s</b> later.

How high is the bridge? And how fast is the stone going when it hits the water? A stopwatch is all you need to find out.

**Callout (concept):** An object falling with only gravity (the Earth's pull) acting on it is in free fall. A stone is small and heavy, so we can ignore the air.

**Changes:** `+ bridge, Priya and a stone` · `+ river below` · `+ time 1.5 s and two unknowns`

**Metrics:** t = 1.5 s · v = ? · s = ?

### Step 2 · Heavy or light? · predict

**Title:** Which lands first?

**Scene:** The bridge and river go. Flat ground (`segment`, y 400). A vertical `numberLine` on the left (x 200) from 0 m to 2 m. A shot put (`counter`, ink, r 24) labelled "shot put, 4 kg" and a cricket ball (`counter`, red, r 12) labelled "cricket ball, 160 g", side by side at the 2 m mark. After the reveal: both balls sit on the ground, with faint copies left at the top, and `text` "both land after 0.64 s" (tone `result`) between them.

**Body:**

Hold a 4 kg shot put and a 160 g cricket ball 2 m above the ground. The shot put is 25 times heavier. Let go of both at the same moment. Which lands first?

After the reveal:

<b>They land together</b>, after about 0.64 s. Galileo argued this about 400 years ago, and every careful test since agrees. Being heavier does not make a thing fall faster.

**Changes:** `− bridge and river` · `+ shot put and cricket ball, 2 m up` · `~ (after you answer) both on the ground`

**Metrics:** t = ? (after the answer: 0.64 s) · v = ? · s = 2 m

**Interaction:** `predict`: "Which lands first?" Choices: (a) "The shot put, by a lot: it is 25 times heavier" (b) "The shot put, a little ahead" (c) "The cricket ball: light things are quicker" (d) "They land together" ✔. Hint for (a): "Gravity pulls the heavy ball harder, but a heavy ball is also harder to get moving. The two cancel out." Hint for (b): "Both balls are small and heavy, so the air hardly slows either one. Look again: there is no gap." Hint for (c): "Light things are easier to get moving, but gravity pulls them less. The two cancel out."

### Step 3 · Hammer and feather · explore

**Title:** A hammer and a feather, with and without air

**Scene:** The balls and scale go. On the left, a hammer (`polygon`s: handle and head, ink) and a feather (`polygon`, teal) dropped from the same height (y 120) above the ground (y 400), each with a faint copy at the start. On the right a `panel` with three lines. A `toggle` switches between:

- **Earth, with air:** the hammer is on the ground; the feather has drifted only a little way down, with a small up arrow (blue) under it labelled "air". `text` "Earth, with air" at the top. Panel: "Dropped from 1.6 m", "Hammer lands after 0.57 s", "Air slows the feather far more".
- **Moon, no air:** both sit on the ground (grey). `text` "Moon, no air". Panel: "Dropped from 1.6 m", "Both land after 1.4 s", "Speed gain: 1.6 m/s each second".

**Body:**

In 1971, astronaut David Scott stood on the Moon with a 1.32 kg hammer and a 0.03 kg falcon feather. He let go of both at once, from 1.6 m up. Switch between Earth and the Moon.

On Earth, air pushes back on the feather and it drifts down. The Moon has no air, so nothing slows the feather: <b>both land together</b>.

**Callout (warn):** Heavy things do not fall faster. Things that are light and spread out, like a feather or a sheet of paper, fall slowly because the air pushes against them. Crumple the paper into a tight ball and it falls almost as fast as a book.

**Changes:** `− shot put and cricket ball` · `+ hammer and feather` · `+ Earth or Moon to switch between`

**Metrics:** t = 1.4 s (live: Earth 0.57 s, for the hammer) · v = ? · s = 1.6 m

**Interaction:** `toggle`: "Earth, with air", "Moon, no air" (starts here). The feather's position, the air arrow, the heading, the panel and the time metric change.

### Step 4 · Faster every second · derive

**Title:** 9.8 m/s faster, every second

**Scene:** The hammer and feather go. A tall vertical `numberLine` on the left (x 120, y 46–406) marked "0 m" at the top to "40 m" near the bottom (down is the direction of fall). A ball (`counter`, accent, r 12) at x 190 shown at four moments, 0, 1, 2 and 3 s after it is let go, at 0 m, 4.9 m, 19.6 m and 44.1 m down (the first three faint). Beside each, a `text` label: "0 s: 0 m/s", "1 s: 9.8 m/s", "2 s: 19.6 m/s", "3 s: 29.4 m/s". On the right a `panel` titled "v = u + at": "$u = 0$ (dropped, not thrown)", "$a = g = 9.8\ \text{m/s}^2$", "$v = 0 + gt = gt$", "$v = 9.8\ \tfrac{\text{m}}{\text{s}^2} \times 3\ \text{s} = 29.4\ \text{m/s}$" (highlighted).

**Body:**

Near the Earth's surface, every falling object speeds up by <b>9.8 m/s every second</b>, if the air is too weak to matter. This acceleration is called $g$, the acceleration due to gravity: $g = 9.8\ \text{m/s}^2$.

A dropped ball starts at $u = 0$. Put $a = g$ into $v = u + at$ and you get $v = gt$. After 3 s: $9.8 \times 3 = 29.4$ m/s. The units work too: m/s² × s = m/s.

**Callout (tip):** For a quick estimate in your head, round $g$ to 10 m/s². Then a falling stone gains about 10 m/s every second.

**Changes:** `− hammer and feather` · `+ a ball at 0, 1, 2 and 3 s, with its speed` · `+ working: v = gt`

**Metrics:** t = 3 s · v = 29.4 m/s · s = ?

### Step 5 · How far it falls · derive

**Title:** Twice the time, four times as far

**Scene:** As step 4. The labels gain distances: "0 s: 0 m", "1 s: 4.9 m", "2 s: 19.6 m", "3 s: 44.1 m". The panel changes to "s = average speed × time": "Speed goes from $0$ to $gt$", "Average speed $= \tfrac12 gt$", "$s = \tfrac12 gt \times t = \tfrac12 g t^2$", "$s = \tfrac12 \times 9.8 \times 3^2 = 44.1\ \text{m}$" (highlighted).

**Body:**

The speed grows steadily from 0 to $gt$, so the average speed is halfway: $\tfrac12 gt$. Distance = average speed × time, so $s = \tfrac12 g t^2$. It is $s = ut + \tfrac12 at^2$ with $u = 0$ and $a = g$.

Look at the gaps: 4.9 m in the first second, then 14.7 m, then 24.5 m. The ball covers more ground every second because it is <b>going faster</b>.

**Callout (insight):** The distances 4.9, 19.6 and 44.1 m go 1 : 4 : 9. Twice the time gives 4 times the distance, and 3 times the time gives 9 times.

**Changes:** `~ labels show distance fallen` · `~ working: s = ½gt²`

**Metrics:** t = 3 s · v = 29.4 m/s · s = 44.1 m

### Step 6 · Back to the bridge · predict

**Title:** How high is Priya's bridge?

**Scene:** The ball column goes; the bridge, river and stone from step 1 come back. After the answer: the stone is at the water, the dashed line reads "height = 11.0 m" (tone `result`) and "speed at the water = 14.7 m/s" (tone `result`).

**Body:**

The stone falls for $t = 1.5$ s. Use $s = \tfrac12 g t^2$ with $g = 9.8\ \text{m/s}^2$. How high is the bridge, to one decimal place?

After the reveal:

$s = \tfrac12 \times 9.8 \times 1.5^2 = 4.9 \times 2.25 = 11.0$ m. And $v = gt = 9.8 \times 1.5 = 14.7$ m/s: about <b>53 km/h</b> as it hits the water.

**Callout (tip):** Check it in your head with $g \approx 10$: $5 \times 1.5^2 \approx 11$ m. Close enough to trust the answer.

**Changes:** `− ball column` · `+ the bridge again` · `~ (after you answer) height and speed filled in`

**Metrics:** t = 1.5 s · v = ? · s = ? (after the answer: v = 14.7 m/s, s = 11.0 m)

**Interaction:** `input`: "The bridge is … m high." Answer 11.0, tolerance 0.1 (so 11 and 11.03 are accepted). Hint for 22, 22.05 or 22.1: "That is $g t^2$. Don't forget the ½." Hint for 7.35, 7.3 or 7.4: "Square the time first: $1.5^2 = 2.25$." Hint for 14.7: "14.7 is the speed in m/s when it hits the water. The height uses $s = \tfrac12 g t^2$." Any other answer: "Work out $1.5 \times 1.5$, then multiply by 4.9 (half of 9.8)."

### Step 7 · Catch the ruler · explore

**Title:** Measure your reaction time

**Scene:** The bridge goes. A dashed `segment` across the left (y 210) labelled "your fingers". Two 30 cm rulers (`polygon` with a vertical `numberLine` 0–30 cm, 0 at the bottom): a faint one on the left labelled "before", with its 0 cm mark at the fingers, and a solid one to its right labelled "caught", lowered by the catch distance, with fingers (two small `polygon`s) gripping it at the finger line. `text` "caught at 20 cm" beside the fingers. On the right a `panel` titled "Reaction time": "$s = \tfrac12 g t^2$, so $t = \sqrt{2s \div g}$", "$s = 20\ \text{cm} = 0.20\ \text{m}$", "$t = \sqrt{2 \times 0.20 \div 9.8}$", "$t = 0.20\ \text{s}$" (highlighted). Under it, `text` "most people: about 0.2 s" (muted).

**Body:**

A friend holds a ruler with its 0 cm mark between your open fingers. Without warning, they let go, and you catch it as fast as you can. The ruler is in free fall until you react.

Drag the slider to choose where you caught it. The <b>shorter the drop</b>, the quicker you are: $t = \sqrt{2s \div g}$.

**Callout (insight):** This is why a hand-timed stopwatch is off by about 0.2 s: it is the same reaction time, measured with a falling ruler instead.

**Changes:** `− bridge` · `+ a ruler before and after the catch` · `+ catch slider and working`

**Metrics:** t = 0.20 s · v = 2.0 m/s · s = 20 cm (live: 5 cm 0.10 s, 10 cm 0.14 s, 15 cm 0.17 s, 25 cm 0.23 s, 30 cm 0.25 s)

**Interaction:** `slider`: "Caught at (cm)", 5 to 30 in steps of 1, starts at 20. The caught ruler, the fingers' label, the working and all three metrics update ($t = \sqrt{2s/g}$, $v = gt$).

### Step 8 · Up, stop, down · predict

**Title:** What is the acceleration at the top?

**Scene:** The rulers go. Ground (`segment`, y 380). A ball thrown straight up at 19.6 m/s, shown at t = 0, 1, 2, 3 and 4 s, each moment drawn a little further right so they don't overlap (x 90, 170, 250, 330, 410) at heights 0, 14.7, 19.6, 14.7 and 0 m. Each has a velocity arrow (up, up, none, down, down; longer for faster) and a `text` "0 s" … "4 s" below it. On the right a `table` "time / velocity / height": 0 s, +19.6 m/s, 0 m; 1 s, +9.8 m/s, 14.7 m; 2 s, 0 m/s, 19.6 m; 3 s, −9.8 m/s, 14.7 m; 4 s, −19.6 m/s, 0 m. `text` "up is +" under it. After the reveal: the 2 s row is highlighted and `text` "at the top: v = 0, a = 9.8 m/s² down" (tone `result`) appears under the table.

**Body:**

Throw a ball straight up at 19.6 m/s. It slows down, stops for an instant at the top, then falls back. The table shows its velocity, taking up as +.

At the very top its velocity is 0. What is its acceleration there?

After the reveal:

<b>Still 9.8 m/s², downwards.</b> Every second the velocity changes by −9.8 m/s, on the way up, at the top and on the way down. If the acceleration were 0 at the top, the ball would stay up there.

**Callout (warn):** Zero velocity does not mean zero acceleration. At the top the ball is still, but only for an instant, because its velocity is still changing.

**Changes:** `− rulers` · `+ a ball thrown up, at five moments` · `+ table of velocity and height` · `~ (after you answer) the top row lights up`

**Metrics:** t = 2 s · v = 0 m/s · s = 19.6 m

**Interaction:** `predict`: "At the top, the ball's acceleration is…" Choices: (a) "0: it has stopped" (b) "9.8 m/s², downwards" ✔ (c) "9.8 m/s², upwards". Hint for (a): "If the acceleration were 0, the velocity would stay 0, and the ball would hang in the air forever." Hint for (c): "The velocity goes +9.8, then 0, then −9.8 m/s. It keeps changing in the downward direction."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The ball and table go. A `panel` of rules on the right. On the left, the hammer and feather side by side on the ground, landed together.

**Body:**

- With no air, <b>everything falls with the same acceleration</b>, heavy or light.
- Near the Earth, $g = 9.8\ \text{m/s}^2$: a falling thing gains 9.8 m/s every second.
- Dropped from rest: $v = gt$ and $s = \tfrac12 g t^2$.
- Air slows light, spread-out things like feathers and paper.
- A falling ruler measures your reaction time: $t = \sqrt{2s/g}$.
- At the top of a throw, velocity is 0 but the acceleration is still $g$, downwards.

**Callout (next):** Next: relative velocity. Why does a train on the next track seem to crawl past, or flash by?

**Changes:** `− thrown ball and table` · `+ recap card` · `+ hammer and feather, landed together`

**Metrics:** t = 3 s · v = 29.4 m/s · s = 44.1 m

## Recap

- No air → heavy and light objects fall together.
- $g = 9.8\ \text{m/s}^2$ near the Earth's surface.
- From rest: $v = gt$, $s = \tfrac12 g t^2$.
- Twice the time → 4 times the distance.
- Reaction time from a ruler drop: $t = \sqrt{2s/g}$.
- At the top of a throw: $v = 0$, $a = g$ downwards.

## Practice

1. A coconut falls from a tree and hits the ground 1 s later. How fast is it going, and how high was it? — **Answer:** 9.8 m/s; 4.9 m — _Why:_ $v = gt = 9.8 \times 1 = 9.8$ m/s; $s = \tfrac12 \times 9.8 \times 1^2 = 4.9$ m.
2. You drop a stone down a well and it hits the water 3 s later. How far down is the water? (Ignore the time the splash sound takes to come back up.) — **Answer:** 44.1 m — _Why:_ $s = \tfrac12 \times 9.8 \times 3^2 = 4.9 \times 9 = 44.1$ m.
3. A coin and a feather are dropped together inside a tall tube with all the air pumped out. Which lands first? — **Answer:** they land together — _Why:_ with no air, every object falls with the same acceleration, $g$.
4. In a ruler-drop test you catch the ruler at the 12 cm mark. What is your reaction time? — **Answer:** about 0.16 s — _Why:_ $t = \sqrt{2 \times 0.12 \div 9.8} = \sqrt{0.0245} = 0.156$ s.
5. You throw a ball straight up at 9.8 m/s. How long does it take to stop at the top, and how high does it go? — **Answer:** 1 s; 4.9 m — _Why:_ it loses 9.8 m/s every second, so it stops after 1 s; its average speed on the way up is $(9.8 + 0) \div 2 = 4.9$ m/s, and $4.9\ \text{m/s} \times 1\ \text{s} = 4.9$ m.

## Visuals needed

- `counter`: Priya (style person), the stone, the shot put, the cricket ball and the ball in the strobe column (stable id `ball`, faint copies `g0`–`g2`).
- `numberLine` (vertical): a 0–2 m height scale; a 0–45 m fall scale labelled downwards; ruler markings 0–30 cm.
- `polygon`: bridge deck and pillars, river, hammer (handle and head), feather, ruler bodies, fingers.
- `panel`: working for $v = gt$, $s = \tfrac12 g t^2$ and the reaction time.
- `table`: velocity and height of a ball thrown up.
- `body` and `trail` (future kit `physics-2d`): a falling object with a strobe trail of positions at equal times. Until the kit exists: `counter` copies with `alpha`, and `segment` arrows for velocity.

## Next up

`relative-velocity`: velocities so far were measured from the ground; next you see how a velocity looks from a moving train, a boat or a running person.
