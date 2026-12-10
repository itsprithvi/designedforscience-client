---
id: colligative-properties
module: 10-states-and-solutions
title: 'Salt on roads, sugar in syrup: colligative properties'
summary: Salt melts ice on a road at −5 °C, and sugar syrup boils hotter than 100 °C. Both come from one idea, and it depends only on how many particles you dissolve.
level: intermediate
minutes: 10
requires: [vapour-pressure]
curricula: [CBSE 12, ISC 12, TN HSC 1]
---

# Salt on roads, sugar in syrup: colligative properties

## Why this matters

In Shimla and Kashmir, road workers scatter salt on icy roads, and the ice melts even below 0 °C. In a kitchen, sugar syrup for gulab jamun boils above 100 °C. A dissolved substance raises the boiling point and lowers the freezing point of water, and the size of the change depends only on how many particles are dissolved, not what they are. Such properties are called colligative.

## Goals

1. Explain why a solute raises the boiling point, using vapour pressure (ticks at step 2)
2. Use $\Delta T_b = K_b \, m$ and $\Delta T_f = K_f \, m$ with molality (ticks at step 4)
3. Count particles: salt splits into ions, so $\Delta T = i \, K \, m$ (ticks at step 5)
4. Work out the freezing point of salty water on a road (ticks at step 6)

## Misconceptions this lesson fixes

- **A mole of anything dissolved has the same effect** → salt splits into two ions, so a mole of salt gives twice the change of a mole of sugar (step 5).
- **Heavier or bigger solute particles change the boiling point more** → only the number of particles counts (step 5).
- **A pinch of salt makes cooking water boil much hotter** → 10 g of salt in a litre raises it by under 0.2 °C (step 7).

## Metrics (HUD)

| key | label          | meaning                                         |
| --- | -------------- | ----------------------------------------------- |
| m   | Molality       | moles of solute per kg of water                 |
| i   | Particles each | particles each formula unit gives in water      |
| dT  | Change         | rise in boiling point or fall in freezing point |
| T   | New point      | the new boiling or freezing point               |

Checked values (python3). $K_b = 0.512$ °C kg/mol and $K_f = 1.86$ °C kg/mol for water. 1 kg of water $= 1000 \div 18.0 = 55.6$ mol. Sugar boiling points, $100 + 0.512 m$: $m = 0, 0.5, 1, 1.5, 2$ → 100, 100.26, 100.51, 100.77, 101.02 °C. Freezing: $1.86 \times 1 = 1.86$; salt $2 \times 1.86 \times 1 = 3.72$. Road: $100 \div 58.5 = 1.71$ mol in 1 kg; $2 \times 1.86 \times 1.71 = 6.36$ °C → −6.4 °C (as in the kulfi case study). Cooking water: $10 \div 58.5 = 0.171$ mol/kg; $2 \times 0.512 \times 0.171 = 0.175$, about 0.18 °C → 100.18 °C. Practice: $100 + 0.512 \times 0.5 = 100.26$; $1.86 \times 2 = 3.72$; $3 \times 1.86 \times 0.1 = 0.558$; $18 \div 180 = 0.1$ mol in 0.200 kg = 0.5 mol/kg, $1.86 \times 0.5 = 0.93$; $0.62 \div 1.86 = 0.333$ mol/kg, $\times 0.100 = 0.0333$ mol, $6.0 \div 0.0333 = 180$ g/mol.

## Storyboard

### Step 1 · Ice and syrup · problem

**Title:** Why does salt melt ice, and syrup boil hot?

**Scene:** Left: a road (`rect`, tone `muted`, x 40–360, y 280–330) under a layer of ice (`rect`, tone `blue`, faint, y 260–280) with salt grains on it (`counter`s, r 5); title "Shimla road at −5 °C"; label "salted ice melts at −5 °C". Right: a beaker of syrup (`glass`, beaker, base (590, 340), amber liquid, bubbles) titled "sugar syrup"; label "boils above 100 °C". Bottom: `text` "One idea explains both: ?" (tone `unknown`).

**Body:**

On a winter morning in Shimla the road is −5 °C and covered in ice. Workers scatter salt, and the ice melts, although it is still well below 0 °C.

In a kitchen, sugar syrup for gulab jamun boils at a temperature <b>above 100 °C</b>, and it gets hotter as it thickens. One idea explains both. What is it, and how big are the changes?

**Changes:** `+ a salted icy road` · `+ boiling syrup` · `+ the question`

**Metrics:** m = ? · i = ? · dT = ? · T = ?

### Step 2 · A higher boiling point · explore

**Title:** Dissolved sugar makes water boil hotter

**Scene:** The road and syrup go. Left: `axes` (x 90–450: temperature 98–102.5 °C; y 70–360: 88–112 kPa) with the vapour pressure curve of pure water (`plot`, tone `blue`, labelled "pure water") and of the sugar solution (`plot`, tone `accent`, labelled "sugar solution"), lower by Raoult's law. A dashed line across at the air's 101.3 kPa, labelled "air: 101 kPa", and a dot (`point`, tone `result`) where the solution's curve meets it. Right: a `panel` (x 480, y 110, w 290) titled "Sugar in 1 kg of water": "sugar: … mol", "molality $m$ = … mol/kg", "boils at: … °C" (highlighted). A slider sets the moles of sugar.

**Body:**

From the last lesson: dissolved sugar lowers the vapour pressure. So at 100 °C a sugar solution doesn't yet push as hard as the air. It must get <b>hotter before it boils</b>.

Slide the sugar. With 1 mol of sugar in 1 kg of water the solution boils at 100.51 °C; with 2 mol, at 101.02 °C. Double the sugar, double the rise.

**Callout (concept):** <b>Molality</b>, $m$, is moles of solute per kilogram of solvent (mol/kg). Unlike mol/dm³, it doesn't change when the liquid warms and expands.

**Changes:** `− the road and syrup` · `+ vapour pressure curves near 100 °C` · `+ slider for the sugar`

**Metrics:** m = 1 mol/kg · i = 1 · dT = 0.51 °C · T = 100.51 °C (live: 0 → 100 °C; 0.5 → 100.26; 1.5 → 100.77; 2 → 101.02)

**Interaction:** `slider`: sugar, 0 to 2 mol in 1 kg of water, steps of 0.5 (starts at 1). The solution's curve, the dot, the card and the metrics update live.

### Step 3 · Why it's proportional · derive

**Title:** The rise follows the molality

**Scene:** The slider goes; the graph stays at 1 mol/kg. Two small arrows (`segment`, tone `error`): a vertical one at 100 °C between the curves labelled "$\Delta p$", and a horizontal one along the air line from 100 °C to the dot labelled "$\Delta T_b$". Right: a `panel` (x 480, y 80, w 290) titled "Why $\Delta T_b \propto m$": "$\Delta p = x_{solute} \, p^\circ$", "dilute: $x_{solute} \approx n_{solute} \div n_{water}$", "$n_{water}$ = 55.6 mol per kg", "so $\Delta p \propto m$, and $\Delta T_b \propto m$", "$\Delta T_b = K_b \, m$" (highlighted), "water: $K_b$ = 0.512 °C kg/mol".

**Body:**

Raoult's law says the vapour pressure drops by $x_{solute} \, p^\circ$. In a dilute solution the solute's mole fraction is close to $n_{solute} \div n_{water}$, and 1 kg of water is always 55.6 mol. So the drop, and the extra heating needed to make it up, are both proportional to the molality.

That gives $\Delta T_b = K_b \, m$, where $K_b$ is a constant for the solvent: <b>0.512 °C kg/mol for water</b>. $1 \times 0.512 = 0.51$ °C, as the graph showed.

**Callout (tip):** The formula works well for dilute solutions, up to about 1 mol/kg. Thick syrups need measured values.

**Changes:** `− the slider` · `+ arrows for the drop in pressure and the rise in temperature` · `+ the reasoning`

**Metrics:** m = 1 mol/kg · i = 1 · dT = 0.51 °C · T = 100.51 °C

### Step 4 · A lower freezing point · insight

**Title:** Dissolved particles make ice melt

**Scene:** The graph goes. Left: a close-up box (`rect`, x 60–410, y 100–360): ice on the left (`counter`s, tone `blue`, in neat rows, labelled "ice") and solution on the right (`counter`s, tone `blue`, scattered, with sugar molecules, tone `accent`, larger), labelled "solution". Arrows (`segment`) between them: "joining" (tone `blue`, short) and "leaving" (tone `accent`, longer). Right: a `panel` (x 440, y 90, w 330) titled "Freezing": "pure water and ice balance at 0 °C", "solute: fewer molecules join the ice", "ice melts until it is colder", "$\Delta T_f = K_f \, m$" (highlighted), "water: $K_f$ = 1.86 °C kg/mol", "1 mol/kg sugar: freezes at −1.86 °C".

**Body:**

At 0 °C, ice and pure water are in balance: molecules leave the ice as fast as they join it. Dissolved particles take up places next to the ice, so <b>fewer water molecules join</b>. Leaving wins, and the ice melts.

To restore the balance, you must cool it further. The fall in freezing point follows the same rule: $\Delta T_f = K_f \, m$, with $K_f = 1.86$ °C kg/mol for water. 1 mol of sugar in 1 kg of water freezes at −1.86 °C.

**Callout (concept):** Boiling point rise, freezing point fall, vapour pressure drop and osmotic pressure are the four colligative properties: they depend on the number of dissolved particles, not their kind.

**Changes:** `− the boiling graph` · `+ a close-up of ice beside a solution` · `+ the freezing working`

**Metrics:** m = 1 mol/kg · i = 1 · dT = 1.86 °C · T = −1.86 °C

### Step 5 · Salt counts double · predict

**Title:** A mole of salt or a mole of sugar?

**Scene:** The close-up goes. Two boxes (`rect`, x 60–360 and x 440–740, y 110–330). Left, "1 mol sugar per kg": 6 sugar molecules (`counter`, tone `accent`, r 14); below "freezes at −1.86 °C". Right, "1 mol salt per kg": 6 salt pairs, each a sodium ion (`counter`, tone `accent`, r 10) touching a chloride ion (`counter`, tone `teal`, r 16); below "freezes at ? °C" (tone `unknown`). After the reveal the pairs split into 12 separate ions spread across the box, and the label becomes "$2 \times 1.86 = 3.72$: −3.72 °C" (tone `result`). Legend at the bottom right.

**Body:**

1 mol of sugar in 1 kg of water freezes at −1.86 °C. Now dissolve 1 mol of salt, sodium chloride, in 1 kg of water instead. Where does it freeze?

After the reveal:

At −3.72 °C, twice as far. In water, salt splits into ions: $\ce{NaCl(s) -> Na+(aq) + Cl-(aq)}$. One mole of salt gives <b>two moles of particles</b>, and the change counts particles.

The number of particles each formula unit gives is the <b>van 't Hoff factor</b>, $i$: 1 for sugar, 2 for $\ce{NaCl}$, 3 for $\ce{CaCl2}$. So $\Delta T = i \, K \, m$.

**Callout (warn):** A mole is not always a mole of particles. Salts split into ions, so count the ions; the size or mass of a particle doesn't matter at all.

**Changes:** `− the ice close-up` · `+ sugar and salt in water` · `~ (after you answer) the salt splits into ions`

**Metrics:** m = 1 mol/kg · i = ? · dT = 1.86 °C and ? · T = −1.86 °C and ? (after the reveal: i = 1 and 2 · dT = 1.86 and 3.72 °C · T = −1.86 and −3.72 °C)

**Interaction:** `predict`: "1 mol of sugar per kg of water freezes at −1.86 °C. 1 mol of salt ($\ce{NaCl}$) per kg of water freezes at…" Choices: (a) "−1.86 °C: a mole is a mole" (b) "−3.72 °C" ✔ (c) "−0.93 °C: salt particles are smaller than sugar" (d) "above 0 °C: salt melts ice by heating it". Hint for (a): "Watch what salt does in water: each $\ce{NaCl}$ splits into two ions." Hint for (c): "Size doesn't matter, only the number of particles." Hint for (d): "Dissolving salt doesn't heat the ice; it lowers the temperature at which ice and water balance."

### Step 6 · The road · technique

**Title:** How cold can salted ice get before it freezes?

**Scene:** The boxes go. Left: a thermometer scale (`rect` tube, x 120–140, y 80–380, and tick `segment`s every 1 °C from 5 to −10 °C, labels 5, 0, −5, −10). Markers (`segment`s and `text`) at "water freezes: 0 °C", "road: −5 °C" (tone `blue`) and "salt water freezes: −6.4 °C" (tone `result`). Right: a `panel` (x 450, y 90, w 320) titled "100 g of salt in 1 kg of water": "$100 \div 58.5 = 1.71$ mol", "$m = 1.71$ mol/kg", "ions: $i = 2$", "$\Delta T_f = 2 \times 1.86 \times 1.71 = 6.4$ °C", "freezes at −6.4 °C" (highlighted).

**Body:**

Say melting ice gives the salt 1 kg of water for every 100 g of salt. That is $100 \div 58.5 = 1.71$ mol, so $m = 1.71$ mol/kg, and each unit gives 2 ions.

$\Delta T_f = 2 \times 1.86 \times 1.71 = 6.4$ °C. The salty water only freezes at <b>−6.4 °C</b>, so at −5 °C the ice keeps melting into it. Colder hill towns use calcium chloride, which gives 3 ions per unit.

**Callout (tip):** This concentrated solution is past the formula's best range, so −6.4 °C is an estimate. With enough salt, salty water stays liquid down to about −21 °C.

**Changes:** `− the sugar and salt boxes` · `+ a thermometer scale with three marks` · `+ the road working`

**Metrics:** m = 1.71 mol/kg · i = 2 · dT = 6.4 °C · T = −6.4 °C

### Step 7 · In the kitchen · insight

**Title:** A pinch of salt hardly matters; a pan of syrup does

**Scene:** The scale goes. Left: a `panel` (x 40, y 70, w 340) titled "Salted cooking water": "10 g salt in 1 kg of water", "$m = 10 \div 58.5 = 0.171$ mol/kg", "$\Delta T_b = 2 \times 0.512 \times 0.171$", "$= 0.18$ °C: boils at 100.18 °C" (highlighted), with a beaker of water below (`glass`, beaker, base (210, 400), bubbles). Right: a `panel` (x 420, y 70, w 350) titled "Sugar syrup": "water boils off, sugar stays", "molality rises", "boiling point climbs" (highlighted), "cooks read syrup by temperature", with a beaker of amber syrup below (`glass`, beaker, base (595, 400), bubbles).

**Body:**

Many cooks salt the water for pasta or rice: about 10 g in a litre. That raises the boiling point by only 0.18 °C. The salt is there for <b>taste</b>, not to cook faster.

Syrup is different. As it boils, water leaves and the sugar stays, so its molality keeps rising and so does its boiling point. Sweet makers read a syrup's thickness from its temperature.

**Callout (insight):** Small changes still matter in a lab: measuring how far a solution's freezing point falls is one way to find the molar mass of a new compound.

**Changes:** `− the thermometer` · `+ salted cooking water` · `+ boiling syrup`

**Metrics:** m = 0.171 mol/kg · i = 2 · dT = 0.18 °C · T = 100.18 °C

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The kitchen goes. The thermometer scale from step 6 returns on the left. Right: a `panel` (x 450, y 90, w 320): "colligative: counts particles", "$\Delta T_b = i \, K_b \, m$, $K_b$ = 0.512", "$\Delta T_f = i \, K_f \, m$, $K_f$ = 1.86", "$m$ = mol per kg of solvent", "$i$: sugar 1, $\ce{NaCl}$ 2, $\ce{CaCl2}$ 3".

**Body:**

- A dissolved solute lowers the vapour pressure, so the <b>boiling point rises</b> and the <b>freezing point falls</b>.
- $\Delta T_b = i \, K_b \, m$ and $\Delta T_f = i \, K_f \, m$; for water $K_b = 0.512$ and $K_f = 1.86$ °C kg/mol.
- <b>Molality</b> $m$ is moles of solute per kg of solvent.
- Only the number of particles counts: salts split into ions, so use $i$.

**Callout (next):** Next in this module: osmosis, the colligative property that makes raisins swell and keeps your blood cells the right size.

**Changes:** `− the kitchen` · `+ the thermometer and the rules`

**Metrics:** m = mol/kg · i = particles per unit · dT = $i K m$ · T = new point

## Recap

- Colligative properties depend on the number of dissolved particles, not their kind.
- Boiling point rises: $\Delta T_b = i \, K_b \, m$ ($K_b$ = 0.512 °C kg/mol for water).
- Freezing point falls: $\Delta T_f = i \, K_f \, m$ ($K_f$ = 1.86 °C kg/mol for water).
- Molality $m$ = moles of solute per kg of solvent; $i$ = particles per formula unit.

## Practice

1. At what temperature does a solution of 0.5 mol of sugar in 1 kg of water boil at sea level? — **Answer:** 100.26 °C — _Why:_ $\Delta T_b = 0.512 \times 0.5 = 0.256$ °C.
2. Where does a solution of 2 mol of glucose per kg of water freeze? — **Answer:** −3.72 °C — _Why:_ $\Delta T_f = 1.86 \times 2 = 3.72$ °C, and $i = 1$ for glucose.
3. Where does a 0.1 mol/kg solution of calcium chloride, $\ce{CaCl2}$, freeze? — **Answer:** about −0.56 °C — _Why:_ $\ce{CaCl2 -> Ca^2+ + 2Cl-}$, so $i = 3$; $3 \times 1.86 \times 0.1 = 0.558$ °C.
4. 18 g of glucose ($M$ = 180 g/mol) is dissolved in 200 g of water. Find the freezing point. — **Answer:** −0.93 °C — _Why:_ $18 \div 180 = 0.1$ mol in 0.200 kg, so $m = 0.5$ mol/kg; $1.86 \times 0.5 = 0.93$ °C.
5. 6.0 g of an unknown sugar in 100 g of water freezes at −0.62 °C. Find its molar mass. — **Answer:** 180 g/mol — _Why:_ $m = 0.62 \div 1.86 = 0.333$ mol/kg; in 0.100 kg that is 0.0333 mol; $6.0 \div 0.0333 = 180$ g/mol (glucose).

## Visuals needed

- `rect` road with ice and `counter` salt grains; `glass` beakers of syrup and water with bubbles.
- `axes` + `plot`: vapour pressure of pure water and of a solution near 100 °C, an air-pressure line and a `point` at the boiling point; arrow `segment`s for $\Delta p$ and $\Delta T_b$.
- `rect` close-ups with `counter` particles: ice beside a solution; sugar molecules beside salt pairs that split into ions.
- A thermometer built from `rect`, tick `segment`s and `text`.
- `panel`: sugar boiling point, reasoning, freezing, road and kitchen working.

## Next up

`osmosis`: the fourth colligative property, where water moves through a membrane towards the side with more particles.
