---
id: earthquake-scale
module: cases
category: world
uses: [logarithms, laws-of-exponents, fractional-exponents]
title: Why magnitude 7 is not "a bit worse" than 6
summary: Each step on the earthquake scale multiplies the shaking by 10. Powers of ten show how fast that adds up.
level: beginner
minutes: 6
requires: []
---

# Why magnitude 7 is not "a bit worse" than 6

## Why this matters

News reports give every earthquake a magnitude, a number like 5.8 or 7.1. The numbers look close together, but the scale counts in powers of ten. Reading it correctly helps you understand why some earthquakes are felt only by instruments and others need whole cities built to resist them.

## Metrics (HUD)

| key    | label     | meaning                                           |
| ------ | --------- | ------------------------------------------------- |
| mag    | Magnitude | the earthquake's magnitude                        |
| shake  | Shaking   | height of the seismograph wiggles, vs magnitude 5 |
| energy | Energy    | energy released, vs magnitude 5                   |

## Storyboard

A seismograph strip is a pale paper `polygon` with a trace (`plot`) on it: flat, then a burst of wiggles that fades. Wiggle heights are drawn to scale against each other.

### Step 1 · Two quakes · problem

**Title:** Magnitude 5 and magnitude 7

**Scene:** Two seismograph strips, one above the other (x 60–740). Top: "magnitude 5", a trace whose wiggles are 10 units tall. Bottom: "magnitude 7", a flat line and a big "?" (tone `unknown`).

**Body:**

Two earthquakes happen in different places. One has <b>magnitude 5</b>, the other <b>magnitude 7</b>. The magnitude is a number scientists give each earthquake to say how big it was.

7 is only 2 more than 5. Is the second earthquake a bit worse, or much worse? How many times as strong is its shaking?

**Changes:** `+ two seismograph strips` · `+ question`

**Metrics:** mag = 5 and 7 · shake = ? · energy = ?

### Step 2 · Ten times · insight

**Title:** Each step is ten times

**Scene:** − the strips. Top: three small strips side by side for magnitudes 4, 5 and 6, with wiggles 1, 10 and 100 units tall. Bottom: a `numberLine` of magnitudes 3 to 8 (x 100–700, y 380) with a `jump` labelled "× 10" between each pair of neighbours.

**Body:**

A <b>seismograph</b> is a machine that draws the ground's shaking as a wavy line. The magnitude scale is built from the height of those wiggles, measured at the same distance from the earthquake.

Each step up of 1 means the wiggles are <b>10 times as tall</b>. A scale where each step multiplies by the same number is called a <b>logarithmic scale</b>.

**Callout (concept):** Magnitude 5 to 6: × 10. Magnitude 6 to 7: × 10 again. Equal steps on the scale are equal multiplications, not equal additions.

**Changes:** `− two strips` · `+ strips for 4, 5, 6` · `+ magnitude scale with × 10 jumps`

**Metrics:** mag = 4, 5, 6 · shake = ×10 per step · energy = ?

### Step 3 · Your guess · predict

**Title:** How much more shaking?

**Scene:** As step 2, with `dot`s on the scale at 5 (tone `given`) and 7 (tone `unknown`).

**Body:**

Use the rule: each step of 1 multiplies the wiggle height by 10.

**Interaction:** `predict`

- Question: "Magnitude 7 compared with magnitude 5: the wiggles are about…"
- "2 times as tall" — hint: "That would be adding. Each step multiplies by 10."
- "20 times as tall" — hint: "10 + 10 adds the steps. Multiply instead: × 10, then × 10 again."
- "100 times as tall" ✓
- "1,000 times as tall" — hint: "That is close to the energy, which comes soon. For wiggle height, it is two steps of × 10."

**After the reveal:** "<b>100 times</b>: × 10 from 5 to 6, then × 10 again from 6 to 7."

**Changes:** `+ dots at 5 and 7`

**Metrics:** mag = 5 vs 7 · shake = ? · energy = ? (after the reveal: shake = ×100)

### Step 4 · Powers of ten · derive

**Title:** Subtract the magnitudes

**Scene:** − the small strips. The scale with the two jumps 5 → 6 → 7 in tone `result`, the others faded. `panel` (x 200, y 40, w 400): "magnitude 5: wiggle $10^5$", "magnitude 7: wiggle $10^7$", "$10^7 \div 10^5 = 10^{7-5}$", "$= 10^2 = 100$".

**Body:**

Think of the wiggle height as $10^{M}$, where M is the magnitude, in some fixed unit. Then magnitude 7 is $10^7$ and magnitude 5 is $10^5$.

To compare, divide. A law of exponents says $10^7 \div 10^5 = 10^{7-5} = 10^2 = 100$. The <b>difference</b> in magnitude is the <b>power</b> of 10. That power is what a logarithm measures: $\log_{10} 100 = 2$.

**Changes:** `− small strips` · `+ panel` · `~ jumps 5 → 7 highlighted`

**Metrics:** mag = 5 vs 7 · shake = ×100 · energy = ?

### Step 5 · Turn it up · explore

**Title:** Watch the wiggles grow

**Scene:** One big seismograph strip (x 60–740, y 75–395). A pale trace for magnitude 5 (wiggles 1.5 units tall) and a bright trace (tone `error`) for the slider's magnitude, $1.5 \times 10^{M-5}$ units tall: 15 at magnitude 6, 150 at magnitude 7. A `text` at the top: "magnitude M".

**Body:**

Drag the magnitude from 5 up to 7. The pale line is the magnitude 5 trace, drawn to the same scale.

From 5 to 6 the wiggles grow 10 times. From 6 to 7 they grow 10 times again, and now the magnitude 5 trace looks almost flat.

**Interaction:** `slider` magnitude, 5 to 7, step 0.1, start 5. The trace and the metrics update.

**Changes:** `− scale` · `+ big strip` · `~ trace grows with the magnitude`

**Metrics:** mag = live · shake = live (×$10^{M-5}$) · energy = live (×$10^{1.5(M-5)}$)

### Step 6 · Energy · derive

**Title:** Energy grows even faster

**Scene:** − the strip. Left: bar `chart` (x 70–400, y 80–360) of energy for magnitudes 5, 6, 7: 1, 31.6, 1,000 (the first bar a sliver). Right: `panel` (x 440, w 330): "each step: energy × $10^{1.5}$", "$10^{1.5} = 10^1 \times 10^{0.5}$", "$= 10 \times \sqrt{10} \approx 31.6$", "two steps: $10^{1.5 \times 2} = 10^3 = 1000$".

**Body:**

The energy an earthquake releases grows even faster: each step of 1 multiplies it by $10^{1.5}$. A power of 1.5 means $10^1 \times 10^{0.5}$, and $10^{0.5}$ is $\sqrt{10} \approx 3.16$. So each step is about <b>× 31.6</b>.

Two steps: $10^{1.5 \times 2} = 10^3$. A magnitude 7 earthquake releases about <b>1,000 times</b> the energy of a magnitude 5.

**Callout (warn):** Small-looking differences matter. Magnitude 6.2 is not "a little more" than 6.0: it releases about twice the energy, because $10^{1.5 \times 0.2} = 10^{0.3} \approx 2$.

**Changes:** `− strip` · `+ energy bars` · `+ panel`

**Metrics:** mag = 5 vs 7 · shake = ×100 · energy = ×1,000

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** A `table`: magnitude | shaking | energy, with rows 5 | ×1 | ×1; 6 | ×10 | ×31.6; 7 | ×100 | ×1,000; 8 | ×1,000 | ×31,600.

**Body:**

- Magnitude is a logarithmic scale: each +1 is × 10 in wiggle height.
- Magnitude 7 vs 5: $10^2 = 100$ times the shaking.
- Energy: × $10^{1.5} \approx 31.6$ per step, so $10^3 = 1000$ times for two steps.
- Maths used: logarithms; laws of exponents; fractional exponents.

**Callout (insight):** This is why engineers design buildings for the biggest earthquakes likely in their region, and why safety drills teach "drop, cover, hold on". A small change in the number means a big change in the shaking.

**Changes:** `+ summary table`

**Metrics:** mag = 5 to 8 · shake = ×10 per step · energy = ×31.6 per step

## Visuals needed

- Seismograph strip: a pale `polygon` (paper) with a `plot` trace on a shared frame; the wiggly signal is computed in the lesson file.
