---
id: molar-mass
module: 07-mole-and-stoichiometry
title: 'Molar mass: grams per mole'
summary: A gulp of water, 18 g, holds exactly one mole of molecules. Molar mass turns any mass on a scale into a count of particles.
level: intermediate
minutes: 9
requires: [the-mole]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701, IGCSE]
---

# Molar mass: grams per mole

## Why this matters

Scales measure grams, but formulas and equations count particles. Molar mass is the bridge: the mass of one mole of a substance. With it you can say how many molecules are in a glass of water, a spoon of sugar or a packet of salt, and later how much of each chemical a reaction needs.

## Goals

1. Explain that the molar mass of an element is its relative atomic mass in g/mol (ticks at step 2)
2. Work out the molar mass of a compound from its formula (ticks at step 3)
3. Convert between mass and moles with $n = m \div M$ (ticks at step 5)
4. Handle bigger formulas and brackets, like $\ce{C6H12O6}$ and $\ce{Ca(OH)2}$ (ticks at step 7)

## Misconceptions this lesson fixes

- **A mole of every substance has the same mass** → a mole of carbon is 12.0 g, a mole of gold 197.0 g (step 2).
- **A formula's molar mass is the sum of each element once** → $\ce{CO2}$ is $12.0 + 2 \times 16.0 = 44.0$ g/mol, not 28 (step 4).
- **The subscript multiplies the whole formula** → in $\ce{CO2}$ the 2 belongs to the O only, so not $(12 + 16) \times 2 = 56$ (step 4).
- **Mass and molar mass are the same thing** → $m$ is what you weigh (g), $M$ is fixed for the substance (g/mol) (step 5).

## Metrics (HUD)

| key | label      | meaning                         |
| --- | ---------- | ------------------------------- |
| M   | Molar mass | mass of one mole, $M$, in g/mol |
| m   | Mass       | the mass you have, $m$, in g    |
| n   | Moles      | amount in moles, $n = m \div M$ |

Constants and checks (python3): kit masses H 1.0, C 12.0, O 16.0, Na 23.0, Al 27.0, Cl 35.5, Ca 40.1, Cu 63.5, Au 197.0. $\ce{H2O}$ $= 2 \times 1.0 + 16.0 = 18.0$; $\ce{CO2} = 12.0 + 32.0 = 44.0$; wrong answers $12 + 16 = 28$, $(12 + 16) \times 2 = 56$. Glucose $\ce{C6H12O6} = 72.0 + 12.0 + 96.0 = 180.0$; wrong: $12 + 1 + 16 = 29$, $\ce{CH2O} = 30$. $\ce{NaCl} = 58.5$; $\ce{NaHCO3} = 23.0 + 1.0 + 12.0 + 48.0 = 84.0$; $\ce{Ca(OH)2} = 40.1 + 2 \times 17.0 = 74.1$; sucrose $\ce{C12H22O11} = 144.0 + 22.0 + 176.0 = 342.0$. Slider water 9–72 g: $n = m/18$ = 0.5 … 4 mol; $N$ = 3.01 … 24.08 $\times 10^{23}$. 1 kg salt: $1000 / 58.5 = 17.09$ mol, "about 17 mol". 5 g sugar: $5 / 342 = 0.0146$ mol, $\times 6.02 \times 10^{23} = 8.8 \times 10^{21}$ molecules. Practice: $\ce{NH3} = 14.0 + 3.0 = 17.0$; $88 / 44 = 2$; $0.25 \times 58.5 = 14.625$ g ("14.6 g"); $\ce{H2SO4} = 2.0 + 32.1 + 64.0 = 98.1$, $2 \times 98.1 = 196.2$ g; sugar as above.

## Storyboard

### Step 1 · A gulp of water · problem

**Title:** How many molecules in a gulp of water?

**Scene:** Left: a beaker (`glass` 'beaker', x 180, base y 330, fill 0.3, liquid `blue`) labelled "18 g of water (18 cm³)". Middle: a water molecule (`molecule` 'water', ball mode) at (420, 160) labelled "$\ce{H2O}$". Right: `text` "how many molecules?" and "?" (size 56, tone `unknown`) at x 640.

**Body:**

Pour 18 g of water into a glass. Water has a density of 1.00 g/cm³, so that is 18 cm³: about one big gulp.

The glass holds water molecules, $\ce{H2O}$. You know a mole is $6.02 \times 10^{23}$ particles. <b>But how many moles of water are in the glass?</b> To answer, you need the mass of one mole of water.

**Callout (concept):** Scales give grams; formulas count particles. This lesson builds the bridge between them.

**Changes:** `+ a glass of 18 g of water` · `+ a water molecule` · `+ the question`

**Metrics:** M = ? · m = 18 g · n = ?

### Step 2 · One mole of an element · explore

**Title:** The mass of one mole of an element

**Scene:** The glass and molecule go. Left: a kitchen scale (`rect`s, platform x 60–340 at y 290) holding a pile of the chosen element (`counter`s); its display shows the mass of 1 mol. Above it: a periodic-table box (`rect` 90 × 90 at (155, 70)) with the symbol and its relative atomic mass. Right: `panel` (x 420, y 120, w 350): "$A_r$ of Cu = 63.5", "1 mol of Cu has a mass of 63.5 g", "molar mass $M$ = 63.5 g/mol" (highlighted).

**Body:**

Tap an element. You saw that an element's relative atomic mass in grams always holds the same number of atoms. Now you know that number: one mole. So <b>one mole of an element has a mass equal to its relative atomic mass, in grams</b>.

This is the element's <b>molar mass</b>, $M$, measured in grams per mole (g/mol). Carbon is 12.0 g/mol. Gold is 197.0 g/mol: a mole of gold is a heavy coin.

**Callout (tip):** The relative atomic mass is a plain number (63.5). The molar mass is the same number with a unit (63.5 g/mol).

**Changes:** `− glass, molecule and question` · `+ scale with one mole of an element` · `+ periodic-table box` · `+ panel` · `+ element toggle`

**Metrics:** M = 63.5 g/mol · m = 63.5 g · n = 1 mol (live: follows the element: C 12.0, Al 27.0, Cu 63.5, Au 197.0)

**Interaction:** `toggle`: carbon / aluminium (aluminum) / copper / gold (start: copper). The box, the scale reading, the pile colour, the panel and the metrics change.

### Step 3 · Molar mass of a compound · derive

**Title:** Add up the atoms in the formula

**Scene:** The scale and box go. Left: a big water molecule (`molecule` 'water', ball mode, r 30, spread 1.5) at (200, 150) with labels under the atoms: "O: 16.0", "H: 1.0", "H: 1.0". Below: `text` "1 molecule = 2 H + 1 O" and "1 mol of molecules = 2 mol H + 1 mol O". Right: `panel` "Molar mass of $\ce{H2O}$" (x 420, y 100, w 350): "2 mol H: $2 \times 1.0 = 2.0$ g", "1 mol O: $1 \times 16.0 = 16.0$ g", "$M(\ce{H2O}) = 18.0$ g/mol" (highlighted), "18 g of water = 1 mol = $6.02 \times 10^{23}$ molecules".

**Body:**

One water molecule is 2 hydrogen atoms and 1 oxygen atom. So one mole of water molecules is 2 mol of hydrogen atoms and 1 mol of oxygen atoms: $2 \times 1.0 + 16.0 = 18.0$ g.

So <b>the molar mass of a compound is the sum of the molar masses of all the atoms in its formula</b>: $M(\ce{H2O}) = 18.0$ g/mol. The glass from step 1 held exactly one mole: $6.02 \times 10^{23}$ molecules.

**Callout (concept):** The same number without a unit is the <b>relative formula mass</b>, $M_r$ (relative molecular mass for molecules): $M_r(\ce{H2O}) = 18.0$.

**Changes:** `− scale, box and toggle` · `+ water molecule with atom masses` · `+ molar-mass working`

**Metrics:** M = 18.0 g/mol · m = 18 g · n = 1 mol

### Step 4 · Carbon dioxide · predict

**Title:** What is the molar mass of CO₂?

**Scene:** The water molecule goes. Left: a carbon dioxide molecule (`molecule` 'carbon-dioxide', ball mode, r 26, spread 1.7) at (220, 170) with "C: 12.0" under the carbon and "O: 16.0" under each oxygen. Right: `panel` (x 440, y 120, w 330): "$M(\ce{CO2}) = \ ?$". After the reveal: "C: $1 \times 12.0 = 12.0$", "O: $2 \times 16.0 = 32.0$", "$M(\ce{CO2}) = 44.0$ g/mol" (highlighted).

**Body:**

Carbon dioxide is $\ce{CO2}$: one carbon atom and two oxygen atoms. What is its molar mass?

After the reveal:

<b>44.0 g/mol.</b> Count every atom: $12.0 + 2 \times 16.0 = 44.0$. The small 2 belongs to the oxygen only; the carbon has no number, which means 1.

**Callout (tip):** Count the atoms first, then multiply each count by that element's molar mass, then add.

**Changes:** `− water molecule and working` · `+ carbon dioxide molecule` · `+ panel` · `~ (after you answer) the working fills in`

**Metrics:** M = ? (after the answer: 44.0 g/mol) · m = — · n = 1 mol

**Interaction:** `predict`: "$M(\ce{CO2})$ is…" Choices: (a) "28 g/mol" (b) "44 g/mol" ✔ (c) "56 g/mol". Hint for (a): "28 is one carbon and one oxygen. The molecule has two oxygen atoms." Hint for (c): "That doubles the carbon too. The 2 belongs to the O only: there is one carbon atom."

### Step 5 · Mass to moles · technique

**Title:** Turning grams into moles

**Scene:** The molecule goes. Left: the beaker from step 1 (x 180, base y 340), fill proportional to the mass (72 g = 0.8), labelled with the mass of water. Right: `panel` "$n = m \div M$" (x 400, y 90, w 370): "$m$ = 36 g of water", "$M$ = 18.0 g/mol", "$n = 36 \div 18 = 2$ mol" (highlighted), "molecules $= 2 \times 6.02 \times 10^{23} = 1.204 \times 10^{24}$".

**Body:**

Drag the slider to pour water into the glass. Each 18 g is one mole, so the number of moles is the mass divided by the molar mass: <b>$n = m \div M$</b>.

Turn it round to find a mass: $m = n \times M$. Half a mole of water is $0.5 \times 18 = 9$ g.

**Callout (warn):** Don't mix up $m$ and $M$. Small $m$ is the mass you weigh, in g, and changes with how much you take. Capital $M$ is the mass of one mole, in g/mol, and is fixed for each substance.

**Changes:** `− carbon dioxide and panel` · `+ glass of water` · `+ $n = m \div M$ working` · `+ mass slider`

**Metrics:** M = 18.0 g/mol · m = 36 g · n = 2 mol (live: m and n follow the slider)

**Interaction:** `slider`: mass of water, 9 to 72 g in steps of 9 (start 36). The water level, the label, the panel and the metrics update ($n$ = 0.5 to 4 mol).

### Step 6 · Glucose · technique

**Title:** A bigger formula: glucose

**Scene:** The glass goes. Left: `table` (x 40, y 110, columns 90, 90, 90, 110): "Element | atoms | $M$ | total"; "C | 6 | 12.0 | 72.0"; "H | 12 | 1.0 | 12.0"; "O | 6 | 16.0 | 96.0"; the totals column shows "?" until the reveal. Under it: `text` "$\ce{C6H12O6}$, the sugar in your blood" (x 230, y 330). Right: `panel` (x 450, y 110, w 320): "$M(\ce{C6H12O6}) = \ ?$" → after the reveal "$72.0 + 12.0 + 96.0$", "$= 180.0$ g/mol" (highlighted).

**Body:**

Glucose, the sugar your blood carries to every cell, is $\ce{C6H12O6}$. Use the table: count each kind of atom, multiply by its molar mass, then add the totals.

What is the molar mass of glucose, in g/mol?

After the reveal:

<b>180.0 g/mol.</b> $6 \times 12.0 + 12 \times 1.0 + 6 \times 16.0 = 72.0 + 12.0 + 96.0 = 180.0$. So 180 g of glucose is one mole: $6.02 \times 10^{23}$ molecules.

**Callout (tip):** A table keeps big formulas tidy: one row per element, so no atom is missed.

**Changes:** `− the glass and slider` · `+ table of atoms in glucose` · `+ panel` · `~ (after you answer) the totals fill in`

**Metrics:** M = ? (after the answer: 180.0 g/mol) · m = — · n = —

**Interaction:** `input`: "Molar mass of glucose: … g/mol" Answer 180, tolerance 0.5. Hint for 29: "That's one C, one H and one O. Use the small numbers: 6 carbons, 12 hydrogens, 6 oxygens." Hint for 30: "30 is $\ce{CH2O}$, a sixth of the molecule. Glucose has 6 of each of those." Hint for 24: "24 counts the atoms. Multiply each count by that element's molar mass first." Other: "Multiply: 6 × 12.0, 12 × 1.0, 6 × 16.0. Then add the three totals."

### Step 7 · Kitchen chemicals · insight

**Title:** Molar masses in your kitchen

**Scene:** The table and panel go. `table` (x 60, y 80, columns 200, 170, 150, 160): "Substance | Formula | $M$ (g/mol) | In 1 kg"; "salt | $\ce{NaCl}$ | 58.5 | 17.1 mol"; "baking soda | $\ce{NaHCO3}$ | 84.0 | 11.9 mol"; "slaked lime (chuna) | $\ce{Ca(OH)2}$ | 74.1 | 13.5 mol"; "table sugar | $\ce{C12H22O11}$ | 342.0 | 2.9 mol". Under it: `panel` (x 160, y 300, w 480): "$\ce{Ca(OH)2}$: $40.1 + 2 \times (16.0 + 1.0) = 74.1$" (highlighted).

**Body:**

The same method works for everything in your kitchen. A 1 kg packet of salt is $1000 \div 58.5$, about <b>17 mol</b> of $\ce{NaCl}$. A 1 kg bag of sugar is only about 2.9 mol, because each sugar molecule is so heavy.

Watch for brackets. In slaked lime, $\ce{Ca(OH)2}$, the 2 multiplies everything inside the bracket: 1 calcium, 2 oxygen and 2 hydrogen atoms.

**Callout (tip):** A teaspoon of sugar (5 g) is $5 \div 342 = 0.0146$ mol, which is still $8.8 \times 10^{21}$ molecules.

**Changes:** `− glucose table and panel` · `+ table of kitchen chemicals` · `+ bracket working`

**Metrics:** M = 58.5 g/mol (salt) · m = 1000 g · n = 17.1 mol

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the beaker with 18 g of water (fill 0.3), labelled "18 g = 1 mol of $\ce{H2O}$", and the water molecule above it. Right: `panel` "Rules" (x 420, y 60, w 355): "$M$ of an element = $A_r$ in g/mol", "$M$ of a compound: add every atom", "Subscripts belong to one element", "Brackets multiply everything inside", "$n = m \div M$ and $m = n \times M$".

**Body:**

<ul class="takeaways"><li>The <b>molar mass</b> $M$ is the mass of one mole, in g/mol.</li><li>For an element, $M$ is its relative atomic mass in g/mol: carbon 12.0, copper 63.5, gold 197.0.</li><li>For a compound, add the molar masses of every atom in the formula: $M(\ce{H2O}) = 18.0$, $M(\ce{CO2}) = 44.0$ g/mol.</li><li>A subscript counts the atom before it; a number after a bracket multiplies everything inside: $\ce{Ca(OH)2} = 74.1$ g/mol.</li><li><b>$n = m \div M$</b> turns grams into moles; $m = n \times M$ turns moles into grams.</li></ul>

**Callout (next):** Next: a chemical analysis gives the mass of each element in a compound. Moles turn those masses back into its formula.

**Changes:** `− kitchen table and working` · `+ glass of one mole of water` · `+ recap card`

**Metrics:** M = 18.0 g/mol · m = 18 g · n = 1 mol

## Recap

- Molar mass $M$ = mass of one mole, in g/mol.
- Element: $M$ = relative atomic mass in g/mol (C 12.0, Cu 63.5).
- Compound: add every atom's molar mass ($\ce{H2O}$ 18.0, $\ce{CO2}$ 44.0, $\ce{C6H12O6}$ 180.0 g/mol).
- Subscripts count the atom before them; brackets multiply everything inside.
- $n = m \div M$; $m = n \times M$.

## Practice

1. What is the molar mass of ammonia, $\ce{NH3}$? — **Answer:** 17.0 g/mol — _Why:_ $14.0 + 3 \times 1.0 = 17.0$.
2. How many moles are in 88 g of carbon dioxide? — **Answer:** 2 mol — _Why:_ $n = 88 \div 44.0 = 2$.
3. What is the mass of 0.25 mol of sodium chloride, $\ce{NaCl}$? — **Answer:** 14.6 g — _Why:_ $M = 23.0 + 35.5 = 58.5$ g/mol; $m = 0.25 \times 58.5 = 14.625$ g.
4. Sulfuric acid is $\ce{H2SO4}$ (S = 32.1). What is the mass of 2 mol of it? — **Answer:** 196.2 g — _Why:_ $M = 2 \times 1.0 + 32.1 + 4 \times 16.0 = 98.1$ g/mol; $2 \times 98.1 = 196.2$ g.
5. A teaspoon holds 5.0 g of table sugar, $\ce{C12H22O11}$. How many sugar molecules is that? — **Answer:** about $8.8 \times 10^{21}$ — _Why:_ $M = 342.0$ g/mol; $n = 5.0 \div 342 = 0.0146$ mol; $N = 0.0146 \times 6.02 \times 10^{23} = 8.8 \times 10^{21}$.

## Visuals needed

- `glass` (beaker, liquid `blue`, fill tweening with the slider).
- `molecule`: water and carbon dioxide in ball mode, with atom labels as `text`.
- `scale` (built from `rect`s and `text`, as in `counting-by-weighing`) and a periodic-table box (`rect` with symbol and mass).
- `table`s for glucose and kitchen chemicals; `panel`s for working.

## Next up

`empirical-and-molecular-formulas`: use molar masses to turn the masses found by analysis into a compound's formula.
