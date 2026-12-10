---
id: baking-soda-cake
module: cases
category: kitchen
uses: [molar-gas-volume, reacting-masses]
title: Why a cake rises
summary: One teaspoon of baking soda puffs up a whole cake. Count the carbon dioxide it makes, and see why buttermilk doubles it.
level: intermediate
minutes: 6
requires: []
---

# Why a cake rises

## Why this matters

A cake rises because bubbles of carbon dioxide fill the batter. Reacting masses turn 5 g of baking soda into moles of gas, and the molar gas volume turns those moles into litres. The same method shows why recipes pair baking soda with buttermilk or curd: the acid doubles the gas.

## Metrics (HUD)

| key | label          | meaning                                  |
| --- | -------------- | ---------------------------------------- |
| n   | Baking soda    | moles of $\ce{NaHCO3}$                   |
| co2 | Carbon dioxide | moles of $\ce{CO2}$ made                 |
| V   | Gas volume     | volume of $\ce{CO2}$ at RTP (or in oven) |

## Storyboard

Model and numbers (checked with python3): $M(\ce{NaHCO3}) = 23.0 + 1.0 + 12.0 + 3 \times 16.0 = 84.0$ g/mol. 5 g (about one level teaspoon, a typical value) $= 0.0595$ mol. Heated alone, $\ce{2NaHCO3 -> Na2CO3 + H2O + CO2}$ (Na 2 = 2, H 2 = 2, C 2 = 1 + 1, O 6 = 3 + 1 + 2): 0.0298 mol $\ce{CO2}$, $\times 24 = 0.714$ dm³ at RTP (0.71). With an acid, $\ce{NaHCO3 + H+ -> Na+ + H2O + CO2}$ (charge +1 = +1): 0.0595 mol, 1.43 dm³. RTP = 20 °C, 24 dm³/mol, as in `molar-gas-volume`. Oven 180 °C: $453 \div 293 = 1.546$; $0.714 \times 1.546 = 1.10$ dm³, $1.43 \times 1.546 = 2.21$ dm³. Slider 1–10 g: 10 g gives 1.43 dm³ alone, 2.86 dm³ with acid.

### Step 1 · A teaspoon of soda · problem

**Title:** How much gas does a teaspoon of baking soda make?

**Scene:** A cake tin (open `polygon`, x 60–340, y 226–370) with pale batter (`rect`, tone `given`) a third full, "cake batter, before baking" under it, "how much gas?" (tone `unknown`) above. Right: `panel` "What we know": "baking soda, $\ce{NaHCO3}$: 5 g", "about one level teaspoon", "molar mass: 84.0 g/mol", "carbon dioxide: ? dm³" (highlighted).

**Body:**

A cake recipe asks for one level teaspoon of baking soda, about 5 g (a typical amount). In the oven the batter fills with tiny bubbles of <b>carbon dioxide</b> gas, and the cake rises.

Baking soda is sodium hydrogencarbonate, $\ce{NaHCO3}$, a white powder. <b>How many litres of gas can 5 g of it make?</b>

**Callout (concept):** Baking soda is also called sodium bicarbonate, or meetha soda in Indian kitchens. It is not the same as baking powder; you will meet that later.

**Changes:** `+ a tin of cake batter` · `+ what we know and what we want`

**Metrics:** n = ? · co2 = ? · V = ?

### Step 2 · Heated alone · derive

**Title:** Heat alone: two units make one carbon dioxide

**Scene:** − the tin. Top: "$\ce{2NaHCO3 -> Na2CO3 + H2O + CO2}$". A row of `counter`s: two grey units "2 $\ce{NaHCO3}$" → an orange "$\ce{Na2CO3}$", a small blue "$\ce{H2O}$" and a teal "$\ce{CO2}$"; "one $\ce{CO2}$ for every two" (tone `error`). Below: `panel` "Heated alone": "$5 \div 84.0 = 0.0595$ mol of $\ce{NaHCO3}$", "ratio 2 : 1, so $0.0595 \div 2 = 0.0298$ mol of $\ce{CO2}$", "$0.0298 \times 24 = 0.71$ dm³ at RTP" (highlighted).

**Body:**

Heat breaks baking soda down: $\ce{2NaHCO3 -> Na2CO3 + H2O + CO2}$. It takes <b>two</b> units of $\ce{NaHCO3}$ to make one molecule of carbon dioxide.

Follow the steps from reacting masses. Mass to moles: $5 \div 84.0 = 0.0595$ mol. Mole ratio 2 : 1: $0.0298$ mol of $\ce{CO2}$. Moles to volume at room temperature and pressure: $0.0298 \times 24 = 0.71$ dm³.

**Callout (tip):** The molar gas volume, 24 dm³ per mole, is for room temperature and pressure (RTP, 20 °C). The oven is hotter; step 6 deals with that.

**Changes:** `− the tin` · `+ the equation` · `+ two units of baking soda and what they make` · `+ the working`

**Metrics:** n = 0.0595 mol · co2 = 0.0298 mol · V = 0.71 dm³

### Step 3 · Add buttermilk · predict

**Title:** With buttermilk in the batter, how much gas?

**Scene:** − units and working. `chart` "carbon dioxide (dm³ at RTP)": "heated alone" 0.71 (grey), "with an acid" dashed with "?". Right: a `glass` beaker of buttermilk, "buttermilk: sour," / "it holds lactic acid". After the reveal the second bar fills to 1.43 (green) and "$\ce{NaHCO3 + H+ -> Na+ + H2O + CO2}$" appears at the bottom.

**Body:**

Many recipes mix baking soda with buttermilk, curd or lemon juice. All of these are sour: they contain an <b>acid</b>.

The acid reacts with the baking soda as soon as they get wet. How much carbon dioxide do the same 5 g of baking soda make now?

**Interaction:** `predict` "With an acid, 5 g of baking soda makes…"

- "the same 0.71 dm³: it is the same 5 g of soda" — hint: "Same soda, different reaction. Heat alone needs two $\ce{NaHCO3}$ for each $\ce{CO2}$. Check the ratio with an acid."
- "less: the acid cancels out the soda" — hint: "The acid does use up the soda, and that reaction is what makes the gas. Fizz is carbon dioxide escaping."
- "twice as much, 1.43 dm³" ✓
- "more, but only a few drops" — hint: "Gases fill a lot of space: every mole fills 24 dm³ at room temperature. Work out the moles first."

**After the reveal:** "<b>Twice as much: 1.43 dm³.</b> With an acid, every unit of $\ce{NaHCO3}$ gives one carbon dioxide: $\ce{NaHCO3 + H+ -> Na+ + H2O + CO2}$. None of its carbon is left behind in sodium carbonate."

**Changes:** `− the working` · `+ the gas from heating alone` · `+ a beaker of buttermilk` · `~ (after you answer) the gas with an acid`

**Metrics:** n = 0.0595 mol · co2 = ? · V = ? (after the reveal: 0.0595 mol, 1.43 dm³)

### Step 4 · One for one · derive

**Title:** With an acid, every unit gives one carbon dioxide

**Scene:** − chart and beaker. Top: "$\ce{NaHCO3 + H+ -> Na+ + H2O + CO2}$". The same two grey units, "+ 2 $\ce{H+}$" over the arrow, now give two teal "2 $\ce{CO2}$", "+ 2 $\ce{Na+}$ + 2 $\ce{H2O}$", "one $\ce{CO2}$ for each" (tone `result`). `panel` "With an acid": "$5 \div 84.0 = 0.0595$ mol of $\ce{NaHCO3}$", "ratio 1 : 1, so 0.0595 mol of $\ce{CO2}$", "$0.0595 \times 24 = 1.43$ dm³ at RTP" (highlighted), "twice as much as heating alone".

**Body:**

The acid gives hydrogen ions, $\ce{H+}$. Each one takes a $\ce{NaHCO3}$ apart into a sodium ion, water and one carbon dioxide. The mole ratio is <b>1 : 1</b>.

So 0.0595 mol of baking soda makes 0.0595 mol of $\ce{CO2}$, and $0.0595 \times 24 = 1.43$ dm³ at RTP. That is <b>twice</b> the 0.71 dm³ from heating alone.

**Callout (warn):** More soda is not always more rise. Without enough acid, the extra soda breaks down by heat alone: half its gas is lost, and it leaves washing soda, $\ce{Na2CO3}$, in the cake, with a soapy, bitter taste and a yellow colour.

**Changes:** `− chart and beaker` · `+ the acid equation` · `~ the two units now make two carbon dioxides` · `+ the working`

**Metrics:** n = 0.0595 mol · co2 = 0.0595 mol · V = 1.43 dm³

### Step 5 · More or less soda · explore

**Title:** Gas grows in step with the soda

**Scene:** − units and working. `chart` of carbon dioxide (dm³ at RTP, 0–3) "heated alone" and "with an acid" for the chosen mass. Right: `panel` "Baking soda": "mass: 5 g", "$5 \div 84.0 = 0.0595$ mol", "alone: $\div 2 \times 24 = 0.71$ dm³", "acid: $\times 24 = 1.43$ dm³"; "1 level teaspoon: about 5 g" (muted).

**Body:**

Drag the slider to change the mass of baking soda, from 1 g to 10 g. Watch both volumes of carbon dioxide.

Double the soda and both volumes double: the gas is always in proportion to the moles. With an acid you always get twice the gas of heating alone.

**Interaction:** `slider` Baking soda (g), 1–10, step 0.5, start 5. The bars, the panel and the metrics update: moles $= m \div 84.0$, alone $\div 2 \times 24$, with acid $\times 24$.

**Changes:** `− the units and the working` · `+ the gas for a mass you choose`

**Metrics:** n = live · co2 = live (with an acid) · V = live (with an acid)

### Step 6 · In the hot oven · insight

**Title:** In the oven the gas swells even more

**Scene:** − slider and chart. The tin again, the batter risen above the rim and full of bubbles, "in a 180 °C oven". `panel` "Hot gas takes more room": "$180 + 273 = 453$ K; $20 + 273 = 293$ K", "$453 \div 293 = 1.55$", "alone: $0.71 \times 1.55 = 1.1$ dm³", "acid: $1.43 \times 1.55 = 2.2$ dm³" (highlighted).

**Body:**

The 24 dm³ per mole is for 20 °C. A gas spreads out as it warms: at the same pressure its volume grows in step with its temperature in kelvin (°C + 273).

In a 180 °C oven, the gas takes $453 \div 293 = 1.55$ times as much room. So 0.71 dm³ becomes <b>about 1.1 dm³</b>, and 1.43 dm³ becomes <b>about 2.2 dm³</b>. Steam from the batter’s water helps it rise too.

**Callout (insight):** Baking powder is baking soda with a dry acid already mixed in. Once it is wet, every $\ce{NaHCO3}$ gives one $\ce{CO2}$, with no buttermilk needed.

**Changes:** `− the slider and chart` · `+ the cake, risen` · `+ the working for 180 °C`

**Metrics:** n = 0.0595 mol · co2 = 0.0595 mol · V = about 2.2 dm³ at 180 °C

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The risen cake, "a risen cake", and a `panel` "Rules": "Baking soda is $\ce{NaHCO3}$, 84.0 g/mol", "Alone: 2 $\ce{NaHCO3}$ give 1 $\ce{CO2}$", "With an acid: each gives 1 $\ce{CO2}$", "5 g: 0.71 dm³ alone, 1.43 dm³ with acid", "Hot gas swells: × 1.55 at 180 °C".

**Body:**

- Baking soda, $\ce{NaHCO3}$ (84.0 g/mol), makes carbon dioxide gas that lifts the cake.
- Heated alone, $\ce{2NaHCO3 -> Na2CO3 + H2O + CO2}$: 5 g gives 0.0298 mol, 0.71 dm³ at RTP.
- With an acid such as buttermilk, each $\ce{NaHCO3}$ gives one $\ce{CO2}$: 1.43 dm³, twice as much.
- In a hot oven the gas swells further, to about 1.1 or 2.2 dm³.
- Chemistry used: molar gas volume; reacting masses.

**Callout (insight):** Mass to moles, the mole ratio, then moles to volume: the same three steps work for any gas made in any reaction.

**Changes:** `− the working` · `+ the rules`

**Metrics:** n = 0.0595 mol · co2 = 0.0298 or 0.0595 mol · V = 0.71 or 1.43 dm³

## Visuals needed

- Cake tin: open `polygon`; batter: a `rect` that rises (same id); bubbles: small `counter`s. Units: labelled `counter`s. Volumes: `chart`. Buttermilk: `glass` beaker.
