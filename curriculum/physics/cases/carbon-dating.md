---
id: carbon-dating
module: cases
category: nature
uses: [half-life, isotopes]
title: How we know a bone is 11,000 years old
summary: Nobody wrote a date on a bone from a cave, yet a lab can say it is over 11,000 years old. The clock is a rare kind of carbon that runs down at a fixed rate.
level: advanced
minutes: 7
requires: []
---

# How we know a bone is 11,000 years old

## Why this matters

Archaeologists find a bone in a cave. There is no label and no written record, yet a lab can say how long ago the animal died. The clock is carbon-14: an isotope (from the isotopes lesson) that every living thing takes in, and that decays with a fixed half-life (from the half-life lesson) once it dies.

## Metrics (HUD)

| key    | label      | meaning                                                    |
| ------ | ---------- | ---------------------------------------------------------- |
| rate   | Count rate | carbon-14 decays each minute from 1 g of the bone's carbon |
| left   | C-14 left  | share of the carbon-14 a living thing has                  |
| halves | Half-lives | half-lives since the animal died                           |
| age    | Age        | years since the animal died                                |

Checked with python3. Carbon-14 half-life 5730 years. Living carbon: about 14 decays a minute from each gram (measured about 13.6; typical rounded value). 1 g of carbon $= 6.02 \times 10^{23} \div 12 = 5.0 \times 10^{22}$ atoms; carbon-14 about 1 in a trillion ($1.2 \times 10^{-12}$, as in isotopes) $= 6.0 \times 10^{10}$ atoms; $\lambda = 0.693 \div (5730 \times 525\,960\ \text{min}) = 2.3 \times 10^{-10}$ per minute; $A = \lambda N = 13.9$ a minute, "about 14". The bone: 3.5 a minute $= 14 \div 4$, so 25% left, 2 half-lives, $2 \times 5730 = 11\,460$ years; check $5730 \times \ln 4 / \ln 2 = 11\,460$. Wrong answers: linear (all gone at 11,460, so 75% gone at $0.75 \times 11\,460 = 8595$), a quarter of a half-life $5730 \div 4 = 1432.5$ ("about 1430"), four half-lives $4 \times 5730 = 22\,920$. Slider ($14 \times 0.5^{t/5730}$): 0 → 14.0, 100%; 5730 → 7.0, 50%; 11,460 → 3.5, 25%; 17,190 → 1.75, 12.5%; 28,650 → 0.44, 3.1%. 50,000 years: $0.5^{50\,000/5730} = 0.0024$ (0.24%), $14 \times 0.0024 = 0.033$ a minute, about 2 an hour. 66 million years $= 11\,518$ half-lives.

## Storyboard

Model for the whole case: the air held the same share of carbon-14 when the animal lived as it does today (the warn in step 6 says how labs correct for this); counts are per gram of carbon.

### Step 1 · A bone in a cave · problem

**Title:** How old is this bone?

**Scene:** Left: a bone (a shaft `rect` with two round knobs at each end, `circle`s), labelled "bone from a cave" and "no date written on it". Right: a `panel` "What the lab measured": "living carbon: about 14 decays a minute per gram", "the bone's carbon: 3.5 decays a minute per gram", "carbon-14 half-life: 5730 years", "age of the bone: ?" (highlighted).

**Body:**

Archaeologists dig a bone out of a cave floor. Nobody wrote down when the animal died. A lab measures how radioactive the carbon in it is.

Carbon from a living thing gives about <b>14 decays a minute</b> from each gram. The bone's carbon gives only <b>3.5</b>. How many years ago did the animal die?

**Changes:** `+ a bone from a cave` · `+ what the lab measured`

**Metrics:** rate = 3.5 a minute · left = ? · halves = ? · age = ?

### Step 2 · Where C-14 comes from · insight

**Title:** A clock that starts when life stops

**Scene:** − the bone and the panel. Top: three boxes joined by arrows: "cosmic rays hit / nitrogen-14 in the air", "carbon-14 in CO₂ / is taken in by plants", "animals eat plants: / 1 atom in a trillion". Below left: two nuclei of `counter`s, carbon-12 (6 protons, 6 neutrons) and carbon-14 (6 protons, 8 neutrons), with a key "proton" / "neutron". Below right: a `panel` "1 g of living carbon": "carbon atoms: $5.0 \times 10^{22}$", "carbon-14: $6.0 \times 10^{10}$", "$\lambda = 2.3 \times 10^{-10}$ per minute", "$A = \lambda N \approx 14$ a minute" (highlighted).

**Body:**

High in the air, cosmic rays turn some nitrogen-14 into <b>carbon-14</b>: an isotope of carbon with 8 neutrons instead of 6. Plants take it in with carbon dioxide, and animals eat the plants.

While an animal lives it keeps topping up, so about 1 carbon atom in a trillion is carbon-14. In each gram that makes 60 billion of them, and $A = \lambda N$ gives about 14 decays a minute.

**Callout (concept):** When the animal dies, the topping-up stops. From then on the carbon-14 only decays, so how much is left is a clock.

**Changes:** `− the bone and what the lab measured` · `+ how carbon-14 gets into living things` · `+ carbon-12 and carbon-14 nuclei` · `+ the count in 1 g`

**Metrics:** rate = 3.5 a minute · left = ? · halves = ? · age = ?

### Step 3 · The clock runs down · explore

**Title:** Halving every 5730 years

**Scene:** − the boxes, nuclei and panel. Left: the bone again, and under it live readouts: "time since death: 5730 years", "half-lives: 1.0", "carbon-14 left: 50%", "count: 7.0 a minute". Right: `axes`, years since death 0–28,650 (ticks every 5730) across, count a minute 0–14 (ticks every 3.5) up, the curve $14 \times (\tfrac12)^{t/5730}$ (tone `accent`) and a `point` with guides at the chosen time.

**Body:**

Drag the slider to run time forward after the animal dies. After 5730 years, one half-life, the count has fallen from 14 to 7 a minute.

Keep going. Every 5730 years the count <b>halves again</b>: 14, 7, 3.5, 1.75… It never drops to zero; it gets smaller and smaller.

**Interaction:** `slider`: years since death, 0 to 28,650 in steps of 50 (starts at 5730). The point, the readouts and the metrics update (values in the checked numbers above).

**Changes:** `− how carbon-14 gets in` · `+ graph of the count` · `+ time slider`

**Metrics:** rate = live · left = live · halves = live · age = live

### Step 4 · How old? · predict

**Title:** A quarter left: how many years?

**Scene:** − the graph and slider. Left: the bone, labelled "3.5 a minute". Right: a `panel` "The bone": "living: 14 a minute", "bone: 3.5 a minute", "$3.5 \div 14 = \tfrac14$ left", "age: ?" (highlighted). After the reveal the last line becomes "age: 11,460 years" (tone `result`).

**Body:**

The bone's count is a quarter of a living thing's: $3.5 \div 14 = \tfrac14$. So a quarter of its carbon-14 is left.

**Interaction:** `predict`

- Question: "How long ago did the animal die?"
- "8,595 years: it loses half in 5730 years, so it is all gone at 11,460, and three-quarters gone at 8,595" — hint: "That treats the decay as steady, like sand running out at a fixed rate. Each half-life removes half of what is left, so the sample never runs out."
- "About 1,430 years: a quarter of a half-life" — hint: "A quarter of the carbon-14 is left, not a quarter of the time. In one half-life it only falls to a half."
- "22,920 years: a quarter means 4 half-lives" — hint: "Four half-lives leave a sixteenth. Count the halvings: 100% to 50% to 25%."
- "11,460 years" ✓

**After the reveal:** "<b>About 11,460 years.</b> One half-life takes the carbon-14 from all of it to a half, and a second half-life from a half to a quarter: $2 \times 5730 = 11\,460$ years."

**Changes:** `− graph and slider` · `+ the bone's share` · `~ (after you answer) the age`

**Metrics:** rate = 3.5 a minute · left = 25% · halves = ? · age = ? (after the answer: halves = 2 · age = 11,460 years)

### Step 5 · Two halvings · derive

**Title:** Counting half-lives

**Scene:** − the bone and its panel. Left: a `panel` "Two halvings": "$14 \to 7$: one half-life, 5730 years", "$7 \to 3.5$: another 5730 years", "age $= 2 \times 5730 = 11\,460$ years" (highlighted), "check: $t = 5730 \times \dfrac{\ln 4}{\ln 2}$", "$t = 5730 \times 2 = 11\,460$ years". Right: the graph again, with a dashed line at 3.5 a minute labelled "the bone" and a `point` with guides at (11,460, 3.5) labelled "11,460".

**Body:**

The count went $14 \to 7 \to 3.5$: two halvings, so <b>two half-lives</b>. The animal died $2 \times 5730 = 11\,460$ years ago, more than eleven thousand years.

The log formula from the half-life lesson gives the same: $t = T_{1/2} \times \ln(N_0/N) / \ln 2 = 5730 \times \ln 4 / \ln 2$, and $\ln 4$ is exactly $2 \ln 2$.

**Callout (insight):** Labs quote an age with a range, for example "11,460 ± 50 years", because decays are random and the count is never exact.

**Changes:** `− the bone` · `+ the working` · `+ graph with the bone's count`

**Metrics:** rate = 3.5 a minute · left = 25% · halves = 2 · age = 11,460 years

### Step 6 · What it can't date · insight

**Title:** The limits of the carbon clock

**Scene:** − the working; the graph stays. Left: a `panel` "Too old, or never alive": "50,000 years: 0.24% left", "count: 0.033 a minute, 2 an hour", "dinosaur, 66 million years: none left", "stone tool: never alive, no clock".

**Body:**

After about 50,000 years only 0.24% of the carbon-14 is left: about 2 decays an hour from each gram. That is too few to measure well, so carbon dating stops there.

It only dates things that were once alive and took in carbon: bone, wood, charcoal, cloth, seeds.

**Callout (warn):** Carbon dating can't date dinosaur bones or rocks. 66 million years is over 11,000 half-lives, so no carbon-14 is left, and a rock never took any in. Those are dated with long-lived isotopes such as uranium-238. Labs also correct for small changes in the air's carbon-14 over time, using tree rings of known age.

**Changes:** `− the working` · `+ the limits`

**Metrics:** rate = 3.5 a minute · left = 25% · halves = 2 · age = 11,460 years

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** Left: the bone, labelled "11,460 years". Right: a `panel` "The carbon clock": "alive: 14 decays a minute per gram", "dead: halves every 5730 years", "quarter left: 2 half-lives", "age $= 2 \times 5730 = 11\,460$ years".

**Body:**

- Living things keep about 1 carbon atom in a trillion as carbon-14, about 14 decays a minute per gram.
- At death the topping-up stops, and the carbon-14 halves every 5730 years.
- Count the halvings: 14 → 7 → 3.5 is 2 half-lives, so 11,460 years.
- It works up to about 50,000 years, and only for things that were once alive.
- Physics used: half-life; isotopes.

**Changes:** `− the limits` · `+ the rules`

**Metrics:** rate = 3.5 a minute · left = 25% · halves = 2 · age = 11,460 years

## Visuals needed

- Bone: a `rect` shaft with four `circle` knobs.
- Nuclei: `counter`s packed in rows (protons tone `error`, neutrons tone `blue`), as in the isotopes lesson.
- Chain: `rect` boxes with two-line `text` and arrowed `segment`s.
- Graph: `axes`, `plot`, `point` with guides, a dashed `segment` at 3.5 a minute.
