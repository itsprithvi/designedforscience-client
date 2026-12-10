---
id: radiation-uses-and-safety
module: 16-nuclear-and-particles
title: Using radiation safely
summary: Doctors inject a radioactive substance to photograph your bones, and you go home the same day. Choosing the right radiation and the right half-life makes it safe.
level: advanced
minutes: 10
requires: [half-life]
curricula: [CBSE 12, ISC 12, TN 12, A Level 9702]
---

# Using radiation safely

## Why this matters

For a bone scan, a hospital injects a patient with a radioactive substance, waits a few hours, and photographs the skeleton with a gamma camera. The patient goes home the same day. Radiation also sterilises syringes, keeps smoke alarms watching, checks the thickness of paper and protects mangoes on their way abroad. Using it well means choosing the right kind, the right half-life and the right distance.

## Goals

1. Choose the kind of radiation for a job from how far it gets through matter (ticks at step 2)
2. Choose a half-life for a job: long enough to work, short enough to fade (ticks at step 4)
3. Match everyday uses to the radiation and half-life they need (ticks at step 5)
4. Compare doses in millisieverts, from an X-ray to radiation sickness (ticks at step 6)
5. Use the inverse-square law and the rules of time, distance and shielding (ticks at step 7)
6. Tell irradiation from contamination (ticks at step 8)

## Misconceptions this lesson fixes

- **Any radiation will do, as long as it is radioactive** → only gamma gets out of the body to the camera; alpha would stay inside and do the most harm (step 2).
- **A longer half-life is better, because the tracer lasts longer** → a long-lived tracer would keep irradiating the patient for years; a few hours is right (step 3).
- **All radiation doses are dangerous** → we all get about 2.4 mSv a year from nature; a chest X-ray adds only 0.02 mSv (step 6).
- **Twice as far means half the radiation** → twice as far gives a quarter, because the rays spread over four times the area (step 7).
- **Anything that has been near radiation becomes radioactive** → gamma rays pass through the food and are gone; only radioactive atoms left on or in something make it radioactive (step 8).

## Metrics (HUD)

| key  | label         | meaning                                         |
| ---- | ------------- | ----------------------------------------------- |
| type | Radiation     | the kind of radiation the source gives out      |
| half | Half-life     | half-life of the isotope being used             |
| left | Activity left | the share of the starting activity still there  |
| dose | Dose          | dose, or dose rate, in the case being looked at |

Constants and checks (python3): technetium-99m half-life 6.0 hours, gives out gamma rays (140 keV); made in the hospital from molybdenum-99 (half-life 66 hours). Polonium-210: alpha, 138 days. Cobalt-60: gamma, 5.27 years ("5.3 years", as in `half-life`). Americium-241: alpha, 432 years. Strontium-90: beta, 28.8 years ("29 years"). Sodium-24: gamma, 15 hours. Ranges in body tissue: alpha under 0.1 mm (about 0.04 mm), beta a few millimetres, gamma mostly gets out of a 20 cm body. Activity left $100 \times (\tfrac12)^{t/6}$: 0 h 100%, 6 h 50%, 12 h 25%, 18 h 12.5%, 24 h 6.3% (6.25), 30 h 3.1%, 36 h 1.6%, 42 h 0.78%, 48 h 0.39%. Cobalt-60 after 48 h: $(\tfrac12)^{48 / (5.27 \times 8766)} = 99.93\%$, "still 99.9%". Doses: chest X-ray 0.02 mSv; bone scan about 4 mSv ($740\ \text{MBq} \times 0.0057\ \text{mSv/MBq} = 4.2$); natural background, world average, 2.4 mSv a year; radiation worker limit 20 mSv a year (ICRP; AERB in India); radiation sickness from about 1000 mSv (1 Sv) at once. $20 / 0.02 = 1000$ X-rays. Log scale from 0.01 to 1000 mSv over x 236–741: 101 per decade; positions 0.02 → 266, 2.4 → 476, 4 → 497, 20 → 568, 1000 → 741. Inverse square, dose rate at $d$ m as a share of 1 m: 1 → 100%, 2 → 25%, 3 → 11%, 4 → 6.3%. Practice: 18 h = 3 half-lives → $\tfrac18$; $80 / 4^2 = 5$ μSv/h; $0.4 / 0.1 = 4 = 2^2$ → twice as far, 4 m.

## Storyboard

### Step 1 · A bone scan · problem

**Title:** Which radioactive substance would you inject?

**Scene:** Left: a patient lying on a bed, drawn from pieces: head (`circle`, (95, 250), r 24, filled, tone `muted`), body (`rect`, x 120–420, y 230–270, tone `muted`), bed (`rect`, x 70–440, y 272–282, tone `ink`). Above the patient: a gamma camera (`rect`, x 170–390, y 130–170, tone `ink`, fill 0.7), labelled "gamma camera" above it. Right: a `table` (x 450, y 110, columns 145, 90, 90): header "Isotope | Gives out | Half-life"; rows "polonium-210 | ? | ?", "technetium-99m | ? | ?", "cobalt-60 | ? | ?". Under it: "Which one for the scan?" (tone `unknown`).

**Body:**

For a <b>bone scan</b>, a hospital injects a radioactive substance into a patient. It collects in the bones, and a <b>gamma camera</b> outside the body photographs where the radiation comes from.

Three candidates are in the table. The hospital always picks technetium-99m. The patient goes home the same day. <b>Why that one?</b>

**Callout (concept):** A substance followed through the body by its radiation is called a <b>tracer</b>.

**Changes:** `+ a patient under a gamma camera` · `+ three possible tracers`

**Metrics:** type = ? · half = ? · left = ? · dose = ?

### Step 2 · Out of the body · explore

**Title:** Which radiation gets out to the camera?

**Scene:** The table goes. Centre: a slice of the body (`rect`, x 200–420, y 120–330, tone `error`, fill 0.12), labelled "body, about 20 cm" under it. A source (`counter`, r 8, tone `accent`) inside at (290, 225), labelled "tracer". Right: the gamma camera stood on end (`rect`, x 610–650, y 130–320, tone `ink`, fill 0.7), labelled "camera". The toggle picks the radiation: alpha → a short red `segment` from the source ending in a stop mark, "stopped in under 0.1 mm"; beta → a longer blue `segment` ending inside the body, "stopped in a few mm"; gamma → a wavy line (tone `accent`) all the way to the camera, "gets out". The ray's label sits above the body slice. A caption under the picture says what the camera sees: "camera sees nothing" / "camera sees nothing" / "camera sees the bones".

**Body:**

The radiation has to get <b>out of the body</b> to reach the camera. Use the toggle to try each kind. Alpha stops within a fraction of a millimetre of tissue, and beta within a few millimetres. Only <b>gamma</b> gets out.

So a tracer must give out gamma rays. Alpha would be the worst choice of all: it stays inside and dumps all its ionising energy in a tiny spot.

**Callout (tip):** Doctors use this the other way round too. To kill a cancer from inside, they place an alpha or beta emitter right next to it, so all the damage stays in a few millimetres.

**Changes:** `− the patient and table` · `+ a slice of the body with a tracer inside` · `+ toggle: alpha, beta, gamma`

**Metrics:** type = alpha (live: beta, gamma) · half = ? · left = ? · dose = ?

**Interaction:** `toggle`: alpha / beta / gamma (starts at alpha). The ray, its label, the caption and the type metric update.

### Step 3 · How long? · predict

**Title:** How long should the tracer last?

**Scene:** The body slice goes. A timeline (`segment`, x 80–720, y 170) for the first day, with ticks and labels above: "0 h inject", "3 h reaches bones", "4 h scan done", "24 h next day". Below: three cards (`rect`s, 190 × 60, at x 80, 305 and 530, y 270) reading "half-life 6 seconds", "half-life 6 hours", "half-life 6 years". After the reveal, the 6-hour card turns green (tone `result`) and "technetium-99m" appears under it.

**Body:**

The tracer is injected, takes about 3 hours to settle in the bones, and the scan takes about an hour. Picture three gamma emitters with very different half-lives. Which half-life is best?

After the reveal:

<b>About 6 hours</b>, as technetium-99m has. Long enough to inject it, wait and scan; short enough that most of it is gone by the next day.

**Callout (insight):** Technetium-99m doesn't last long enough to ship. Hospitals make it on the spot from molybdenum-99, which has a half-life of 66 hours and decays into it.

**Changes:** `− the body slice` · `+ a timeline of the first day` · `+ three half-lives to choose from` · `~ (after you answer) 6 hours is chosen`

**Metrics:** type = gamma · half = ? (after the answer: 6 hours) · left = ? · dose = ?

**Interaction:** `predict`: "Which half-life is best for the tracer?" Choices: (a) "6 seconds" (b) "6 hours" ✔ (c) "6 years". Hint for (a): "Six seconds after the injection, half is gone; a minute later, almost all of it. Nothing would be left by the time it reached the bones." Hint for (c): "The patient would carry it for years, still giving out gamma rays long after the scan. And for the same number of atoms, a long half-life gives few decays each second: a faint picture."

### Step 4 · Fading away · explore

**Title:** How fast does the tracer fade?

**Scene:** Timeline and cards go. `axes` (x 80–500, y 70–350): hours after the injection 0–48 across (step 6), activity left 0–100% up (step 25). The decay curve (`plot`, tone `accent`) and a `point` (tone `result`) on it at the chosen time, labelled with the percentage. Right: a `panel` "Technetium-99m" (x 540–775): "after: 12 h", "half-lives: 2", "left: 25%", "cobalt-60 would still have 99.9%".

**Body:**

Drag the slider through the two days after the scan. Every 6 hours the activity halves: 50% at 6 hours, 25% at 12, about 6% at 24 hours and <b>less than half a percent</b> after two days.

Cobalt-60, with its 5.3-year half-life, would hardly have changed. That is why a short half-life protects the patient.

**Callout (concept):** The body also flushes much of the tracer out in urine. Patients are asked to drink plenty of water, which makes it fade even faster.

**Changes:** `− the timeline` · `+ the activity curve` · `+ slider: hours after the injection`

**Metrics:** type = gamma · half = 6 hours · left = 25% · dose = ? (live: 0 h 100%, 6 h 50%, 12 h 25%, 18 h 12.5%, 24 h 6.3%, 30 h 3.1%, 36 h 1.6%, 42 h 0.78%, 48 h 0.39%)

**Interaction:** `slider`: hours after the injection, 0–48 in steps of 6 (starts at 12). The point, its label, the panel and the "left" metric update.

### Step 5 · Other jobs · technique

**Title:** The right isotope for each job

**Scene:** The graph goes. Left (x 40–450): a small picture of the chosen job. Smoke alarm: a chamber (`rect`) with two plates (`rect`s) and a source (`counter`, tone `accent`) whose short red arrows ionise the air between them (small `counter`s). Thickness gauge: a paper sheet (`rect`, tone `teal`) running between a source below and a detector (`rect`, tone `ink`) above, with blue arrows through the paper. Sterilising: a sealed box of syringes (`rect`) with gamma rays (`segment`s, tone `accent`) from a source on the left passing right through it. Pipe leak: the ground (`segment`), a buried pipe (`rect`), a leak with tracer (`counter`, tone `accent`) and a detector above ground with a dashed ray up to it. Right: a `panel` "The job" (x 470–775) with the job, isotope, radiation, half-life and two reasons.

**Body:**

Every use follows the same two questions as the bone scan. <b>Which radiation</b> reaches where it is needed, and no further? <b>Which half-life</b> lasts as long as the job, and no longer?

Use the toggle to see four jobs. A smoke alarm wants alpha, which ionises air strongly but can't get out of the case. Leak finding wants gamma that fades in days.

**Callout (tip):** India sterilises spices and exports mangoes treated with cobalt-60 gamma rays, which kill insects and germs inside the sealed fruit.

**Changes:** `− the curve` · `+ a picture of the job` · `+ toggle: four jobs` · `+ panel: isotope, radiation and half-life`

**Metrics:** type = alpha · half = 432 years · left = — · dose = ? (live: thickness gauge → beta, 29 years; sterilising → gamma, 5.3 years; pipe leak → gamma, 15 hours)

**Interaction:** `toggle`: smoke alarm / thickness gauge / sterilising / pipe leak (starts at smoke alarm). The picture, the panel and the metrics update. Panel lines: smoke alarm: "americium-241", "gives out: alpha", "half-life: 432 years", "alpha ionises the air", "lasts longer than the alarm"; thickness gauge: "strontium-90", "beta", "29 years", "beta partly gets through paper", "steady reading for years"; sterilising: "cobalt-60", "gamma", "5.3 years", "gamma gets through the pack", "a strong source for years"; pipe leak: "sodium-24", "gamma", "15 hours", "gamma gets up through soil", "gone in a few days".

### Step 6 · How much is safe? · insight

**Title:** Measuring dose in millisieverts

**Scene:** The job picture goes. A log scale (`segment`, x 236–741, y 345) with ticks at 0.01, 0.1, 1, 10, 100 and 1000 mSv, equal steps for each factor of 10, and "dose in mSv (each step is 10 times)" under it. Five rows above it (y 90, 140, 190, 240, 290), each with a label at the left, a bar (`segment`, width 8) from x 236 to its value and the value at its end: "chest X-ray" 0.02 mSv; "1 year of nature" 2.4 mSv; "bone scan" 4 mSv (tone `accent`); "worker limit, 1 year" 20 mSv; "sickness, all at once" 1000 mSv (tone `error`).

**Body:**

The harm radiation can do is measured as a <b>dose</b>, in <b>sieverts</b> (Sv). Everyday doses are small, so we use millisieverts: 1 mSv = 0.001 Sv. Each step on this scale is ten times the one before.

Rocks, soil, the air and space give everyone about <b>2.4 mSv a year</b>. A bone scan adds about 4 mSv, a chest X-ray only 0.02 mSv. Radiation sickness needs about 1000 mSv in one go.

**Callout (insight):** On the monazite sand beaches of Kerala, natural radiation is several times the world average. Studies of the people living there have found no extra cancers.

**Changes:** `− the job picture` · `+ a scale of doses, each step 10 times` · `+ five doses compared`

**Metrics:** type = gamma · half = 6 hours · left = — · dose = 4 mSv (bone scan)

### Step 7 · Step back · derive

**Title:** Twice as far, a quarter of the dose

**Scene:** The dose scale goes. Left: a gamma source (`counter`, r 8, tone `accent`) at (60, 225) with two dashed rays (`segment`s) spreading to the right, 30 units apart at 1 m (120 units from the source) and growing in proportion. A short thick `segment` (tone `result`) across the beam at 1 m, labelled "1 m", and another (tone `accent`) at the chosen distance, labelled with it. Right: a `grid` of $d \times d$ squares (cell 30, x 600) with one square shaded, and "the same rays cover $d \times d$ squares" beside it. Under the picture: "dose rate $\propto \dfrac{1}{r^2}$" and "at 2 m: 25% of the dose rate at 1 m".

**Body:**

Gamma rays fly out in all directions from a small source. The rays that cross 1 square at 1 m spread out, so at 2 m they cover <b>2 × 2 = 4</b> squares, and at 3 m, 3 × 3 = 9 squares.

Each square then gets a quarter, or a ninth, of the rays. So the dose rate falls as <b>1 over the distance squared</b>: twice as far, a quarter; three times as far, a ninth. Drag the slider to see.

**Callout (tip):** Three ways to cut a dose: spend <b>less time</b> near the source, stay <b>further away</b>, and put <b>shielding</b> such as lead, concrete or water in between. Workers handle sources with long tongs, never with their fingers.

**Changes:** `− the dose scale` · `+ a gamma source and its spreading rays` · `+ slider: distance`

**Metrics:** type = gamma · half = — · left = — · dose = 25% (at 2 m) (live: 1 m 100%, 2 m 25%, 3 m 11%, 4 m 6.3%)

**Interaction:** `slider`: distance from the source, 1–4 m in steps of 1 (starts at 2). The second patch, the grid of squares, the caption and the dose metric update.

### Step 8 · Radioactive mangoes? · predict

**Title:** Do the mangoes become radioactive?

**Scene:** The source and grid go. Left: a cobalt-60 source (`counter`, r 12, tone `accent`) at (70, 210), labelled "cobalt-60". Gamma rays (`segment`s, tone `accent`) cross a crate (`rect`, x 170–410, y 140–280, tone `muted`) holding 8 mangoes (`counter`s, r 18, tone `given`) and leave on the other side. Right: a `panel` (x 440–775): "irradiated: rays pass through", "contaminated: ?". After the reveal: "not radioactive" (tone `result`) under the crate, and the panel reads "irradiated: rays pass through,", "then they are gone", "contaminated: radioactive", "atoms stay on or in it".

**Body:**

A crate of mangoes passes a strong cobalt-60 source. Its gamma rays kill insects and germs right through the fruit. Afterwards, are the mangoes radioactive?

After the reveal:

<b>No.</b> The gamma rays pass through and are gone, like the light from a torch. Nothing radioactive was added to the fruit, so it gives out no radiation afterwards.

**Callout (warn):** Being <b>irradiated</b> doesn't make something radioactive; an X-ray doesn't make you glow. The danger is <b>contamination</b>: radioactive atoms getting onto your skin, or inside you when you breathe or swallow them.

**Changes:** `− the spreading rays` · `+ mangoes passing a gamma source` · `~ (after you answer) not radioactive`

**Metrics:** type = gamma · half = 5.3 years · left = — · dose = ?

**Interaction:** `predict`: "After the gamma rays, the mangoes are…" Choices: (a) "radioactive, and give out radiation" (b) "a little radioactive, for a few days" (c) "not radioactive at all" ✔. Hint for (a): "Gamma rays are a kind of light. Once they have passed through, nothing of them is left in the fruit." Hint for (b): "Radioactivity comes from unstable nuclei. The rays didn't add any to the mangoes; they only passed through."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Left: the tracer in the body slice from step 2, smaller (x 60–220), with its gamma ray to the camera (x 300). Right: a `panel` "Rules" (x 345–775): "Pick the radiation that reaches the target", "Pick a half-life as long as the job", "Dose in mSv: nature gives 2.4 a year", "Twice as far: a quarter of the dose", "Irradiated is not radioactive".

**Body:**

- Choose the <b>radiation</b> by how far it must go: gamma to get out of the body, alpha to stay in a smoke alarm, beta to pass partly through paper.
- Choose the <b>half-life</b> to match the job: technetium-99m lasts 6 hours, long enough for a scan and gone in a day or two.
- Dose is measured in <b>sieverts</b>. Nature gives about 2.4 mSv a year; a chest X-ray is 0.02 mSv.
- Cut your dose with <b>time, distance and shielding</b>. The dose rate falls as $1/r^2$.
- Irradiation leaves nothing radioactive behind; <b>contamination</b> does.

**Callout (next):** Next: inside the proton and neutron. Quarks, leptons and the Standard Model.

**Changes:** `− the mangoes` · `+ the tracer, small` · `+ recap card`

**Metrics:** type = gamma · half = 6 hours · left = 0.39% after 48 h · dose = 4 mSv

## Recap

- A tracer must give out gamma rays, so they can get out of the body to a camera.
- Its half-life must be long enough for the job and short enough to fade: technetium-99m, 6 hours.
- Each use picks its radiation and half-life: alpha for smoke alarms, beta for thickness gauges, gamma for sterilising and leak finding.
- Doses are in sieverts; natural background is about 2.4 mSv a year.
- Dose rate falls as $1/r^2$; time, distance and shielding cut the dose.
- Irradiated things are not radioactive; contamination is the danger.

## Practice

1. A tracer has a half-life of 6 hours. What share of its activity is left after 18 hours? — **Answer:** $\tfrac18$ (12.5%) — _Why:_ 18 hours is 3 half-lives: $1 \to \tfrac12 \to \tfrac14 \to \tfrac18$.
2. Why does a smoke alarm use an alpha source, not gamma? — **Answer:** alpha ionises the air strongly and is stopped by the case — _Why:_ the alarm needs lots of ions in a small gap; alpha makes them, and can't get out to the room, while gamma would ionise little and pass out of the alarm.
3. A gamma source gives a dose rate of 80 μSv per hour at 1 m. What is it at 4 m? — **Answer:** 5 μSv per hour — _Why:_ 4 times as far gives $\tfrac{1}{4^2} = \tfrac{1}{16}$: $80 \div 16 = 5$.
4. A radiation worker may receive 20 mSv a year. How many chest X-rays (0.02 mSv each) is that? — **Answer:** 1000 — _Why:_ $20 \div 0.02 = 1000$.
5. At 2 m from a source the dose rate is 0.4 mSv per hour. A worker must keep below 0.1 mSv per hour. How far away should they stand? — **Answer:** at least 4 m — _Why:_ the dose rate must fall to a quarter, $0.4 \div 0.1 = 4 = 2^2$, so the distance must double: $2 \times 2 = 4$ m.

## Visuals needed

- `patient` and `gamma camera`: `circle` head, `rect` body and bed, `rect` camera.
- `body slice`: a pale red `rect` with a tracer `counter`; alpha and beta rays as `segment`s with stop marks, gamma as a wavy `plot` line.
- `timeline`: a `segment` with ticks and labels; half-life cards as `rect`s with `text`.
- `axes` + `plot` + `point`: activity left against hours.
- Four job pictures built from `rect`, `segment` and `counter`: smoke alarm, thickness gauge, sterilising box, buried pipe.
- `log scale` of doses: a `segment` axis with ticks every factor of 10 and bars as thick `segment`s. (The kit's `logScale` strip shows powers of a base, not labelled bars, so this one is built from pieces.)
- `inverse square`: a source, two dashed rays, patches as thick `segment`s and a `grid` of $d \times d$ squares.
- `mangoes`: a crate `rect` with `counter`s and gamma `segment`s through it.

## Next up

`the-standard-model`: you have used the nucleus; next you look inside its protons and neutrons, at quarks, leptons and the forces between them.
