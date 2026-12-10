---
id: salt-and-ice-kulfi
module: cases
category: kitchen
uses: [colligative-properties, changes-of-state]
title: Making kulfi colder with salt
summary: Ice on its own can’t freeze kulfi, but ice with a few handfuls of salt can. The salt makes the ice melt, and melting pulls heat out of everything around it.
level: intermediate
minutes: 6
requires: []
---

# Making kulfi colder with salt

## Why this matters

A kulfi seller’s matka, or an old hand-cranked ice-cream churn, freezes sweet milk with nothing but ice and coarse salt. Ice alone stops at 0 °C, which is not cold enough. Two ideas from the course explain the trick: salt lowers the freezing point of water (colligative properties), and melting takes in heat (changes of state).

## Metrics (HUD)

| key   | label            | meaning                                         |
| ----- | ---------------- | ----------------------------------------------- |
| temp  | Ice and salt     | the temperature of the ice and brine in the pot |
| fp    | Brine freezes at | the freezing point of the salty water           |
| kulfi | Kulfi            | runny, freezing or frozen                       |

## Storyboard

Pictures: the matka is a polygon pot (tone `accent`) with rect ice cubes (tone `blue`), two cone-shaped kulfi moulds (tone `muted`) and small salt grains (`counter`s). The thermometer runs from 5 °C to −25 °C (11 scene units per degree); its red column keeps the id `col` and slides between steps. The graph plots the fall in freezing point against grams of salt per kg of water. Constants as in the course: $K_f = 1.86$ °C kg/mol, $\ce{NaCl}$ 58.5 g/mol, $i = 2$; ice 2.1 J/(g °C); melting 334 J/g. Typical values: kulfi mix starts to freeze at about −3 °C; a well-salted matka reaches about −10 °C.

### Step 1 · The kulfi matka · problem

**Title:** How can ice freeze something colder than itself?

**Scene:** Left: the matka "matka (clay pot)" with 14 ice cubes, 8 salt grains and two moulds "kulfi moulds". Right: `panel` (title "In the matka"): "ice on its own: 0 °C", "kulfi mix freezes: about −3 °C", "ice + coarse salt: ? °C". Top: "How cold does salted ice get, and why?" (tone `unknown`).

**Body:**

A kulfi seller packs metal moulds of sweet, thickened milk into a clay pot, a <b>matka</b>, full of crushed ice and coarse salt (sodium chloride, $\ce{NaCl}$).

Ice on its own sits at 0 °C. But the sugar in kulfi mix means it only starts to freeze at about −3 °C (a typical value). So how does salted ice get the pot below 0 °C, and how cold can it go?

**Callout (concept):** Heat always flows from hotter to colder. Kulfi can only freeze if what surrounds it is colder than −3 °C.

**Changes:** `+ the matka with ice and moulds` · `+ salt on the ice` · `+ the question`

**Metrics:** temp = ? · fp = ? · kulfi = runny

### Step 2 · Your guess · predict

**Title:** What does salt do to the temperature of ice?

**Scene:** Thermometer reading 0 °C with marks "ice alone: 0 °C" and "kulfi freezes: −3 °C" (tone `given`). Right: "Salt on the ice:" and a big "?" (tone `unknown`).

**Body:**

The ice in the matka is melting slowly at 0 °C. Now you throw two big handfuls of salt over it and stir. Guess before you read on.

**Interaction:** `predict`

- Question: "You stir salt into ice at 0 °C. The temperature…"
- "stays at 0 °C: melting ice always stays at 0 °C" — hint: "Pure ice melts at 0 °C. Salt changes the water around the ice, and with it the melting temperature."
- "rises: salt melts ice, so it must warm it" — hint: "Melting takes heat in. With no flame, that heat has to come from the ice and the water themselves."
- "falls below 0 °C" ✓
- "stays at 0 °C, but the ice lasts longer" — hint: "Salted ice melts faster, not slower. Watch the thermometer."

**After the reveal:** "It gets <b>colder than 0 °C</b>: about −10 °C in a well-salted matka (a typical reading). The ice melts faster, yet the thermometer falls. The next steps show why." The column falls to −10 °C with the mark "ice + salt: about −10 °C" (tone `result`); right: "colder than 0 °C", "cold enough to freeze kulfi".

**Changes:** `− the matka` · `+ a thermometer at 0 °C` · `~ (after you answer) the reading falls`

**Metrics:** temp = 0 °C, then ? · fp = ? · kulfi = runny (after the reveal: temp = about −10 °C · kulfi = freezing)

### Step 3 · Salt makes brine · insight

**Title:** Salty water freezes below 0 °C

**Scene:** Left: a close-up box, "ice" (a 6 × 4 lattice of blue water molecules) beside "salty water (brine)" (9 loose water molecules and 3 $\ce{Na+}$ / $\ce{Cl-}$ pairs); arrows "joining" (toward the ice) and "leaving"; a legend "water", $\ce{Na+}$, $\ce{Cl-}$. Right: `panel` (title "The brine’s freezing point"): "100 g of salt per kg of water", "$100 \div 58.5 = 1.71$ mol/kg", "ions: $i = 2$", "$\Delta T_f = 2 \times 1.86 \times 1.71$", "$= 6.4$ °C", "brine freezes at −6.4 °C".

**Body:**

Ice always has a thin film of liquid water on it. The salt dissolves in that film and makes <b>brine</b>, salty water. In water the salt splits into ions: $\ce{NaCl(s) -> Na+(aq) + Cl-(aq)}$.

The ions get in the way of water molecules joining the ice, so the brine freezes below 0 °C. With 100 g of salt per kg of water it freezes at −6.4 °C. At 0 °C the ice is warmer than that, so it <b>keeps melting</b>.

**Callout (tip):** This is the same sum as salt on an icy road: $\Delta T_f = i \, K_f \, m$, with $K_f = 1.86$ °C kg/mol for water and $i = 2$ for salt.

**Changes:** `− the thermometer` · `+ a close-up of ice beside brine` · `+ the freezing-point working`

**Metrics:** temp = 0 °C, melting · fp = −6.4 °C · kulfi = runny

### Step 4 · Melting takes heat · derive

**Title:** The melting ice pulls heat out of everything

**Scene:** Left: three boxes stacked, "kulfi mix" (top), "melting ice / needs 334 J per gram" (middle), "the rest of the ice and brine" (bottom); red arrows "heat" from the top and bottom boxes into the middle one; under them "both lose heat, so both get colder". Right: `panel` (title "Where the heat comes from"): "melt 1 g of ice: 334 J", "cool 1 kg of ice by 10 °C:", "$2.1 \times 1000 \times 10 = 21\,000$ J", "$21\,000 \div 334 \approx 63$ g melts", "the other 94 % is 10 °C colder".

**Body:**

Melting 1 g of ice takes 334 J of heat. In the matka there is no flame, so the melting ice <b>takes that heat from what it touches</b>: the kulfi mix, the brine and the rest of the ice. They all get colder.

A little melting goes a long way. Cooling 1 kg of ice by 10 °C takes out $2.1 \times 1000 \times 10 = 21\,000$ J, and $21\,000 \div 334 \approx 63$ g. Melting only about 63 g of ice cools the rest by 10 °C. It stops at the brine’s freezing point, where ice and brine balance again.

**Callout (warn):** Salt doesn’t heat the ice to melt it, and it doesn’t carry any “cold” of its own. The melting itself soaks up heat, so salted ice gets colder, not warmer.

**Changes:** `− the close-up` · `+ heat flowing into the melting ice` · `+ the heat working`

**Metrics:** temp = falling to −6.4 °C · fp = −6.4 °C · kulfi = freezing

### Step 5 · More salt · explore

**Title:** How much salt does kulfi need?

**Scene:** Left: axes, x "salt per kg of water (g)" 0–350, y "fall in freezing point (°C)" 0–25; the formula line $2 \times 1.86 \times g \div 58.5$ (tone `blue`, "formula"); a dashed line at 3 °C "kulfi freezes (−3 °C)" (tone `given`); a dot at the slider’s value. Right: `panel` (title "Salt in the brine"): "salt: … g per kg of water", "$m = … \div 58.5 = …$ mol/kg", "$\Delta T_f = 2 \times 1.86 \times …$", "brine freezes at … °C", "kulfi: …".

**Body:**

Slide the salt. Each 50 g per kg of water lowers the freezing point by about 3.2 °C, and the matka cools until it reaches that temperature.

With no salt the ice stays at 0 °C and the kulfi stays runny. Around 50 g per kg it only just passes −3 °C; at 100 g and more, the brine is <b>cold enough to freeze the kulfi</b> well.

**Callout (tip):** Strong brines are past the formula’s best range, so the higher readings are estimates. The next step compares them with measured values.

**Interaction:** `slider` salt per kg of water, 0 to 300 g, step 50, start 100. The dot, panel and metrics update. Values: 0 → 0 °C (stays runny), 50 → −3.2 °C (freezes slowly), 100 → −6.4 °C, 150 → −9.5 °C, 200 → −12.7 °C, 250 → −15.9 °C, 300 → −19.1 °C (freezes).

**Changes:** `− the heat diagram` · `+ a freezing-point graph` · `+ slider: salt per kg of water`

**Metrics:** temp = live · fp = live · kulfi = live

### Step 6 · Why −21 °C · insight

**Title:** Why brine stops at about −21 °C

**Scene:** The graph again, plus measured freezing points (tone `error`, "measured") at 52.6, 111, 176, 250 and 304 g per kg; a dashed wall at 304 g, "saturated". Right: `panel` (title "The limit"): "saturated: 304 g per kg water", "that is 5.2 mol/kg", "formula: $2 \times 1.86 \times 5.2 = 19$ °C", "measured: freezes at −21 °C", "more salt stays undissolved".

**Body:**

Water can only dissolve so much salt: about 304 g per kg of water in this cold. That <b>saturated</b> brine freezes at −21 °C, ice and salt crystals together. More salt stays undissolved, so the matka can’t get colder.

The formula gives $2 \times 1.86 \times 5.2 \approx 19$ °C, a freezing point of about −19 °C. That is close but not exact: the measured value is −21 °C. In strong brine the ions crowd each other, and the simple formula is only an estimate.

**Callout (insight):** A real matka rarely gets that cold: heat leaks in from the warm air, and not all the salt dissolves. A hand-cranked ice-cream churn works the same way, with its can turning in ice and salt.

**Changes:** `− the slider` · `+ measured freezing points` · `+ the saturation limit`

**Metrics:** temp = down to −21 °C · fp = −21 °C (saturated) · kulfi = frozen

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The thermometer at −21 °C with marks "plain ice: 0 °C", "kulfi freezes: −3 °C", "100 g salt per kg: −6.4 °C", "saturated brine: −21 °C". Right: `panel`: "salt + wet ice → brine", "brine freezes below 0 °C", "$\Delta T_f = i \, K_f \, m$", "melting takes 334 J per g", "that heat leaves the kulfi", "floor: about −21 °C".

**Body:**

- Salt dissolves in the wet film on ice and makes <b>brine</b>, which freezes below 0 °C: $\Delta T_f = i \, K_f \, m$.
- Ice at 0 °C is warmer than the brine’s freezing point, so it keeps melting.
- Melting takes <b>334 J per gram</b>; with no flame, that heat comes out of the ice, the brine and the kulfi, so they all get colder.
- Saturated brine freezes at about <b>−21 °C</b>, the coldest salt and ice can get.
- Chemistry used: colligative properties; changes of state.

**Callout (insight):** Road salt works the other way round: there the air is the cold part, and the salt makes the ice melt into brine that won’t refreeze.

**Changes:** `− the graph` · `+ the thermometer with four marks` · `+ the rules`

**Metrics:** temp = down to −21 °C · fp = −21 °C (saturated) · kulfi = frozen

## Checks

- 100 ÷ 58.5 = 1.709 mol/kg; 2 × 1.86 × 1.709 = 6.36 → −6.4 °C (as in colligative-properties).
- Slider: 2 × 1.86 × g ÷ 58.5 = 0.0636 g → 50: 3.18, 150: 9.54, 200: 12.72, 250: 15.90, 300: 19.08 °C. Kulfi (−3 °C) needs more than 3 × 58.5 ÷ 3.72 = 47 g per kg.
- 2.1 × 1000 × 10 = 21 000 J; 21 000 ÷ 334 = 62.9 ≈ 63 g (6.3 % of 1 kg).
- Saturated brine (eutectic): 23.3 % NaCl by mass = 23.3 ÷ 76.7 = 0.304 kg per kg water; 304 ÷ 58.5 = 5.20 mol/kg; 2 × 1.86 × 5.20 = 19.3 °C; measured −21.1 °C.
- Measured freezing points of NaCl solutions (CRC Handbook): 5 % (52.6 g/kg) −3.05 °C, 10 % (111) −6.56 °C, 15 % (176) −10.89 °C, 20 % (250) −16.46 °C, 23.3 % (304) −21.1 °C.
- $\ce{NaCl(s) -> Na+(aq) + Cl-(aq)}$: Na 1 = 1, Cl 1 = 1, charge 0 = 0.

## Visuals needed

- Matka from `polygon`, ice cubes from `rect`, moulds as triangle `polygon`s, salt grains as small `counter`s.
- Thermometer built from `rect`, `circle`, `segment` ticks and `text` (no kit thermometer).
- `axes` + `plot` + `point` for the freezing-point graph; measured points as a second `plot` with `point`s.
