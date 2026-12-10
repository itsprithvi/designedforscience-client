---
id: measuring-time
module: 00-measurement
title: Clocks, pendulums and timing
summary: How does a stopwatch know how long a second is? Meet the clocks inside the Earth, a pendulum, a watch and an atom, then time a race fairly.
level: beginner
minutes: 8
requires: [si-units]
curricula: [CBSE 7, ICSE 6, TN 7, IGCSE]
---

# Clocks, pendulums and timing

## Why this matters

You can measure a length by laying a ruler along it, but you can't lay a ruler along time. So how does any clock know how long a second is? This lesson shows what every clock really does, from the spinning Earth to an atomic clock, and why a timekeeper at the finish line of a race must not start the watch on the bang.

## Goals

1. Explain that every clock counts something that repeats at a steady beat (ticks at step 2)
2. Convert between seconds, minutes, hours and days (ticks at step 3)
3. Say why a hand-timed stopwatch reading is less exact than its display (ticks at step 5)
4. Correct a race time for the time sound takes to travel (ticks at step 7)

## Misconceptions this lesson fixes

- **Only a clock can measure time** → anything that repeats at a steady beat can be a clock: the Earth, a pendulum, a crystal, an atom (step 2).
- **Your heartbeat is a good clock** → it speeds up when you run, so its beat is not steady (step 2).
- **A stopwatch that shows hundredths times to the hundredth** → your thumb is off by about 0.2 s, so the last digit is mostly your thumb (step 5).
- **Sound arrives at once** → sound takes 0.29 s to cross 100 m (steps 6–7).
- **Hearing the bang late makes the time too long** → the watch starts late but stops on time, so the time comes out too short (step 6).

## Metrics (HUD)

| key   | label            | meaning                                          |
| ----- | ---------------- | ------------------------------------------------ |
| rate  | Beats per second | how many times the clock's beat repeats a second |
| time  | On the watch     | the time the watch shows                         |
| error | Error            | how far the watch time is from the true time     |

Checked values (python3): a 1 m pendulum swings out and back in $2\pi\sqrt{1/9.8} = 2.007$ s, so one tick each way takes 1.004 s; the length for exactly 1.00 s per tick is $9.8/\pi^2 = 0.993$ m (about 1 m). $2^{15} = 32\,768$: halving 32,768 fifteen times gives 16,384, 8,192, 4,096, 2,048, 1,024, 512, 256, 128, 64, 32, 16, 8, 4, 2, 1. $24 \times 60 \times 60 = 86\,400$ s; $24 \times 60 = 1440$ min. Sound over 100 m: $100 / 343 = 0.2915$ s (0.29 s); $10.00 - 0.29 = 9.71$ s. Light over 100 m: $100 / (3.00 \times 10^8) = 3.3 \times 10^{-7}$ s $= 0.000\,000\,33$ s. Practice 5: $200/343 = 0.583$ s, $20.00 - 0.58 = 19.42$ s.

## Storyboard

### Step 1 · A race to time · problem

**Title:** How do you measure time?

**Scene:** Across the top, `text` "How does a stopwatch know how long a second is?". A running track on the left: ground (`segment`, y 300, x 50–520), a start line at x 80 and a finish line at x 490 (short thick `segment`s), a double-headed `segment` under the track labelled "100 m". A runner (`counter`, style person) near the start, labelled "runner"; a timekeeper (`counter`, style person, muted) just past the finish, labelled "timekeeper". On the right a stopwatch (a `circle` with a small button on top) showing "? s" in tone `unknown`, labelled "stopwatch".

**Body:**

In a 100 m race, the fastest runners take about 10 seconds. A timekeeper with a stopwatch measures that time.

You measure a length by laying a ruler along it. But you can't lay a ruler along time. So <b>how does a stopwatch know how long a second is?</b> And when should the timekeeper start it?

**Changes:** `+ 100 m track, runner and timekeeper` · `+ stopwatch showing "?"`

**Metrics:** rate = ? · time = ? · error = ?

### Step 2 · Clocks count repeats · explore

**Title:** Every clock counts a steady beat

**Scene:** The track goes. On the left, a picture of one clock; on the right a `panel` titled with its name and three lines: what repeats, beats each second, how far it drifts. A `toggle` switches between four clocks:

- **Earth:** a blue `circle` (the Earth) with a curved spin arrow (`arc`) and a small Sun (`counter`, accent), labelled "one turn = one day". Panel: "Beat: the Sun at its highest", "1 beat a day: 86,400 s", "Drift: up to 30 s a day".
- **Pendulum clock:** a ceiling, a 1 m string (`segment`) and a bob (`counter`), with a faint ghost and dashed path as in lesson 1, labelled "one tick each way: about 1 s". Panel: "Beat: one swing each way", "1 beat a second", "Drift: about 10 s a day".
- **Quartz watch:** a tiny tuning-fork-shaped crystal (`polygon`s) with small wiggle arcs beside its prongs, labelled "quartz crystal". Panel: "Beat: the crystal buzzing", "32,768 beats a second", "Drift: about 0.5 s a day".
- **Atomic clock:** an atom: a nucleus (`counter`) inside two dashed orbits (`circle`) with two electrons, labelled "caesium atom". Panel: "Beat: waves from caesium atoms", "9,192,631,770 beats a second", "Drift: 1 s in 100,000,000 years".

**Body:**

A <b>clock</b> is anything that repeats at a steady beat, plus a way to count the beats. Count the beats, and you know how much time has passed.

Switch between four clocks. The faster and steadier the beat, the better the clock. Your heartbeat repeats too, but it speeds up when you run, so it makes a poor clock.

**Callout (concept):** Something that repeats at a steady beat is called periodic. The time for one beat is its period.

**Changes:** `− track` · `+ a clock and its beat` · `+ four clocks to switch between`

**Metrics:** rate = 1 per day (live: pendulum clock 1, quartz watch 32,768, atomic clock 9,192,631,770) · time = ? · error = ?

**Interaction:** `toggle`: "Earth", "Pendulum clock", "Quartz watch", "Atomic clock". The picture, the panel and the beats-per-second metric change.

### Step 3 · Seconds, minutes, hours · derive

**Title:** From a day to seconds

**Scene:** The clock pictures go. A row of four `card`s at y 130: "1 day", "24 h", "1440 min", "86,400 s", joined by arrows labelled "× 24", "× 60", "× 60". Below, a `panel` titled "Working": "$1\ \text{min} = 60\ \text{s}$", "$1\ \text{h} = 60\ \text{min} = 3600\ \text{s}$", "$1\ \text{day} = 24\ \text{h}$", "$24\ \text{h} \times 3600\ \tfrac{\text{s}}{\text{h}} = 86\,400\ \text{s}$" (last line highlighted).

**Body:**

The <b>second</b> (s) is the SI unit of time. 60 seconds make a minute, 60 minutes make an hour (h), and 24 hours make a day.

Multiply along the chain: 1 day = 24 × 60 × 60 s = <b>86,400 s</b>. The units cancel like numbers: hours × seconds per hour gives seconds.

**Callout (tip):** For short times, use the millisecond (ms): 1 ms = 0.001 s. A blink of an eye takes about 0.3 s, which is 300 ms.

**Changes:** `− clock pictures` · `+ chain from 1 day to 86,400 s` · `+ working`

**Metrics:** rate = 1 · time = 86,400 s · error = ?

### Step 4 · Inside a watch · explore

**Title:** How a watch turns 32,768 into 1

**Scene:** The cards and working go. On the left the tuning-fork crystal from step 2, labelled "quartz crystal". To its right a row of 15 small `counter`s (x 180–740, y 200), one per halving; the first n are filled (tone `result`), the rest muted, with "each dot halves the beat" above the row. Below the row: a big readout "32,768 beats a second" and a smaller line "halved 0 times". At 15 halvings the readout turns `result` and a line "the second hand steps once a second" appears.

**Body:**

Inside a quartz watch is a tiny crystal shaped like a tuning fork. The battery keeps it buzzing <b>32,768 times a second</b>. A chip then halves that beat, again and again.

Drag the slider to halve the beat. After 15 halvings it is exactly 1 beat a second, and the second hand steps once.

**Callout (concept):** Why 32,768? It is 2 multiplied by itself 15 times, so halving it 15 times lands exactly on 1.

**Changes:** `− chain and working` · `+ quartz crystal and a row of halvings` · `+ halvings slider`

**Metrics:** rate = 32,768 (live: 1 halving 16,384, 3 halvings 4,096, 15 halvings 1) · time = ? · error = ?

**Interaction:** `slider`: halvings, 0–15 in steps of 1 (starts at 0). The dots, the readout and the beats-per-second metric update live.

### Step 5 · Digits and thumbs · insight

**Title:** Hundredths on the screen, not in your thumb

**Scene:** The crystal and the row go. A big stopwatch on the left (centre (220, 220)) showing "10.13 s", labelled "hand timing". On the right a `panel` titled "How exact?": "The watch counts 0.01 s", "Your thumb: off by about 0.2 s", "So give it to 0.1 s: 10.1 s" (highlighted).

**Body:**

You time a friend's 100 m run, standing next to the start. The stopwatch shows 10.13 s. It counts hundredths of a second, so it <b>looks</b> very exact.

But your thumb is late to start by about 0.2 s, and it can be early or late at the finish. So a hand time is best given to the nearest 0.1 s: <b>10.1 s</b>.

**Callout (warn):** Many people think more digits mean a more exact time. The watch can count hundredths, but the last digit of a hand time is mostly your thumb.

**Changes:** `− crystal and halvings` · `+ stopwatch showing 10.13 s` · `+ how exact the reading is`

**Metrics:** rate = 32,768 · time = 10.13 s · error = about 0.2 s

### Step 6 · Start on the bang? · predict

**Title:** What does the far timekeeper's watch show?

**Scene:** The track from step 1 comes back, with the runner at the start. A starting gun at the start line: a puff of smoke (`circle`, muted, filled) with "BANG" above it; dashed sound arcs (`arc`, accent) spread from it towards the finish. The timekeeper stands at the finish, 100 m away. The stopwatch on the right shows "? s". After the reveal it shows "9.71 s" (tone `result`) and a line under it reads "started 0.29 s late".

**Body:**

Now the timekeeper stands at the finish line, 100 m from the starting gun. He starts the watch when he <b>hears</b> the bang, and stops it when he <b>sees</b> the runner cross. Suppose his thumb is perfect.

The runner really takes 10.00 s. What does the watch show?

After the reveal:

Sound takes about <b>0.29 s</b> to travel 100 m. So the watch starts 0.29 s late, and shows about <b>9.71 s</b>. The runner gets 0.29 s for free.

**Changes:** `− hand-timing panel` · `+ track, starting gun and sound` · `~ (after you answer) "?" → "9.71 s"`

**Metrics:** rate = 32,768 · time = ? (after the answer: 9.71 s) · error = ? (after the answer: 0.29 s)

**Interaction:** `predict`: "The watch shows…" Choices: (a) "exactly 10.00 s: the bang reaches the finish at once" (b) "more than 10.00 s: hearing the bang late makes the time longer" (c) "less than 10.00 s" ✔ (d) "it depends on how fast the runner is". Hint for (a): "Sound is fast, but not instant. It travels about 343 m each second." Hint for (b): "He starts the watch late, but stops it on time. Starting late cuts time off." Hint for (d): "The bang travels the same 100 m, whoever is running."

### Step 7 · Bang or flash · derive

**Title:** Why 0.29 s, and how to fix it

**Scene:** The runner, the sound waves and the stopwatch go. Between the start and the finish, two arrows (`segment` with arrow): a dashed one labelled "sound: 0.29 s" and a solid one labelled "light: 0.000 000 33 s". On the right a `panel` titled "Time = distance ÷ speed": "$100\ \text{m} \div 343\ \text{m/s} = 0.29\ \text{s}$", "$\text{m} \div \tfrac{\text{m}}{\text{s}} = \text{s}$", "$100\ \text{m} \div 300\,000\,000\ \text{m/s}$", "$= 0.000\,000\,33\ \text{s}$".

**Body:**

The time to travel is distance ÷ speed. Sound moves about 343 m/s (metres each second) in air, so 100 m takes 100 ÷ 343 = 0.29 s. The units work too: m ÷ m/s leaves s.

Light moves 300,000,000 m/s. The puff of smoke from the gun reaches the finish in 0.000 000 33 s, far too short to notice. So a timekeeper starts the watch on the <b>flash</b>, not the bang.

**Callout (insight):** Big races wire the starting gun to the timer and film the finish line, so each runner is timed to 0.001 s with no thumbs at all.

**Changes:** `− runner, sound waves and stopwatch` · `+ sound and light arrows` · `+ distance ÷ speed working`

**Metrics:** rate = 32,768 · time = 9.71 s · error = 0.29 s

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** A small stopwatch showing "10.00 s" on the left beside a `panel` of rules.

**Body:**

- A <b>clock</b> counts something that repeats at a steady beat: the Earth's spin, a pendulum, a quartz crystal, an atom.
- 60 s = 1 min, 60 min = 1 h, 24 h = 1 day = <b>86,400 s</b>.
- A quartz watch halves 32,768 beats a second 15 times to get 1 beat a second.
- More digits on a stopwatch don't make hand timing exact: your thumb is off by about 0.2 s.
- Sound takes 0.29 s to cross 100 m, so start a race watch on the <b>flash</b>, not the bang.

**Callout (next):** Next: mass, volume and density. Why does a huge log float while a tiny nail sinks?

**Changes:** `− track and working` · `+ recap card`

**Metrics:** rate = 32,768 · time = 10.00 s · error = 0

## Recap

- Every clock counts a steady beat; the steadier and faster the beat, the better the clock.
- 1 min = 60 s, 1 h = 3600 s, 1 day = 86,400 s; 1 ms = 0.001 s.
- A quartz watch: 32,768 beats a second, halved 15 times, gives 1 beat a second.
- Hand timing is good to about 0.2 s, whatever the display shows.
- Time = distance ÷ speed: sound takes 0.29 s to cross 100 m, light almost no time.

## Practice

1. How many seconds are there in 5 minutes? — **Answer:** 300 s — _Why:_ 5 × 60 s = 300 s.
2. How many seconds are there in 2 hours? — **Answer:** 7200 s — _Why:_ 1 h = 60 × 60 s = 3600 s, and 2 × 3600 s = 7200 s.
3. A quartz crystal beats 32,768 times a second. How many beats a second are left after the chip halves it 3 times? — **Answer:** 4096 — _Why:_ 32,768 → 16,384 → 8192 → 4096.
4. Aditi's stopwatch shows 12.47 s for her brother's sprint. How should she write the time, and why? — **Answer:** about 12.5 s — _Why:_ her thumb is off by about 0.2 s, so the hundredths mean little; give a hand time to 0.1 s.
5. In a 200 m race, a timekeeper stands 200 m from the starting gun and starts his watch on the bang. The winner really takes 20.00 s. What does his watch show? — **Answer:** about 19.42 s — _Why:_ sound takes 200 m ÷ 343 m/s = 0.58 s to reach him, so the watch starts 0.58 s late: 20.00 s − 0.58 s = 19.42 s.

## Visuals needed

- `stopwatch` (new, for kit `physics-2d`): a round watch face with a button on top, a reading in the middle (tone `unknown` for "?"), and a label under it. Until the kit exists: `circle`, a small `polygon` button, `text`.
- `pendulum` (as in lesson 1): ceiling, string, bob, faint ghost and dashed path, from `segment`, `counter`, `arc`.
- Quartz crystal: a tuning fork from three `polygon` rectangles with small `arc` wiggles at the prong tips.
- Atom: `counter` nucleus, two dashed `circle` orbits, two small `counter` electrons. Earth: blue `circle`, spin `arc`, `counter` Sun.
- Track: `segment`s for ground, start and finish lines and the 100 m measure; `counter` style person for the runner and timekeeper; a filled `circle` puff of smoke and dashed `arc` sound waves.
- `card` chain with arrow `segment`s; `panel`s for working and rules; a row of `counter`s for the halvings.

## Next up

`mass-volume-density`: you can now measure length and time; next you measure how much stuff is in something (mass), how much space it takes (volume), and why that decides whether it sinks or floats.
