---
id: dimensional-analysis
module: 00-measurement
title: Checking formulas with dimensions
summary: Three friends write three formulas, and only one can be right. Find it without doing an experiment, then learn why a pendulum's mass never matters.
level: beginner
minutes: 9
requires: [si-units, mass-volume-density]
curricula: [CBSE 11, ISC 11, TN 11, A-level]
---

# Checking formulas with dimensions

## Why this matters

You half-remember a formula in an exam. Is it speed × time or speed ÷ time? You don't need to guess. Units behave like numbers: they multiply, divide and cancel. If a formula's units come out wrong, the formula is wrong. This check even explains the pendulum pattern from the first lesson.

## Goals

1. Write the dimensions of a quantity from its unit (ticks at step 2)
2. Use units to check whether a formula can be right (ticks at step 4)
3. Explain why a pendulum's mass cannot change its swing time (ticks at step 6)
4. Use dimensions to predict how a quantity grows (ticks at step 7)

## Misconceptions this lesson fixes

- **You can't check a formula without an experiment** → the units alone rule out two of the three formulas (step 3).
- **You can add any two numbers in a formula** → 10 m/s + 6 s has no meaning, like 5 kg + 3 m (steps 3–4).
- **If the units match, the formula is right** → distance = 2 × speed × time also gives metres, but 120 m is wrong (step 4).
- **Units are labels you can drop until the end** → units cancel like numbers, and that is how the check works (step 4).

## Metrics (HUD)

| key   | label         | meaning                                             |
| ----- | ------------- | --------------------------------------------------- |
| need  | Must be       | the unit the answer must have                       |
| gives | Formula gives | the unit the formula's right-hand side works out to |
| ok    | Match?        | ✓ if the two units are the same kind, ✗ if not      |

Checked numbers (python3): scooter 10 m/s for 6 s: × → 60 m, ÷ → 1.67 m/s², + → 16 (no unit), 2 × speed × time → 120 m. Pendulum (g = 9.8 m/s², 1 m string): length × g = 9.8 m²/s²; length ÷ g = 0.102 s²; g ÷ length = 9.8 /s²; √(length ÷ g) = 0.3194 s → 0.319 s. One swing 2π√(1/9.8) = 2.0071 s (2.01 s); 2.01 ÷ 0.319 = 6.30 (about 6.3); exactly 2.0071 ÷ 0.31944 = 6.2832 = 2π. 4 m → 4.0142 s (4.01 s). Deep-water waves, speed $\sqrt{g\lambda/2\pi}$: 10 m → 3.9493 m/s (3.95 m/s), 40 m → 7.8987 m/s (7.90 m/s), 90 m → 11.85 m/s. Falling stone $t = \sqrt{2h/g}$: 5 m → 1.0102 s (1.01 s), 20 m → 2.0203 s (2.02 s).

## Storyboard

### Step 1 · Three formulas · problem

**Title:** Which formula can be right?

**Scene:** Top: `text` "A scooter rides at 10 m/s for 6 s. How far does it go?". A road (`segment`, thick, y 160, x 80–720). The scooter (`counter`, accent) at the start (x 110) and a faint copy (alpha 0.3) at the end (x 690). A speed arrow (`segment` with arrow) above the scooter labelled "10 m/s"; a double arrow (`segment`, both ends) under the road from x 110 to 690 with `text` "distance = ? m" (tone `unknown`). Lower half: three names ("Asha", "Ben", "Mei") above three `card`s (w 220): "speed × time", "speed ÷ time", "speed + time".

**Body:**

A scooter rides at 10 m/s (10 metres every second) for 6 s. How far does it go?

Three friends each remember a different formula. Asha multiplies, Ben divides and Mei adds. Nobody has a scooter to test it. <b>Can you tell which formula could be right?</b>

**Changes:** `+ scooter on a road` · `+ three formulas`

**Metrics:** need = m · gives = ? · ok = ?

### Step 2 · Units have kinds · explore

**Title:** Every unit is built from a few kinds

**Scene:** The road and cards go. Three base `card`s across the top (y 90, w 200): "L · length", "M · mass", "T · time", each with a `text` under it: "metre (m)", "kilogram (kg)", "second (s)". Below, a `panel` (x 170, w 460) titled with the chosen quantity, three lines: its unit, what it is made of, and its dimensions (line 3 highlighted). The base cards it uses turn tone `result`; the others turn `muted`. A `toggle` picks the quantity:

- **Area:** "Unit: m² (square metres)", "Made of: length × length", "Dimensions: L²". L lit.
- **Volume:** "Unit: m³ (cubic metres)", "Made of: length × length × length", "Dimensions: L³". L lit.
- **Speed:** "Unit: m/s (metres per second)", "Made of: length ÷ time", "Dimensions: L/T". L and T lit.
- **Density:** "Unit: kg/m³ (kilograms per cubic metre)", "Made of: mass ÷ volume", "Dimensions: M/L³". M and L lit.

**Body:**

Length, mass and time are three different <b>kinds</b> of quantity. Physicists call them <b>dimensions</b> and write them L, M and T.

Every other unit is built from them. Switch between the quantities: speed is a length divided by a time, so its dimensions are L/T.

**Callout (concept):** Some books write L/T as $LT^{-1}$ and M/L³ as $ML^{-3}$. It means the same thing.

**Changes:** `− road and cards` · `+ the three base kinds` · `+ four quantities to switch between`

**Metrics:** need = m · gives = ? · ok = ?

**Interaction:** `toggle`: "Area", "Volume", "Speed", "Density" (starts on Speed). The panel and the lit base cards update to the values above.

### Step 3 · Check the units · predict

**Title:** Which formula gives metres?

**Scene:** As step 1: road, scooter and the three cards come back; the base cards and panel go. Top right `text` "A distance must come out in metres". After the reveal the cards flip to their unit working: "m/s × s = m ✓" (tone `result`), "m/s ÷ s = m/s² ✗" (tone `error`), "m/s + s = ? ✗" (tone `error`), and "distance = ? m" becomes "distance = 60 m" (tone `result`).

**Body:**

A distance must come out in metres. Put the units into each formula and see what comes out. Which formula could be right?

After the reveal:

Only <b>speed × time</b> gives metres: 10 m/s × 6 s = 60 m. The seconds cancel, like the same number on the top and bottom of a fraction.

Speed ÷ time gives 1.67 m/s², which is not a distance at all. Speed + time can't even be worked out.

**Changes:** `− base kinds and panel` · `+ road and the three formulas` · `~ (after you answer) the cards turn over to show the units`

**Metrics:** need = m · gives = ? · ok = ? (after the answer: gives = m · ok = ✓)

**Interaction:** `predict`: "Which formula could give the distance?" Choices: (a) "speed × time" ✔ (b) "speed ÷ time" (c) "speed + time" (d) "you can't tell without riding the scooter". Hint for (b): "Work out the units: m/s ÷ s gives m/s², not metres." Hint for (c): "You can't add metres per second to seconds, any more than you can add 5 kg to 3 m." Hint for (d): "You can! Put the units into each formula: only one of them gives metres."

### Step 4 · Two rules · derive

**Title:** Units cancel like numbers

**Scene:** The road goes; the cards stay, flipped. At the top a big `text` "distance = speed × time", and under each side its dimensions: "L" under "distance", "(L/T) × T = L" under "speed × time", and "same kind ✓" (tone `result`). Below the cards, two `panel`s side by side. Left, "Unit working": "$\frac{\text{m}}{\text{s}} \times \text{s} = \text{m}$" and "10 m/s × 6 s = 60 m". Right, "Two rules": "1. Both sides: same dimensions" and "2. Add only like with like".

**Body:**

Units multiply, divide and cancel exactly like numbers. In m/s × s, the seconds cancel and metres are left. So speed × time is a length, just like a distance.

That gives two rules. <b>Both sides of a formula must have the same dimensions.</b> And you can only add or subtract things of the same kind.

**Callout (warn):** Passing the check doesn't prove a formula right. Distance = 2 × speed × time also gives metres, but 120 m is wrong. Plain numbers like 2, ½ and π have no units, so the check can't see them. A failed check, though, always means the formula is wrong.

**Changes:** `− road` · `+ dimensions under each side` · `+ unit working` · `+ two rules`

**Metrics:** need = m · gives = m · ok = ✓

### Step 5 · Build a swing time · explore

**Title:** What can a swing time be made of?

**Scene:** Everything goes. On the left, a pendulum (ceiling `segment`, string `segment`, bob `counter`, faint ghost and dashed `arc` path, as in the first lesson) with three labels: "string: 1 m", "bob: 0.05 kg" (tone `muted`), and "gravity g: 9.8 m/s²". On the right a `panel` (x 380, w 390) titled with the chosen recipe, three lines: the unit working, the verdict, and the value for the 1 m string. A `toggle` picks the recipe:

- **length × g:** "$\text{m} \times \frac{\text{m}}{\text{s}^2} = \frac{\text{m}^2}{\text{s}^2}$", "Not seconds ✗", "1 m × 9.8 m/s² = 9.8 m²/s²".
- **length ÷ g:** "$\text{m} \div \frac{\text{m}}{\text{s}^2} = \text{s}^2$", "Seconds squared: close, but ✗", "1 m ÷ 9.8 m/s² = 0.102 s²".
- **g ÷ length:** "$\frac{\text{m}}{\text{s}^2} \div \text{m} = \frac{1}{\text{s}^2}$", "Not seconds ✗", "9.8 m/s² ÷ 1 m = 9.8 /s²".
- **√(length ÷ g):** "$\sqrt{\text{s}^2} = \text{s}$", "Seconds ✓" (highlighted), "√(1 m ÷ 9.8 m/s²) = 0.319 s".

Under the panel, `text` "Nothing else has kg to cancel the mass." (tone `muted`).

**Body:**

Back to the pendulum. For small swings, one swing can only depend on three things: the string's length (m), the bob's mass (kg) and gravity, g = 9.8 m/s² (how strongly the Earth pulls).

The answer must be in <b>seconds</b>. Try each recipe and see which one gives seconds.

**Callout (concept):** Gravity's unit, m/s², means a falling thing speeds up by 9.8 m/s every second. You will meet it again in the Motion module.

**Changes:** `− formulas, cards and rules` · `+ pendulum with its three ingredients` · `+ four recipes to try`

**Metrics:** need = s · gives = s² · ok = ✗ (live: m²/s² ✗, s² ✗, 1/s² ✗, s ✓)

**Interaction:** `toggle`: "length × g", "length ÷ g", "g ÷ length", "√(length ÷ g)" (starts on "length ÷ g"). The panel and the metrics update to the values above.

### Step 6 · The pendulum explained · derive

**Title:** Why the mass doesn't matter

**Scene:** The pendulum stays on the left (labels unchanged, "bob: 0.05 kg" now in tone `muted`, struck through by a red `segment`). The recipe panel is replaced by a `panel` (x 380, w 390) titled "What the units tell you": "One swing = (a number) × √(length ÷ g)", "No kg anywhere: the mass can't matter", "Length × 4 → √4 = 2 → time × 2", "Number: 2.01 s ÷ 0.319 s ≈ 6.3". Below it a small `table`: "String | One swing", "1 m | 2.01 s", "4 m | 4.01 s".

**Body:**

Only √(length ÷ g) gives seconds, so one swing must be <b>some number × √(length ÷ g)</b>. The bob's kilograms can't cancel with anything, so the mass can't appear at all.

It also explains the first lesson's pattern. Four times the length gives √4 = 2 times the time: 1 m takes 2.01 s and 4 m takes 4.01 s.

Units can't find the number in front. Measuring can: 2.01 s ÷ 0.319 s is about 6.3. Careful measurements give 6.28, which is 2π.

**Callout (insight):** The first lesson needed a fair test to find that the bob's mass doesn't matter. Units tell you the same thing with no experiment at all.

**Changes:** `− recipe panel` · `~ bob's mass crossed out` · `+ what the units tell you` · `+ table: 1 m and 4 m`

**Metrics:** need = s · gives = s · ok = ✓

### Step 7 · Ocean waves · predict

**Title:** How fast do longer waves travel?

**Scene:** The pendulum and table go. On the left two waves (`plot` sine curves) drawn to the same scale, 380 units wide: the top one, wavelength 10 m, shows 4 crests; the bottom one, wavelength 40 m, shows 1 crest. Each has a `segment` with arrows under one wavelength ("10 m", "40 m"), and a speed `text` to its right: "3.95 m/s" (top) and "? m/s" (bottom, tone `unknown`). On the right a `panel` (x 445, w 330) titled "Units": "Speed needs m/s", "$\frac{\text{m}}{\text{s}^2} \times \text{m} = \frac{\text{m}^2}{\text{s}^2}$", "$\sqrt{\frac{\text{m}^2}{\text{s}^2}} = \frac{\text{m}}{\text{s}}$ ✓", "speed = (number) × √(g × wavelength)". After the answer: "? m/s" → "7.90 m/s" (tone `result`).

**Body:**

In deep water, a wave's speed depends only on gravity and its <b>wavelength</b>, the distance from one crest to the next. Only √(g × wavelength) gives m/s.

Waves 10 m long travel at 3.95 m/s. How fast do waves 40 m long travel?

After the reveal:

The wavelength is 4 times longer, so the speed is √4 = <b>2 times</b> faster: 2 × 3.95 m/s = 7.90 m/s. Nobody had to measure it.

**Callout (insight):** This is why the long waves from a faraway storm reach the beach first: longer waves travel faster.

**Changes:** `− pendulum and table` · `+ two waves, 10 m and 40 m` · `+ unit working` · `~ (after you answer) "?" → "7.90 m/s"`

**Metrics:** need = m/s · gives = m/s · ok = ✓

**Interaction:** `input`: "Waves 40 m long travel at about … m/s." Answer 7.90, tolerance 0.1. Hint for 15.8: "That is 4 times faster. The speed goes with the square root of the wavelength." Hint for 3.95: "That is the speed of the 10 m waves. Longer waves are faster." Any other answer: "4 times the wavelength gives √4 = 2 times the speed: 2 × 3.95 m/s."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The waves go. The three base `card`s ("L · length", "M · mass", "T · time") in a column on the left (x 130), beside a `panel` of rules (x 290, w 480).

**Body:**

- <b>Dimensions</b> are the kinds of quantity: length L, mass M and time T. Every unit is built from them.
- Units multiply, divide and cancel like numbers: m/s × s = m.
- Both sides of a formula must have the <b>same dimensions</b>, and you can only add like with like.
- A failed check means the formula is wrong. A passed check means it could be right: plain numbers like 2π are invisible to it.
- Units alone show a pendulum's swing time is a number × √(length ÷ g), so the bob's mass can't matter.

**Callout (next):** Next: turn a table of readings into a graph, and draw the line that best fits them.

**Changes:** `− waves` · `+ recap card`

**Metrics:** need = s · gives = s · ok = ✓

## Recap

- Dimensions: length L, mass M, time T; every unit is built from them.
- Units cancel like numbers.
- Both sides of a formula need the same dimensions; add only like with like.
- Fail → definitely wrong; pass → could be right (numbers like 2π are invisible).
- Swing time = a number × √(length ÷ g): mass can't matter, and 4 × length → 2 × time.

## Practice

1. Density is measured in kg/m³. What are its dimensions? — **Answer:** M/L³ (also written $ML^{-3}$) — _Why:_ kilograms are a mass (M) and m³ is length × length × length (L³).
2. Can you work out 5 kg + 3 m? — **Answer:** No — _Why:_ a mass and a length are different kinds of quantity; you can only add like with like.
3. Check the formula time = distance ÷ speed. — **Answer:** It passes: it gives seconds — _Why:_ m ÷ (m/s) = m × s/m = s. For example, 60 m at 10 m/s takes 6 s.
4. Rohan writes the area of a circle as $A = 2\pi r$. Use dimensions to show this is wrong. — **Answer:** $2\pi r$ is a length (L), but an area must be L² — _Why:_ 2π has no unit and r is in metres, so $2\pi r$ is in m, not m². (The right formula is $\pi r^2$.)
5. The time a stone takes to fall depends only on the height and on g. From 5 m it takes 1.01 s. How long does it take from 20 m? — **Answer:** about 2.02 s — _Why:_ only √(height ÷ g) gives seconds; 20 m is 4 times 5 m, so the time is √4 = 2 times longer: 2 × 1.01 s = 2.02 s.

## Visuals needed

- `card`: three formula cards that flip (`flip` 0 → 1) to their unit working; three base-kind cards (L, M, T) that light up (tone `result`) or fade (tone `muted`).
- `panel`: dimensions of the chosen quantity; unit working; two rules; recipe working for the swing time; what the units tell you; recap rules.
- `pendulum` (as in `what-is-physics`, until kit `physics-2d` exists): `segment` ceiling and string, `counter` pin and bob, faint ghost, dashed `arc` path.
- `body` (kit `physics-2d`): the scooter. Until it exists: a `counter` and a faint copy.
- `wave` (kit `physics-2d`): two waves to the same scale. Until it exists: `plot` sine curves on a frame with no axes.
- `table`: string lengths and swing times.

## Next up

`graphs-of-data`: a formula is one way to describe a rule; next you find a rule from real readings by plotting them and drawing a best-fit line.
