---
id: reacting-masses
module: 07-mole-and-stoichiometry
title: Reacting masses from an equation
summary: Burn 1 kg of cooking gas and you make 2.75 kg of carbon dioxide. A balanced equation and molar masses tell you exactly how much.
level: intermediate
minutes: 9
requires: [molar-mass, balancing-equations]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701, IGCSE]
---

# Reacting masses from an equation

## Why this matters

A factory making quicklime, a power station burning gas and a cook lighting a stove all face the same question: how much goes in, and how much comes out? A balanced equation counts particles, and molar masses turn counts into grams. Together they let you predict the mass of anything in a reaction before you weigh it.

## Goals

1. Read a balanced equation as a ratio of moles (ticks at step 2)
2. Turn the moles in an equation into reacting masses, and see that mass is conserved (ticks at step 4)
3. Use the three-step method: mass → moles → mole ratio → moles → mass (ticks at step 5)
4. Apply the method to a reaction with a 1 : 2 ratio and to a real industrial process (ticks at step 7)

## Misconceptions this lesson fixes

- **Burning destroys mass, so the products weigh less than the fuel** → 16 g of methane makes 44 g of carbon dioxide, because oxygen from the air joins it (step 3).
- **The mass of a product equals the mass of the reactant it came from** → mass is conserved for the whole reaction, not for each substance: 16 g + 64 g = 44 g + 36 g (step 4).
- **The numbers in an equation are a mass ratio** → they are a mole ratio; 1 g of methane does not make 1 g or 2 g of anything (step 5).

## Metrics (HUD)

| key   | label      | meaning                               |
| ----- | ---------- | ------------------------------------- |
| ratio | Mole ratio | the ratio from the balanced equation  |
| n     | Moles      | moles of the substance you start from |
| m     | Mass       | the mass you are finding              |

Constants and checks (python3): kit masses H 1.0, C 12.0, O 16.0, Mg 24.3, Ca 40.1, Fe 55.8. $\ce{CH4 + 2O2 -> CO2 + 2H2O}$: C 1 = 1, H 4 = 4, O 4 = 2 + 2. $M$: $\ce{CH4}$ 16.0, $\ce{O2}$ 32.0, $\ce{CO2}$ 44.0, $\ce{H2O}$ 18.0. Masses for 1 mol $\ce{CH4}$: 16 + 64 = 80 = 44 + 36. 1 kg: $1000 / 16 = 62.5$ mol, $62.5 \times 44 = 2750$ g = 2.75 kg. 8 g methane: $8 / 16 = 0.5$ mol → 1 mol water → 18 g; wrong 9 (ratio 1 : 1), 8 (mass ratio), 36 (1 mol methane). $\ce{CaCO3 -> CaO + CO2}$ (Ca 1, C 1, O 3 = 1 + 2): $M$ 100.1, 56.1, 44.0; 1 tonne $= 10^{6}$ g: $10^{6} / 100.1 = 9990$ mol; $\ce{CaO}$ $9990 \times 56.1 = 560\,400$ g ("560 kg"); $\ce{CO2}$ $9990 \times 44.0 = 439\,600$ g ("440 kg"); sum 1000 kg. Practice: $\ce{2H2 + O2 -> 2H2O}$, 4 g $\ce{H2}$ = 2 mol → 2 mol water = 36 g; 32 g $\ce{CH4}$ = 2 mol → 4 mol $\ce{O2}$ = 128 g; $\ce{2Mg + O2 -> 2MgO}$: $4.86 / 24.3 = 0.200$ mol → $0.200 \times 40.3 = 8.06$ g; 10.0 g $\ce{CaCO3}$: $10.0 / 100.1 = 0.0999$ mol → $\times 44.0 = 4.40$ g $\ce{CO2}$; $\ce{Fe2O3 + 3CO -> 2Fe + 3CO2}$ (Fe 2, O 6, C 3 each side): $1000 / 159.6 = 6.27$ mol → 12.53 mol Fe → $\times 55.8 = 699$ g.

## Storyboard

### Step 1 · Cooking gas · problem

**Title:** How much carbon dioxide does a gas stove make?

**Scene:** Left: a Bunsen burner (`burner` 'bunsen', air on, blue flame) at (160, 380), labelled "burning methane". Right top: the equation `text` "$\ce{CH4 + 2O2 -> CO2 + 2H2O}$" (size 26) at (530, 110). Right middle: `text` "1 kg of methane" → "? kg of carbon dioxide" (the "?" in tone `unknown`), at (530, 230) and (530, 280).

**Body:**

Natural gas, CNG and biogas are mostly <b>methane</b>, $\ce{CH4}$. When it burns on a stove, it reacts with oxygen from the air to make carbon dioxide and water: $\ce{CH4 + 2O2 -> CO2 + 2H2O}$.

Say a family burns 1 kg of methane. <b>What mass of carbon dioxide goes into the air?</b> The equation counts molecules; you need grams.

**Callout (concept):** The equation is balanced: 1 carbon, 4 hydrogen and 4 oxygen atoms on each side.

**Changes:** `+ a burner with a blue flame` · `+ the balanced equation` · `+ the question`

**Metrics:** ratio = ? · n = ? · m = ?

### Step 2 · Count the molecules · explore

**Title:** An equation is a recipe in molecules

**Scene:** The burner goes. Four columns of small ball-mode molecules (`molecule`, r 13, spread 0.65): methane at x 100, oxygen at x 250, carbon dioxide at x 500, water at x 650, with an arrow (`segment`, arrow end) from x 330 to 420 at y 240. Columns hold $k$, $2k$, $k$ and $2k$ molecules, stacked around y 240. Under the columns (y 400): "$k$ $\ce{CH4}$", "$2k$ $\ce{O2}$", "$k$ $\ce{CO2}$", "$2k$ $\ce{H2O}$" with the numbers filled in. Top: `text` "always 1 : 2 : 1 : 2" (tone `result`, y 50).

**Body:**

Drag the slider to burn more methane molecules. However many you burn, each methane molecule needs <b>2 oxygen molecules</b> and makes <b>1 carbon dioxide</b> and <b>2 water</b> molecules.

Scale the recipe up to $6.02 \times 10^{23}$ times and it still holds. So the big numbers in the equation are a <b>ratio of moles</b>: 1 mol of methane reacts with 2 mol of oxygen to make 1 mol of carbon dioxide and 2 mol of water.

**Callout (tip):** The big numbers in front of formulas are called coefficients. No number means 1.

**Changes:** `− burner and question` · `+ four columns of molecules` · `+ molecule slider`

**Metrics:** ratio = 1 : 2 : 1 : 2 · n = 1 molecule of $\ce{CH4}$ · m = — (live: n follows the slider, 1–3 molecules)

**Interaction:** `slider`: methane molecules $k$, 1 to 3 (start 1). Each column shows $k$ or $2k$ molecules; the labels update.

### Step 3 · Heavier smoke? · predict

**Title:** 16 g of methane burns. How much carbon dioxide?

**Scene:** The molecule columns go. Left: a kitchen scale (`rect`s, platform x 50–330 at y 300) with a gas jar (`glass` 'jar', x 190, base y 300), display "16 g", labelled "16 g of methane = 1 mol". Right: a second scale (platform x 450–730) with a gas jar, display "? g" (tone `unknown`), labelled "carbon dioxide made". Between them: an arrow (`segment`) from x 345 to 435 at y 250 with "burns in air" above it. After the reveal the right display reads "44 g" and a note "oxygen from the air adds mass" appears (tone `result`, y 120).

**Body:**

16 g of methane is exactly 1 mol. It burns completely, and all the carbon dioxide made is collected and weighed.

How does its mass compare with the 16 g of methane?

After the reveal:

<b>More: 44 g.</b> 1 mol of methane makes 1 mol of carbon dioxide, and 1 mol of $\ce{CO2}$ has a mass of 44 g. The extra mass is oxygen from the air: each carbon atom picks up two oxygen atoms. Nothing was destroyed.

**Callout (insight):** That is why burning fuel adds so much carbon dioxide to the air: every kilogram of methane burned makes almost three kilograms of it.

**Changes:** `− molecule columns and slider` · `+ two scales with gas jars` · `~ (after you answer) the carbon dioxide's mass appears`

**Metrics:** ratio = 1 $\ce{CH4}$ : 1 $\ce{CO2}$ · n = 1 mol · m = ? (after the answer: 44 g)

**Interaction:** `predict`: "The carbon dioxide made has a mass of…" Choices: (a) "less than 16 g: some mass is burnt away" (b) "exactly 16 g: mass is conserved" (c) "more than 16 g" ✔. Hint for (a): "Burning never destroys atoms. Every carbon atom from the methane ends up in a $\ce{CO2}$ molecule." Hint for (b): "Mass is conserved for the whole reaction, oxygen included. Each carbon atom also picks up two oxygen atoms from the air."

### Step 4 · Moles to masses · derive

**Title:** Turn every mole into grams

**Scene:** The scales go. Top: the equation `text` "$\ce{CH4 + 2O2 -> CO2 + 2H2O}$" (size 26, y 70). Below: `table` (x 60, y 110, columns 160, 145, 145, 145, 145): "| $\ce{CH4}$ | $\ce{O2}$ | $\ce{CO2}$ | $\ce{H2O}$"; "moles | 1 | 2 | 1 | 2"; "$M$ (g/mol) | 16.0 | 32.0 | 44.0 | 18.0"; "mass (g) | 16 | 64 | 44 | 36" (last row highlighted). Below: `panel` (x 160, y 300, w 480): "in: 16 + 64 = 80 g", "out: 44 + 36 = 80 g" (highlighted).

**Body:**

Multiply each number of moles by its molar mass: <b>mass = moles × molar mass</b>. 1 mol of methane is 16 g; 2 mol of oxygen is $2 \times 32 = 64$ g; 1 mol of carbon dioxide is 44 g; 2 mol of water is $2 \times 18 = 36$ g.

Now add up. In: $16 + 64 = 80$ g. Out: $44 + 36 = 80$ g. <b>The total mass is conserved</b>, as it must be when atoms are only rearranged. But no single substance keeps its mass.

**Callout (tip):** This table is a check on any equation: if the masses in and out don't match, the equation isn't balanced.

**Changes:** `− the scales` · `+ the equation` · `+ table of moles, molar masses and masses` · `+ in = out check`

**Metrics:** ratio = 1 : 2 : 1 : 2 · n = 1 mol of $\ce{CH4}$ · m = 44 g of $\ce{CO2}$

### Step 5 · The three steps · technique

**Title:** 1 kg of methane, step by step

**Scene:** The table and panel go. A row of four `card`s (w 150, h 70) at y 140, x centres 110, 300, 490, 680: "1000 g $\ce{CH4}$", "62.5 mol $\ce{CH4}$", "62.5 mol $\ce{CO2}$", "2750 g $\ce{CO2}$". Arrows (`segment`, arrow end) between them, labelled above: "÷ 16", "× 1 (ratio 1 : 1)", "× 44". Under the row: three labels "1. mass → moles", "2. use the mole ratio", "3. moles → mass" (y 230). Bottom: `text` "1 kg of methane → 2.75 kg of carbon dioxide" (tone `result`, y 320).

**Body:**

Every reacting-mass question takes three steps. <b>1.</b> Turn the mass you know into moles: $1000 \div 16 = 62.5$ mol of methane. <b>2.</b> Use the mole ratio from the equation: 1 : 1, so 62.5 mol of carbon dioxide.

<b>3.</b> Turn moles back into mass: $62.5 \times 44 = 2750$ g. Burning 1 kg of methane makes <b>2.75 kg</b> of carbon dioxide.

**Callout (warn):** The equation's numbers are a mole ratio, never a mass ratio. 1 g of methane does not make 1 g of carbon dioxide; go through moles every time.

**Changes:** `− the equation table` · `+ four cards: mass → moles → moles → mass` · `+ the answer to step 1`

**Metrics:** ratio = 1 $\ce{CH4}$ : 1 $\ce{CO2}$ · n = 62.5 mol · m = 2750 g of $\ce{CO2}$

### Step 6 · Water from methane · technique

**Title:** What mass of water from 8 g of methane?

**Scene:** The cards keep their places with new values: "8 g $\ce{CH4}$", "0.5 mol $\ce{CH4}$", "? mol $\ce{H2O}$", "? g $\ce{H2O}$"; arrow labels "÷ 16", "× 2 (ratio 1 : 2)", "× 18". The equation above (y 60). After the reveal the cards read "1 mol $\ce{H2O}$" and "18 g $\ce{H2O}$" (tone `result`).

**Body:**

Now find the mass of water made when 8 g of methane burns. Look at the equation: <b>1 mol of methane makes 2 mol of water</b>.

What mass of water is made, in grams?

After the reveal:

<b>18 g.</b> $8 \div 16 = 0.5$ mol of methane. The ratio is 1 : 2, so $0.5 \times 2 = 1$ mol of water. $1 \times 18 = 18$ g.

**Callout (tip):** Write the mole ratio as a fraction you multiply by: moles of water = moles of methane × $\frac{2}{1}$.

**Changes:** `~ the four cards: 8 g of methane to water` · `~ arrow labels` · `~ (after you answer) the water cards fill in`

**Metrics:** ratio = 1 $\ce{CH4}$ : 2 $\ce{H2O}$ · n = 0.5 mol · m = ? (after the answer: 18 g of $\ce{H2O}$)

**Interaction:** `input`: "Mass of water: … g" Answer 18, tolerance 0.2. Hint for 9: "You used a 1 : 1 ratio. The equation makes 2 water molecules for each methane." Hint for 8: "Masses don't carry over. Turn 8 g into moles first." Hint for 36: "36 g comes from 1 mol of methane. 8 g is only half a mole." Other: "8 g ÷ 16 g/mol gives moles of methane. Double it for water, then multiply by 18."

### Step 7 · Making chuna · insight

**Title:** Quicklime from limestone

**Scene:** The cards go. Left: a test tube (`glass` 'tube', solid 0.35, white) held above a Bunsen burner (`burner`, air on) at x 150, labelled "limestone, heated strongly". Top right: the equation "$\ce{CaCO3 -> CaO + CO2}$" (size 24, x 540, y 80). Right: `panel` "1 tonne of limestone" (x 340, y 130, w 430): "$n = 1\,000\,000 \div 100.1 = 9990$ mol", "ratio 1 : 1 : 1", "$\ce{CaO}$: $9990 \times 56.1$ = 560 kg" (highlighted), "$\ce{CO2}$: $9990 \times 44.0$ = 440 kg", "check: 560 + 440 = 1000 kg".

**Body:**

Heating limestone, $\ce{CaCO3}$, breaks it into <b>quicklime</b>, $\ce{CaO}$, and carbon dioxide. Lime kilns do this by the tonne; quicklime with water makes the slaked lime (chuna) used for whitewash and mortar.

From 1 tonne of limestone the method gives <b>560 kg of quicklime</b>. The other 440 kg leaves as carbon dioxide gas, which is why the solid gets lighter.

**Callout (tip):** In class this is shown with one small marble chip, goggles on, heated strongly in a Bunsen flame. Quicklime gets very hot with water and harms skin, so it is never touched with bare hands.

**Changes:** `− the cards and equation` · `+ heated limestone` · `+ the limestone equation` · `+ tonne-scale working`

**Metrics:** ratio = 1 $\ce{CaCO3}$ : 1 $\ce{CaO}$ · n = 9990 mol · m = 560 kg of $\ce{CaO}$

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the four cards from step 5, smaller, stacked as a column (x 150; y 90, 170, 250, 330) with arrows between them labelled "÷ $M$", "× ratio", "× $M$". Right: `panel` "Rules" (x 420, y 60, w 355): "Equation numbers = mole ratio", "mass = moles × molar mass", "1. mass → moles (÷ $M$)", "2. moles × mole ratio", "3. moles → mass (× $M$)", "Total mass in = total mass out".

**Body:**

<ul class="takeaways"><li>A balanced equation is a <b>ratio of moles</b>: $\ce{CH4 + 2O2 -> CO2 + 2H2O}$ means 1 mol : 2 mol : 1 mol : 2 mol.</li><li>Multiply moles by molar masses to get <b>reacting masses</b>: 16 g + 64 g → 44 g + 36 g.</li><li>Total mass is conserved, but a product can be heavier than the reactant it came from.</li><li>Method: <b>mass → moles → mole ratio → moles → mass</b>.</li><li>Never use the equation's numbers as a mass ratio.</li></ul>

**Callout (next):** Next: what if you don't mix reactants in the exact ratio? One runs out first, and it decides how much you make.

**Changes:** `− limestone and working` · `+ the method as a column of cards` · `+ recap card`

**Metrics:** ratio = 1 : 2 : 1 : 2 · n = 62.5 mol · m = 2750 g of $\ce{CO2}$

## Recap

- Coefficients in a balanced equation give the mole ratio.
- mass = moles × molar mass; moles = mass ÷ molar mass.
- Three steps: mass → moles; × mole ratio; moles → mass.
- Total mass in = total mass out; single substances change mass.
- 1 kg of methane burns to 2.75 kg of carbon dioxide; 1 tonne of limestone gives 560 kg of quicklime.

## Practice

1. $\ce{2H2 + O2 -> 2H2O}$. What mass of water is made from 4 g of hydrogen? — **Answer:** 36 g — _Why:_ $M(\ce{H2}) = 2.0$; $4 \div 2 = 2$ mol $\ce{H2}$ → 2 mol $\ce{H2O}$ (ratio 2 : 2); $2 \times 18 = 36$ g.
2. What mass of oxygen is needed to burn 32 g of methane completely? — **Answer:** 128 g — _Why:_ $32 \div 16 = 2$ mol $\ce{CH4}$ → $2 \times 2 = 4$ mol $\ce{O2}$; $4 \times 32 = 128$ g.
3. $\ce{2Mg + O2 -> 2MgO}$ (Mg = 24.3). What mass of magnesium oxide forms from 4.86 g of magnesium? — **Answer:** 8.06 g — _Why:_ $4.86 \div 24.3 = 0.200$ mol Mg → 0.200 mol MgO (ratio 2 : 2); $M(\ce{MgO}) = 40.3$; $0.200 \times 40.3 = 8.06$ g.
4. $\ce{CaCO3 -> CaO + CO2}$. What mass of carbon dioxide comes from heating 10.0 g of limestone? — **Answer:** 4.40 g — _Why:_ $10.0 \div 100.1 = 0.0999$ mol → 0.0999 mol $\ce{CO2}$; $0.0999 \times 44.0 = 4.40$ g.
5. In a blast furnace, $\ce{Fe2O3 + 3CO -> 2Fe + 3CO2}$. What mass of iron can be made from 1000 g of iron oxide (Fe = 55.8)? — **Answer:** about 699 g — _Why:_ $M(\ce{Fe2O3}) = 159.6$; $1000 \div 159.6 = 6.27$ mol → $2 \times 6.27 = 12.53$ mol Fe; $12.53 \times 55.8 = 699$ g.

## Visuals needed

- `burner` (Bunsen, air on); `glass` (gas jars, a test tube with a white solid).
- `molecule`: methane, oxygen, carbon dioxide, water in ball mode, small, stacked in columns whose length follows the slider.
- `scale` (built from `rect`s and `text`, as in `counting-by-weighing`).
- `card`s and arrow `segment`s for the three-step method; `table` and `panel`s for working.

## Next up

`limiting-reagent`: when reactants are not mixed in the exact mole ratio, the one that runs out first limits how much product you get.
