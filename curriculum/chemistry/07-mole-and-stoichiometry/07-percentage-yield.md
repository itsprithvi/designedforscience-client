---
id: percentage-yield
module: 07-mole-and-stoichiometry
title: Percentage yield and atom economy
summary: A lime kiln should make 560 kg of quicklime from a tonne of limestone, but it never quite does. Two percentages tell a chemist how well a reaction really works.
level: intermediate
minutes: 9
requires: [reacting-masses]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701, IGCSE]
---

# Percentage yield and atom economy

## Why this matters

The reacting-mass method tells you the most product a reaction can give. Real kilns, factories and school labs always collect less, and some reactions throw away part of their atoms however carefully they are run. Percentage yield and atom economy measure these two kinds of loss, and they decide which way of making a chemical is cheaper and greener.

## Goals

1. Tell the theoretical yield from the actual yield, and give reasons the actual yield is lower (ticks at step 2)
2. Calculate percentage yield = actual ÷ theoretical × 100% (ticks at step 3)
3. Find the theoretical yield from a reacting mass and use it in a percentage yield (ticks at step 5)
4. Calculate atom economy and explain how it differs from percentage yield (ticks at step 6)

## Misconceptions this lesson fixes

- **A yield over 100% means the reaction made extra product** → atoms can't appear from nowhere; the product is wet or impure (step 4).
- **A 100% yield means nothing is wasted** → heating limestone at 100% yield still sends 44% of the mass into the air as carbon dioxide (step 6).
- **The reaction with the best atom economy is always the best choice** → fermentation wastes half its mass as carbon dioxide but starts from sugarcane, which grows back (step 7).

## Metrics (HUD)

| key    | label       | meaning                                              |
| ------ | ----------- | ---------------------------------------------------- |
| theo   | Theoretical | the most product the reaction can give               |
| actual | Actual      | the product really collected and weighed             |
| yield  | Yield       | percentage yield: actual ÷ theoretical × 100%        |
| ae     | Atom econ.  | atom economy: useful product's share of all products |

Constants and checks (python3): kit masses H 1.0, C 12.0, O 16.0, Mg 24.3, Ca 40.1. $\ce{CaCO3 -> CaO + CO2}$: $M$ 100.1, 56.1, 44.0; from `reacting-masses`, 1 tonne gives 560 kg of $\ce{CaO}$ ($10^{6} / 100.1 \times 56.1 = 560\,440$ g). Kiln: $476 / 560 \times 100 = 85.0\%$; slider 0–560 kg in steps of 28 kg = 5%. Bar of 20 parts, 17 shaded = 85%. Wet crystals: $5.60 / 5.00 \times 100 = 112\%$. $\ce{2Mg + O2 -> 2MgO}$ (Mg 2, O 2 each side): $2.43 / 24.3 = 0.100$ mol → 0.100 mol MgO × 40.3 = 4.03 g; $3.63 / 4.03 \times 100 = 90.07\%$ = "90%". Wrong answers: $4.03 / 3.63 \times 100 = 111$; $3.63 / 2.43 \times 100 = 149$; 0.90 (no × 100). Atom economy of lime: $56.1 / (56.1 + 44.0) = 56.1 / 100.1 = 56.0\%$, waste 44%. Ethanol: $\ce{C6H12O6 -> 2C2H5OH + 2CO2}$ (C 6 = 4 + 2, H 12 = 12, O 6 = 2 + 4); $M$ 180.0, 46.0, 44.0; $92 / 180 \times 100 = 51.1\%$; $\ce{C2H4 + H2O -> C2H5OH}$ (C 2, H 6, O 1): 100%. Practice: $12 / 16 \times 100 = 75\%$; $\ce{N2 + 3H2 -> 2NH3}$ atom economy 100%; $\ce{CuO + H2SO4 -> CuSO4 + H2O}$ (Cu 1, O 5 = 4 + 1, H 2, S 1): $M(\ce{CuSO4}) = 63.5 + 32.1 + 64.0 = 159.6$, $\ce{H2O}$ 18.0, $159.6 / 177.6 = 89.9\%$; 5.00 g $\ce{CaCO3}$ → $5.00 / 100.1 \times 56.1 = 2.80$ g theoretical, $2.24 / 2.80 = 80\%$; atom economy and yield of the kiln together: $0.85 \times 0.56 = 0.476$ (476 kg of the 1000 kg ends up as quicklime).

## Storyboard

### Step 1 · The lime kiln · problem

**Title:** Where did the missing quicklime go?

**Scene:** Left: a lime kiln (`polygon`, trapezoid x 80–280, y 170–380, tone `accent`, fill 0.25), labelled inside "lime kiln". Above it: "1 tonne of $\ce{CaCO3}$ in" (y 120) with an arrow (`segment`) down to the kiln. Top right: the equation "$\ce{CaCO3 -> CaO + CO2}$" (size 24, x 560, y 80). Right: `text` lines at x 560: "expected: 560 kg of $\ce{CaO}$" (y 160), "collected: 476 kg" (y 210), "percentage yield = ?" (y 280, tone `unknown`).

**Body:**

In the lesson on reacting masses you found that 1 tonne of limestone should give <b>560 kg of quicklime</b>. A lime kiln near Katni heats a tonne of limestone and the workers weigh what comes out: <b>476 kg</b>.

No atoms were destroyed, so where did the rest go? And how good is 476 out of 560?

**Callout (concept):** Quicklime, $\ce{CaO}$, is made by heating limestone, $\ce{CaCO3}$. With water it becomes slaked lime, chuna.

**Changes:** `+ a lime kiln` · `+ the equation` · `+ expected and collected masses`

**Metrics:** theo = ? · actual = ? · yield = ? · ae = ?

### Step 2 · Theory and reality · explore

**Title:** The most you can make, and what you get

**Scene:** The kiln goes. Top: label "theoretical yield: 560 kg" (y 55) over a dashed outline bar (`rect`, x 120, y 75, w 560, h 50, tone `muted`). Below it, the actual-yield bar (`rect`, x 120, y 145, h 50, tone `result`), width $a$ (1 unit per kg), with "actual yield: $a$ kg = $p$%" under it (y 220). Bottom: `panel` "Why less?" (x 120, y 245, w 560): "some limestone does not fully react", "some powder is lost when the kiln is emptied", "impurities make other substances", "some product stays stuck to the walls".

**Body:**

The <b>theoretical yield</b> is the most product a reaction can give, worked out from the limiting reagent with the reacting-mass method. The <b>actual yield</b> is what you really collect and weigh.

Drag the slider to change the actual yield. In a real process it always falls short, for the reasons in the panel. None of them destroys atoms: the missing quicklime is unreacted limestone, spilled powder or other substances.

**Callout (tip):** "Yield" is an everyday word: a field's yield is how much rice it gives. In chemistry it is how much product a reaction gives.

**Changes:** `− the kiln` · `+ theoretical and actual bars` · `+ reasons panel` · `+ actual-yield slider`

**Metrics:** theo = 560 kg · actual = 476 kg · yield = 85% · ae = ? (live: actual and yield follow the slider)

**Interaction:** `slider`: actual yield $a$, 0 to 560 kg in steps of 28 kg (start 476). The bar's width and the percentage $p = a \div 560 \times 100$ update.

### Step 3 · Percentage yield · derive

**Title:** Actual over theoretical, times 100

**Scene:** The bars and panel go. Top: a `bar` of 20 equal parts (x 120, y 80, w 560), 17 shaded (tone `result`), labelled "476 kg of 560 kg" under it. Below: `panel` (x 160, y 200, w 480): "percentage yield", "$= \frac{\text{actual yield}}{\text{theoretical yield}} \times 100\%$", "$= \frac{476}{560} \times 100\% = 85\%$" (highlighted).

**Body:**

To compare any reaction with any other, turn the actual yield into a percentage of the theoretical yield. Each part of the bar is $560 \div 20 = 28$ kg, and 476 kg fills 17 of the 20 parts.

So <b>percentage yield = actual yield ÷ theoretical yield × 100%</b>. For the kiln, $476 \div 560 \times 100 = 85\%$. A yield of 100% would mean every atom of calcium ended up in quicklime that was collected.

**Callout (tip):** Use the same unit for both masses: kg with kg, or g with g. The units cancel, leaving a percentage.

**Changes:** `− bars and reasons` · `+ a 20-part bar, 17 shaded` · `+ the formula and the kiln's yield`

**Metrics:** theo = 560 kg · actual = 476 kg · yield = 85% · ae = ?

### Step 4 · More than 100%? · predict

**Title:** A student's crystals give a 112% yield

**Scene:** The bar and formula go. Left: a kitchen scale (`rect`s, as in `reacting-masses`, platform x 50–330 at y 300) with a pile of blue crystals (`polygon`, tone `blue`), display "5.60 g", label "copper sulfate crystals" (y 400). Right: `text` lines at x 560: "theoretical yield: 5.00 g" (y 150), "actual yield: 5.60 g" (y 195), "5.60 ÷ 5.00 × 100 = 112%" (y 255, tone `error`). After the reveal: "still wet: water adds mass" (y 320, tone `result`).

**Body:**

A student makes blue copper sulfate crystals. The theoretical yield is 5.00 g. She filters off the crystals, weighs them straight away and gets 5.60 g: a yield of 112%.

What does a yield over 100% tell you?

After the reveal:

<b>The product is not pure.</b> The crystals were weighed while still wet, so the water added mass. A reaction can never make more product than its atoms allow. She should dry the crystals and weigh them again, until the mass stops changing.

**Callout (insight):** A yield over 100% is a warning sign, never a success. Look for water, leftover reactant or another substance mixed into the product.

**Changes:** `− the bar and formula` · `+ a scale with crystals` · `+ her yield calculation` · `~ (after you answer) the reason appears`

**Metrics:** theo = 5.00 g · actual = 5.60 g · yield = 112% · ae = ?

**Interaction:** `predict`: "A yield of 112% means…" Choices: (a) "the reaction made extra product: a great result" (b) "the product is wet or impure" ✔ (c) "the equation must be wrong". Hint for (a): "Every atom in the product came from the reactants. The most they can make is the theoretical yield." Hint for (c): "The equation for this salt is balanced and well known. Look at what she weighed, and when."

### Step 5 · Burning magnesium · technique

**Title:** What is the percentage yield?

**Scene:** The scale goes. Top: "$\ce{2Mg + O2 -> 2MgO}$" (size 22, y 40). A row of four `card`s (w 150, h 70) at y 140, x centres 110, 300, 490, 680: "2.43 g Mg", "0.100 mol Mg", "0.100 mol MgO", "4.03 g MgO", with arrow labels above (y 82): "÷ 24.3", "× 1 (ratio 2 : 2)", "× 40.3". Under the last card: "theoretical yield" (y 200). Below: `text` "actual yield: 3.63 g" (y 260) and "percentage yield = ? %" (y 310, tone `unknown`). After the reveal the last line reads "$3.63 \div 4.03 \times 100 = 90\%$" (tone `result`).

**Body:**

A student burns 2.43 g of magnesium ribbon in a crucible. The cards find the theoretical yield: <b>4.03 g of magnesium oxide</b>. She weighs her product: 3.63 g.

What is her percentage yield, to the nearest whole number?

After the reveal:

<b>90%.</b> $3.63 \div 4.03 \times 100 = 90\%$. A little white smoke of magnesium oxide escaped from the crucible when she lifted the lid, so some product was lost.

**Callout (tip):** Burning magnesium gives a very bright light: in class it is done with goggles on, a lid on the crucible, and nobody looks straight at the flame.

**Changes:** `− scale and crystals` · `+ the magnesium equation` · `+ four cards to the theoretical yield` · `+ the actual yield`

**Metrics:** theo = 4.03 g · actual = 3.63 g · yield = ? (after the answer: 90%) · ae = ?

**Interaction:** `input`: "Percentage yield: … %" Answer 90, tolerance 0.6. Hint for 111: "You divided the wrong way round. Actual yield goes on top: 3.63 ÷ 4.03." Hint for 149: "Compare the product with the product's theoretical yield (4.03 g), not with the mass of magnesium." Hint for 0.9: "That is the fraction. Multiply by 100 to make a percentage." Other: "Divide the actual yield by the theoretical yield, then multiply by 100."

### Step 6 · Atom economy · derive

**Title:** Even a perfect yield can waste atoms

**Scene:** The cards go. Top: "$\ce{CaCO3 -> CaO + CO2}$" (size 24, y 50). A split bar of the products' molar masses (built from `rect`s, x 130, 540 units wide for all the products): "$\ce{CaO}$ 56.1" (w 302.6, tone `result`) and "$\ce{CO2}$ 44.0" (w 237.4, tone `muted`), y 100–160; under the parts (y 185): "wanted" and "waste". Below: `panel` (x 130, y 220, w 540): "atom economy", "$= \frac{M \text{ of wanted product}}{\text{total } M \text{ of all products}} \times 100\%$", "$= \frac{56.1}{56.1 + 44.0} \times 100\% = 56\%$" (highlighted).

**Body:**

Suppose the kiln worked perfectly, with a 100% yield. Every 100.1 g of limestone still makes only 56.1 g of quicklime; the other 44.0 g leaves as carbon dioxide. That share is fixed by the equation, not by how careful you are.

The <b>atom economy</b> measures it: the molar mass of the wanted product as a percentage of the total molar mass of all the products. For quicklime it is 56%.

**Callout (warn):** Yield and atom economy are different. Yield asks "how much of the possible product did I collect?"; atom economy asks "how much of the products is the product I want?". Heating limestone at 100% yield still wastes 44% of the mass.

**Changes:** `− cards` · `+ split bar: wanted and waste` · `+ atom economy formula`

**Metrics:** theo = 560 kg · actual = 476 kg · yield = 85% · ae = 56%

### Step 7 · Two ways to ethanol · explore

**Title:** Fermentation or hydration?

**Scene:** Top: the chosen route's equation (size 22, y 60): "$\ce{C6H12O6 -> 2C2H5OH + 2CO2}$" or "$\ce{C2H4 + H2O -> C2H5OH}$", with its starting material under it (y 105): "sugar from sugarcane (grows back)" or "ethene from crude oil (runs out)". The split bar from step 6 (same ids, x 130, 540 units wide for all the products, y 150–210): ethanol (tone `result`) and carbon dioxide (tone `muted`, width 0 for hydration), with labels "2 $\ce{C2H5OH}$ 92.0" and "2 $\ce{CO2}$ 88.0", or "$\ce{C2H5OH}$ 46.0". Under it: "atom economy: 51%" or "atom economy: 100%" (size 24, y 260, tone `result`). Bottom: `text` "$92.0 \div 180.0 \times 100 = 51\%$" or "one product only: $46.0 \div 46.0 \times 100 = 100\%$" (y 310).

**Body:**

India mixes ethanol into petrol, and there are two ways to make it. Toggle between them. <b>Fermentation</b> lets yeast turn sugar into ethanol and carbon dioxide; <b>hydration</b> adds water to ethene, with only one product.

Hydration wins on atom economy, <b>100% against 51%</b>. But its ethene comes from crude oil, which will run out, while fermentation uses sugarcane that grows again each year. Chemists weigh yield, atom economy, raw materials and energy together.

**Callout (insight):** A reaction with only one product always has an atom economy of 100%. Every atom of the reactants ends up in the thing you want.

**Changes:** `− the limestone equation` · `+ ethanol routes` · `~ the split bar` · `+ route toggle`

**Metrics:** theo = — · actual = — · yield = — · ae = 51% (live: 100% for hydration)

**Interaction:** `toggle`: route, "fermentation" (start) / "hydration". The equation, starting material, split bar and atom economy change.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the 20-part bar from step 3 (x 40, y 90, w 330, 17 shaded) labelled "yield: 85%" (y 170), and the split bar from step 6 (x 40, y 230, 330 wide: 185 and 145) labelled "atom economy: 56%" (y 310). Right: `panel` "Rules" (x 420, y 60, w 355): "Theoretical: the most you can make", "Actual: what you collect", "% yield = actual ÷ theoretical × 100", "Over 100%? Product is impure", "Atom economy = wanted M ÷ all M", "One product: 100% atom economy".

**Body:**

<ul class="takeaways"><li>The <b>theoretical yield</b> comes from the reacting-mass method; the <b>actual yield</b> is what you weigh.</li><li><b>Percentage yield</b> = actual ÷ theoretical × 100%: the kiln's 476 kg of 560 kg is 85%.</li><li>Yields fall short because reactions don't finish, product is lost and side reactions happen. Over 100% means the product is wet or impure.</li><li><b>Atom economy</b> = molar mass of the wanted product ÷ total molar mass of all products × 100%.</li><li>A 100% yield can still waste atoms; a reaction with one product has a 100% atom economy.</li></ul>

**Callout (next):** Next: gases are hard to weigh, but easy to measure by volume. One mole of any gas takes up the same space.

**Changes:** `− ethanol routes` · `+ both bars, smaller` · `+ recap card`

**Metrics:** theo = 560 kg · actual = 476 kg · yield = 85% · ae = 56%

## Recap

- Theoretical yield: the most product, from the limiting reagent and reacting masses.
- Percentage yield = actual yield ÷ theoretical yield × 100%.
- Real yields are lower: incomplete reactions, lost product, side reactions.
- Atom economy = $M$ of wanted product ÷ total $M$ of all products × 100%.
- Yield measures how well you worked; atom economy is fixed by the equation.

## Practice

1. A reaction should make 16 g of product, but you collect 12 g. What is the percentage yield? — **Answer:** 75% — _Why:_ $12 \div 16 \times 100 = 75\%$.
2. 5.00 g of limestone is heated: $\ce{CaCO3 -> CaO + CO2}$. 2.24 g of quicklime is collected. What is the percentage yield? — **Answer:** 80% — _Why:_ theoretical: $5.00 \div 100.1 = 0.0500$ mol → $\times 56.1 = 2.80$ g; $2.24 \div 2.80 \times 100 = 80\%$.
3. What is the atom economy of making ammonia, $\ce{N2 + 3H2 -> 2NH3}$? — **Answer:** 100% — _Why:_ ammonia is the only product, so all the atoms end up in it.
4. Copper sulfate is made by $\ce{CuO + H2SO4 -> CuSO4 + H2O}$. What is its atom economy? — **Answer:** about 90% — _Why:_ $M(\ce{CuSO4}) = 63.5 + 32.1 + 4 \times 16.0 = 159.6$; $M(\ce{H2O}) = 18.0$; $159.6 \div 177.6 \times 100 = 89.9\%$.
5. A student reports a 104% yield of dry-looking salt crystals. Give one likely reason. — **Answer:** the crystals still hold water, or contain leftover reactant — _Why:_ a reaction can't make more than its theoretical yield, so extra mass means something else is in the product.

## Visuals needed

- Lime kiln: a `polygon` trapezoid with `text` and an arrow `segment`.
- Yield bars built from `rect`s (dashed outline for the theoretical yield; width follows the slider) and a 20-part `bar`.
- `scale` (built from `rect`s and `text`, as in `reacting-masses`) with a crystal pile `polygon`.
- `card`s and arrow `segment`s for the magnesium oxide calculation; `panel`s for the formulas.
- A split product bar (two `rect`s whose widths tween) for atom economy, shared between steps 6 and 7.

## Next up

`molar-gas-volume`: for gases, measuring volume is easier than weighing; one mole of any gas fills 24 dm³ at room temperature and pressure.
