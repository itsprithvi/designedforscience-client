---
id: nuclear-half-life
module: 18-modern-chemistry
title: Half-life and carbon dating
summary: Charcoal from a Harappan hearth still gives a few carbon-14 clicks a minute. Count them, and you can tell how many thousand years ago the fire burned.
level: advanced
minutes: 10
requires: [radioactivity, half-life-kinetics]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Half-life and carbon dating

## Why this matters

Nobody wrote down when a fire burned in a Harappan town, yet its charcoal can tell you. Carbon-14 decays at a rate no heat or chemical can change, so the amount left is a clock. This lesson shows why radioactive decay is a first-order process with a fixed half-life, how carbon dating works, and how to turn a count rate into an age with logarithms.

## Goals

1. See that each nucleus decays at random, yet a large sample halves in a fixed time (ticks at step 2)
2. Explain why decay is first order: rate $= \lambda N$ and $t_{1/2} = 0.693/\lambda$ (ticks at step 4)
3. Explain how carbon-14 dating works and what it can date (ticks at step 5)
4. Find an age from a count rate using logarithms (ticks at step 7)

## Misconceptions this lesson fixes

- **A nucleus that has lasted a long time is "due" to decay, or is a "strong" one that won't** → every carbon-14 nucleus has the same chance each year, however old it is (step 3).
- **After two half-lives everything has decayed** → after two half-lives a quarter is left; 100 nuclei become 50, then 25 (step 2).
- **Carbon dating can date anything, even rocks** → it dates the death of something that was once alive, up to about 50,000 years (steps 5 and 8).
- **The count falls in a straight line, so the age is in proportion to the count lost** → the count falls along a curve; you need logarithms (step 7).

## Metrics (HUD)

| key  | label            | meaning                                                 |
| ---- | ---------------- | ------------------------------------------------------- |
| t    | Time             | time since the start (or since the living thing died)   |
| left | Carbon-14 left   | share of the carbon-14 not yet decayed                  |
| half | Half-life        | $t_{1/2}$: time for half of the nuclei to decay         |
| lam  | Decay constant λ | $\lambda$: chance per unit time that one nucleus decays |

Checks (python3), $\ln 2 = 0.693$, as in `half-life-kinetics` and the physics lesson `half-life`. Carbon-14: $t_{1/2} = 5730$ years, $\lambda = 0.693 / 5730 = 1.21 \times 10^{-4}$ per year; per minute $0.693 / (5730 \times 365.25 \times 24 \times 60) = 2.30 \times 10^{-10}$. 1 g of carbon: $6.02 \times 10^{23} / 12.0 = 5.02 \times 10^{22}$ atoms; carbon-14 share $1.2 \times 10^{-12}$, so $N = 6.0 \times 10^{10}$; $A = \lambda N = 13.8$, "about 14 per minute". Charcoal $8.1 / 14 = 0.579$ (58% left); $\ln(14/8.1) = 0.547$; $t = 5730 \times 0.547 / 0.693 = 4523$, "about 4,520 years". Straight-line guess $(14 - 8.1)/7 \times 5730 = 4830$. Grid: 100 nuclei with decay times drawn at random with $t_{1/2} = 5730$ years (seeded, listed in the code); left at 1, 2, 3, 4 half-lives: 50, 25, 12, 7 (expected 50, 25, 12.5, 6.25). Log ages: 10% 19,035; 20% 13,305; 30% 9953; 40% 7575; 50% 5730; 60% 4223; 70% 2949; 80% 1845; 90% 871 years. 50,000 years: $2^{-50000/5730} = 0.0024$ (0.24%); $14 \times 0.0024 = 0.03$ per minute per gram. Atmosphere: $\ce{^{14}_{7}N + ^{1}_{0}n -> ^{14}_{6}C + ^{1}_{1}p}$: tops $14 + 1 = 14 + 1$, bottoms $7 + 0 = 6 + 1$. Half-lives: potassium-40 1.25 billion years, uranium-238 4.5 billion years, technetium-99m 6.0 hours (48 h = 8 half-lives, $1/256 = 0.4\%$ left). Practice: $3 \times 5730 = 17\,190$; 7.0 of 14 → 5730 years; $800 / 2^4 = 50$ MBq; $0.693 / 6.0 = 0.116$ per hour; $5730 \times \ln 5 / 0.693 = 13\,305$.

## Storyboard

### Step 1 · Harappan charcoal · problem

**Title:** How old is the charcoal from this hearth?

**Scene:** Left, top: a fresh log (`rect`, x 70–250, y 90–135, tone `teal`) labelled "fresh wood" and "14 decays per minute per gram" under it. Left, bottom: a lump of charcoal (`polygon`, about x 80–240, y 225–295, tone `ink`) labelled "charcoal from the hearth" and "8.1 decays per minute per gram". Right: a `panel` (x 400, y 110, w 370) "What we know": "fresh wood: 14 per minute per g", "charcoal: 8.1 per minute per g", "carbon-14 half-life: 5730 years", "age: ? years" (highlighted).

**Body:**

Archaeologists digging at a Harappan town find charcoal from an old hearth. In a lab, each gram of its carbon gives <b>8.1 carbon-14 decays per minute</b>. Each gram of carbon in fresh wood gives about 14.

Carbon-14 is the beta emitter from the last lesson. Nobody wrote down when this fire burned. <b>How many years ago did that wood stop growing?</b>

**Callout (concept):** A decay counter clicks once for every nucleus that decays. Fewer clicks from each gram means fewer carbon-14 nuclei are left in it.

**Changes:** `+ fresh wood and ancient charcoal` · `+ what we know`

**Metrics:** t = ? · left = ? · half = 5730 years · lam = ?

### Step 2 · Random, yet regular · explore

**Title:** Watch 100 carbon-14 nuclei decay

**Scene:** The wood, charcoal and panel go. Left: a 10 × 10 grid of `counter`s (r 11, 27 apart, x 60–303, y 95–338): carbon-14 (tone `accent`); decayed ones turn faint blue (opacity 0.35). Legend under it: "● carbon-14" (accent) and "● decayed: now nitrogen-14" (blue). Right: `axes` (x 450–750, y 80–330): half-lives passed 0–4 across, nuclei left 0–100 up (ticks every 25). A dashed curve $100\,(\tfrac12)^{n}$ (tone `muted`) and the real count as a staircase (tone `accent`) up to the slider's time, with a `point` at its end. Under the graph: "after 5730 years: 50 left".

**Body:**

Here are 100 carbon-14 nuclei. Drag the slider to run time forward. Each nucleus has the same chance of decaying in any year, and <b>you can't tell which one will go next</b>: they turn into nitrogen-14 at random places.

Yet the count is regular. After one half-life, 5730 years, 50 are left; after two, 25; after three, 12. With billions of nuclei the count follows the smooth curve almost exactly.

**Callout (tip):** This is the halving you met with hydrogen peroxide. After two half-lives a quarter is left, not none: radioactive decay is a first-order process.

**Changes:** `− wood, charcoal and panel` · `+ grid of 100 carbon-14 nuclei` · `+ graph of nuclei left` · `+ slider: time`

**Metrics:** t = 5730 years · left = 50 of 100 · half = 5730 years · lam = ? (live: 0 → 100; 0.5 half-lives, 2865 years → 69; 2 → 25; 3 → 12; 4, 22,920 years → 7)

**Interaction:** `slider`: half-lives passed, 0 to 4 in steps of 0.25 (starts at 1). The grid, the staircase and its point, the caption and the metrics update.

### Step 3 · No memory · predict

**Title:** This nucleus has lasted 5730 years. Is it due?

**Scene:** The grid and graph go. Two large `counter`s (r 42, tone `accent`) at (200, 180) and (600, 180), labelled "made in the air today" and "has lasted 5730 years". Under them (y 290): "chance it decays in the next 5730 years:". Under each nucleus (y 345): "?" (tone `unknown`). After the reveal both read "1 in 2" (tone `result`).

**Body:**

Take one carbon-14 nucleus that has already survived 5730 years, and one made in the air today. Which is more likely to decay in the next 5730 years?

After the reveal:

<b>Neither: each has a 1 in 2 chance.</b> A nucleus has no memory and does not age. Its chance of decaying each year is a fixed number, the <b>decay constant</b> $\lambda$, however long it has lasted.

That is why a sample halves again and again instead of running out.

**Callout (warn):** The nuclei left after one half-life are not "stronger" and not "nearly used up". Each one is exactly like a new carbon-14 nucleus.

**Changes:** `− grid and graph` · `+ a new and an old carbon-14 nucleus` · `~ (after you answer) the chances fill in`

**Metrics:** t = 5730 years · left = 50% · half = 5730 years · lam = ?

**Interaction:** `predict`: "In the next 5730 years, which nucleus is more likely to decay?" Choices: (a) "the old one: it is nearly worn out" (b) "the new one: the old one has shown it is a stable kind" (c) "both the same: 1 in 2 each" ✔ (d) "the old one, for certain: its 5730 years are up". Hint for (a): "Nuclei don't wear out. Nothing inside an old carbon-14 nucleus has changed." Hint for (b): "Every carbon-14 nucleus is the same kind. Lasting so far was luck, not strength." Hint for (d): "The half-life is not a lifetime. Half of all carbon-14 nuclei last longer than 5730 years."

### Step 4 · Rate = λN · derive

**Title:** Why it halves: rate = λN

**Scene:** The two nuclei go. Left: a `panel` (x 30, y 50, w 390) "First order, like any half-life": "each nucleus: chance $\lambda$ per year", "decays per year $= \lambda N$", "$N = N_0\,e^{-\lambda t}$", "$t_{1/2} = \dfrac{0.693}{\lambda}$", "carbon-14: $\lambda = \dfrac{0.693}{5730\ \text{y}}$", "$= 1.21 \times 10^{-4}$ per year" (highlighted). Right: a `panel` (x 440, y 50, w 340) "1 g of carbon in fresh wood": "$\dfrac{6.02 \times 10^{23}}{12.0} = 5.0 \times 10^{22}$ atoms", "1.2 in $10^{12}$ is carbon-14", "$N = 6.0 \times 10^{10}$ nuclei", "$\lambda = 2.3 \times 10^{-10}$ per minute", "$A = \lambda N = 14$ per minute" (highlighted).

**Body:**

Every nucleus has the same chance $\lambda$ of decaying each year, so the number decaying per year is $\lambda N$: twice the nuclei, twice the decays. That is a <b>first-order</b> rate, like rate $= k[A]$.

So the same maths applies: $N = N_0\,e^{-\lambda t}$ and $t_{1/2} = 0.693/\lambda$. Check it against the counter: 1 g of fresh carbon holds $6.0 \times 10^{10}$ carbon-14 nuclei, and $\lambda N$ comes to <b>14 decays per minute</b>, exactly what is measured.

**Callout (tip):** The count rate, or activity, is $\lambda N$, so it falls in step with $N$. Comparing counts is comparing nuclei: 8.1 out of 14 means 58% of the carbon-14 is left.

**Changes:** `− the two nuclei` · `+ first-order working` · `+ the count from 1 g of carbon`

**Metrics:** t = ? · left = 58% · half = 5730 years · lam = $1.21 \times 10^{-4}$ per year

### Step 5 · Starting the clock · insight

**Title:** Where carbon-14 comes from, and when the clock starts

**Scene:** The panels go. Top: "$\ce{^{14}_{7}N + ^{1}_{0}n -> ^{14}_{6}C + ^{1}_{1}p}$" (y 55) and "high in the air: neutrons from cosmic rays hit nitrogen" (y 95, muted). Middle (y 170–260): four boxes (`rect`s, 165 × 90, at x 20, 210, 400, 590) joined by arrows: "carbon-14 in air / as $\ce{^{14}CO2}$", "a living tree / takes in $\ce{CO2}$", "it dies: / no more top-ups", "carbon-14 halves / every 5730 years". Under the first two (y 320, tone `result`): "alive: steady 14 per minute per g"; under the last two (tone `accent`): "dead: 14 → 7 → 3.5 …".

**Body:**

High in the air, neutrons from cosmic rays hit nitrogen and make carbon-14, which joins oxygen as carbon dioxide. Plants take it in and animals eat the plants, so <b>every living thing has the same share of carbon-14</b> as the air.

When the plant or animal dies, the topping-up stops and <b>the clock starts</b>: its carbon-14 halves every 5730 years and is never replaced.

**Callout (warn):** Carbon dating works only on things that were once alive (wood, bone, cloth, seeds), and it dates when they died. It can't date a rock, a metal pot or a stone tool directly.

**Changes:** `− working` · `+ how carbon-14 is made` · `+ from air to tree to charcoal`

**Metrics:** t = starts at death · left = 100% at death · half = 5730 years · lam = $1.21 \times 10^{-4}$ per year

### Step 6 · Any fraction · technique

**Title:** Ages from any fraction, with logarithms

**Scene:** The boxes go. Left: a `panel` (x 30, y 50, w 380) "Age from the count": "$\dfrac{A}{A_0} = \dfrac{N}{N_0} = e^{-\lambda t}$", "$t = \dfrac{\ln(A_0/A)}{\lambda} = 5730 \times \dfrac{\ln(A_0/A)}{0.693}$", and two live lines, e.g. "30% left: $t = 5730 \times \dfrac{\ln(1/0.30)}{0.693}$" and "$= 9953$ years" (highlighted). Right: `axes` (x 470–750, y 70–330), years 0–23,000 across (ticks every 5730), % left 0–100 up; the carbon-14 curve (tone `accent`), a dashed horizontal line at the chosen % (tone `muted`), a `point` on the curve and a dashed guide down to the age.

**Body:**

Most samples don't have a neat half or quarter left. Take logs of $N/N_0 = e^{-\lambda t}$ to get $t = \ln(N_0/N)/\lambda$; ln is the natural log, which undoes $e$. Drag the slider to choose how much is left.

With 30% left, $t = 5730 \times \ln(1/0.30) \div 0.693 \approx 9950$ years. Check against the graph: 30% is between one half-life (50%) and two (25%), and so is 9950 years.

**Callout (tip):** You can use the counts directly: $A_0/A$ is the fresh count divided by the sample's count, because the count is proportional to the nuclei left.

**Changes:** `− the four boxes` · `+ the log formula` · `+ carbon-14 curve` · `+ slider: % left`

**Metrics:** t = 9953 years · left = 30% · half = 5730 years · lam = $1.21 \times 10^{-4}$ per year (live: 10% → 19,035; 20% → 13,305; 40% → 7575; 50% → 5730; 60% → 4223; 70% → 2949; 80% → 1845; 90% → 871 years)

**Interaction:** `slider`: carbon-14 left, 10% to 90% in steps of 10 (starts at 30). The line, the point, the guide, the working and the metrics update.

### Step 7 · Date the hearth · technique

**Title:** How old is the Harappan charcoal?

**Scene:** The graph goes. Left: the charcoal from step 1 (x 80–240) with "8.1 per minute per g" under it. Right: a `panel` (x 340, y 60, w 420) "Your turn": "fresh: 14 per minute per g", "charcoal: 8.1 per minute per g", "$\ln(14/8.1) = 0.547$", "age = ? years". After the answer the last line becomes "$t = 5730 \times 0.547 \div 0.693$" and "$= 4520$ years" (highlighted) is added.

**Body:**

Back to the hearth. Fresh wood gives 14 decays per minute per gram of carbon; the charcoal gives 8.1. How many years ago did the wood stop growing? Round to the nearest 10 years.

After the reveal:

<b>About 4,520 years.</b> $t = 5730 \times \ln(14/8.1) \div 0.693 = 5730 \times 0.547 \div 0.693 \approx 4520$ years.

That fits the Harappan cities, which flourished about 4,500 years ago. Check: 8.1 is more than half of 14, so the age is less than one half-life.

**Changes:** `− the log panel and graph` · `+ the charcoal` · `+ your turn` · `~ (after you answer) the age fills in`

**Metrics:** t = ? (after the answer: 4520 years) · left = 58% · half = 5730 years · lam = $1.21 \times 10^{-4}$ per year

**Interaction:** `input`: "Age of the charcoal: … years". Answer 4520, tolerance 120. Hint for 5730: "That would leave half, 7 per minute. 8.1 is more than half of 14, so it is younger than one half-life." Hint for 4830: "That treats the fall as a straight line. The count falls along a curve, so use $t = 5730 \times \ln(14/8.1) \div 0.693$." Any other answer: "Work out $\ln(14 \div 8.1)$, multiply by 5730, then divide by 0.693."

### Step 8 · Other clocks · insight

**Title:** Pick the clock to fit the age

**Scene:** The charcoal and panel go. A `table` (x 30, y 60, columns 170, 180, 390, row height 48): header "isotope | half-life | used for"; "carbon-14 | 5730 years | wood, bone, cloth: up to 50,000 years"; "potassium-40 | 1.25 billion years | volcanic rocks"; "uranium-238 | 4.5 billion years | the oldest rocks"; "technetium-99m | 6.0 hours | hospital scans". The carbon-14 row highlighted. Under it: "after 50,000 years: 0.24% of the carbon-14 is left" (y 335) and "about 0.03 decays per minute per gram: too few to count well" (y 370, muted).

**Body:**

After about 50,000 years only 0.24% of the carbon-14 is left: about 0.03 decays per minute in each gram, too few to count well. That is the limit of carbon dating.

For older things, pick an isotope with a <b>longer half-life</b>, like potassium-40 or uranium-238 for rocks. Hospitals want the opposite: technetium-99m shows up well in a scan and, after two days (8 half-lives), only 0.4% is left in the body.

**Callout (insight):** Heating, crushing or dissolving a sample doesn't change its half-life. Decay happens in the nucleus, out of reach of chemistry, which is what makes it a clock you can trust.

**Changes:** `− the charcoal` · `+ table of isotope clocks` · `+ the limit of carbon dating`

**Metrics:** t = up to 50,000 years · left = 0.24% at 50,000 years · half = 5730 years · lam = $1.21 \times 10^{-4}$ per year

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The table goes. Left: the carbon-14 curve on smaller `axes` (x 70–340, y 90–330) with points at 50, 25 and 12.5%. Right: a `panel` "Rules" (x 400, y 50, w 375): "Each nucleus decays at random", "Rate $= \lambda N$: first order", "$t_{1/2} = 0.693 / \lambda$", "$t = 5730 \times \ln(A_0/A) \div 0.693$", "The clock starts at death", "Carbon-14: up to about 50,000 years".

**Body:**

- Each nucleus decays at random, but a large sample <b>halves in a fixed time</b>, its half-life.
- Decay is first order: rate $= \lambda N$, so $N = N_0\,e^{-\lambda t}$ and $t_{1/2} = 0.693/\lambda$.
- A nucleus has no memory: after $n$ half-lives, $(\tfrac12)^n$ is left, never zero.
- Living things keep the air's share of carbon-14; at death it starts to halve every 5730 years.
- Age $= t_{1/2} \times \ln(A_0/A) \div 0.693$. Carbon-14 dates once-living things up to about 50,000 years.

**Callout (next):** Next: fission and fusion. A nucleus can also split in two, or two can join, giving out millions of times the energy of any chemical reaction.

**Changes:** `− table` · `+ small carbon-14 curve` · `+ rules`

**Metrics:** t = 4520 years · left = 58% · half = 5730 years · lam = $1.21 \times 10^{-4}$ per year

## Recap

- Each nucleus decays at random; a large sample halves every half-life.
- Rate $= \lambda N$ (first order); $t_{1/2} = 0.693/\lambda$; carbon-14: $\lambda = 1.21 \times 10^{-4}$ per year.
- After $n$ half-lives, $(\tfrac12)^n$ is left.
- Carbon dating: the clock starts when the living thing dies; works up to about 50,000 years.
- Age $= t_{1/2} \times \ln(A_0/A) / 0.693$.

## Practice

1. What fraction of the carbon-14 in a bone is left after 3 half-lives, and how many years is that? — **Answer:** $\tfrac18$, after 17,190 years — _Why:_ $(\tfrac12)^3 = \tfrac18$; $3 \times 5730 = 17\,190$ years.
2. Wood from an old temple door gives 7.0 decays per minute per gram of carbon; fresh wood gives 14. How old is it? — **Answer:** about 5730 years — _Why:_ 7.0 is half of 14: exactly one half-life.
3. A hospital dose of technetium-99m (half-life 6.0 hours) has an activity of 800 MBq (million decays per second). What is its activity 24 hours later? — **Answer:** 50 MBq — _Why:_ 24 h is 4 half-lives: $800 \to 400 \to 200 \to 100 \to 50$.
4. Find the decay constant of technetium-99m, per hour. — **Answer:** about 0.12 per hour — _Why:_ $\lambda = 0.693 \div 6.0 = 0.116$ per hour.
5. A bone has 20% of the carbon-14 of a living animal. How old is it? — **Answer:** about 13,300 years — _Why:_ $t = 5730 \times \ln(1/0.20) \div 0.693 = 5730 \times 1.609 \div 0.693 = 13\,305$ years. Check: 20% is between 25% (2 half-lives) and 12.5% (3), and so is the age.

## Visuals needed

- Log (`rect`) and charcoal (`polygon`) with their count rates.
- A grid of 100 `counter`s that fade at fixed, seeded random decay times, so the slider always shows the same decays.
- `axes` + `plot` + `point`: a staircase of the real count over the expected curve; the carbon-14 curve with a dashed line at the fraction left and a guide down to the age.
- Four `rect` boxes with arrows for the carbon-14 cycle; nuclear equation in mhchem.
- `table` of isotope clocks; `panel`s for working and rules.

## Next up

`fission-and-fusion`: instead of chipping off an alpha or a beta, a heavy nucleus can split in two, and light nuclei can join, releasing enormous energy.
