---
id: haber-fertiliser
module: cases
category: industry
uses: [haber-process, le-chatelier]
title: 'Bread from air: making fertiliser'
summary: About half the food on Earth grows with nitrogen pulled from the air. Follow one 45 kg bag of urea back to the hydrogen it needs, and the carbon dioxide that hydrogen costs.
level: intermediate
minutes: 7
requires: []
---

# Bread from air: making fertiliser

## Why this matters

The Haber process lesson works out the conditions: 450 °C, 200 atm, iron, about 15 % per pass. This case follows the ammonia out of the plant and into a bag of urea on an Indian farm, and asks what that bag costs in hydrogen and carbon dioxide. The answer is the reason "green hydrogen" is in the news.

## Metrics (HUD)

| key | label    | meaning                                                  |
| --- | -------- | -------------------------------------------------------- |
| nh3 | Ammonia  | ammonia needed for one 45 kg bag of urea                 |
| h2  | Hydrogen | hydrogen needed for that ammonia                         |
| co2 | CO₂ made | carbon dioxide made with that hydrogen (chemistry alone) |

## Storyboard

Model for the whole case: one 45 kg bag of urea (the standard bag size in India). Kit masses H 1.0, C 12.0, N 14.0, O 16.0, so urea $\ce{CO(NH2)2}$ 60.0, $\ce{NH3}$ 17.0, $\ce{N2}$ 28.0, $\ce{H2}$ 2.0, $\ce{CO2}$ 44.0 g/mol. Haber values exactly as in the lesson: 450 °C, 200 atm, iron catalyst, about 15 % per pass, ΔH = −92 kJ/mol, 28 t $\ce{N2}$ + 6 t $\ce{H2}$ → 34 t $\ce{NH3}$. Typical figures (energy per tonne, real-plant CO₂, India's urea use) are labelled as typical or estimates. The plant, bag and field are math-2d `rect`, `segment` and `text`; method cards are as in the reacting-masses lesson.

### Step 1 · Bread from air · problem

**Title:** What does one bag of urea really cost?

**Scene:** Left: a green field strip on the ground line and a bag (`rect`) "urea / 45 kg", caption "a 45 kg bag of urea". Right: "air: 78 % $\ce{N2}$" with an arrow down into an "ammonia plant" box; "natural gas + steam" with an arrow up into it; an arrow from the plant to the bag. Below: "hydrogen needed: ? kg" and "$\ce{CO2}$ made: ? kg" (tone `unknown`).

**Body:**

A farmer in Punjab spreads a <b>45 kg bag of urea</b> on a wheat field. Urea is the fertiliser Indian farmers use most: about 35 million tonnes a year. Its nitrogen came from the air, through the Haber process.

Nitrogen from the air is free. The hydrogen is not: it is made from natural gas, and that makes carbon dioxide. How much hydrogen does one bag need, and how much $\ce{CO2}$ comes with it?

**Callout (concept):** Researchers estimate that about half the people alive today eat food grown with nitrogen from the Haber process.

**Changes:** `+ a field and a bag of urea` · `+ the ammonia plant` · `+ two unknown masses`

**Metrics:** nh3 = ? · h2 = ? · co2 = ?

### Step 2 · Air to urea · technique

**Title:** From air to ammonia to urea

**Scene:** − the picture. "$\ce{N2 + 3H2 <=> 2NH3}$", caption "1. Haber process: 450 °C, 200 atm, iron catalyst, about 15 % per pass". "$\ce{2NH3 + CO2 -> CO(NH2)2 + H2O}$", caption "2. urea plant: ammonia + carbon dioxide → urea + water". `table` atom | left | right: N 2 | 2; H 6 | 4 + 2 = 6; C 1 | 1; O 2 | 1 + 1 = 2. Bottom: "pure urea: 28.0 ÷ 60.0 = 47 % nitrogen (bags say 46 %)" (tone `result`).

**Body:**

First the Haber process, from the lesson: $\ce{N2 + 3H2 <=> 2NH3}$, ΔH = −92 kJ/mol. Le Chatelier says cold and high pressure give the most ammonia, but cold is too slow, so plants run at <b>450 °C and 200 atm</b> with iron. About 15 % reacts per pass; the rest is recycled.

Then ammonia meets carbon dioxide to make urea, $\ce{CO(NH2)2}$. Count the atoms: both equations balance. Urea is a solid that is easy to bag, and almost half its mass is nitrogen.

**Callout (concept):** Taking the liquid ammonia out of the converter also pulls the equilibrium to the right, as Le Chatelier predicts.

**Changes:** `− the picture` · `+ the two balanced equations` · `+ atom count` · `+ 47 % nitrogen`

**Metrics:** nh3 = ? · h2 = ? · co2 = ?

### Step 3 · One bag in moles · derive

**Title:** What goes into one bag?

**Scene:** Title "the ammonia in one bag". A row of method `card`s: "45 kg urea" → ÷ 60.0 → "750 mol urea" → × 2 (2 : 1) → "1500 mol $\ce{NH3}$" → × 17.0 → "25.5 kg $\ce{NH3}$". From the 1500 mol card two arrows down: ÷ 2 → "750 mol $\ce{N2}$ = 21 kg"; × 3 ÷ 2 → "2250 mol $\ce{H2}$ = 4.5 kg". Bottom: "one bag: 21 kg $\ce{N2}$ + 4.5 kg $\ce{H2}$ → 25.5 kg $\ce{NH3}$" (tone `result`) and "the lesson's plant: 28 t + 6 t → 34 t, the same 28 : 6 : 34".

**Body:**

Urea is 60.0 g/mol, so 45 kg is $45\,000 \div 60.0 = 750$ mol. Each urea holds two N atoms, from two $\ce{NH3}$: 1500 mol of ammonia, $1500 \times 17.0 = 25\,500$ g, <b>25.5 kg</b>.

From $\ce{N2 + 3H2 -> 2NH3}$, 1500 mol of ammonia needs 750 mol of nitrogen (21 kg) and 2250 mol of hydrogen: $2250 \times 2.0 = 4500$ g, <b>4.5 kg of hydrogen</b>. It is the same 28 : 6 : 34 as the lesson's 28 t of nitrogen.

**Callout (tip):** Check with mass: 21 kg + 4.5 kg = 25.5 kg. Atoms are not made or lost.

**Changes:** `− the equations` · `+ method cards for one bag` · `+ 21 kg N₂ and 4.5 kg H₂`

**Metrics:** nh3 = 25.5 kg · h2 = 4.5 kg · co2 = ?

### Step 4 · Where's the cost? · predict

**Title:** Where does the energy go?

**Scene:** "Which job uses most of the energy?", caption "four jobs in an ammonia plant". Four `card`s in a 2 × 2 grid (tone `blue`): "nitrogen from air", "hydrogen from gas", "squeeze: 200 atm", "heat: 450 °C". After the reveal: "hydrogen from gas" turns `result`, the others `muted`; below, "most of the natural gas goes into making hydrogen", "the Haber step gives heat out: 46 kJ per mol of $\ce{NH3}$", "about 2.7 GJ per tonne, used to warm the incoming gas".

**Body:**

An ammonia plant does four big jobs. A typical modern one uses about 30 GJ of energy for every tonne of ammonia (a typical figure for a natural-gas plant).

**Interaction:** `predict`

- Question: "Which job uses most of the energy in an ammonia plant?"
- "Getting nitrogen out of the air" — hint: "Air is 78 % nitrogen, and it costs little to separate. The hard part is the other gas."
- "Making the hydrogen" ✓
- "Squeezing the gases to 200 atm" — hint: "The compressors use a lot of power, but less than the natural gas that goes into making hydrogen."
- "Heating the converter to 450 °C" — hint: "The Haber reaction is exothermic (ΔH = −92 kJ/mol). Once running, it keeps itself hot."

**After the reveal:** "<b>Making the hydrogen.</b> Natural gas is both the raw material and the fuel for it, and it is most of the 30 GJ. The Haber step itself gives heat out: 92 ÷ 2 = 46 kJ per mole of ammonia, about 2.7 GJ per tonne, which warms the incoming gas."

**Changes:** `− the method cards` · `+ four jobs on cards` · `~ (after you answer) the hydrogen card lights up`

**Metrics:** nh3 = 25.5 kg · h2 = 4.5 kg · co2 = ?

### Step 5 · CO₂ from hydrogen · derive

**Title:** The carbon dioxide in a bag of urea

**Scene:** "$\ce{CH4 + 2H2O -> CO2 + 4H2}$", caption "methane + steam → carbon dioxide + hydrogen (about 800–900 °C, nickel catalyst)", check "C: 1 = 1 H: 4 + 4 = 8 = 8 O: 2 = 2". Left: `panel` "CO₂ for one bag of urea": "one bag needs 4.5 kg $\ce{H2}$ = 2250 mol", "$\ce{CO2 : H2}$ = 1 : 4 → 2250 ÷ 4 = 562.5 mol", "562.5 × 44.0 g = 24.75 kg ≈ 25 kg" (highlighted), "lesson's plant: 6 t $\ce{H2}$ → 33 t $\ce{CO2}$". Right: the urea bag, "25 kg of $\ce{CO2}$", "for 45 kg of urea". Bottom: "1 tonne of ammonia: at least 0.97 t of $\ce{CO2}$" (tone `result`).

**Body:**

Most hydrogen is made from methane and steam: $\ce{CH4 + 2H2O -> CO2 + 4H2}$ (this is the overall change of two steps). Every 4 $\ce{H2}$ come with one $\ce{CO2}$.

One bag needs 2250 mol of hydrogen, so $2250 \div 4 = 562.5$ mol of $\ce{CO2}$: $562.5 \times 44.0 = 24\,750$ g, about <b>25 kg of $\ce{CO2}$</b> for 45 kg of urea. The lesson's plant, making 34 t of ammonia, gives 33 t of it.

**Callout (concept):** That is the chemistry alone. Real plants also burn gas to heat the steam reformer, so they give out roughly twice as much: about 2 t of CO₂ per tonne of ammonia (a typical figure).

**Changes:** `− the four jobs` · `+ the methane–steam equation` · `+ 25 kg of CO₂ per bag`

**Metrics:** nh3 = 25.5 kg · h2 = 4.5 kg · co2 = at least 25 kg

### Step 6 · Hydrogen sources · explore

**Title:** Change where the hydrogen comes from

**Scene:** Top: the equation for the chosen source and a caption. "$\ce{CO2}$ for one 45 kg bag of urea": two bars (3 scene units per kg) "chemistry alone" and "typical real plant", with values. Below: "every bag: 4.5 kg of hydrogen, 25.5 kg of ammonia", a line for India's 35 million tonnes a year, and a note.

| source              | equation                               | chemistry alone | typical real plant | India, 35 Mt urea a year        | note                                                    |
| ------------------- | -------------------------------------- | --------------- | ------------------ | ------------------------------- | ------------------------------------------------------- |
| natural gas (start) | $\ce{CH4 + 2H2O -> CO2 + 4H2}$         | 25 kg           | about 51 kg        | at least 19 million t of CO₂    | most of the world's hydrogen is made this way today     |
| coal                | $\ce{C + 2H2O -> CO2 + 2H2}$ (overall) | 50 kg           | about 102 kg       | at least 38.5 million t of CO₂  | most ammonia plants in China use coal                   |
| water + solar       | $\ce{2H2O -> 2H2 + O2}$                | 0 kg            | close to 0         | almost no CO₂ from the hydrogen | it needs about 50 kWh of electricity per kg of hydrogen |

Captions: "natural gas + steam: 1 $\ce{CO2}$ for every 4 $\ce{H2}$" · "coal + steam, overall: 1 $\ce{CO2}$ for every 2 $\ce{H2}$" · "splitting water with wind or solar electricity: no $\ce{CO2}$".

**Body:**

Switch the source of the hydrogen. The bag still needs the same 4.5 kg, but the carbon dioxide changes a lot.

Coal holds less hydrogen than methane, so each $\ce{H2}$ costs twice the $\ce{CO2}$. Splitting water with wind or solar electricity makes <b>green hydrogen</b> with almost none, but it needs a lot of cheap clean electricity.

**Callout (insight):** India's National Green Hydrogen Mission aims to make hydrogen from water with renewable power, partly for fertiliser.

**Interaction:** `toggle` "Hydrogen from": natural gas (start) · coal · water + solar. Equation, caption, bars, values, India line, note and the co2 metric update.

**Changes:** `− the working` · `+ source toggle` · `+ two CO₂ bars`

**Metrics:** nh3 = 25.5 kg · h2 = 4.5 kg · co2 = live (at least 25 kg / at least 50 kg / close to 0)

### Step 7 · Borrowed CO₂ · insight

**Title:** Does urea lock the carbon dioxide away?

**Scene:** Top: "$\ce{2NH3 + CO2 -> CO(NH2)2 + H2O}$", caption "at the factory: one 45 kg bag takes in 33 kg of $\ce{CO2}$". Middle: "urea plant" box → bag "urea / 45 kg" → field strip "moist soil" with two arrows rising, "33 kg of $\ce{CO2}$ comes back out". Below: "$\ce{CO(NH2)2 + H2O -> 2NH3 + CO2}$", caption "in the field, within a few days, urea breaks down again". Bottom: "making ammonia: about 2 % of the world's energy, over 1 % of its $\ce{CO2}$".

**Body:**

The urea plant takes in carbon dioxide: 750 mol, <b>33 kg per bag</b>. It looks as if the fertiliser soaks up the gas made with the hydrogen.

But in moist soil, an enzyme turns urea back into ammonia and carbon dioxide within a few days. The 33 kg goes back into the air. Plants then use the nitrogen, which was the point all along.

**Callout (warn):** Urea only borrows its carbon dioxide; it does not store it. The real climate cost of fertiliser is the CO₂ from making the hydrogen, plus the fuel burned to make it.

**Changes:** `− the toggle and bars` · `+ factory → bag → field` · `+ urea breaking down`

**Metrics:** nh3 = 25.5 kg · h2 = 4.5 kg · co2 = at least 25 kg

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** A row of `card`s: "45 kg urea" → moles × 2 → "25.5 kg $\ce{NH3}$" → 3 H₂ per 2 NH₃ → "4.5 kg $\ce{H2}$" → 1 CO₂ per 4 H₂ → "25 kg $\ce{CO2}$". Below: "Haber: 450 °C, 200 atm, iron, about 15 % per pass, the rest recycled" and "cleaner hydrogen → cleaner fertiliser" (tone `result`).

**Body:**

- The Haber process, $\ce{N2 + 3H2 <=> 2NH3}$, at 450 °C and 200 atm with iron, feeds about half the world.
- Ammonia and carbon dioxide make urea: $\ce{2NH3 + CO2 -> CO(NH2)2 + H2O}$. One 45 kg bag is made from 25.5 kg of ammonia.
- That needs 4.5 kg of hydrogen. Made from methane, it costs at least 25 kg of $\ce{CO2}$; coal doubles it; green hydrogen from water avoids it.
- Urea's own $\ce{CO2}$ is released again in the soil.
- Chemistry used: the Haber process; Le Chatelier's principle.

**Callout (insight):** The nitrogen is free; the hydrogen is the cost. Cleaner hydrogen is the key to cleaner fertiliser.

**Changes:** `− the cycle` · `+ the whole chain on cards`

**Metrics:** nh3 = 25.5 kg · h2 = 4.5 kg · co2 = at least 25 kg

## Visuals needed

- Plant, bag, field and arrows from math-2d `rect`, `segment` and `text`; method cards from `card` and `segment`; CO₂ bars from `rect`.

## Numbers (checked with python3)

- Urea $\ce{CO(NH2)2}$: 12.0 + 16.0 + 2 × (14.0 + 2.0) = 60.0 g/mol; N = 28.0 / 60.0 = 46.7 % ≈ 47 % (commercial urea is sold as 46 % N).
- One bag: 45 000 ÷ 60.0 = 750 mol urea → 1500 mol $\ce{NH3}$ × 17.0 = 25.5 kg. $\ce{N2}$ 750 mol × 28.0 = 21.0 kg; $\ce{H2}$ 2250 mol × 2.0 = 4.5 kg; 21 + 4.5 = 25.5. Lesson ratio 28 : 6 : 34 × 0.75 = 21 : 4.5 : 25.5.
- Per tonne of $\ce{NH3}$: 58 800 mol; $\ce{N2}$ 0.82 t, $\ce{H2}$ 0.18 t (README anchor). Haber heat 46 kJ/mol × 58 800 = 2.7 GJ.
- $\ce{CH4 + 2H2O -> CO2 + 4H2}$ (C 1 = 1; H 4 + 4 = 8 = 8; O 2 = 2): 2250 ÷ 4 = 562.5 mol × 44.0 = 24.75 kg ≈ 25 kg per bag; 6 t $\ce{H2}$ = 3.0 × 10⁶ mol → 7.5 × 10⁵ mol × 44.0 = 33 t; per tonne $\ce{NH3}$ 0.97 t.
- $\ce{C + 2H2O -> CO2 + 2H2}$ (C 1; H 4 = 4; O 2 = 2): 2250 ÷ 2 × 44.0 = 49.5 kg ≈ 50 kg per bag.
- $\ce{2H2O -> 2H2 + O2}$ balances (H 4, O 2).
- Typical real plants (estimates): about 2 t CO₂ per t NH₃ (gas), about 4 t (coal): × 25.5 kg = 51 kg and 102 kg per bag.
- India, about 35 Mt urea a year (recent years): × 24.75/45 = 19.25 Mt CO₂ (gas, chemistry alone), × 49.5/45 = 38.5 Mt (coal).
- Urea making: $\ce{2NH3 + CO2 -> CO(NH2)2 + H2O}$ (N 2; H 6 = 4 + 2; C 1; O 2 = 1 + 1): 750 mol $\ce{CO2}$ × 44.0 = 33 kg per bag. Breakdown $\ce{CO(NH2)2 + H2O -> 2NH3 + CO2}$ (C 1; O 2; N 2; H 6) releases the same 33 kg.
- Typical figures: about 30 GJ per tonne for a modern gas plant; ammonia making about 2 % of world energy and about 1.3 % of CO₂ (IEA estimate); about half the world's people fed by Haber nitrogen (published estimate); electrolysis about 50 kWh per kg of hydrogen.
