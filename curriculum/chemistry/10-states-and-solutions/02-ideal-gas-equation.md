---
id: ideal-gas-equation
module: 10-states-and-solutions
title: pV = nRT
summary: A lighter loses 0.24 g of gas that fills a 100 cm³ syringe. One equation tells you how many moles that is, and which gas was inside.
level: intermediate
minutes: 9
requires: [gas-laws]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# pV = nRT

## Why this matters

You can't count gas molecules, and weighing a gas is awkward. But measure its pressure, volume and temperature, and one equation, $pV = nRT$, tells you how many moles you have. Weigh the gas too and you get its molar mass, which tells you what the gas is. This is how chemists identified gases long before modern instruments.

## Goals

1. Combine the gas laws into $pV \div T$ = constant for a fixed amount of gas (ticks at step 2)
2. Explain why equal volumes of gases at the same temperature and pressure hold equal numbers of moles (ticks at step 3)
3. Find $R$ and write the ideal gas equation, $pV = nRT$ (ticks at step 4)
4. Use $pV = nRT$ with the right units to find moles and molar mass (ticks at step 7)

## Misconceptions this lesson fixes

- **A heavier gas packs more molecules into the same space** → at the same temperature and pressure, equal volumes hold equal numbers of molecules, whatever the gas (step 3).
- **Smaller molecules fit more into a flask** → gas molecules are tiny compared with the gaps between them, so their size hardly matters (step 3).
- **Any units will do in pV = nRT** → leaving cm³ or °C in the equation gives a molar mass of 0.058 or 4 g/mol in place of 58 g/mol (step 7).

## Metrics (HUD)

| key | label       | meaning                       |
| --- | ----------- | ----------------------------- |
| p   | Pressure    | pressure of the gas           |
| V   | Volume      | volume of the gas             |
| T   | Temperature | temperature, in kelvin        |
| n   | Amount      | amount of gas, in moles (mol) |

Checked values (python3). One mole: $101.3 \times 22.4 \div 273 = 8.31$; $101.3 \times 24.0 \div 293 = 8.30$; $202.6 \times 12.0 \div 293 = 8.30$; $50.7 \times 48.0 \div 293 = 8.31$; all about 8.3. 1 kPa × 1 dm³ = 1000 Pa × 0.001 m³ = 1 J. Rigid 24.0 dm³ flask at 293 K: $p = n \times 8.31 \times 293 \div 24.0$ = 101, 203, 304, 406 kPa for n = 1, 2, 3, 4 mol. Lighter: $n = 101 \times 0.100 \div (8.31 \times 293) = 0.00415$ mol; $M = 0.24 \div 0.00415 = 57.9$, about 58 g/mol; $\ce{C4H10}$ = 4 × 12.0 + 10 × 1.0 = 58.0. Mistakes: V = 100 (cm³) gives n = 4.15 mol and M = 0.058 g/mol; T = 20 (°C) gives n = 0.0608 mol and M = 3.95, about 4 g/mol. Densities at RTP: butane 58 ÷ 24.0 = 2.4 g/dm³, air 29 ÷ 24.0 = 1.2 g/dm³, methane 16 ÷ 24.0 = 0.67 g/dm³. Practice: $2.00 \times 8.31 \times 300 \div 10.0 = 498.6$ kPa; $101 \times 4.8 \div (8.31 \times 293) = 0.199$ mol; 50 cm³; $n = 101 \times 0.48 \div (8.31 \times 293) = 0.0199$, $M = 0.64 \div 0.0199 = 32.1$; $14\,200 \div 58 = 245$ mol, $\times 24.0 = 5880$ dm³.

## Storyboard

### Step 1 · Gas from a lighter · problem

**Title:** Which gas is inside a lighter?

**Scene:** Left: a lighter (`rect`, tone `blue`, x 60–110, y 150–270) with a valve on top; a tube (`segment`) from the valve to the tip of a gas syringe lying sideways (barrel `rect` x 200–500, y 110–170, 3 units per cm³; scale 20–100 cm³ under it), filled with gas (`particleBox`, no outline) up to the plunger at 100 cm³; plunger rod and thumb pad on the right. Label "100 cm³ of gas" above the barrel. Below: a `panel` (x 200, y 230, w 420) titled "Measured": "Mass lost by the lighter: 0.24 g", "Volume of gas: 100 cm³", "at 20 °C and 101 kPa", "Molar mass: ? g/mol".

**Body:**

A teacher weighs a disposable lighter, lets some of its gas out into a gas syringe, then weighs the lighter again. It is 0.24 g lighter, and the syringe holds 100 cm³ of gas at 20 °C and 101 kPa.

How many moles of gas is that? And how heavy is one mole of it? The answer tells you which gas is inside.

**Callout (warn):** Lighter gas burns easily. This is done by a teacher, in a well-aired room, with no flames anywhere nearby.

**Changes:** `+ lighter and gas syringe` · `+ the measurements` · `+ the question`

**Metrics:** p = 101 kPa · V = 100 cm³ · T = 20 °C · n = ?

### Step 2 · Three laws, one rule · derive

**Title:** pV ÷ T stays the same

**Scene:** The lighter, syringe and panel go. A `table` (x 90, y 70, columns 140, 140, 140, 160) for one mole of gas: header "p (kPa) · V (dm³) · T (K) · pV ÷ T"; rows "101.3 · 22.4 · 273 · 8.3", "101.3 · 24.0 · 293 · 8.3", "202.6 · 12.0 · 293 · 8.3", "50.7 · 48.0 · 293 · 8.3" (last column highlighted). Under it, `text` "$\dfrac{p_1 V_1}{T_1} = \dfrac{p_2 V_2}{T_2}$" (size 26).

**Body:**

Boyle's law says pV stays the same when T is fixed. Charles's law says V ÷ T stays the same when p is fixed. Put them together: for a fixed amount of gas, <b>pV ÷ T stays the same</b>, whatever you change.

Look at one mole of gas squeezed, stretched, warmed and cooled. pV ÷ T comes out at about 8.3 every time.

**Callout (tip):** This combined gas law handles a change of pressure and temperature at once, like a balloon rising into thin, cold air.

**Changes:** `− lighter, syringe and card` · `+ table for one mole` · `+ the combined gas law`

**Metrics:** p = changes · V = changes · T = changes · n = 1 mol

### Step 3 · Same space, same count · predict

**Title:** Hydrogen or carbon dioxide: which has more molecules?

**Scene:** The table and equation go. Two gas jars drawn as boxes (`particleBox`, heat 2, lid, 10 particles each): left x 90–330, y 110–350, small particles (r 6, tone `blue`) labelled "24.0 dm³ of $\ce{H2}$" underneath; right x 470–710, same size, big particles (r 12, tone `error`) labelled "24.0 dm³ of $\ce{CO2}$". Above both: "RTP: 20 °C, 1 atm". Under each before the reveal: "molecules: ?" (tone `unknown`); after the reveal: "1 mol: $6.02 \times 10^{23}$" (tone `result`) under both, and the masses "2.0 g" and "44.0 g".

**Body:**

Two jars, each holding 24.0 dm³ of gas at RTP. One holds hydrogen, $\ce{H2}$, the lightest gas. The other holds carbon dioxide, $\ce{CO2}$, whose molecules are 22 times heavier and much bigger. Which jar holds more molecules?

After the reveal:

They hold the <b>same number</b>: one mole each. A gas molecule is tiny compared with the empty space around it, so its size barely matters. And at the same temperature, heavy molecules move more slowly but hit as hard on average, so the same number of them gives the same pressure.

The hydrogen jar's gas weighs 2.0 g; the carbon dioxide jar's gas weighs 44.0 g. Same count, different masses. This is <b>Avogadro's law</b>.

**Changes:** `− table and equation` · `+ a jar of hydrogen and a jar of carbon dioxide` · `~ (after you answer) one mole in each`

**Metrics:** p = 1 atm · V = 24.0 dm³ each · T = 293 K · n = ? (after the reveal: n = 1 mol each)

**Interaction:** `predict`: "24.0 dm³ of $\ce{H2}$ and 24.0 dm³ of $\ce{CO2}$, both at RTP. Which holds more molecules?" Choices: (a) "the $\ce{CO2}$: its molecules are heavier" (b) "the $\ce{H2}$: its molecules are smaller, so more fit in" (c) "they hold the same number" ✔ (d) "you can't tell without weighing them". Hint for (a): "Heavier molecules make the gas heavier, but a gas's pressure depends on how many particles hit the walls, not how heavy each is." Hint for (b): "Gas molecules are tiny compared with the gaps between them, so their size hardly changes how many fit." Hint for (d): "You met this in the molar gas volume lesson: one mole of any gas fills 24.0 dm³ at RTP."

### Step 4 · Meet R · derive

**Title:** pV = nRT

**Scene:** The jars go. Left: a `panel` (x 60, y 70, w 400) titled "One mole at STP": "$pV \div T = 101.3 \times 22.4 \div 273$", "$= 8.31$", "call it $R$", "$n$ moles: $n$ times the volume", "$pV \div T = nR$". Right: big `text` "$pV = nRT$" (size 40, tone `result`) at (620, 150), and under it a small `table` (x 490, y 220, columns 60, 220): "p · pressure (kPa)", "V · volume (dm³)", "n · amount (mol)", "R · 8.31 J/(mol K)", "T · temperature (K)".

**Body:**

For one mole, pV ÷ T is the same for every gas: $101.3 \times 22.4 \div 273 = 8.31$. This number is the <b>gas constant</b>, $R = 8.31$ J/(mol K).

Two moles fill twice the volume, so pV ÷ T is twice as big; n moles give n × R. Multiply both sides by T and you get the <b>ideal gas equation</b>: $pV = nRT$.

**Callout (tip):** With p in kPa and V in dm³, pV comes out in joules, because 1 kPa × 1 dm³ = 1000 Pa × 0.001 m³ = 1 J. Pa with m³ works too. Mixing kPa with m³ does not.

**Changes:** `− the jars` · `+ the working for R` · `+ the ideal gas equation and its symbols`

**Metrics:** p = kPa · V = dm³ · T = K · n = mol

### Step 5 · Pump in more · explore

**Title:** More moles in the same flask

**Scene:** The panel, equation and table go. Left: a rigid steel flask drawn as a box (`particleBox`, x 60–360, y 90–390, lid, heat 2, motion lines) with 6 particles per mole; label "24.0 dm³ at 293 K" above it. Right: a `panel` (x 410, y 110, w 360) titled "$p = nRT \div V$": "$p = n \times 8.31 \times 293 \div 24.0$", "$n$ = 1 mol", "$p$ = 101 kPa" (highlighted). A slider sets the amount: 1, 2, 3 or 4 mol.

**Body:**

A rigid flask holds 24.0 dm³ at 20 °C (293 K). Pump in more gas and watch the pressure.

One mole gives 101 kPa, about 1 atm. Two moles give 203 kPa, and four moles 406 kPa. Twice the particles make <b>twice the hits</b> on the walls each second, so the pressure is proportional to the amount.

**Callout (insight):** That is how a bicycle pump works: each stroke pushes more moles of air into the same tyre, so the pressure climbs.

**Changes:** `− the working for R` · `+ a rigid flask of gas` · `+ slider for the amount` · `+ p = nRT ÷ V card`

**Metrics:** p = 101 kPa · V = 24.0 dm³ · T = 293 K · n = 1 mol (live: 2 mol → 203 kPa; 3 → 304; 4 → 406)

**Interaction:** `slider`: amount, 1–4 mol in steps of 1 (starts at 1). The particles, card and metrics update live.

### Step 6 · Which gas? · technique

**Title:** The gas is butane

**Scene:** The flask and card go. Left: the structural formula of butane (`molecule`, letters mode: four C atoms in a row, each with H atoms above and below and one H at each end) at (180, 200), labelled "butane, $\ce{C4H10}$". Right: a `panel` (x 350, y 70, w 420) titled "Lighter gas": "$n = pV \div RT$", "$n = 101 \times 0.100 \div (8.31 \times 293)$", "$n = 0.00415$ mol", "$M = 0.24 \div 0.00415 = 58$ g/mol" (highlighted), "$\ce{C4H10}$: 4 × 12.0 + 10 × 1.0 = 58.0".

**Body:**

Rearrange $pV = nRT$ to $n = pV \div RT$. Put in p = 101 kPa, V = 100 cm³ = 0.100 dm³ and T = 20 + 273 = 293 K: the syringe holds 0.00415 mol.

Molar mass is mass ÷ moles: $0.24 \div 0.00415 = 58$ g/mol. Butane, $\ce{C4H10}$, has a molar mass of 4 × 12.0 + 10 × 1.0 = 58.0 g/mol. The lighter holds <b>butane</b>.

**Callout (concept):** Molar mass (M) is the mass of one mole, in g/mol. You can find it for any gas by weighing it and measuring p, V and T.

**Changes:** `− the flask and card` · `+ butane's structure` · `+ the working for the lighter gas`

**Metrics:** p = 101 kPa · V = 0.100 dm³ · T = 293 K · n = 0.00415 mol

### Step 7 · Unit traps · insight

**Title:** Two ways to get it badly wrong

**Scene:** The molecule and panel go. A `panel` (x 120, y 70, w 560) titled with the case shows the working, and a big `text` at (400, 330) shows the molar mass, tone `result` when right and `error` when wrong. A `toggle` picks the case:

- **Right units:** "V = 0.100 dm³, T = 293 K", "$n = 101 \times 0.100 \div (8.31 \times 293) = 0.00415$ mol", "$M = 0.24 \div 0.00415$"; big text "M = 58 g/mol: butane".
- **cm³ left in:** "V = 100 (cm³), T = 293 K", "$n = 101 \times 100 \div (8.31 \times 293) = 4.15$ mol", "$M = 0.24 \div 4.15$"; big text "M = 0.058 g/mol: lighter than any atom!".
- **°C left in:** "V = 0.100 dm³, T = 20 (°C)", "$n = 101 \times 0.100 \div (8.31 \times 20) = 0.0608$ mol", "$M = 0.24 \div 0.0608$"; big text "M = 4 g/mol: that would be helium".

**Body:**

Switch between the cases. The same measurements give three very different answers, and only one is right.

Leave the volume in cm³ and you get 1000 times too many moles. Leave the temperature in °C and you get about 15 times too many. Neither is a mistake you can spot from the arithmetic, only from the units.

**Callout (warn):** Before using $pV = nRT$, convert: p to kPa, V to dm³ (divide cm³ by 1000) and T to kelvin (add 273). Then R = 8.31 fits.

**Changes:** `− molecule and working` · `+ switch: right units, cm³ left in, °C left in`

**Metrics:** p = 101 kPa · V = 0.100 dm³ · T = 293 K · n = 0.00415 mol (cm³ left in: V = 100 (wrong) · n = 4.15 mol; °C left in: T = 20 (wrong) · n = 0.0608 mol)

**Interaction:** `toggle`: "Right units" (starts here), "cm³ left in", "°C left in". The working, the answer and the metrics change.

### Step 8 · Heavier than air · insight

**Title:** Why a gas leak sinks to the floor

**Scene:** The toggle and panel go. Three gas jars (`glass` jar, w 80, h 140, base at y 330) at x 140, 330 and 520, labelled "methane", "air" and "butane (LPG)"; each with a `particleBox` inside of the same 8 particles (tones `blue`, `muted`, `error`) and its density above: "0.67 g/dm³", "1.2 g/dm³", "2.4 g/dm³". Right: a `panel` (x 600, y 110, w 170) titled "At RTP": "density", "$= M \div 24.0$", "g per dm³". At the bottom, `text` "same moles in each jar, different masses" (size 17).

**Body:**

Every jar holds the same number of moles, so the jar with the heaviest molecules holds the densest gas. At RTP, one mole fills 24.0 dm³, so density = M ÷ 24.0. Butane: 58 ÷ 24.0 = 2.4 g/dm³. Air: 29 ÷ 24.0 = 1.2 g/dm³.

Cooking gas (LPG) is mostly butane and propane, about twice as dense as air. A leak <b>sinks</b> and collects near the floor. Open doors and windows, and don't touch any switch or flame. Natural gas (methane, 16 g/mol) is lighter than air and rises.

**Callout (insight):** From $pV = nRT$: density = mass ÷ volume = $pM \div RT$. Denser at high pressure, thinner when hot.

**Changes:** `− the switch` · `+ jars of methane, air and butane` · `+ densities`

**Metrics:** p = 1 atm · V = 24.0 dm³ per mol · T = 293 K · n = same in each jar

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The jars go. Big `text` "$pV = nRT$" (size 40, tone `result`) at (400, 110). Below it a `panel` (x 160, y 170, w 480): "$R = 8.31$ J/(mol K)", "p in kPa, V in dm³, T in K", "$n = pV \div RT$", "$M$ = mass ÷ $n$".

**Body:**

- For a fixed amount of gas, <b>pV ÷ T stays the same</b>: the gas laws in one rule.
- Equal volumes of any gases at the same temperature and pressure hold <b>equal numbers of moles</b>.
- The <b>ideal gas equation</b> is $pV = nRT$, with $R = 8.31$ J/(mol K).
- Use kPa, dm³ and kelvin (or Pa, m³ and kelvin). Then $n = pV \div RT$, and molar mass = mass ÷ n.

**Callout (next):** Next: what pressure and temperature really are, at the level of the molecules, and how fast air molecules fly.

**Changes:** `− the jars` · `+ the equation and how to use it`

**Metrics:** p = kPa · V = dm³ · T = K · n = pV ÷ RT

## Recap

- For a fixed amount of gas, $p_1 V_1 \div T_1 = p_2 V_2 \div T_2$.
- Avogadro's law: equal volumes of gases at the same temperature and pressure contain equal numbers of moles.
- $pV = nRT$, with $R = 8.31$ J/(mol K); use kPa, dm³ and K.
- Molar mass of a gas = mass ÷ $n$, with $n = pV \div RT$.

## Practice

1. 2.00 mol of gas is in a 10.0 dm³ container at 300 K. What is its pressure? — **Answer:** about 499 kPa — _Why:_ $p = nRT \div V = 2.00 \times 8.31 \times 300 \div 10.0 = 498.6$ kPa.
2. How many moles of gas are in 4.8 dm³ at 101 kPa and 20 °C? — **Answer:** about 0.20 mol — _Why:_ $n = 101 \times 4.8 \div (8.31 \times 293) = 0.199$ mol.
3. A gas fills 50 cm³ at 100 kPa and 300 K. The pressure doubles to 200 kPa and the temperature doubles to 600 K. What is its volume now? — **Answer:** 50 cm³ — _Why:_ $V_2 = 50 \times (100 \div 200) \times (600 \div 300) = 50$ cm³: the two changes cancel.
4. 0.64 g of a gas fills 480 cm³ at 101 kPa and 20 °C. Find its molar mass. Which gas could it be? — **Answer:** 32 g/mol; oxygen, $\ce{O2}$ — _Why:_ $n = 101 \times 0.480 \div (8.31 \times 293) = 0.0199$ mol, and $0.64 \div 0.0199 = 32$ g/mol.
5. A home LPG cylinder holds 14.2 kg of butane (58 g/mol), as a liquid under pressure. What volume would it fill as a gas at RTP? — **Answer:** about 5900 dm³ (5.9 m³) — _Why:_ $14\,200 \div 58 = 245$ mol, and $245 \times 24.0 = 5880$ dm³.

## Visuals needed

- `particleBox`: gas inside a syringe, jars of $\ce{H2}$ and $\ce{CO2}$ with different particle sizes, a rigid flask whose particle count follows n.
- `molecule`: butane in letters mode, built from a spec (no preset).
- `glass` (jar): methane, air and butane jars.
- `syringe` (built from `rect`, `segment`, `text`): a sideways gas syringe fed from a lighter.
- `table`, `panel`, `text`: the one-mole table, the working, the equation.

## Next up

`kinetic-theory`: why one equation fits every gas, from molecules flying and bouncing, and how temperature sets their speed.
