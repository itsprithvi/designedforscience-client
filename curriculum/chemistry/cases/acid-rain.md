---
id: acid-rain
module: cases
category: planet
uses: [reacting-masses, balancing-equations]
title: Where acid rain comes from
summary: Coal holds a little sulfur. Follow it from 1 tonne of coal up a power-station chimney and down as sulfuric acid in the rain, and see how much a scrubber can stop.
level: intermediate
minutes: 7
requires: []
---

# Where acid rain comes from

## Why this matters

Acid rain eats marble buildings, strips leaves and kills fish in lakes. Most of it starts as a few percent of sulfur in coal. Two balanced equations and the three-step reacting-mass method tell you how much acid one tonne of coal can make.

## Metrics (HUD)

| key  | label          | meaning                                 |
| ---- | -------------- | --------------------------------------- |
| s    | Sulfur         | sulfur in 1 tonne of coal               |
| so2  | Sulfur dioxide | sulfur dioxide made when it burns       |
| acid | Sulfuric acid  | the most sulfuric acid it can turn into |

## Storyboard

Model for the whole case: 1 tonne (1000 kg) of coal with 2 % sulfur (a typical figure; much Indian coal has less, about 0.5 %). Kit masses: S 32.1, O 16.0, H 1.0, Ca 40.1, C 12.0, so $\ce{SO2}$ 64.1, $\ce{H2SO4}$ 98.1, $\ce{CaCO3}$ 100.1, $\ce{CaSO4}$ 136.2. The method cards are as in the reacting-masses lesson (`card`s joined by arrow `segment`s). The power station, chimney, smoke, cloud and rain are math-2d `rect`, `circle`, `polygon` and `segment`.

### Step 1 · Smoke to rain · problem

**Title:** How much acid can 1 tonne of coal make?

**Scene:** Left: a power station (`rect`) with a tall chimney, a coal heap “1 tonne of coal, 2 % sulfur”, and smoke rising. An arrow “$\ce{SO2}$ drifts” to a rain cloud on the right with falling rain. Right: “$\ce{SO2}$ made: ? kg” and “sulfuric acid in the rain: ? kg” (tone `unknown`).

**Body:**

A coal power station burns its fuel in air. Coal holds a little sulfur: say <b>2 %</b> of its mass (a typical figure; much Indian coal has less, about 0.5 %). The sulfur burns to sulfur dioxide gas, which drifts off and turns into sulfuric acid in the clouds.

From <b>1 tonne</b> of coal, how much sulfur dioxide goes up the chimney, and how much acid can come down in the rain?

**Callout (concept):** Clean rain is already slightly acidic, about pH 5.6, from dissolved carbon dioxide. Rain more acidic than that is called acid rain; it can reach about pH 4.

**Changes:** `+ power station and coal` · `+ smoke drifting to a rain cloud` · `+ two unknown masses`

**Metrics:** s = ? · so2 = ? · acid = ?

### Step 2 · Two equations · technique

**Title:** From sulfur to sulfuric acid, balanced

**Scene:** − the picture. Top: “$\ce{S + O2 -> SO2}$”, caption “1. the sulfur burns in the furnace”. Then “$\ce{2SO2 + O2 + 2H2O -> 2H2SO4}$”, caption “2. in the clouds it becomes sulfuric acid”. `table` counting atoms in equation 2: atom | left | right: S | 2 | 2; O | 4 + 2 + 2 = 8 | 8; H | 4 | 4. Bottom: “2 % of 1000 kg = 20 kg of sulfur” (tone `result`).

**Body:**

First the sulfur burns: $\ce{S + O2 -> SO2}$. One S and two O on each side, so it is already balanced. In the clouds, sulfur dioxide meets more oxygen and water: $\ce{SO2 + O2 + H2O -> H2SO4}$ has 5 O on the left but only 4 on the right.

Doubling the sulfur dioxide, the water and the acid balances it: $\ce{2SO2 + O2 + 2H2O -> 2H2SO4}$. Either way, <b>each sulfur atom ends up in one $\ce{H2SO4}$</b>. And 2 % of 1000 kg of coal is 20 kg of sulfur.

**Callout (concept):** This is the overall change. In real air it happens in several smaller steps, but the atoms add up to the same thing.

**Changes:** `− the picture` · `+ the two balanced equations` · `+ atom count` · `+ 20 kg of sulfur`

**Metrics:** s = 20 kg · so2 = ? · acid = ?

### Step 3 · Your guess · predict

**Title:** 20 kg of sulfur burns. How much SO₂?

**Scene:** Top: “$\ce{S + O2 -> SO2}$”. A `card` “20 kg of sulfur”, an arrow “burns in air”, and a `card` “? kg of $\ce{SO2}$” (tone `unknown`).

**Body:**

The equation says one sulfur atom makes one sulfur dioxide molecule. The masses in the kit's periodic table are S = 32.1 and O = 16.0.

**Interaction:** `predict`

- Question: "20 kg of sulfur burns completely. What mass of sulfur dioxide is made?"
- "20 kg: the sulfur only changes form" — hint: "Each sulfur atom picks up two oxygen atoms from the air. Their mass is added to the gas."
- "Less than 20 kg: some burns away" — hint: "Burning never destroys atoms. Every sulfur atom is still there, now joined to oxygen."
- "About 40 kg" ✓
- "64 kg: sulfur dioxide is 64 g/mol" — hint: "64.1 g is the mass of one mole. You have 20 kg of sulfur, which is not 1 mole: work out the moles first."

**After the reveal:** "<b>About 40 kg</b>: twice the mass of the sulfur. Each sulfur atom (32.1) picks up two oxygen atoms (2 × 16.0 = 32.0) from the air, so the gas weighs about twice as much." The second card shows “40 kg of $\ce{SO2}$” (tone `result`).

**Changes:** `− the equations and table` · `+ sulfur card → ? card` · `~ (after you answer) 40 kg`

**Metrics:** s = 20 kg · so2 = ? (after the reveal: 40 kg) · acid = ?

### Step 4 · Moles to masses · derive

**Title:** Mass → moles → mole ratio → mass

**Scene:** Two rows of method `card`s. Row “sulfur dioxide”: “20 000 g S” → ÷ 32.1 → “623 mol S” → × 1 (1 : 1) → “623 mol $\ce{SO2}$” → × 64.1 → “39.9 kg $\ce{SO2}$”. Row “sulfuric acid”: “20 000 g S” → ÷ 32.1 → “623 mol S” → × 1 (1 : 1) → “623 mol $\ce{H2SO4}$” → × 98.1 → “61.1 kg $\ce{H2SO4}$”. Bottom: “1 tonne of coal → 40 kg $\ce{SO2}$ → up to 61 kg $\ce{H2SO4}$” (tone `result`).

**Body:**

Use the three steps from the reacting-masses lesson. 20 kg is 20 000 g, and $20\,000 \div 32.1 = 623$ mol of sulfur. The ratio is 1 : 1, so 623 mol of sulfur dioxide: $623 \times 64.1 = 39\,900$ g, about <b>40 kg</b>.

Every sulfur atom can end up in one $\ce{H2SO4}$, so the same 623 mol gives at most $623 \times 98.1 = 61\,100$ g: up to <b>61 kg of sulfuric acid</b> from one tonne of coal.

**Callout (warn):** The chimney gas weighs more than the sulfur that burned: 40 kg from 20 kg. Burning never makes mass vanish; oxygen from the air joins on. That is why the acid weighs three times as much as the sulfur.

**Changes:** `− the guess` · `+ two rows of method cards` · `+ 40 kg and 61 kg`

**Metrics:** s = 20 kg · so2 = 40 kg · acid = up to 61 kg

### Step 5 · Cleaner coal · explore

**Title:** Drag the sulfur in the coal

**Scene:** Top: “1 tonne of coal with 2 % sulfur”. Three bars, 4.5 scene units per kg: “sulfur” 20 kg, “$\ce{SO2}$” 39.9 kg, “$\ce{H2SO4}$” 61.1 kg, each with its value. Below: “every 1 kg of sulfur: 2.0 kg $\ce{SO2}$, up to 3.1 kg $\ce{H2SO4}$” and “a big power station, about 10 000 t of coal a day: about 399 t of $\ce{SO2}$ a day”.

**Body:**

Drag the sulfur content of the coal. The masses of sulfur dioxide and acid follow it exactly: half the sulfur, half the gas.

A large coal power station burns about <b>10 000 tonnes</b> of coal a day, so even low-sulfur coal sends many tonnes of sulfur dioxide up its chimney every day.

**Interaction:** `slider` sulfur in the coal, 0.5 to 3 %, step 0.5, start 2. Bars, values and metrics update.

| sulfur %      | 0.5  | 1.0  | 1.5  | 2.0  | 2.5  | 3.0  |
| ------------- | ---- | ---- | ---- | ---- | ---- | ---- |
| S (kg)        | 5    | 10   | 15   | 20   | 25   | 30   |
| SO₂ (kg)      | 10.0 | 20.0 | 30.0 | 39.9 | 49.9 | 59.9 |
| H₂SO₄ (kg)    | 15.3 | 30.6 | 45.8 | 61.1 | 76.4 | 91.7 |
| SO₂ a day (t) | 100  | 200  | 300  | 399  | 499  | 599  |

**Changes:** `− the method cards` · `+ sulfur slider` · `+ three mass bars`

**Metrics:** s = live · so2 = live · acid = live (“up to …”)

### Step 6 · Scrubbing the smoke · insight

**Title:** Limestone traps sulfur dioxide

**Scene:** Top: “$\ce{2CaCO3 + 2SO2 + O2 -> 2CaSO4 + 2CO2}$”, caption “limestone + sulfur dioxide + oxygen → gypsum + carbon dioxide”. Left: `panel` “Trapping 40 kg of $\ce{SO2}$”: “623 mol of $\ce{SO2}$”, “ratio $\ce{CaCO3 : SO2}$ = 2 : 2 = 1 : 1”, “limestone: 623 × 100.1 g = 62.4 kg”, “gypsum: 623 × 136.2 g = 84.9 kg”. Right: a scrubber (`rect`) with a dashed spray, “scrubber”, “wet limestone”, gas arrows in and out to a chimney.

**Body:**

Power stations can trap sulfur dioxide before it leaves. In a <b>scrubber</b>, the smoke passes through a spray of wet, powdered limestone (calcium carbonate).

The balanced equation shows one $\ce{CaCO3}$ for every $\ce{SO2}$. Trapping 40 kg of sulfur dioxide takes about <b>62 kg of limestone</b> and makes about 85 kg of gypsum, which can be used in plaster and cement.

**Callout (insight):** Many countries now limit the sulfur dioxide from coal power stations. Scrubbers like this one are the main way they meet the limit.

**Changes:** `− the slider and bars` · `+ the scrubber equation` · `+ limestone and gypsum masses`

**Metrics:** s = 20 kg · so2 = 40 kg · acid = up to 61 kg

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** A row of `card`s: “1 t of coal, 2 % S” → × 2 % → “20 kg S” → × 64.1 ÷ 32.1 → “40 kg $\ce{SO2}$” → × 98.1 ÷ 64.1 → “61 kg $\ce{H2SO4}$”. Below: “a scrubber: 1 $\ce{CaCO3}$ traps 1 $\ce{SO2}$”.

**Body:**

- Sulfur in coal burns to sulfur dioxide: $\ce{S + O2 -> SO2}$.
- In the clouds it becomes sulfuric acid: $\ce{2SO2 + O2 + 2H2O -> 2H2SO4}$, balanced with whole molecules.
- Mass → moles → mole ratio → mass: 20 kg of sulfur gives 40 kg of sulfur dioxide and up to 61 kg of sulfuric acid.
- Products weigh more than the sulfur, because oxygen (and water) join on.
- A limestone scrubber traps one $\ce{SO2}$ for every $\ce{CaCO3}$.
- Chemistry used: reacting masses; balancing equations.

**Callout (insight):** Low-sulfur coal and scrubbers have cut acid rain sharply in Europe and North America since the 1980s.

**Changes:** `− the scrubber` · `+ the whole chain on cards`

**Metrics:** s = 20 kg · so2 = 40 kg · acid = up to 61 kg

## Visuals needed

- Power station, chimney, smoke, cloud, rain and scrubber from math-2d `rect`, `circle`, `polygon` and `segment`; method cards from `card` and `segment`.

## Numbers (checked with python3)

- 2 % of 1000 kg = 20 kg S. $20\,000 \div 32.1 = 623$ mol. $\ce{SO2}$: $623 \times 64.1 = 39\,940$ g ≈ 39.9 kg ≈ 40 kg. $\ce{H2SO4}$: $623 \times 98.1 = 61\,120$ g ≈ 61.1 kg.
- Ratios $64.1 / 32.1 = 2.00$; $98.1 / 32.1 = 3.06$; $98.1 / 64.1 = 1.53$ (so 40 kg × 1.53 = 61 kg).
- Slider: S = 10 × % kg; table as above. 10 000 t a day: $\ce{SO2}$ (kg per tonne) × 10 000 ÷ 1000 = × 10 t.
- Scrubber: $\ce{2CaCO3 + 2SO2 + O2 -> 2CaSO4 + 2CO2}$ balances (Ca 2, C 2, S 2, O 6 + 4 + 2 = 12 = 8 + 4). $623 \times 100.1 = 62.4$ kg; $623 \times 136.2 = 84.9$ kg.
- $\ce{2SO2 + O2 + 2H2O -> 2H2SO4}$: S 2 = 2; O 4 + 2 + 2 = 8 = 8; H 4 = 4. Unbalanced version: O 5 vs 4.
