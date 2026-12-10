---
id: limiting-reagent
module: 07-mole-and-stoichiometry
title: 'The limiting reagent: running out first'
summary: Mix equal masses of iron and sulfur and some sulfur is always left over. The reactant that runs out first decides how much you make.
level: intermediate
minutes: 9
requires: [reacting-masses]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701, IGCSE]
---

# The limiting reagent: running out first

## Why this matters

Reactants are rarely mixed in exactly the ratio the equation asks for. One of them runs out first, and the moment it does, the reaction stops, however much of the other is left. Finding that reactant tells you how much product you can make, what is wasted, and why a gas stove needs plenty of air.

## Goals

1. See that the reactant that runs out first stops the reaction (ticks at step 2)
2. Find the limiting reagent by dividing moles by the equation's numbers (ticks at step 4)
3. Work out the mass of product and the mass of reactant left over (ticks at step 5)
4. Explain why one reactant is often added in excess on purpose (ticks at step 7)

## Misconceptions this lesson fixes

- **Equal masses of two reactants react exactly** → 5.58 g of iron is 0.100 mol, but 5.58 g of sulfur is 0.174 mol (step 3).
- **The reactant with fewer moles always runs out first** → 2 mol of hydrogen runs out before 1.5 mol of oxygen, because the recipe needs twice as much hydrogen (step 4).
- **All the reactant mass ends up as product** → the excess reactant stays behind unchanged: 4 g of hydrogen and 16 g of oxygen make only 18 g of water (step 6).

## Metrics (HUD)

| key  | label     | meaning                                    |
| ---- | --------- | ------------------------------------------ |
| lim  | Limiting  | the reactant that runs out first           |
| prod | Product   | how much product is made                   |
| left | Left over | the reactant in excess, and how much stays |

Constants and checks (python3): kit masses H 1.0, C 12.0, O 16.0, S 32.1, Fe 55.8. $\ce{Fe + S -> FeS}$ (Fe 1, S 1 each side), $M(\ce{FeS}) = 87.9$. $5.58 / 55.8 = 0.100$ mol Fe; $5.58 / 32.1 = 0.1738$ = "0.174 mol" S; iron limits. $\ce{FeS}$: $0.100 \times 87.9 = 8.79$ g; sulfur used $0.100 \times 32.1 = 3.21$ g, left $5.58 - 3.21 = 2.37$ g; check $8.79 + 2.37 = 11.16 = 5.58 + 5.58$. Molecules, $\ce{2H2 + O2 -> 2H2O}$ (H 4, O 2 each side), 6 $\ce{H2}$ and $k$ $\ce{O2}$: water $= \min(6, 2k)$; $k = 1$: 2 water, 4 $\ce{H2}$ left; $k = 2$: 4 water, 2 $\ce{H2}$ left; $k = 3$: 6 water, none left; $k = 4, 5, 6$: 6 water, 1, 2, 3 $\ce{O2}$ left. Batches with $k = 2$: $6 / 2 = 3$, $2 / 1 = 2$. Warn: 2 mol $\ce{H2}$ ÷ 2 = 1, 1.5 mol $\ce{O2}$ ÷ 1 = 1.5. Input: 4 g $\ce{H2}$ = 2 mol, 16 g $\ce{O2}$ = 0.5 mol; batches 1 and 0.5, oxygen limits; water $0.5 \times 2 = 1$ mol = 18 g; hydrogen used 1 mol, left 1 mol = 2 g; $18 + 2 = 20 = 4 + 16$. Wrong answers: 36 (hydrogen limiting), 20 (all mass), 9 (ratio 1 : 1). Stove: $\ce{2CH4 + 3O2 -> 2CO + 4H2O}$: C 2 = 2, H 8 = 8, O 6 = 2 + 4. Practice: $\ce{2Mg + O2 -> 2MgO}$, 0.5 mol Mg + 0.5 mol $\ce{O2}$: batches 0.25 and 0.5 → Mg limits, 0.5 mol MgO = 20.2 g ($M = 40.3$), 0.25 mol $\ce{O2}$ left; $\ce{N2 + 3H2 -> 2NH3}$, 2 mol $\ce{N2}$ + 3 mol $\ce{H2}$: batches 2 and 1 → $\ce{H2}$ limits, 2 mol $\ce{NH3}$ = 34.0 g; 12.0 g C + 16.0 g $\ce{O2}$ → $\ce{CO2}$: 1 mol and 0.5 mol → $\ce{O2}$ limits, 0.5 mol $\ce{CO2}$ = 22.0 g, 6.0 g C left; $\ce{Zn + 2HCl -> ZnCl2 + H2}$ (Zn 65.4): 6.54 g = 0.100 mol, 0.150 mol HCl → batches 0.100 and 0.075 → HCl limits, 0.075 mol $\ce{H2}$ = 0.15 g, Zn used 0.075 mol, left 0.025 mol = 1.64 g ($0.025 \times 65.4 = 1.635$).

## Storyboard

### Step 1 · Iron and sulfur · problem

**Title:** Equal masses of iron and sulfur: what is left?

**Scene:** Left: a test tube (`glass` 'tube', solid 0.35, grey-yellow) above a Bunsen burner (`burner`, air on) at x 150, labelled "iron + sulfur, heated". Top right: the equation `text` "$\ce{Fe + S -> FeS}$" (size 26, x 540, y 80). Right: four lines of `text` at x 540: "5.58 g of iron" (y 160), "5.58 g of sulfur" (y 205), "→ ? g of iron sulfide" (y 270, tone `unknown`), "? g of something left over" (y 315, tone `unknown`).

**Body:**

A teacher weighs out <b>5.58 g of iron filings</b> and <b>5.58 g of sulfur powder</b>, mixes them in a test tube and heats it. The mixture glows and turns into black iron sulfide: $\ce{Fe + S -> FeS}$.

The equation says 1 iron atom joins 1 sulfur atom. Equal masses went in. <b>Does everything react, or is something left over?</b>

**Callout (tip):** This is a teacher demonstration in a fume cupboard, with goggles on: hot sulfur can give off a choking gas, so only small amounts are used.

**Changes:** `+ heated test tube` · `+ the equation` · `+ the question`

**Metrics:** lim = ? · prod = ? · left = ?

### Step 2 · Run out of oxygen · explore

**Title:** Six hydrogen molecules and some oxygen

**Scene:** The test tube and burner go. Top: `text` "recipe: 2 $\ce{H2}$ + 1 $\ce{O2}$ → 2 $\ce{H2O}$" (size 20, y 45). Four columns of small ball-mode `molecule`s (r 13, spread 0.65), spaced 50 apart around y 240: 6 hydrogen at x 100, $k$ oxygen at x 230, the water made in pairs (x 480 and 560, one row per oxygen used, rows 80 apart) and the molecules left over at x 680. An arrow (`segment`, arrow end) from x 330 to 420 at y 240. Labels under the columns (y 410): "6 $\ce{H2}$", "$k$ $\ce{O2}$", "water made", "left over".

**Body:**

Drag the slider to change how many oxygen molecules meet the 6 hydrogen molecules. Each pair of hydrogen molecules needs <b>one</b> oxygen molecule to make 2 water molecules.

With 1 or 2 oxygen molecules, the oxygen runs out and hydrogen is left over. With 4 or more, the hydrogen runs out first. The one that runs out first is the <b>limiting reagent</b>; the other is <b>in excess</b>.

**Callout (concept):** "Reagent" means a substance used in a reaction. The limiting reagent limits, or caps, how much product you can make.

**Changes:** `− burner and question` · `+ columns of hydrogen, oxygen, water and leftovers` · `+ oxygen slider`

**Metrics:** lim = oxygen · prod = 2 molecules of water · left = 4 $\ce{H2}$ (live: follows the slider)

**Interaction:** `slider`: oxygen molecules $k$, 1 to 6 (start 1). Water $= \min(6, 2k)$; leftovers are $6 - 2k$ hydrogen when $k < 3$, nothing at $k = 3$, and $k - 3$ oxygen when $k > 3$.

### Step 3 · Equal masses · predict

**Title:** Which runs out first, iron or sulfur?

**Scene:** The molecules go. Two kitchen scales (`rect`s, as in `reacting-masses`): left platform x 50–330 at y 300 with a grey pile (`polygon`, tone `muted`) of iron, display "5.58 g", label "iron filings" (y 400); right platform x 450–730 with a yellow pile (`polygon`, tone `given`) of sulfur, display "5.58 g", label "sulfur powder". The equation "$\ce{Fe + S -> FeS}$" at the top (y 60). After the reveal: "0.100 mol" and "0.174 mol" appear above the piles (y 200, tone `result`) and "iron runs out first" (y 120, tone `result`).

**Body:**

Iron atoms and sulfur atoms join one to one. You have the same mass of each: 5.58 g.

Which one runs out first?

After the reveal:

<b>Iron runs out first.</b> Iron atoms are heavier ($A_r$ 55.8 against 32.1), so 5.58 g holds fewer of them: $5.58 \div 55.8 = 0.100$ mol of iron, but $5.58 \div 32.1 = 0.174$ mol of sulfur. Iron is the limiting reagent; sulfur is in excess.

**Callout (insight):** Equal masses almost never mean equal numbers of atoms. Always compare moles.

**Changes:** `− molecule columns and slider` · `+ two scales with iron and sulfur` · `~ (after you answer) the moles of each appear`

**Metrics:** lim = ? (after the answer: iron) · prod = ? · left = ? (after the answer: sulfur)

**Interaction:** `predict`: "With 5.58 g of each, the one that runs out first is…" Choices: (a) "neither: equal masses react exactly" (b) "sulfur" (c) "iron" ✔. Hint for (a): "Equal masses are not equal numbers of atoms. Turn each mass into moles." Hint for (b): "Sulfur atoms are lighter, so 5.58 g of sulfur holds more atoms than 5.58 g of iron."

### Step 4 · Count the batches · derive

**Title:** Divide by the recipe to find the limit

**Scene:** The scales go. Two `table`s side by side (y 90). Left (x 40, columns 150, 100, 100): "| $\ce{H2}$ | $\ce{O2}$"; "you have | 6 | 2"; "recipe needs | 2 | 1"; "batches | 3 | 2" (last row highlighted). Right (x 410, same columns): "| Fe | S"; "you have (mol) | 0.100 | 0.174"; "recipe needs | 1 | 1"; "batches | 0.100 | 0.174" (highlighted). Captions under each (y 275): "6 hydrogen and 2 oxygen molecules" and "5.58 g of each". Bottom: `panel` (x 160, y 310, w 480): "batches = moles ÷ number in the equation", "fewest batches = limiting reagent" (highlighted).

**Body:**

Think of the equation as a recipe. One <b>batch</b> of $\ce{2H2 + O2 -> 2H2O}$ uses 2 hydrogen and 1 oxygen. With 6 hydrogen you could run $6 \div 2 = 3$ batches; with 2 oxygen only $2 \div 1 = 2$. The reaction stops after 2 batches, when the oxygen is gone.

So: <b>divide the moles of each reactant by its number in the equation</b>. The smallest answer is the limiting reagent. For iron and sulfur the recipe is 1 : 1, so 0.100 against 0.174: iron.

**Callout (warn):** The limiting reagent is not always the one with fewer moles. 2 mol of hydrogen with 1.5 mol of oxygen: hydrogen gives $2 \div 2 = 1$ batch, oxygen $1.5 \div 1 = 1.5$. Hydrogen runs out first, though there is more of it.

**Changes:** `− the scales` · `+ batch tables for both examples` · `+ the rule`

**Metrics:** lim = iron · prod = ? · left = sulfur

### Step 5 · How much product? · technique

**Title:** Iron sulfide made, sulfur left over

**Scene:** The tables go. Two bars (built from `rect`s, 54 units of width per gram, x from 100): "before" (y 70): iron 5.58 g (tone `muted`) and sulfur 5.58 g (tone `given`); "after" (y 150): iron sulfide 8.79 g (tone `blue`) and sulfur 2.37 g (tone `given`, labelled "S 2.37 g"). Labels "before" and "after" at x 60. Below: `panel` (x 130, y 230, w 540): "limiting: 0.100 mol of iron", "$\ce{FeS}$ made: $0.100 \times 87.9$ = 8.79 g" (highlighted), "sulfur used: $0.100 \times 32.1$ = 3.21 g", "sulfur left: 5.58 − 3.21 = 2.37 g", "check: 8.79 + 2.37 = 11.16 g".

**Body:**

The limiting reagent sets everything. 0.100 mol of iron makes 0.100 mol of iron sulfide ($M = 87.9$ g/mol): <b>8.79 g</b>. It uses up only 0.100 mol of sulfur, 3.21 g.

So <b>2.37 g of sulfur is left over</b>, unreacted. The bars show mass is still conserved: 11.16 g went in, and 8.79 g + 2.37 g comes out.

**Callout (tip):** Always work out the product from the limiting reagent. Using the excess reagent gives an amount you can never make.

**Changes:** `− batch tables` · `+ before and after bars` · `+ working for product and leftover`

**Metrics:** lim = iron · prod = 8.79 g of $\ce{FeS}$ · left = 2.37 g of sulfur

### Step 6 · Water from gases · technique

**Title:** 4 g of hydrogen and 16 g of oxygen

**Scene:** The bars and panel go. Top: "$\ce{2H2 + O2 -> 2H2O}$" (size 24, y 50). `table` (x 170, y 90, columns 170, 140, 150): "| $\ce{H2}$ | $\ce{O2}$"; "mass | 4 g | 16 g"; "$M$ (g/mol) | 2.0 | 32.0"; "moles | 2 | 0.5"; "batches | 2 ÷ 2 = 1 | 0.5 ÷ 1 = 0.5" (highlighted). After the reveal a `panel` (x 160, y 300, w 480): "oxygen limits: 0.5 batch", "water: 0.5 × 2 = 1 mol = 18 g" (highlighted), "hydrogen left: 1 mol = 2 g".

**Body:**

4 g of hydrogen and 16 g of oxygen are mixed and burned. The table turns both masses into moles and batches.

What mass of water is made, in grams?

After the reveal:

<b>18 g.</b> Oxygen allows only 0.5 batch, so it is the limiting reagent. 0.5 mol of $\ce{O2}$ makes $0.5 \times 2 = 1$ mol of water, 18 g. 1 mol of hydrogen (2 g) is left over: $18 + 2 = 20$ g, the mass you started with.

**Callout (tip):** Leftover reactant still has mass. The 2 g of hydrogen does not vanish; it stays as hydrogen gas.

**Changes:** `~ the table: hydrogen and oxygen` · `~ (after you answer) the working appears`

**Metrics:** lim = oxygen · prod = ? (after the answer: 18 g of water) · left = ? (after the answer: 2 g of $\ce{H2}$)

**Interaction:** `input`: "Mass of water: … g" Answer 18, tolerance 0.2. Hint for 36: "36 g needs 2 mol of oxygen. Oxygen gives only 0.5 batch, so it runs out first." Hint for 20: "Not all the mass becomes water. Some hydrogen is left over." Hint for 9: "Each oxygen molecule makes 2 water molecules: 0.5 mol of oxygen makes 1 mol of water." Other: "Find the batches for each gas. The smaller one is the limit; then use the equation."

### Step 7 · A blue flame · insight

**Title:** Why a gas stove needs plenty of air

**Scene:** The table goes. Two Bunsen burners (`burner` 'bunsen') at x 200 and 600, base y 330: left air on (blue flame), right air off (yellow flame). Above each (y 60): "air hole open" and "air hole closed". Under each (y 360): "oxygen in excess" and "oxygen limiting" (tone `error`). Under those (y 400): "$\ce{CH4 + 2O2 -> CO2 + 2H2O}$" and "$\ce{2CH4 + 3O2 -> 2CO + 4H2O}$" (size 17).

**Body:**

Chemists often add one reactant <b>in excess</b> on purpose, so the other one, usually the costlier one, is used up completely. A gas burner does this with air: plenty of oxygen makes methane the limiting reagent, and it burns with a hot blue flame to carbon dioxide and water.

Close the air hole and <b>oxygen becomes the limiting reagent</b>. The flame turns yellow and sooty, and some carbon ends up as poisonous carbon monoxide instead of carbon dioxide.

**Callout (tip):** That is why kitchens with gas stoves need fresh air, and a yellow flame on a stove means the burner needs cleaning. Carbon monoxide has no smell, so you can't tell it is there.

**Changes:** `− the table` · `+ two burners: blue and yellow flames` · `+ their equations`

**Metrics:** lim = methane, or oxygen · prod = — · left = oxygen (blue flame)

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: four `card`s in a column (x 170, w 260; y 90, 170, 250, 330) with arrows between them: "moles of each reactant", "÷ number in equation", "fewest batches = limiting", "product from the limiting". Right: `panel` "Rules" (x 420, y 60, w 355): "One reactant runs out first", "batches = moles ÷ equation number", "Fewest batches: limiting reagent", "Product comes from the limiting", "The excess is left over", "Equal masses ≠ equal moles".

**Body:**

<ul class="takeaways"><li>The <b>limiting reagent</b> runs out first and stops the reaction; the other reactant is <b>in excess</b>.</li><li>Divide each reactant's moles by its number in the equation. The <b>smallest answer is the limit</b>.</li><li>Work out the product from the limiting reagent: 0.100 mol of iron makes 8.79 g of iron sulfide.</li><li>The excess reactant is left over, so total mass is still conserved.</li><li>Equal masses are not equal moles, and fewer moles does not always mean limiting.</li></ul>

**Callout (next):** Next: even the limiting reagent rarely gives all the product it should. Percentage yield measures how close you get.

**Changes:** `− burners` · `+ the method as a column of cards` · `+ recap card`

**Metrics:** lim = iron · prod = 8.79 g of $\ce{FeS}$ · left = 2.37 g of sulfur

## Recap

- The limiting reagent runs out first; the other reactant is in excess.
- Batches = moles ÷ number in the equation; the fewest batches is the limit.
- Product is worked out from the limiting reagent only.
- The excess reagent is left over unchanged; total mass is conserved.
- Adding one reactant in excess makes sure the other is used up.

## Practice

1. $\ce{2Mg + O2 -> 2MgO}$. 0.5 mol of magnesium burns with 0.5 mol of oxygen. Which is limiting, and how many moles of magnesium oxide form? — **Answer:** magnesium; 0.5 mol — _Why:_ batches: Mg $0.5 \div 2 = 0.25$, $\ce{O2}$ $0.5 \div 1 = 0.5$; Mg limits; 0.5 mol Mg → 0.5 mol MgO (20.2 g), and 0.25 mol of $\ce{O2}$ is left.
2. $\ce{N2 + 3H2 -> 2NH3}$. 2 mol of nitrogen and 3 mol of hydrogen. Which is limiting? — **Answer:** hydrogen — _Why:_ batches: $\ce{N2}$ $2 \div 1 = 2$, $\ce{H2}$ $3 \div 3 = 1$; hydrogen limits even though there is more of it, giving 2 mol of ammonia.
3. 12.0 g of carbon burns in 16.0 g of oxygen to make carbon dioxide, $\ce{C + O2 -> CO2}$. What mass of carbon dioxide forms? — **Answer:** 22.0 g — _Why:_ C: $12.0 \div 12.0 = 1$ mol; $\ce{O2}$: $16.0 \div 32.0 = 0.5$ mol; oxygen limits; 0.5 mol $\ce{CO2}$ × 44.0 = 22.0 g, and 6.0 g of carbon is left.
4. True or false: "the reactant with the smaller mass is always the limiting reagent". — **Answer:** false — _Why:_ what matters is moles divided by the equation's numbers; in the lesson, iron and sulfur had equal masses but iron limited.
5. 6.54 g of zinc (Zn = 65.4) is added to 0.150 mol of hydrochloric acid: $\ce{Zn + 2HCl -> ZnCl2 + H2}$. Which is limiting, and what mass of zinc is left? — **Answer:** the acid; about 1.64 g of zinc — _Why:_ Zn $6.54 \div 65.4 = 0.100$ mol, 0.100 batch; HCl $0.150 \div 2 = 0.075$ batch; acid limits; zinc used 0.075 mol, left 0.025 mol × 65.4 = 1.64 g.

## Visuals needed

- `burner` (Bunsen, air on and air off) and `glass` (test tube with a solid mixture).
- `molecule`: hydrogen, oxygen and water in ball mode, small, in columns whose lengths follow the slider.
- `scale` (built from `rect`s and `text`, as in `reacting-masses`) with powder piles drawn as `polygon`s.
- Before/after mass bars built from `rect`s; `table`s, `panel`s and `card`s for the working.

## Next up

`percentage-yield`: the limiting reagent gives the most product you could make; percentage yield compares what you really get with that.
