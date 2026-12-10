---
id: what-is-physics
module: 00-measurement
title: 'Physics: noticing, measuring, predicting'
summary: What decides how long a pendulum takes to swing? Guess, measure, find the pattern and predict a swing you have never timed.
level: beginner
minutes: 9
requires: []
curricula: [CBSE 6–7, ICSE 6, TN 6, IGCSE]
---

# Physics: noticing, measuring, predicting

## Why this matters

Physics at school often feels like a list of formulas to memorise. It isn't. Physics is a way of finding things out: notice something, measure it, find the pattern, predict, and test. In this lesson you do all five with a weight on a string, and you correctly predict a swing you have never timed.

## Goals

1. Measure one swing accurately by timing 10 swings (ticks at step 2)
2. Run a fair test: change one thing at a time (ticks at step 4)
3. Find a pattern in measurements and use it to predict (ticks at step 7)
4. Say what physics is: notice, measure, find the pattern, predict, test (ticks at step 8)

## Misconceptions this lesson fixes

- **A heavier bob swings more slowly** → 50 g and 200 g bobs on the same string both take 2.01 s (steps 3–4).
- **A bigger swing takes longer** → pulling the bob out 10 cm or 20 cm gives the same 2.01 s (steps 3–4).
- **Twice the length means twice the time** → the graph bends; four times the length gives twice the time (steps 5–6).
- **Physics is a list of facts to memorise** → it is a method you can use yourself (step 8).

## Metrics (HUD)

| key    | label     | meaning                                         |
| ------ | --------- | ----------------------------------------------- |
| length | String    | length of the string, in metres                 |
| mass   | Bob       | mass of the weight on the end, in grams         |
| time   | One swing | time for one full swing (out and back), seconds |

All times use the small-swing model $T = 2\pi\sqrt{L/g}$ with $g = 9.8\ \text{m/s}^2$, computed in code (the formula is not shown to learners). Checked values: 0.25 m → 1.0035 s (1.00 s); 1 m → 2.0071 s (2.01 s, 10 swings 20.07 s → 20.1 s); 2 m → 2.8385 s (2.84 s); 4 m → 4.0142 s (4.01 s); 16 m → 8.0284 s (8.03 s, 10 swings 80.28 s → 80.3 s). The exact (large-swing) period for a 1 m string pulled 10 cm (5.74°) is 2.0083 s, and pulled 20 cm (11.54°) is 2.0122 s: both still 2.01 s.

## Storyboard

### Step 1 · A swinging weight · problem

**Title:** What decides how long a swing takes?

**Scene:** A ceiling (`segment`, thick, y 50, x 110–390). Pendulum A hangs from a pin at (250, 50): string (`segment`) 300 units long (scene scale 300 units per metre), pulled out 10 cm (5.74°) to the right; bob (`counter`, r 16, accent) with a "50 g" `text` beside it. A faint ghost string and bob (alpha 0.3) at the same angle on the left, and a dashed `arc` along the bob's path, so it reads as swinging. Small labels "string" and "bob". On the right: `text` "What decides how long" / "one swing takes?" and a big "? s" in tone `unknown`.

**Body:**

Tie a small weight to a string and let it swing. The weight is called the <b>bob</b>. It goes out and back, again and again, with a steady beat.

Physics starts like this: you notice something, and you ask a question about it. Here is ours: <b>what decides how long one swing takes?</b>

**Callout (concept):** A weight swinging on a string is called a pendulum. Clocks used pendulums to keep time for about 300 years.

**Changes:** `+ pendulum: 1 m string, 50 g bob` · `+ the question`

**Metrics:** length = 1 m · mass = 50 g · time = ?

### Step 2 · Time 10 swings · explore

**Title:** Measure one swing

**Scene:** As step 1. Two curved arrows (`arc` with arrow) under the bob's path: one going left ("out"), one coming back right; `text` "one swing = out and back" below them. On the right a `panel` titled "Stopwatch": "10 swings: 20.1 s" and "20.1 s ÷ 10 = 2.01 s". The big "? s" becomes "2.01 s" (tone `result`).

**Body:**

One <b>swing</b> means out and back: the bob leaves your hand, swings across, and returns to your hand.

One swing is quick, and your thumb on a stopwatch is always a little late. So time <b>10 swings</b> and divide by 10. Here 10 swings take 20.1 s (s means seconds), so one swing takes 2.01 s.

**Callout (tip):** Your reaction time is about 0.2 s. Timing 10 swings shares that error out, so each swing is off by only about 0.02 s.

**Changes:** `+ "out and back" arrows` · `+ stopwatch working` · `~ "?" → "2.01 s"`

**Metrics:** length = 1 m · mass = 50 g · time = 2.01 s

### Step 3 · Your guess · predict

**Title:** What makes a swing take longer?

**Scene:** Pendulum A stays on the left; the arrows and stopwatch go. Top right: `text` "Now: 2.01 s per swing". Below it three `card`s, each one possible change: "Heavier bob: 200 g", "Bigger pull: 20 cm", "Longer string: 4 m". After the reveal the cards flip over to show the measured times: "Heavier bob → 2.01 s", "Bigger pull → 2.01 s", "Longer string → 4.01 s" (the last in tone `result`, the others `muted`).

**Body:**

You could change three things: the bob, how far you pull it out before letting go, or the string. Which change makes one swing take longer?

After the reveal:

Only the <b>longer string</b> works. With a 4 m string, one swing takes 4.01 s.

A 200 g bob still takes 2.01 s. Pulling it out 20 cm instead of 10 cm still takes 2.01 s. Many people guess the heavier bob. Guessing is fine: measuring tells you who was right.

**Changes:** `+ three changes to test` · `~ (after you answer) the cards turn over to show the times`

**Metrics:** length = 1 m · mass = 50 g · time = 2.01 s

**Interaction:** `predict`: "One swing takes longer when you use…" Choices: (a) "a heavier bob (200 g instead of 50 g)" (b) "a bigger pull (20 cm instead of 10 cm)" (c) "a longer string (4 m instead of 1 m)" ✔ (d) "none of these: every swing takes the same time". Hint for (a): "Gravity pulls a heavier bob harder, but a heavier bob is also harder to get moving. The two cancel out." Hint for (b): "A bigger pull makes the bob travel farther, but it also moves faster. For small swings the two balance out." Hint for (d): "One of them does change the time. Think of a playground swing with very long chains."

### Step 4 · One change at a time · explore

**Title:** A fair test

**Scene:** Two pendulums hang from one ceiling (x 70–480): A (the original) at x 170 and B at x 390, each with a `text` label under its bob ("A" or "B" and its settings). On the right a `panel` titled "Fair test" with three lines: A's time, B's time, and the verdict. A `toggle` picks the test:

- **Heavier bob:** both 1 m (300 units), pulled 10 cm; B's bob is bigger and darker, "200 g". Panel: "A: 2.01 s", "B: 2.01 s", "No change".
- **Bigger pull:** both 1 m, 50 g; B pulled out 20 cm (11.54°). Panel: "A: 2.01 s", "B: 2.01 s", "No change".
- **Longer string:** scale 80 units per metre, A 1 m (80 units), B 4 m (320 units), both 50 g, pulled 10 cm. Panel: "A: 2.01 s", "B: 4.01 s", "Twice as long".

**Body:**

To find out what matters, change <b>one thing at a time</b> and keep everything else the same. This is called a <b>fair test</b>.

Switch between the three tests. Pendulum A is the original. Pendulum B has one change. Only the longer string changes the time.

**Callout (warn):** Many people think a heavier bob swings more slowly. It doesn't: 50 g and 200 g both take 2.01 s. (Air pushes back a little on any bob, but it barely changes these times.)

**Changes:** `− cards` · `+ pendulum B beside A` · `+ three tests to switch between`

**Metrics:** length = 1 m · mass = 200 g · time = 2.01 s (pendulum B; the longer-string test shows length = 4 m · mass = 50 g · time = 4.01 s)

**Interaction:** `toggle`: "Heavier bob", "Bigger pull", "Longer string". Pendulum B, the panel and the metrics update to the values above.

### Step 5 · Longer and shorter · explore

**Title:** Try any length

**Scene:** Pendulum B goes. Pendulum A on the left (pin at (150, 40), scale 85 units per metre, so 4 m is 340 units) with a "L = 1 m" label beside its string. On the right, `axes` (x 330–750, y 70–360): string length 0–4 m across, one swing 0–5 s up. A `plot` curve of swing time against length, a `point` on the curve at the current length with dashed guides, and a readout `text` "1 m → one swing 2.01 s" at the top of the graph. The slider changes the string, the point and the readout together.

**Body:**

Now change only the string. Drag the slider from 0.25 m to 4 m and watch the time of one swing.

A longer string always gives a slower swing. But the graph bends: doubling the length does <b>not</b> double the time. Try 1 m, then 2 m.

**Callout (concept):** Our model: small swings, and the air is ignored. Real pendulums with small swings match these times very closely.

**Changes:** `− pendulum B` · `+ graph of swing time against string length` · `+ length slider`

**Metrics:** length = 1 m · mass = 50 g · time = 2.01 s (live: 0.25 m → 1.00 s, 2 m → 2.84 s, 4 m → 4.01 s)

**Interaction:** `slider`: string length, 0.25–4 m in steps of 0.25 m (starts at 1 m). The string, the point, the readout and the metrics update live.

### Step 6 · Find the pattern · derive

**Title:** Four times the length, twice the time

**Scene:** The graph goes. Three pendulums hang from one ceiling at scale 80 units per metre: 0.25 m (x 90), 1 m (A, x 190) and 4 m (B, x 300), each labelled with its length under the bob. On the right a `table` (x 410): "String length | One swing", rows "0.25 m | 1.00 s", "1 m | 2.01 s", "4 m | 4.01 s". Curved arrows (`arc`) join the rows: "× 4" on the left of the length column, "× 2" on the right of the time column.

**Body:**

Put three results in a table: 0.25 m takes 1.00 s, 1 m takes 2.01 s, and 4 m takes 4.01 s.

Each length is <b>4 times</b> the one before, and each time is about <b>2 times</b> the one before. So to double the time of a swing, you need four times the string.

Why 4 and 2? A later lesson shows the reason. Physics often finds the pattern first and the reason after.

**Changes:** `− graph` · `+ three pendulums: 0.25 m, 1 m, 4 m` · `+ table with "× 4" and "× 2" arrows`

**Metrics:** length = 4 m · mass = 50 g · time = 4.01 s

### Step 7 · Predict and test · predict

**Title:** How long for a 16 m string?

**Scene:** The ceiling shrinks the scale to 20 units per metre: the 0.25 m pendulum goes, A (1 m, 20 units) and B (4 m, 80 units) shrink (bobs r 10), and a new pendulum C (16 m, 320 units) appears at x 280. The table gains a row "16 m | ?" with a third pair of arrows ("× 4", and "× 2" in tone `unknown`). Under the table: `text` "Predict first, then test" (muted). After the answer: "?" → "8.03 s", the "× 2" turns `result`, and the text becomes "Test: 10 swings take 80.3 s" / "one swing = 8.03 s ✓".

**Body:**

Some museums hang a pendulum 16 m long from a high ceiling. That is 4 times longer than 4 m. Use the pattern: how long will one swing take?

After the reveal:

The pattern says twice 4.01 s, which is about <b>8 s</b>. The test: 10 swings take 80.3 s, so one swing takes 8.03 s. The prediction passed.

A pattern that correctly predicts something nobody measured first is the heart of physics.

**Callout (insight):** If the test had failed, the pattern would be wrong, and you would go back and measure more. A failed test teaches you something too.

**Changes:** `− 0.25 m pendulum` · `+ 16 m pendulum` · `+ table row "16 m"` · `~ (after you answer) "?" → "8.03 s"`

**Metrics:** length = 16 m · mass = 50 g · time = ? (after the answer: 8.03 s)

**Interaction:** `input`: "One swing of the 16 m pendulum takes about … seconds." Answer 8.03, tolerance 0.15 (so 8, 8.02 and 8.03 are all accepted). Hint for 16, 16.04 or 16.06: "That is 4 times the time. Four times the length gives only twice the time." Hint for 4 or 4.01: "That is the time for 4 m. This string is 4 times longer again." Any other answer: "Use the pattern: 16 m is 4 × 4 m, so the time is 2 × 4.01 s."

### Step 8 · The method · insight

**Title:** Physics is a way of finding out

**Scene:** The pendulums and table go. Five `card`s in a row (y 150): "Notice", "Measure", "Pattern", "Predict", "Test", joined by arrows, with a return arrow from "Test" back to "Notice" above them labelled "if the test fails, go round again". Under each card, two lines of the pendulum example: "it swings with / a steady beat", "10 swings / = 20.1 s", "length × 4 / → time × 2", "16 m → / about 8 s", "measured / 8.03 s ✓". At the bottom: "The same loop works for falling balls," / "light, magnets, electricity and stars."

**Body:**

Look back at what you did. You <b>noticed</b> a swing, <b>measured</b> it, <b>found a pattern</b>, used it to <b>predict</b>, and <b>tested</b> the prediction.

That loop is physics. Every rule in this course was found this way, and you can check each one yourself.

**Changes:** `− pendulums and table` · `+ the five-step loop, with the pendulum example under each step`

**Metrics:** length = 16 m · mass = 50 g · time = 8.03 s

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Pendulum A (1 m, 50 g, ghost and path) on the left, as in step 1, beside a `panel` of rules.

**Body:**

- Physics is a method: <b>notice, measure, find the pattern, predict, test</b>.
- One <b>swing</b> is out and back. Time 10 swings and divide by 10.
- A <b>fair test</b> changes one thing at a time.
- The bob's mass and the size of a small pull don't change the time. The <b>string length</b> does.
- Four times the length gives twice the time: 1 m takes 2.01 s, 4 m takes 4.01 s.

**Callout (next):** Next: every measurement needs a unit. Why does the whole world use the metre and the second?

**Changes:** `− the loop` · `+ recap card`

**Metrics:** length = 1 m · mass = 50 g · time = 2.01 s

## Recap

- Physics: notice → measure → find the pattern → predict → test (and repeat if the test fails).
- One swing of a pendulum = out and back; time 10 swings and divide by 10.
- A fair test changes one thing and keeps everything else the same.
- For small swings, only the string length decides the swing time.
- 4 × the length → 2 × the time.

## Practice

1. A pendulum makes 10 swings in 15 s. How long does one swing take? — **Answer:** 1.5 s — _Why:_ 15 s ÷ 10 = 1.5 s.
2. A 1 m pendulum with a 50 g bob takes 2.01 s per swing. You swap in a 100 g bob. How long does one swing take now? — **Answer:** 2.01 s — _Why:_ the bob's mass does not change the swing time; only the string length does.
3. Meera makes the string longer and the bob heavier at the same time, and the swing gets slower. Can she say the heavier bob made it slower? — **Answer:** No — _Why:_ she changed two things at once, so it is not a fair test; she should change one thing at a time.
4. A 0.25 m pendulum takes 1.00 s per swing. About how long must the string be for one swing to take 3 s? — **Answer:** about 2.25 m — _Why:_ 3 times the time needs 3 × 3 = 9 times the length (in the same way, 2 times the time needs 2 × 2 = 4 times); 9 × 0.25 m = 2.25 m, which gives 3.01 s.
5. A grandfather clock's pendulum takes 2.00 s per swing (one tick each way). About how long is its pendulum? — **Answer:** about 1 m (0.99 m) — _Why:_ a 1 m pendulum takes 2.01 s, very close to 2 s; the exact length for 2.00 s is 0.99 m.

## Visuals needed

- `pendulum` (new, for kit `physics-2d`): a pin on a ceiling, a string of a given length and angle from straight down, a bob with radius/tone and a mass label, an optional faint ghost at the opposite angle and a dashed swing path. Until the kit exists: `segment` (ceiling, string), `counter` (pin, bob), `arc` (path), `text` (labels), ghost copies with `alpha: 0.3`.
- `card`: three "possible change" cards that flip (`flip` 0 → 1) to show measured times; five method cards.
- `panel`: stopwatch working; fair-test results; recap rules.
- `axes` + `plot` + `point`: swing time against string length, with a point and guides that follow the slider.
- `table`: lengths and times, with a "?" cell filled after the answer; `arc` with arrows for the "× 4" / "× 2" links.

## Next up

`si-units`: you measured in metres, grams and seconds; next you see what those units are, and why the whole world agreed on them.
