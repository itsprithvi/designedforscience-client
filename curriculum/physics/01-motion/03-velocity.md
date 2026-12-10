---
id: velocity
module: 01-motion
title: 'Velocity: speed with a direction'
summary: A cyclone moves at 15 km/h. Will it reach the city? Speed alone can't say. Velocity adds the one thing missing, the direction.
level: beginner
minutes: 8
requires: [speed]
curricula: [CBSE 9, ICSE 9, TN 9, CBSE 11, IGCSE]
---

# Velocity: speed with a direction

## Why this matters

A weather report says a cyclone is 120 km out at sea, moving at 15 km/h. Should the city get ready? That depends on one thing the speed doesn't tell you: which way the cyclone is moving. Speed with a direction is called velocity, and it is what weather forecasters, pilots and ship captains really need.

## Goals

1. Explain why speed alone can't say where something will be (ticks at step 3)
2. Work out velocity = displacement ÷ time, with a + or − for direction (ticks at step 4)
3. Read a negative velocity as moving the other way, not slowing down (ticks at step 5)
4. Tell average speed and average velocity apart (ticks at step 6)

## Misconceptions this lesson fixes

- **Speed tells you everything about the motion** → the same 15 km/h takes the cyclone to the city or 240 km out to sea (steps 2–3).
- **Speed and velocity are two names for the same thing** → +15 km/h and −15 km/h have the same speed, 15 km/h (step 4).
- **A negative velocity means slowing down** → Riya walks back at −2 m/s, as fast as she walked out (step 5).
- **Average velocity is the same as average speed** → Riya's whole trip: average speed 1.4 m/s, average velocity +0.2 m/s (step 6).
- **A steady speed means a steady velocity** → a runner going round a track at 5 m/s keeps changing velocity, because her direction changes (step 7).

## Metrics (HUD)

| key   | label        | meaning                                              |
| ----- | ------------ | ---------------------------------------------------- |
| speed | Speed        | how fast, with no direction                          |
| disp  | Displacement | end position − start position, with + or −           |
| vel   | Velocity     | displacement ÷ time: how fast and which way (+ or −) |

Checked numbers (python3): cyclone starts 120 km from the coast and moves 15 km/h for 8 h, so it moves 15 × 8 = 120 km. Toward the coast: end 0 km, displacement 0 − 120 = −120 km, velocity −120 ÷ 8 = −15 km/h. Out to sea: end 240 km, displacement +120 km, velocity +15 km/h. Riya (from the speed lesson): home 0 m, friend's house +100 m, shop +400 m; to the shop +400 m in 200 s = +2 m/s; in the shop 0 m in 150 s = 0 m/s; back to the friend's house −300 m in 150 s = −2 m/s. Whole trip: distance 700 m, displacement +100 m, time 500 s; average speed 700 ÷ 500 = 1.4 m/s; average velocity 100 ÷ 500 = +0.2 m/s (without the shop time: 100 ÷ 350 = 0.29 m/s). Track: 400 m lap at 5 m/s takes 400 ÷ 5 = 80 s; every 10 s the direction turns 45°; after a full lap displacement 0 m, average velocity 0 m/s, average speed 5 m/s.

## Storyboard

### Step 1 · A cyclone at sea · problem

**Title:** Will the cyclone reach the city?

**Scene:** On the left a strip of land (`polygon`, teal, x 20–90, y 40–200) with three small buildings (`rect`) and "city" above it. The sea (`rect`, blue, light fill, x 90–760, y 40–200), "sea" at its top right. A cyclone (two `circle`s, tone `unknown`) at 120 km, with "15 km/h" above it and "which way?" under it. A `numberLine` under the sea (y 235, x 90–730, 0 km to 240 km, a tick every 40 km, labelled "0 km" … "240 km"), with "km from the coast" above its right end. At the bottom: `text` "Will it reach the city? When?" (tone `unknown`).

**Body:**

A weather report says a cyclone (a huge spinning storm) is 120 km from the coast. It is moving at 15 km/h.

Will it reach the city? If it does, when? You know how far away it is and how fast it moves. Is that enough?

**Callout (concept):** We treat the cyclone as a dot moving in a straight line, toward the coast or away from it.

**Changes:** `+ coast, city and sea` · `+ cyclone 120 km out, moving 15 km/h` · `+ the question`

**Metrics:** speed = 15 km/h · disp = ? · vel = ?

### Step 2 · Where in 8 hours? · predict

**Title:** Where will it be in 8 hours?

**Scene:** As step 1. The bottom question becomes "Where will it be after 8 h?" After the reveal: "That depends on which way it moves" (tone `result`).

**Body:**

In 8 hours, moving at 15 km/h, the cyclone travels 15 × 8 = 120 km. Where will it be?

After the reveal:

<b>It depends on the direction.</b> 120 km toward the coast brings it to the city. 120 km the other way takes it far out to sea. The speed is the same either way.

**Changes:** `~ question: where after 8 h?` · `~ (after you answer) "That depends on which way it moves"`

**Metrics:** speed = 15 km/h · disp = ? · vel = ?

**Interaction:** `predict`: "After 8 hours, the cyclone is…" Choices: (a) "At the coast: 120 km in 8 h" (b) "Still 120 km out" (c) "We can't tell without its direction" ✔. Hint for (a): "Only if it moves toward the coast. 15 km/h says how fast, not which way." Hint for (b): "It moves 15 km every hour, so in 8 h it moves 120 km. It can't stay where it is."

### Step 3 · Two ways to go · explore

**Title:** Same speed, different journeys

**Scene:** As step 2, without the question. A `toggle` picks the direction. A dashed `circle` marks where the cyclone started (120 km). The cyclone moves to where it is after 8 h, leaving a small dot (`counter`) at each hour on the way. Under the number line, a displacement arrow (`segment`, tone `result`) from 120 km to the end, labelled "−120 km" or "+120 km". Below it a readout: "after 8 h: it reaches the city" or "after 8 h: 240 km out to sea".

**Body:**

Switch the direction. Take <b>out to sea as +</b> and toward the coast as −, measured from the coast.

Both journeys have a speed of 15 km/h. One ends at the city, with a displacement of −120 km. The other ends 240 km out, with a displacement of +120 km. To know where it goes, you need <b>speed and direction together</b>.

**Changes:** `− the question` · `+ direction switch` · `+ a dot each hour and the displacement arrow`

**Metrics:** speed = 15 km/h · disp = −120 km (live: +120 km out to sea) · vel = ?

**Interaction:** `toggle`: "Toward the coast" (starts here), "Out to sea". The cyclone, its hourly dots, the displacement arrow and label, the readout and the displacement metric update.

### Step 4 · Velocity · derive

**Title:** Velocity = displacement ÷ time

**Scene:** The toggle goes; the cyclone stays at the coast with its hourly dots and the displacement arrow. The readout goes, and a `panel` takes its place, titled "Velocity = displacement ÷ time": "toward the coast: $-120\ \text{km} \div 8\ \text{h} = -15\ \text{km/h}$", "out to sea: $+120\ \text{km} \div 8\ \text{h} = +15\ \text{km/h}$".

**Body:**

Speed used distance: speed = distance ÷ time. <b>Velocity</b> uses displacement instead: velocity = displacement ÷ time. Because displacement has a sign, so does velocity.

Toward the coast: −120 km ÷ 8 h = <b>−15 km/h</b>. Out to sea: +15 km/h. The number 15 is the speed, and the sign is the direction.

**Callout (insight):** Speed is the size of the velocity without its sign. −15 km/h and +15 km/h are both a speed of 15 km/h.

**Changes:** `− direction switch and readout` · `+ velocity working`

**Metrics:** speed = 15 km/h · disp = −120 km · vel = −15 km/h

### Step 5 · There and back · explore

**Title:** A minus sign means the other way

**Scene:** The cyclone and sea go. Riya's road from the first lesson: home (house `polygon`) at 0 m, friend's house at +100 m, shop (`rect`) at +400 m, names above, a thick road (`segment`, y 214), and a `numberLine` (y 250, x 60–740, −100 m to 500 m, a tick every 100 m). Riya (`counter`, style `person`) on the road. A `toggle` picks a part of her walk; an arrow (y 318) shows that part, and two readouts below give its velocity and speed:

- **To the shop:** arrow 0 → +400 m, "+400 m in 200 s". Riya at the shop. "velocity = +400 m ÷ 200 s = +2 m/s" · "speed 2 m/s, heading east".
- **In the shop:** no arrow; "0 m in 150 s". Riya at the shop. "velocity = 0 m ÷ 150 s = 0 m/s" · "speed 0 m/s: standing still".
- **Back to the friend's:** arrow +400 → +100 m, "−300 m in 150 s". Riya at her friend's house. "velocity = −300 m ÷ 150 s = −2 m/s" · "speed 2 m/s, heading west".

**Body:**

Remember Riya's real walk: 2 m/s to the shop, 150 s inside, then 2 m/s back to her friend's house. East is +. Switch between the three parts.

Walking back, her velocity is <b>−2 m/s</b>. She isn't slower: her speed is 2 m/s both ways. The minus sign only says she is walking west.

**Callout (warn):** A negative velocity does not mean slowing down. −2 m/s is as fast as +2 m/s, in the opposite direction. Speed and velocity are not two names for the same thing.

**Changes:** `− cyclone and sea` · `+ Riya's road` · `+ switch between the three parts of her walk`

**Metrics:** speed = 2 m/s · disp = +400 m · vel = +2 m/s (live: in the shop 0 m/s, 0 m, 0 m/s; back 2 m/s, −300 m, −2 m/s)

**Interaction:** `toggle`: "To the shop" (starts here), "In the shop", "Back to the friend's". Riya, the arrow and its label, both readouts and all three metrics update to the values above.

### Step 6 · The whole trip · predict

**Title:** What was her average velocity?

**Scene:** As step 5 without the toggle and readouts. Riya at her friend's house. Two arrows in rows: 0 → +400 m "+400 m in 200 s, then 150 s in the shop" (y 318) and +400 → +100 m "−300 m in 150 s" (y 356). In the bottom row: "average velocity = ? m/s" (tone `unknown`). After the answer it is replaced by a `result` arrow from 0 m to +100 m, labelled "+100 m in 500 s: +0.2 m/s".

**Body:**

In the speed lesson you found Riya's average speed: 700 m in 500 s, 1.4 m/s. What was her average velocity for the whole trip, in m/s?

After the reveal:

<b>+0.2 m/s.</b> Her displacement is only +100 m: home to her friend's house. So her average velocity is +100 m ÷ 500 s = +0.2 m/s, much smaller than her average speed.

**Callout (insight):** Average speed uses the whole path. Average velocity uses only where you started and finished. Run a lap and stop where you began: your average velocity is 0 m/s.

**Changes:** `− switch and readouts` · `+ both parts of the walk` · `~ (after you answer) + displacement arrow`

**Metrics:** speed = 1.4 m/s · disp = ? · vel = ? (after the answer: disp = +100 m, vel = +0.2 m/s)

**Interaction:** `input`: "Riya's average velocity is … m/s." Answer 0.2, tolerance 0.001. Hint for 1.4: "1.4 m/s is her average speed, from the 700 m path. Velocity uses displacement." Hint for 100: "+100 m is her displacement. Now divide it by the time, 500 s." Hint for −0.2: "Her friend's house is east of home, the + direction." Hint for 0.29: "That leaves out her 150 s in the shop. Use the whole 500 s." Any other answer: "Displacement ÷ time. Where did she start, where did she finish, and how long did it take?"

### Step 7 · Round a track · insight

**Title:** Steady speed, changing velocity

**Scene:** The road goes. A round running track (`circle`, r 120, centre (450, 210)) with a start line at the bottom and "start" beside it. A compass rose (`compassRose`) on the left. A runner (`counter`, style `person`) on the track with a velocity arrow (`segment`, tone `result`) pointing along the track, labelled "5 m/s". Readouts at the bottom: "speed 5 m/s · velocity 5 m/s north-east". At 80 s: "back at the start: average velocity 0 m/s".

**Body:**

A runner goes round a 400 m track at a steady 5 m/s. One lap takes 80 s. Drag the slider to move her round.

Her speed never changes, but her arrow keeps turning: east, north, west, south. A change of direction is a <b>change of velocity</b>, even when the speed stays the same. After a full lap she is back at the start, so her average velocity is 0 m/s.

**Callout (concept):** Velocity is speed and direction together. Change either one, and you change the velocity.

**Changes:** `− Riya's road` · `+ running track with a runner` · `+ time slider`

**Metrics:** speed = 5 m/s · disp = — (live: 0 m at 0 s and 80 s) · vel = 5 m/s east (live: north-east at 10 s, north at 20 s, north-west at 30 s, west at 40 s, south-west at 50 s, south at 60 s, south-east at 70 s, east at 80 s)

**Interaction:** `slider`: "Time (s)", 0 to 80 in steps of 10, starts at 10. The runner, her arrow, the readouts and the velocity metric update.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The track goes. A `panel` of rules at the top. Below it, Riya (`counter`, person) at the centre with two arrows: one to the right "+2 m/s" and one to the left "−2 m/s", and under them "same speed, 2 m/s".

**Body:**

- <b>Velocity</b> = displacement ÷ time: how fast, and which way.
- A + or − sign gives the direction along a line. A negative velocity means moving the other way, not slowing down.
- <b>Speed</b> is the size of the velocity, without the sign.
- Average speed uses the whole path; average velocity uses only start and finish.
- Turning changes velocity, even at a steady speed.

**Callout (next):** Next: you will draw a trip as a graph of distance against time, and read the speed from the slope.

**Changes:** `− track` · `+ recap card` · `+ +2 m/s and −2 m/s arrows`

**Metrics:** speed = 2 m/s · disp = — · vel = +2 m/s or −2 m/s

## Recap

- Velocity = displacement ÷ time; it has a size and a direction.
- - and − give the direction along a line; negative means the other way.
- Speed = size of the velocity, with no sign.
- Average velocity can be much smaller than average speed (zero for a round trip).
- Changing direction changes velocity, even at constant speed.

## Practice

1. Taking east as +, a car drives 150 m west in 10 s. What is its velocity? — **Answer:** −15 m/s (15 m/s west) — _Why:_ displacement −150 m ÷ 10 s = −15 m/s; the minus sign means west.
2. Two trains pass each other at 25 m/s, one going north and one going south. Do they have the same speed? The same velocity? — **Answer:** same speed; different velocities (+25 m/s and −25 m/s, taking north as +) — _Why:_ speed has no direction, but velocity does, and their directions are opposite.
3. A lift (elevator) goes up 30 m in 15 s, then straight back down 30 m in 15 s. Find its average speed and its average velocity. — **Answer:** 2 m/s; 0 m/s — _Why:_ distance 60 m ÷ 30 s = 2 m/s; displacement 0 m ÷ 30 s = 0 m/s.
4. Meera swims 3 lengths of a 50 m pool in 100 s. What are her average speed and her average velocity? — **Answer:** 1.5 m/s; +0.5 m/s — _Why:_ distance 150 m ÷ 100 s = 1.5 m/s; displacement +50 m (she ends at the far wall) ÷ 100 s = +0.5 m/s.
5. A bus drives 12 km east in 20 minutes, then 4 km west in 10 minutes. Find its average speed and average velocity in km/h. — **Answer:** 32 km/h; +16 km/h (16 km/h east) — _Why:_ total time 30 min = 0.5 h; distance 16 km ÷ 0.5 h = 32 km/h; displacement +12 − 4 = +8 km, and 8 km ÷ 0.5 h = +16 km/h.

## Visuals needed

- `polygon` / `rect` / `circle`: coast, buildings, sea, cyclone; Riya's houses and shop; a round track.
- `numberLine`: 0–240 km from the coast; Riya's road from −100 m to 500 m.
- `counter`: hourly dots behind the cyclone; Riya and the runner (style `person`).
- `segment` with `arrow: 'end'`: displacement arrows and the runner's velocity arrow (turns with the slider).
- `compassRose`: directions for the runner.
- `body` / `trail` (future kit `physics-2d`): a moving object with a velocity arrow and a strobe trail. Until the kit exists: `counter`, `circle`, `segment`.

## Next up

`distance-time-graphs`: you will plot a trip as a distance-time graph and see speed as the slope of the line.
