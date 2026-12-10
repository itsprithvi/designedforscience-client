---
id: ocean-acidification
module: cases
category: planet
uses: [ph-scale, acids-and-bases-around-us]
title: A sea that is turning sour
summary: The sea’s pH has slipped from about 8.2 to about 8.1. That sounds tiny. Work out how many more hydrogen ions it means, and why shellfish care.
level: beginner
minutes: 6
requires: []
---

# A sea that is turning sour

## Why this matters

About a quarter of the carbon dioxide we release ends up in the sea. There it makes a weak acid, and the sea's pH falls. A fall of 0.1 sounds like nothing, until you remember that each whole pH step is ten times as many hydrogen ions.

## Metrics (HUD)

| key  | label                 | meaning                                      |
| ---- | --------------------- | -------------------------------------------- |
| ph   | Sea pH                | the pH of the surface sea                    |
| more | H⁺ compared with 1750 | how many times as many hydrogen ions as 1750 |
| kind | Acid or alkali        | which side of 7 the sea is on                |

## Storyboard

Model for the whole case: surface-sea pH about 8.2 in 1750 and about 8.1 today (typical averages; real seas vary from place to place). Each whole pH step down is 10 times as many $\ce{H+}$ (ph-scale lesson), so a step of 0.1 is $10^{0.1} \approx 1.26$ times as many. The zoomed pH line is a `numberLine` from 7.6 to 8.3 (step 0.1) at x 100, width 600, so 0.1 is about 86 scene units.

### Step 1 · A souring sea · problem

**Title:** How much more acidic is the sea than in 1750?

**Scene:** Top: “air: $\ce{CO2}$ up from 280 to about 420 ppm”. Two arrows down into the sea with “about a quarter of our $\ce{CO2}$ ends up in the sea”. The sea: a wide blue `rect`. Below: the zoomed pH line 7.6–8.3 with dots “1750” at 8.2 and “today” at 8.1; caption “surface sea pH, zoomed in”; question “How many times as many $\ce{H+}$ as in 1750?” (tone `unknown`).

**Body:**

Since 1750, burning coal, oil and gas has raised the carbon dioxide in the air from 280 to about <b>420 ppm</b>. About a quarter of the carbon dioxide we release dissolves in the sea.

Over the same time, the pH of the surface sea has fallen from about <b>8.2</b> to about <b>8.1</b>. Is that a tiny change, or a big one?

**Callout (concept):** ppm means parts per million: 420 ppm is 420 molecules of carbon dioxide in every million molecules of air.

**Changes:** `+ the air and the sea` · `+ zoomed pH line: 8.2 then, 8.1 now` · `+ the question`

**Metrics:** ph = 8.2 → 8.1 · more = ? · kind = alkaline

### Step 2 · Where acid comes from · insight

**Title:** Carbon dioxide + water makes a weak acid

**Scene:** − the air, sea and line. Top: “$\ce{CO2 + H2O <=> H2CO3}$”, caption “carbon dioxide + water ⇌ carbonic acid”. Middle: “$\ce{H2CO3 <=> H+ + HCO3-}$”, caption “carbonic acid gives away a hydrogen ion”. Bottom row: a carbon dioxide `molecule`, “+”, a water `molecule`, an arrow, an `H⁺` `counter` (tone `error`) and “$\ce{HCO3-}$”.

**Body:**

When carbon dioxide dissolves, some of it reacts with water to make <b>carbonic acid</b>, $\ce{H2CO3}$. Like every acid, it gives away hydrogen ions, $\ce{H+}$, in water.

It is a weak acid: only a few of its molecules give up an $\ce{H+}$. But the sea is huge and the carbon dioxide keeps coming, so the number of $\ce{H+}$ ions in the sea creeps up, and its pH goes down.

**Callout (concept):** Soda water is acidic for the same reason: it is water with carbon dioxide forced into it.

**Changes:** `− the air, sea and pH line` · `+ the two equations` · `+ molecules giving an H⁺`

**Metrics:** ph = 8.2 → 8.1 · more = ? · kind = alkaline

### Step 3 · Your guess · predict

**Title:** pH 8.2 to 8.1: how many more H⁺?

**Scene:** The zoomed pH line with dots “1750” at 8.2 and “today” at 8.1, an arrow from 8.2 to 8.1 and “? × as many $\ce{H+}$” (tone `unknown`).

**Body:**

From the pH lesson: each whole step down the pH scale means <b>10 times</b> as many hydrogen ions. Here the pH fell by only a tenth of a step.

**Interaction:** `predict`

- Question: "The sea went from pH 8.2 to 8.1. How many more hydrogen ions does it hold?"
- "About 1 % more: 0.1 out of 8.2 is tiny" — hint: "pH is not an amount you can take a percentage of. Each step is a multiplication: whole steps are × 10."
- "About 26 % more" ✓
- "10 times as many: pH went down" — hint: "10 times is a whole step, like 8.2 to 7.2. This is a tenth of a step."
- "None: the sea is still alkaline" — hint: "Alkaline liquids hold some $\ce{H+}$ too. A lower pH always means more of them."

**After the reveal:** "<b>About 26 % more</b>, or 1.26 times as many. A small-looking change in pH is a big change in hydrogen ions. The next step shows where 1.26 comes from." The scene shows “× 1.26 as many $\ce{H+}$” (tone `result`).

**Changes:** `− the equations` · `+ the zoomed pH line` · `~ (after you answer) × 1.26`

**Metrics:** ph = 8.2 → 8.1 · more = ? (after the reveal: × 1.26) · kind = alkaline

### Step 4 · A tenth of a step · derive

**Title:** Ten small steps make one ×10 step

**Scene:** Left: `panel` “A tenth of a pH step”: “1 whole step down: × 10”, “10 small steps of 0.1 = 1 whole step”, “each small step: the same number,”, “used 10 times over, makes 10”, “$1.26^{10} \approx 10$”, “0.1 step: × 1.26 = 26 % more $\ce{H+}$”. Bottom: “pH 8.2 → 8.1 is a drop of 0.1”. Right: `table` “pH drop | $\ce{H+}$”: 0.1 | × 1.26; 0.2 | × 1.58; 0.5 | × 3.16; 1.0 | × 10 (row 0.1 highlighted).

**Body:**

A whole step down the pH scale is × 10. Ten small steps of 0.1 make one whole step, so each small step must multiply the hydrogen ions by the same number, ten times over, to reach 10.

That number is about <b>1.26</b>: $1.26 \times 1.26 \times \ldots$ (ten times) $\approx 10$. So pH 8.2 to 8.1 means <b>1.26 times as many</b> $\ce{H+}$, about 26 % more.

**Callout (insight):** You may read “30 % more acidic”. That uses slightly different start and end values (8.25 and 8.14, a drop of 0.11): $10^{0.11} \approx 1.29$, about 30 %.

**Changes:** `− the pH line` · `+ the working` · `+ table of pH drops`

**Metrics:** ph = 8.2 → 8.1 · more = × 1.26 · kind = alkaline

### Step 5 · Keep going · explore

**Title:** Drag the pH down

**Scene:** Top: “pH 8.1: today”. The zoomed pH line with a fixed dot “1750” at 8.2 and a moving dot “now” at the slider value. Below: two bars, “1750” (120 wide) and “pH 8.1” (1.26 × 120 wide), and “× 1.26 as many $\ce{H+}$: 26 % more”.

**Body:**

Drag the sea’s pH down, 0.1 at a time. Each 0.1 multiplies the hydrogen ions by another 1.26.

At pH 7.9 the sea would hold <b>twice</b> as many $\ce{H+}$ as in 1750. If emissions stay high, forecasts put the surface sea at about 7.7 to 7.8 by 2100: 2.5 to 3.2 times as many.

**Interaction:** `slider` sea pH, 7.7 to 8.2, step 0.1, start 8.1. The dot, the bar, the working and metrics update.

| pH     | 8.2  | 8.1  | 8.0  | 7.9  | 7.8  | 7.7  |
| ------ | ---- | ---- | ---- | ---- | ---- | ---- |
| × H⁺   | 1.00 | 1.26 | 1.58 | 2.00 | 2.51 | 3.16 |
| % more | 0    | 26   | 58   | 100  | 151  | 216  |

Year labels: 8.2 “1750”; 8.1 “today”; 8.0 and 7.9 “if $\ce{CO2}$ keeps rising”; 7.8 and 7.7 “by 2100 if emissions stay high”.

**Changes:** `− the working` · `+ pH slider` · `+ H⁺ bars: 1750 and now`

**Metrics:** ph = live · more = live · kind = alkaline

### Step 6 · Shells in trouble · insight

**Title:** Extra H⁺ steal the shell builders

**Scene:** − the bars and slider. Left: a scallop shell (`polygon` fan with ridge `segment`s), “shell: calcium carbonate, $\ce{CaCO3}$”. Right: “$\ce{H+ + CO3^2- -> HCO3-}$”, “extra $\ce{H+}$ grab carbonate ions”, “fewer $\ce{CO3^2-}$ left to build shells”, and “corals, oysters, mussels, tiny sea snails” (tone `muted`).

**Body:**

Corals, oysters, mussels and tiny sea snails build their shells from <b>calcium carbonate</b>, $\ce{CaCO3}$. They take the carbonate ions, $\ce{CO3^2-}$, from the sea water.

The extra hydrogen ions grab carbonate ions and turn them into hydrogencarbonate, $\ce{HCO3-}$. With fewer carbonate ions left, building a shell takes more work, and thin shells can even start to dissolve.

**Callout (warn):** The sea is not acidic: at pH 8.1 it is still alkaline. “Acidification” means it is moving towards acid, and that move alone is enough to harm shell-builders.

**Changes:** `− bars and slider` · `+ a shell` · `+ H⁺ grabbing carbonate`

**Metrics:** ph = 8.1 · more = × 1.26 · kind = still alkaline

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The zoomed pH line with dots “1750” and “today”, “× 1.26 = 26 % more $\ce{H+}$” and “still alkaline, but less so”.

**Body:**

- Carbon dioxide dissolves in sea water and makes carbonic acid, which gives away $\ce{H+}$.
- The surface sea has gone from about pH 8.2 to about 8.1 since 1750.
- Each whole pH step is × 10, so a step of 0.1 is × 1.26: about 26 % more $\ce{H+}$.
- The extra $\ce{H+}$ take carbonate ions that corals and shellfish need for their shells.
- Chemistry used: the pH scale; acids and bases around us.

**Callout (insight):** Small pH numbers hide big changes. Whenever you see a pH change, turn it into “times as many $\ce{H+}$” before you decide whether it matters.

**Changes:** `− the shell` · `+ the pH line with the answer`

**Metrics:** ph = 8.2 → 8.1 · more = × 1.26 · kind = still alkaline

## Visuals needed

- Zoomed pH line from math-2d `numberLine` and `dot`; sea from `rect`; shell from `polygon` and `segment`; carbonic acid from chem-2d `molecule` and a `counter` for $\ce{H+}$.

## Numbers (checked with python3)

- $10^{0.1} = 1.259$; $1.26^{10} = 10.09$. $10^{0.11} = 1.288$ (8.25 → 8.14).
- Slider: $10^{8.2 - \text{pH}}$ = 1.00, 1.26, 1.58, 2.00, 2.51, 3.16 for pH 8.2 … 7.7.
- Equations balance: $\ce{CO2 + H2O <=> H2CO3}$ (C 1, O 3, H 2); $\ce{H2CO3 <=> H+ + HCO3-}$ (charge 0 = +1 − 1); $\ce{H+ + CO3^2- -> HCO3-}$ (charge −1 both sides).
- Carbon dioxide 280 → about 420 ppm, as in the air-and-the-atmosphere lesson.
