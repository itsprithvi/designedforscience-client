---
id: green-chemistry
module: 18-modern-chemistry
title: 'Green chemistry: less waste by design'
summary: Making 1 kg of a medicine can leave 100 kg of waste. Learn to measure waste with atom economy and the E-factor, and see how catalysts and better routes design it away.
level: advanced
minutes: 9
requires: [percentage-yield, catalysts]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Green chemistry: less waste by design

## Why this matters

Every chemical factory makes waste as well as products, and the waste has to be treated, stored or burned. Green chemistry asks a better question than "how do we clean this up?": "how do we avoid making it?" This lesson measures waste with the E-factor and atom economy, shows why a perfect yield is not enough, and uses catalysts, safer solvents and renewable raw materials to judge which route is greener.

## Goals

1. Measure waste with the E-factor (ticks at step 2)
2. Explain why a 100% yield can still make a lot of waste (ticks at step 3)
3. Calculate and compare the atom economy of two routes (ticks at step 4)
4. Use the principles of green chemistry to judge a process (ticks at step 7)

## Misconceptions this lesson fixes

- **A 100% yield means no waste** → the old route to ethylene oxide still makes 129.1 g of waste per 44.0 g of product (step 3).
- **Atom economy is all that matters** → yield and leftover reactants count too (step 5), and so does where the raw materials come from (step 7).
- **The catalyst is part of the waste** → it is not used up, so it doesn't count against the atom economy (step 6).

## Metrics (HUD)

| key | label        | meaning                                                 |
| --- | ------------ | ------------------------------------------------------- |
| ae  | Atom economy | share of the reactants' mass that can end up as product |
| yld | Yield        | product made as a share of the most possible            |
| Ef  | E-factor     | kg of waste for each kg of product                      |

Checks (python3), relative atomic masses from the kit: C 12.0, H 1.0, O 16.0, Cl 35.5, Ca 40.1. $\ce{C2H4 + Cl2 + Ca(OH)2 -> C2H4O + CaCl2 + H2O}$: C 2 = 2; H 4 + 2 = 4 + 2; O 2 = 1 + 1; Cl 2 = 2; Ca 1 = 1. Masses: $\ce{C2H4}$ 28.0, $\ce{Cl2}$ 71.0, $\ce{Ca(OH)2}$ 74.1, $\ce{C2H4O}$ 44.0, $\ce{CaCl2}$ 111.1, $\ce{H2O}$ 18.0; $28.0 + 71.0 + 74.1 = 173.1 = 44.0 + 111.1 + 18.0$. Atom economy $44.0 / 173.1 = 25.4\%$; waste $129.1$ g, E $= 129.1 / 44.0 = 2.93$, "2.9". $\ce{2C2H4 + O2 -> 2C2H4O}$: C 4, H 8, O 2 each side; $88.0 / (56.0 + 32.0) = 100\%$. Waste per kg at yield $y$, leftovers thrown away: old $(173.1 - 44.0y)/(44.0y)$: 50% 6.87, 60% 5.56, 70% 4.62, 80% 3.92, 90% 3.37, 100% 2.93; new $(1 - y)/y$: 1.00, 0.67, 0.43, 0.25, 0.11, 0.00. $\ce{C2H4 + H2O -> C2H5OH}$: $28.0 + 18.0 = 46.0$, 100%. $\ce{C6H12O6 -> 2C2H5OH + 2CO2}$: C 6 = 4 + 2; H 12 = 12; O 6 = 2 + 4; $180.0 = 92.0 + 88.0$; atom economy $92.0 / 180.0 = 51.1\%$ (wrong answers: $46.0/180.0 = 25.6$; $88.0/180.0 = 48.9$). E-factors by industry (Sheldon): oil refining under 0.1, bulk chemicals under 1 to 5, fine chemicals 5 to over 50, medicines 25 to over 100. Practice: $\ce{CH3CH2Br + NaOH -> CH2=CH2 + NaBr + H2O}$ (Br 79.9, Na 23.0): $\ce{C2H5Br}$ 108.9, NaOH 40.0, total 148.9; $28.0 / 148.9 = 18.8\%$; $\ce{N2 + 3H2 -> 2NH3}$: $34.0 / 34.0 = 100\%$; E $= (500 - 20)/20 = 24$.

## Storyboard

### Step 1 · Mountains of waste · problem

**Title:** Why does 1 kg of medicine make so much waste?

**Scene:** Left: a small box (`rect`, 60 × 60, tone `blue`) at (110–170, 200–260), "1 kg of a medicine" under it. Right: a big grey heap (`polygon`, x 330–750, y 140–330), "25 to over 100 kg of waste" under it. Bottom: "Where does the waste come from?" (tone `unknown`).

**Body:**

Making 1 kg of a medicine can create anything from 25 kg to over 100 kg of waste: used solvents, unwanted by-products and spent reagents.

Every kilogram must be treated or disposed of safely, which costs money and can harm rivers and air. <b>Where does all that waste come from, and can chemists design it away?</b>

**Callout (concept):** Green chemistry means designing reactions so that less waste and fewer harmful substances are made in the first place, instead of cleaning up afterwards.

**Changes:** `+ 1 kg of medicine` · `+ the waste it leaves`

**Metrics:** ae = ? · yld = ? · Ef = ?

### Step 2 · The E-factor · insight

**Title:** Weigh the waste: the E-factor

**Scene:** The box and heap go. Top: "E-factor $= \dfrac{\text{mass of waste}}{\text{mass of product}}$". A `table` (x 130, y 118, columns 220 and 320): "industry | kg of waste per kg of product"; "oil refining | under 0.1"; "bulk chemicals | under 1 to 5"; "fine chemicals | 5 to over 50"; "medicines | 25 to over 100" (highlighted). Under it: "example: 50 kg of waste for 1 kg of medicine → E = 50" (muted).

**Body:**

Chemists measure waste with the <b>E-factor</b>: kilograms of waste for each kilogram of product. A perfect process has E = 0.

Refineries make huge amounts of fuel with little waste per kilogram. Medicines are made in many steps with lots of solvent, so their E-factors are the highest.

**Callout (tip):** Water is usually left out of the waste count, so E-factors compare the chemicals that have to be dealt with.

**Changes:** `− medicine and heap` · `+ E-factor` · `+ E-factors of four industries`

**Metrics:** ae = ? · yld = ? · Ef = 25 to 100+ (medicines)

### Step 3 · Perfect yield? · predict

**Title:** A 100% yield: is there any waste?

**Scene:** The table goes. Top: "$\ce{C2H4 + Cl2 + Ca(OH)2 -> C2H4O + CaCl2 + H2O}$" (large), "in: 173.1 g per mole" and "out: 173.1 g per mole" (muted). Under each substance its name and molar mass: ethene 28.0 g, chlorine 71.0 g, lime 74.1 g, ethylene oxide 44.0 g (green), calcium chloride 111.1 g, water 18.0 g. A `panel` (x 150, y 250, w 500) "With every reactant used up": "yield: 100%", "waste per mole of product: ?" (highlighted). After the reveal calcium chloride and water turn red and the panel reads "product: 44.0 g", "waste: $111.1 + 18.0 = 129.1$ g", "E $= 129.1 \div 44.0 = 2.9$" (highlighted).

**Body:**

Ethylene oxide is made by the million tonnes to make polyester and antifreeze. An old route uses chlorine and lime (calcium hydroxide). Suppose it gives a 100% yield. How much waste is made per mole of product?

After the reveal:

<b>129.1 g of waste for every 44.0 g of product.</b> Even with every reactant turned into products, calcium chloride and water come out alongside the ethylene oxide: E = 129.1 ÷ 44.0 = 2.9.

A perfect yield can still waste most of the atoms.

**Callout (warn):** Percentage yield and atom economy are different. Yield compares the product you got with the most you could get; atom economy asks how much of the reactants could ever end up in the product.

**Changes:** `− E-factor table` · `+ the old route to ethylene oxide` · `~ (after you answer) the waste is counted`

**Metrics:** ae = ? · yld = 100% · Ef = ? (after the answer: 2.9)

**Interaction:** `predict`: "With a 100% yield, the waste per mole of ethylene oxide is…" Choices: (a) "none: 100% yield means nothing is wasted" (b) "only the water, 18.0 g" (c) "129.1 g, about 3 times the product" ✔ (d) "it depends on the catalyst". Hint for (a): "Yield compares the product you got with the most possible. It says nothing about the other products in the equation." Hint for (b): "Calcium chloride is made too: 111.1 g per mole." Hint for (d): "No catalyst can stop this equation from making calcium chloride and water."

### Step 4 · Atom economy · derive

**Title:** Count the atoms that end up in the product

**Scene:** The masses go. Two `panel`s. Left (x 25, y 60, w 365) "Old route: chlorohydrin": "$\ce{C2H4 + Cl2 + Ca(OH)2}$", "$\ce{-> C2H4O + CaCl2 + H2O}$", "$\dfrac{44.0}{28.0 + 71.0 + 74.1} \times 100$", "atom economy $= 25.4\%$" (highlighted), "by-products: $\ce{CaCl2}$ and water". Right (x 410, y 60, w 365) "New route: silver catalyst": "$\ce{2C2H4 + O2 ->[Ag] 2C2H4O}$", "$\dfrac{2 \times 44.0}{2 \times 28.0 + 32.0} \times 100$", "atom economy $= 100\%$" (highlighted), "no by-product: oxygen from air". Bottom: "atom economy $= \dfrac{\text{mass of wanted product}}{\text{total mass of reactants}} \times 100$".

**Body:**

<b>Atom economy</b> is the mass of the wanted product divided by the total mass of the reactants, × 100, read straight from the balanced equation.

The old route keeps only 25.4% of the mass it uses. The modern route joins ethene directly with oxygen from air over a silver catalyst: every atom ends up in the product, <b>100%</b>.

**Callout (tip):** Addition reactions, where molecules join and nothing else is made, always have 100% atom economy. A reaction that gives off a by-product never can.

**Changes:** `~ old route: atom economy` · `+ new route with a silver catalyst` · `+ formula`

**Metrics:** ae = 25.4% → 100% · yld = 100% · Ef = 2.9 → 0

### Step 5 · Yield matters too · explore

**Title:** You need atom economy and yield

**Scene:** The panels go. Left: a bar `chart` (x 80, y 80, w 340, h 270, 0–8, "kg of waste per kg of product"): "old route" (red) and "silver catalyst" (green), with values. Right: a `panel` (x 470, y 90, w 305) "Waste per kg of product": "yield: 80%", "old route: E = 3.92", "silver catalyst: E = 0.25" (highlighted), "leftover reactants count as waste".

**Body:**

Drag the yield. Waste counts everything that isn't product, including reactants left unused. On the old route even a perfect yield leaves 2.9 kg of waste per kg; on the catalytic route the waste falls to zero as the yield reaches 100%.

So green chemists want <b>both</b>: a high atom economy, designed into the equation, and a high yield, won in the lab.

**Callout (concept):** Real plants often separate unused reactants and feed them back in, which cuts the waste further.

**Changes:** `− the two routes` · `+ chart of waste per kg` · `+ slider: yield`

**Metrics:** ae = 25.4% or 100% · yld = 80% · Ef = 3.92 or 0.25 (live: 50% → 6.87 or 1.00; 60% → 5.56 or 0.67; 70% → 4.62 or 0.43; 90% → 3.37 or 0.11; 100% → 2.93 or 0.00)

**Interaction:** `slider`: yield, 50% to 100% in steps of 10 (starts at 80). The bars, the panel and the metrics update.

### Step 6 · Twelve principles · insight

**Title:** More ways to design waste away

**Scene:** The chart goes. A `table` (x 30, y 60, columns 340 and 400, row height 50): "principle | example"; "prevent waste: high atom economy | join ethene and oxygen directly"; "catalysts, not used-up reagents | silver; enzymes in washing powder"; "safer solvents | carbon dioxide decaffeinates coffee" (highlighted); "save energy | catalysts let reactions run cooler"; "renewable raw materials | ethanol from sugarcane". Under it: "six of the twelve principles of green chemistry" (muted).

**Body:**

Atom economy is one of twelve principles of green chemistry. Others ask chemists to use <b>catalysts</b> instead of reagents that get used up, to pick <b>safer solvents</b>, to save energy, and to start from <b>renewable</b> raw materials.

Coffee, for example, used to be decaffeinated with dichloromethane, a harmful solvent. Now carbon dioxide, squeezed and warmed until it behaves like a liquid, washes the caffeine out and then escapes as a gas.

**Callout (insight):** A catalyst doesn't count against the atom economy: it is not used up, so a little of it can make tonnes of product. That is why green routes are so often catalytic.

**Changes:** `− chart and slider` · `+ table of principles and examples`

**Metrics:** ae = high · yld = high · Ef = low

### Step 7 · Ethanol two ways · technique

**Title:** Which way to make ethanol is greener?

**Scene:** The table goes. Two `panel`s. Left (x 25, y 70, w 365) "Route 1: from ethene": "$\ce{C2H4 + H2O -> C2H5OH}$", "$28.0 + 18.0 \to 46.0$ g", "atom economy $= 100\%$" (highlighted), "raw material: crude oil". Right (x 410, y 70, w 365) "Route 2: fermenting sugar": "$\ce{C6H12O6 -> 2C2H5OH + 2CO2}$", "$180.0 \to 2 \times 46.0 + 2 \times 44.0$ g", "atom economy $= ?$" (highlighted), "raw material: sugarcane". After the answer the third line becomes "$\dfrac{92.0}{180.0} \times 100 = 51.1\%$".

**Body:**

Ethanol can be made from ethene, which comes from crude oil, or by fermenting sugar from sugarcane. Route 1 has 100% atom economy. What is the atom economy of fermentation, in %?

After the reveal:

<b>51.1%.</b> $\dfrac{2 \times 46.0}{180.0} \times 100 = 51.1\%$: almost half the mass leaves as carbon dioxide.

Yet fermentation starts from sugarcane, which grows again every year, and India now blends ethanol made this way into petrol. Green chemistry weighs atom economy against where the raw materials come from.

**Changes:** `− principles` · `+ two routes to ethanol` · `~ (after you answer) the atom economy fills in`

**Metrics:** ae = 100% or ? (after the answer: 100% or 51.1%) · yld = — · Ef = —

**Interaction:** `input`: "Atom economy of fermentation: … %". Answer 51.1, tolerance 0.6. Hint for 25.6: "There are 2 ethanol molecules in the equation: use $2 \times 46.0 = 92.0$ g." Hint for 100: "Carbon dioxide is made too: $2 \times 44.0 = 88.0$ g of it." Hint for 48.9: "That is the carbon dioxide's share. Use the ethanol: $92.0 \div 180.0$." Any other answer: "Atom economy $= 2 \times 46.0 \div 180.0 \times 100$."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The panels go. Left: "$\ce{2C2H4 + O2 ->[Ag] 2C2H4O}$" with "100% atom economy, catalytic" (green), and "E-factor $= \dfrac{\text{waste}}{\text{product}}$". Right: a `panel` "Rules" (x 400, y 40, w 380): "Prevent waste, don't clean it up", "Yield ≠ atom economy: need both", "Atom economy from the equation", "Catalysts, not used-up reagents", "Safer solvents, less energy", "Renewable raw materials".

**Body:**

- Green chemistry <b>prevents waste</b> by design instead of cleaning it up.
- E-factor = mass of waste ÷ mass of product; medicines have the highest.
- <b>Atom economy</b> = mass of wanted product ÷ total mass of reactants × 100, from the balanced equation.
- A 100% yield can still waste most of the atoms: you need a high yield and a high atom economy.
- Use catalysts, safer solvents, less energy and renewable raw materials.

**Callout (next):** That is the last lesson of the course. Try the case studies next, such as how much aspirin you really get from a reaction.

**Changes:** `− two ethanol routes` · `+ the catalytic equation and E-factor` · `+ rules`

**Metrics:** ae = as high as possible · yld = as high as possible · Ef = as low as possible

## Recap

- E-factor = mass of waste ÷ mass of product.
- Atom economy = mass of wanted product ÷ total mass of reactants × 100.
- High yield and high atom economy are both needed.
- Catalysts, safer solvents, less energy and renewable feedstocks make a process greener.

## Practice

1. What is the atom economy of making ammonia, $\ce{N2 + 3H2 -> 2NH3}$? — **Answer:** 100% — _Why:_ every atom ends up in ammonia: $2 \times 17.0 = 34.0$ g from $28.0 + 6.0 = 34.0$ g.
2. A factory makes 20 kg of a product and 500 kg of material goes in, all of it either product or waste. What is the E-factor? — **Answer:** 24 — _Why:_ waste $= 500 - 20 = 480$ kg; $480 \div 20 = 24$.
3. Find the atom economy for making ethene from bromoethane: $\ce{C2H5Br + NaOH -> C2H4 + NaBr + H2O}$. — **Answer:** 18.8% — _Why:_ reactants $108.9 + 40.0 = 148.9$ g; $28.0 \div 148.9 \times 100 = 18.8\%$.
4. A reaction has 100% atom economy but a 60% yield, and the leftover reactants are thrown away. Is there any waste? — **Answer:** yes: 40% of the reactants — _Why:_ atom economy is a best case from the equation; the unreacted 40% is waste unless it is recycled.
5. Why is a route that uses a catalyst often greener than one that uses a reagent that gets used up? — **Answer:** the catalyst is not used up, so it adds no waste and can be reused; catalysts often let the reaction run at a lower temperature too — _Why:_ a used-up reagent ends up as a by-product, lowering the atom economy.

## Visuals needed

- A small `rect` and a large `polygon` heap for product against waste.
- `table`s for E-factors and principles; `panel`s for atom-economy working.
- Equations in mhchem with masses written under each substance as `text`.
- A two-bar `chart` of waste per kg against yield.

## Next up

This is the last lesson of the course. The case studies (for example `aspirin-yield` and `cement-co2`) put these ideas to work on real products.
