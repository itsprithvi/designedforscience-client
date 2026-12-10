---
id: empirical-and-molecular-formulas
module: 07-mole-and-stoichiometry
title: Empirical and molecular formulas
summary: A lab can tell you that glucose is 40% carbon by mass. Moles turn those percentages back into the formula C₆H₁₂O₆.
level: intermediate
minutes: 9
requires: [molar-mass]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701, IGCSE]
---

# Empirical and molecular formulas

## Why this matters

When chemists discover or make a new substance, the first thing a lab measures is how much of each element it contains, as masses or percentages. Nobody can look at a molecule and count its atoms. This lesson shows how moles turn those masses into a formula: first the simplest ratio of atoms, then the real molecule.

## Goals

1. See that different molecules can share the same ratio of atoms and the same percentages by mass (ticks at step 2)
2. Find an empirical formula from masses or percentages, by way of moles (ticks at step 3)
3. Find the molecular formula from the empirical formula and the molar mass (ticks at step 5)
4. Handle ratios like 1 : 1.5 by multiplying to whole numbers (ticks at step 6)

## Misconceptions this lesson fixes

- **The mass ratio is the atom ratio** → 2.4 g of carbon to 0.6 g of hydrogen is 4 : 1 by mass but 1 : 3 by atoms (step 4).
- **Percentages by mass tell you the molecule** → $\ce{CH2O}$, $\ce{C2H4O2}$ and $\ce{C6H12O6}$ all have the same percentages (steps 2 and 4).
- **Round a ratio like 1 : 1.5 to the nearest whole number** → multiply it to 2 : 3 instead; rounding gives the wrong formula (step 6).

## Metrics (HUD)

| key   | label      | meaning                                   |
| ----- | ---------- | ----------------------------------------- |
| ratio | Atom ratio | simplest whole-number ratio of atoms      |
| emp   | Empirical  | the empirical formula (simplest ratio)    |
| mol   | Molecular  | the molecular formula (the real molecule) |

Constants and checks (python3): kit masses H 1.0, C 12.0, O 16.0, Fe 55.8. $\ce{CH2O}$ 30, $\ce{C2H4O2}$ 60, $\ce{C6H12O6}$ 180: each 40.0% C, 6.7% H, 53.3% O. Glucose analysis: $40.0 / 12.0 = 3.33$, $6.7 / 1.0 = 6.7$, $53.3 / 16.0 = 3.33$; divide by 3.33: 1 : 2.01 : 1.00 → $\ce{CH2O}$; $180 / 30 = 6$ → $\ce{C6H12O6}$. Predict: $2.4 / 12.0 = 0.20$, $0.6 / 1.0 = 0.60$ → 1 : 3 → $\ce{CH3}$ (mass ratio $2.4 : 0.6 = 4 : 1$); $\ce{CH3}$ = 15, ethane $30 / 15 = 2$ → $\ce{C2H6}$. Rust: $\ce{Fe2O3}$ = 159.6, Fe $111.6 / 159.6 = 69.9\%$, O 30.1%; $69.9 / 55.8 = 1.25$, $30.1 / 16.0 = 1.88$; $1.88 / 1.25 = 1.50$ → 1 : 1.5 → 2 : 3. Butane: $\ce{C4H10}$ = 58, C $48/58 = 82.8\%$, H 17.2%; $82.8 / 12.0 = 6.90$, $17.2 / 1.0 = 17.2$, $17.2 / 6.90 = 2.49$ → 1 : 2.5 → 2 : 5 → $\ce{C2H5}$ = 29; $58 / 29 = 2$ → $\ce{C4H10}$. Practice: $\ce{C6H6}$ → $\ce{CH}$; $1.2/12 = 0.1$, $3.2/16 = 0.2$ → $\ce{CO2}$; $75/12 = 6.25$, $25/1 = 25$ → 1 : 4 → $\ce{CH4}$; $\ce{CH2}$ = 14, $56/14 = 4$ → $\ce{C4H8}$; Al: $2.70/27.0 = 0.100$, O $2.40/16.0 = 0.150$ → 1 : 1.5 → $\ce{Al2O3}$.

## Storyboard

### Step 1 · From the lab · problem

**Title:** What formula hides behind these percentages?

**Scene:** Left: a horizontal bar (`rect`s, x 60–420, y 150–200) split into three parts in proportion: carbon 40.0% (tone `ink`), hydrogen 6.7% (tone `muted`), oxygen 53.3% (tone `error`), each labelled under it with its percentage and element. Above: `text` "glucose, by mass". Right: `text` "formula = ?" (size 34, the "?" in tone `unknown`) at (610, 175). Below the bar: a test tube (`glass` 'tube') of white powder at (240, 400) labelled "a pure sample".

**Body:**

A lab burns a pure sample of glucose, the sugar in your blood, and weighs what comes out. It reports: <b>40.0% carbon, 6.7% hydrogen and 53.3% oxygen</b>, by mass.

A formula counts atoms, but the lab measured grams. <b>How do you turn percentages by mass into a formula?</b>

**Callout (concept):** "By mass" means 100 g of glucose holds 40.0 g of carbon, 6.7 g of hydrogen and 53.3 g of oxygen.

**Changes:** `+ glucose's percentages as a bar` · `+ a sample` · `+ the question`

**Metrics:** ratio = ? · emp = ? · mol = ?

### Step 2 · Same ratio · explore

**Title:** Three molecules, one ratio

**Scene:** The bar and tube go. Left: the chosen molecule's atoms as three rows of `counter`s (r 9): carbon (tone `ink`), hydrogen (tone `muted`), oxygen (tone `error`), with the formula above (`text`, size 30). Right: `panel` (x 420, y 110, w 355): "C : H : O = 6 : 12 : 6", "simplest ratio = 1 : 2 : 1", "by mass: 40.0% C, 6.7% H, 53.3% O" (the third line highlighted, the same for all three).

**Body:**

Tap the three molecules: methanal $\ce{CH2O}$, ethanoic acid $\ce{C2H4O2}$ (the acid in vinegar) and glucose $\ce{C6H12O6}$. Their atoms are always in the ratio <b>1 : 2 : 1</b>.

So their percentages by mass are the same too: 40.0% carbon in every one. Masses can only give you the <b>simplest ratio</b> of atoms. That ratio is the <b>empirical formula</b>: $\ce{CH2O}$ for all three.

**Callout (insight):** The formula of the real molecule, with every atom it holds, is the <b>molecular formula</b>. Glucose's empirical formula is $\ce{CH2O}$; its molecular formula is $\ce{C6H12O6}$.

**Changes:** `− bar, tube and question` · `+ atoms of the chosen molecule` · `+ ratio panel` · `+ molecule toggle`

**Metrics:** ratio = 1 : 2 : 1 · emp = $\ce{CH2O}$ · mol = $\ce{C6H12O6}$ (live: $\ce{CH2O}$, $\ce{C2H4O2}$ or $\ce{C6H12O6}$)

**Interaction:** `toggle`: methanal / ethanoic acid / glucose (start: glucose). The atoms, the formula and the first panel line change; the percentages stay.

### Step 3 · Masses to moles · derive

**Title:** Divide by molar mass, then by the smallest

**Scene:** The atoms go. `table` (x 40, y 90, columns 120, 150, 110, 140, 150): "Element | mass in 100 g | $M$ | moles | ÷ smallest"; "C | 40.0 g | 12.0 | 3.33 | 1"; "H | 6.7 g | 1.0 | 6.7 | 2.01 ≈ 2"; "O | 53.3 g | 16.0 | 3.33 | 1". Below: `text` "C : H : O = 1 : 2 : 1 → empirical formula $\ce{CH2O}$" (tone `result`, y 300). Under that: `text` "moles count atoms; grams don't" (tone `muted`).

**Body:**

A formula counts atoms, and moles count atoms. So turn each mass into moles: take 100 g, so the percentages become grams, and <b>divide each by its molar mass</b>. Carbon: $40.0 \div 12.0 = 3.33$ mol.

Then <b>divide every answer by the smallest</b>, 3.33, to get the simplest ratio: 1 : 2 : 1. The empirical formula of glucose is $\ce{CH2O}$.

**Callout (tip):** Small errors in the lab give ratios like 2.01. Round only when the number is very close to a whole number.

**Changes:** `− atoms and toggle` · `+ table: mass → moles → ratio` · `+ the empirical formula`

**Metrics:** ratio = 1 : 2 : 1 · emp = $\ce{CH2O}$ · mol = ?

### Step 4 · Grams or atoms? · predict

**Title:** A gas from 2.4 g of carbon and 0.6 g of hydrogen

**Scene:** The table goes. Left: two `group` trays: "2.4 g carbon" holding 4 `counter`s (tone `ink`) and "0.6 g hydrogen" holding 1 `counter` (tone `muted`): a mass picture, with `text` "by mass: 4 : 1" under them. Right: `panel` (x 440, y 110, w 330): "C: $2.4 \div 12.0 = \ ?$", "H: $0.6 \div 1.0 = \ ?$". After the reveal: "C: $2.4 \div 12.0 = 0.20$ mol", "H: $0.6 \div 1.0 = 0.60$ mol", "ratio 0.20 : 0.60 = 1 : 3 → $\ce{CH3}$" (highlighted), and under the trays `text` "by atoms: 1 C to 3 H" (tone `result`).

**Body:**

A sample of a gas contains 2.4 g of carbon and 0.6 g of hydrogen, and nothing else. By mass, there is 4 times as much carbon as hydrogen.

What is its empirical formula?

After the reveal:

<b>$\ce{CH3}$.</b> In moles, $2.4 \div 12.0 = 0.20$ mol of carbon and $0.6 \div 1.0 = 0.60$ mol of hydrogen: 1 : 3. There are 3 hydrogen atoms for each carbon atom, because hydrogen atoms are so light.

**Callout (warn):** Never read the formula from the masses. Turn every mass into moles first: 4 : 1 by mass became 1 : 3 by atoms.

**Changes:** `− table` · `+ carbon and hydrogen masses` · `+ panel` · `~ (after you answer) the moles and the ratio fill in`

**Metrics:** ratio = ? · emp = ? · mol = ? (after the answer: ratio = 1 : 3 · emp = $\ce{CH3}$)

**Interaction:** `predict`: "The empirical formula is…" Choices: (a) "$\ce{C4H}$" (b) "$\ce{CH3}$" ✔ (c) "$\ce{C2H6}$". Hint for (a): "4 : 1 is the ratio of the masses. A carbon atom is 12 times heavier than a hydrogen atom, so turn the masses into moles first." Hint for (c): "$\ce{C2H6}$ has the right ratio, and it is in fact the molecule (ethane). But an empirical formula is the simplest ratio; you need the molar mass to know the real molecule."

### Step 5 · The real molecule · derive

**Title:** From empirical to molecular formula

**Scene:** The trays go. Top row: six `card`s (each 90 × 50) labelled "$\ce{CH2O}$" with "30" under each, from x 60 to x 600 at y 110; a brace `text` under them "6 × 30 = 180 → $\ce{C6H12O6}$". Bottom row: two `card`s "$\ce{CH3}$" with "15" under each at y 270; `text` "2 × 15 = 30 → $\ce{C2H6}$". Right: `panel` (x 500, y 250, w 270): "$n = M \div M_{\text{emp}}$".

**Body:**

The molecule is a whole number of empirical units joined together. To find how many, you need one more measurement: the <b>molar mass</b> of the molecule. Then <b>$n = M \div M_{\text{emp}}$</b>, and the molecular formula is $n$ times the empirical formula.

Glucose: the lab measures $M = 180$ g/mol. One $\ce{CH2O}$ unit is 30 g/mol, and $180 \div 30 = 6$, so glucose is $\ce{C6H12O6}$. The gas from step 4 has $M = 30$ g/mol: $30 \div 15 = 2$, so it is $\ce{C2H6}$, ethane.

**Callout (concept):** Sometimes $n = 1$: water's empirical and molecular formulas are both $\ce{H2O}$.

**Changes:** `− trays and panel` · `+ six $\ce{CH2O}$ units` · `+ two $\ce{CH3}$ units` · `+ formula $n = M \div M_{\text{emp}}$`

**Metrics:** ratio = 1 : 2 : 1 · emp = $\ce{CH2O}$ · mol = $\ce{C6H12O6}$

### Step 6 · Rust · technique

**Title:** When the ratio is 1 : 1.5

**Scene:** The cards go. Left: a rusty nail (a `rect` shaft, tone `accent`, with a `polygon` head, at x 60–330, y 120) labelled "rust: 69.9% iron, 30.1% oxygen". Below: `table` (x 40, y 200, columns 100, 110, 100, 110, 110): "Element | mass | $M$ | moles | ÷ smallest"; "Fe | 69.9 g | 55.8 | 1.25 | 1"; "O | 30.1 g | 16.0 | 1.88 | 1.50". Right: `panel` (x 600, y 200, w 170): "× 2:", "Fe : O = 2 : 3", "$\ce{Fe2O3}$" (highlighted).

**Body:**

Rust is an oxide of iron: 69.9% iron and 30.1% oxygen by mass. Divide by molar masses, then by the smallest, and you get Fe : O = <b>1 : 1.50</b>.

Atoms come whole, so there is no half atom. <b>Multiply every number by 2</b>: 2 : 3. Rust is $\ce{Fe2O3}$.

**Callout (warn):** Don't round 1.5 to 2 or to 1: that gives $\ce{FeO2}$ or $\ce{FeO}$, both wrong. If a ratio ends in .5, multiply by 2; if it ends in .33 or .67, multiply by 3.

**Changes:** `− the cards` · `+ a rusty nail` · `+ table for rust` · `+ "multiply by 2" panel`

**Metrics:** ratio = 2 : 3 · emp = $\ce{Fe2O3}$ · mol = — (rust is not made of molecules)

### Step 7 · Cooking gas · technique

**Title:** The gas in an LPG cylinder

**Scene:** The nail and table go. Left: an LPG cylinder (a tall `rect`, rounded look, tone `error`, x 90–190, y 140–380) labelled "butane". Middle: `panel` "Working" (x 250, y 80, w 300): "C: $82.8 \div 12.0 = 6.90$", "H: $17.2 \div 1.0 = 17.2$", "÷ 6.90: 1 : 2.49 ≈ 1 : 2.5", "× 2: $\ce{C2H5}$, $M_{\text{emp}} = 29$", "$M = 58$, so $n = \ ?$". Right: `text` "molecular formula: $\ce{C?H?}$" (tone `unknown`) at (670, 200). After the reveal the last panel line reads "$n = 58 \div 29 = 2$" (highlighted) and the right text reads "$\ce{C4H10}$" (tone `result`).

**Body:**

Much of the gas in an LPG cylinder is butane. Analysis gives 82.8% carbon and 17.2% hydrogen, and its molar mass is 58 g/mol. The working gives the empirical formula $\ce{C2H5}$.

How many carbon atoms are in one butane molecule?

After the reveal:

<b>4.</b> $n = 58 \div 29 = 2$, so the molecule is two $\ce{C2H5}$ units: $\ce{C4H10}$. Check: $4 \times 12.0 + 10 \times 1.0 = 58$.

**Callout (tip):** Always check the answer: the molecular formula's molar mass must equal the measured one.

**Changes:** `− nail and table` · `+ an LPG cylinder` · `+ butane working` · `~ (after you answer) $n$ and the formula fill in`

**Metrics:** ratio = 2 : 5 · emp = $\ce{C2H5}$ · mol = ? (after the answer: $\ce{C4H10}$)

**Interaction:** `input`: "Carbon atoms in one molecule: …" Answer 4, tolerance 0.01. Hint for 2: "That's the empirical formula, $\ce{C2H5}$. The molecule is $58 \div 29 = 2$ of those units." Hint for 1: "Use the empirical formula $\ce{C2H5}$, then find how many units make 58 g/mol." Hint for 7: "6.90 is moles of carbon in 100 g, not atoms in a molecule. Use $n = 58 \div 29$." Other: "Find $n = M \div M_{\text{emp}} = 58 \div 29$, then multiply the 2 carbons of $\ce{C2H5}$ by $n$."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the glucose bar from step 1 (smaller, x 40–380, y 90–130) with an arrow (`segment`) down to `text` "$\ce{CH2O}$" (y 220), another arrow down to "$\ce{C6H12O6}$" (y 320), labelled on the side "÷ $M$, ÷ smallest" and "× $n = 180 \div 30$". Right: `panel` "Method" (x 420, y 60, w 355): "1. grams of each element (use 100 g)", "2. ÷ molar mass → moles", "3. ÷ smallest → ratio", "4. ×2 or ×3 if needed → empirical", "5. $n = M \div M_{\text{emp}}$ → molecular".

**Body:**

<ul class="takeaways"><li>The <b>empirical formula</b> is the simplest whole-number ratio of atoms; the <b>molecular formula</b> is every atom in one molecule.</li><li>Masses or percentages give only the empirical formula: $\ce{CH2O}$, $\ce{C2H4O2}$ and $\ce{C6H12O6}$ have the same percentages.</li><li>Method: grams → divide by molar mass → divide by the smallest → whole numbers.</li><li>Never take the ratio of masses: turn masses into moles first.</li><li>If a ratio ends in .5, multiply by 2 (rust: 1 : 1.5 → $\ce{Fe2O3}$).</li><li>Molecular formula: $n = M \div M_{\text{emp}}$, then multiply (glucose: $180 \div 30 = 6$).</li></ul>

**Callout (next):** Next: an equation tells you how many moles react. Molar masses then tell you how many grams.

**Changes:** `− cylinder and working` · `+ the glucose route from bar to formula` · `+ method card`

**Metrics:** ratio = 1 : 2 : 1 · emp = $\ce{CH2O}$ · mol = $\ce{C6H12O6}$

## Recap

- Empirical formula: simplest whole-number atom ratio. Molecular formula: the real molecule.
- Masses or percentages → divide by molar mass → divide by the smallest → ratio.
- Never use the mass ratio as the atom ratio.
- Ratios ending in .5 → multiply by 2; .33 or .67 → multiply by 3.
- $n = M \div M_{\text{emp}}$; molecular formula = $n$ × empirical formula.

## Practice

1. What is the empirical formula of benzene, $\ce{C6H6}$? — **Answer:** $\ce{CH}$ — _Why:_ divide 6 : 6 by 6 to get 1 : 1.
2. A compound contains 1.2 g of carbon and 3.2 g of oxygen. Find its empirical formula. — **Answer:** $\ce{CO2}$ — _Why:_ $1.2 \div 12.0 = 0.10$ mol C; $3.2 \div 16.0 = 0.20$ mol O; ratio 1 : 2.
3. A gas is 75% carbon and 25% hydrogen by mass. Find its empirical formula. — **Answer:** $\ce{CH4}$ — _Why:_ $75 \div 12.0 = 6.25$, $25 \div 1.0 = 25$; $25 \div 6.25 = 4$, so 1 : 4.
4. A hydrocarbon has empirical formula $\ce{CH2}$ and molar mass 56 g/mol. What is its molecular formula? — **Answer:** $\ce{C4H8}$ — _Why:_ $M_{\text{emp}} = 14$; $n = 56 \div 14 = 4$.
5. 2.70 g of aluminium (aluminum, $A_r$ = 27.0) burns to form an oxide, combining with 2.40 g of oxygen. Find the oxide's formula. — **Answer:** $\ce{Al2O3}$ — _Why:_ $2.70 \div 27.0 = 0.100$ mol Al; $2.40 \div 16.0 = 0.150$ mol O; 1 : 1.5, multiply by 2: 2 : 3.

## Visuals needed

- Percentage bar: three `rect`s in proportion with labels.
- `counter` rows for the atoms of each molecule (C `ink`, H `muted`, O `error`).
- `table`s for mass → moles → ratio; `panel`s for working.
- `card`s for empirical units joined into a molecule.
- Rusty nail and LPG cylinder built from `rect` and `polygon`.
- `glass` (tube) with a white `solid` sample.

## Next up

`reacting-masses`: a balanced equation gives the ratio of moles that react; molar masses turn that into the grams you weigh.
