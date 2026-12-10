---
id: enthalpy-change
module: 11-thermodynamics
title: 'Enthalpy change: ΔH'
summary: A gas stove's data book says −890 kJ/mol. Find out why heat coming out gets a minus sign, and what one number tells you about any amount of fuel.
level: intermediate
minutes: 9
requires: [exothermic-and-endothermic, the-mole]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Enthalpy change: ΔH

## Why this matters

Piped natural gas is mostly methane. A chemistry data book lists its burning as "ΔH = −890 kJ/mol". A flame gives out heat, so why the minus sign? And what does "per mol" count? This one symbol, ΔH, is how chemists write the energy of every reaction.

## Goals

1. Define enthalpy, the system and the surroundings (ticks at step 2)
2. Say why an exothermic change has a negative ΔH and an endothermic one a positive ΔH (ticks at step 4)
3. Scale ΔH with the amount reacting, and flip its sign for the reverse reaction (ticks at step 6)
4. Write a thermochemical equation with state symbols and standard conditions (ticks at step 7)

## Misconceptions this lesson fixes

- **Heat is produced, so ΔH is positive** → ΔH is from the chemicals' point of view; they lose 890 kJ, so ΔH = −890 kJ/mol (step 3).
- **Energy is conserved, so ΔH should be zero** → energy moves from the chemicals to the surroundings; ΔH counts only the chemicals (step 3).
- **Burning more fuel makes ΔH bigger** → the heat out grows, but ΔH is per mole and stays −890 kJ/mol (step 5).
- **The reverse reaction has its own, unrelated ΔH** → it must be exactly +890 kJ/mol, or energy could be made from nothing (step 6).

## Metrics (HUD)

| key  | label                | meaning                                         |
| ---- | -------------------- | ----------------------------------------------- |
| sign | Sign of ΔH           | negative (exothermic) or positive (endothermic) |
| dh   | ΔH                   | enthalpy change, in kJ/mol                      |
| heat | Heat to surroundings | heat that leaves the chemicals, in kJ           |

Checked values (python3, masses from the kit: C 12.0, H 1.0, O 16.0, Ca 40.1): methane burning to liquid water, ΔH = −890 kJ/mol (data book −890.3); to steam, −802 kJ/mol; difference 88 = 2 × 44.0 kJ/mol (water's enthalpy of vaporisation at 25 °C). $\ce{CH4}$ = 12.0 + 4 × 1.0 = 16.0 g/mol, so 8.0 g = 0.5 mol → 445 kJ; slider 0.5, 1, 1.5, 2, 2.5, 3 mol → 445, 890, 1335, 1780, 2225, 2670 kJ. $\ce{CaCO3 -> CaO + CO2}$: −635.1 − 393.5 + 1206.9 = +178.3 ≈ +178 kJ/mol. Ice melting +6.01 ≈ +6.0 kJ/mol. Practice 5: CaO = 56.1 g/mol, 1000 ÷ 56.1 = 17.83 mol × 178 = 3173 kJ.

## Storyboard

### Step 1 · Gas stove · problem

**Title:** What does "−890 kJ/mol" mean?

**Scene:** Left: a gas `burner` (bunsen, base (150, 410), flame on) under a `glass` beaker of water (base (150, 225)). Right: the equation `text` $\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)}$ at (530, 90), and under it "$\Delta H = -890$ kJ/mol" (y 150). Below, three questions in `unknown` tone: "Why a minus sign?", "Per mole of what?", "What is H?" (y 240, 290, 340).

**Body:**

Many kitchens cook on piped natural gas, which is mostly methane, $\ce{CH4}$. A chemistry data book writes its burning like this, with "$\Delta H = -890$ kJ/mol" beside it.

The flame plainly gives out heat. So why is there a <b>minus sign</b>? What does "per mol" count? And what is H?

**Callout (concept):** kJ means kilojoule, 1000 joules. Warming 1 litre of water by 1 °C takes about 4.2 kJ.

**Changes:** `+ gas burner heating water` · `+ the equation with ΔH = −890 kJ/mol` · `+ three questions`

**Metrics:** sign = ? · dh = ? · heat = ?

### Step 2 · System and surroundings · explore

**Title:** Chemicals store energy: enthalpy, H

**Scene:** The stove and questions go. Left: a `glass` beaker (base (220, 340)) of reacting liquid with bubbles, inside a dashed `rect` (x 130–310, y 170–370) labelled "system: the reacting chemicals". Outside it, `text` "surroundings: the water, pan, air, you…" (y 405), and three short heat arrows (`segment`) pointing out from the dashed box. Right: a `panel` (x 400, w 370) titled "Enthalpy, H": "Energy stored in the chemicals", "In bonds and moving particles", "Heat flow at constant pressure", "We can only measure changes: ΔH".

**Body:**

Every substance stores energy, in its bonds and in the motion of its particles. When a change happens at constant pressure, the energy that comes out or goes in is heat. This stored energy is called <b>enthalpy</b>, symbol $H$.

We split the world in two. The <b>system</b> is the reacting chemicals. The <b>surroundings</b> are everything else: the water, the pan, the air, you.

Nobody can measure $H$ itself, only how much it changes: $\Delta H$, said "delta H". The Greek letter Δ means "change in".

**Callout (concept):** Constant pressure means open to the air, like a pan on a stove or a beaker on a bench. Most reactions you meet happen this way.

**Changes:** `− stove and questions` · `+ system inside a dashed box, surroundings outside` · `+ enthalpy card`

**Metrics:** sign = ? · dh = ? · heat = ?

### Step 3 · Which sign? · predict

**Title:** Heat comes out. Is ΔH positive or negative?

**Scene:** The beaker and card go. An enthalpy diagram: vertical axis arrow (`segment`, x 90, y 410 → 60) labelled "Enthalpy, H". Reactants level (`segment`, x 150–330) labelled $\ce{CH4 + 2O2}$ at y 130; products level (x 450–630) labelled $\ce{CO2 + 2H2O}$, also at y 130 before the reveal, with a big "?" between them. Equation `text` "$\Delta H = H_\text{products} - H_\text{reactants}$" at the bottom (y 405). After the reveal: the products level slides down to y 330; a dotted guide runs from the reactants level to x 700; a down arrow (x 680, y 130 → 330) labelled "−890 kJ/mol"; wavy heat arrow text "heat out" beside the products.

**Body:**

$\Delta H$ is defined as the enthalpy of the products minus the enthalpy of the reactants. When methane burns, heat flows out of the chemicals into the pan and the air.

So for burning methane, is $\Delta H$ positive or negative?

After the reveal:

The products sit <b>lower</b> than the reactants. The chemicals lost 890 kJ for every mole of methane, so $\Delta H = -890$ kJ/mol.

The 890 kJ is not lost. It went into the surroundings as heat: the pan, the water, the air.

**Callout (warn):** The sign is from the chemicals' point of view. Negative ΔH means the chemicals lost energy and the surroundings got warmer.

**Changes:** `+ enthalpy diagram` · `+ reactants and products levels` · `~ (after you answer) the products drop 890 kJ/mol below the reactants`

**Metrics:** sign = ? · dh = ? · heat = ? (after the reveal: sign = − (exothermic) · dh = −890 kJ/mol · heat = 890 kJ)

**Interaction:** `predict`: "Burning methane gives out heat. Its ΔH is…" Choices: (a) "positive, because heat is produced" (b) "negative, because the chemicals end up with less energy" ✔ (c) "zero, because energy is never made or destroyed". Hint for (a): "Heat is produced for the surroundings, but it leaves the chemicals. ΔH tracks the chemicals, and they end up with less." Hint for (c): "Total energy is conserved, but it moves: the chemicals lose 890 kJ and the surroundings gain 890 kJ. ΔH counts only the chemicals."

### Step 4 · Up or down? · explore

**Title:** Exothermic goes down, endothermic goes up

**Scene:** The same diagram, now with a `toggle` that picks the change. Reactants level (x 150–330) and products level (x 450–630) move to new heights (not to scale; muted `text` "not to scale" at bottom right), the arrow at x 680 points down or up, and a label under the diagram says what happens to the surroundings.

- **Methane burns:** $\ce{CH4 + 2O2}$ at y 130 → $\ce{CO2 + 2H2O}$ at y 330; arrow down "−890 kJ/mol"; "Surroundings get warmer".
- **Making chuna:** $\ce{CaCO3}$ at y 300 → $\ce{CaO + CO2}$ at y 170; arrow up "+178 kJ/mol"; "Surroundings get colder: the kiln must keep heating".
- **Ice melts:** $\ce{H2O(s)}$ at y 280 → $\ce{H2O(l)}$ at y 200; arrow up "+6.0 kJ/mol"; "Surroundings get colder: your drink cools".

**Body:**

Switch between the three changes. When the arrow points <b>down</b>, the chemicals lose energy: ΔH is negative and the change is <b>exothermic</b>. When it points <b>up</b>, they gain energy: ΔH is positive and the change is <b>endothermic</b>.

Chuna (quicklime, $\ce{CaO}$) is made by heating limestone, $\ce{CaCO3}$, in a kiln at about 900 °C. The kiln must keep supplying heat, because the products hold 178 kJ/mol more enthalpy than the limestone.

**Callout (insight):** Melting ice is a physical change, but it has a ΔH too. That is why ice cools your drink: it takes heat from the drink.

**Changes:** `+ switch: methane burns, making chuna, ice melts` · `~ the levels and the ΔH arrow move`

**Metrics:** sign = − (exothermic) · dh = −890 kJ/mol · heat = 890 kJ (chuna: + (endothermic) · +178 kJ/mol · −178 kJ; ice: + (endothermic) · +6.0 kJ/mol · −6.0 kJ)

**Interaction:** `toggle`: "Methane burns", "Making chuna", "Ice melts". The levels, their labels, the arrow and the metrics update.

### Step 5 · Burn more gas · explore

**Title:** Burn twice as much, get twice the heat

**Scene:** The diagram goes. Left: up to 6 small methane `molecule`s (ball mode, in 2 rows of 3, x 90–330, y 140 and 240), each standing for 0.5 mol (8.0 g); only as many as the slider says are drawn. Label above "Methane burned". Middle: a `panel` (x 380, w 230) with "Moles: 1 mol", "Mass: 16.0 g", "Heat out = 1 × 890 kJ", "= 890 kJ", "ΔH = −890 kJ/mol" (highlighted). Right: a heat bar (`rect`, x 660–740, bottom y 400, height ∝ heat, 300 units = 2670 kJ) labelled with the heat in kJ above it and "heat out" below.

**Body:**

"kJ/mol" means kilojoules for each mole of the equation as written: 1 mol of $\ce{CH4}$ reacting with 2 mol of $\ce{O2}$. Drag the slider to burn more or less methane.

The heat given out grows in step with the amount: <b>heat = moles × 890 kJ</b>. But ΔH stays −890 kJ/mol, because it is always quoted per mole.

**Callout (tip):** One mole of methane is 16.0 g ($12.0 + 4 \times 1.0$), so 8.0 g is 0.5 mol and gives out 445 kJ.

**Changes:** `− enthalpy diagram` · `+ methane molecules, 0.5 mol each` · `+ working card and heat bar` · `+ slider for moles burned`

**Metrics:** sign = − (exothermic) · dh = −890 kJ/mol · heat = 890 kJ (live: 0.5 mol → 445 kJ; 1.5 → 1335 kJ; 2 → 1780 kJ; 2.5 → 2225 kJ; 3 → 2670 kJ)

**Interaction:** `slider`: methane burned, 0.5–3 mol in steps of 0.5 (starts at 1). The molecules, the card, the heat bar and the heat metric update live.

### Step 6 · Run it backwards · prove

**Title:** Reverse a reaction, flip the sign of ΔH

**Scene:** The molecules, card and bar go. The enthalpy diagram returns (methane case: reactants y 130, products y 330). Two arrows between the levels: down at x 400 labelled "forward: −890" and up at x 560 labelled "backward: +890". Top right `text`: $\ce{CO2 + 2H2O -> CH4 + 2O2}$ "$\Delta H = +890$ kJ/mol" (y 410 at the bottom).

**Body:**

Imagine turning carbon dioxide and water back into methane and oxygen. Plants do something like this with sunlight. The chemicals must climb back up the same 890 kJ, so $\Delta H = +890$ kJ/mol.

Why exactly +890? If going back cost only 800 kJ, you could burn methane (get 890 kJ), remake it (pay 800 kJ) and keep 90 kJ every lap, forever. Energy would come from nowhere, and that <b>never happens</b>. So the two ΔH values are equal and opposite.

**Callout (concept):** This is the law of conservation of energy: energy can move and change form, but it is never made or destroyed.

**Changes:** `− molecules, card and heat bar` · `+ enthalpy diagram with a forward and a backward arrow` · `+ the reverse equation`

**Metrics:** sign = + (backwards) · dh = +890 kJ/mol · heat = −890 kJ

### Step 7 · States matter · technique

**Title:** Write the states, and the conditions

**Scene:** The arrows go. The diagram now has three levels: reactants $\ce{CH4(g) + 2O2(g)}$ (y 110), products with steam $\ce{CO2(g) + 2H2O(g)}$ (y 290) and with liquid water $\ce{CO2(g) + 2H2O(l)}$ (y 330, to the right). Arrows: "−802" to the steam level and "−890" to the liquid level; a short arrow between the two product levels labelled "88 = 2 × 44". Right: a `panel` (x 470, w 300, y 60) titled "Standard conditions": "298 K (25 °C)", "100 kPa (1 bar)", "States: (s), (l), (g)", "Written $\Delta H^\circ$".

**Body:**

A thermochemical equation gives the state of every substance, because changing state changes H too. If the water comes out as steam, $2 \times 44 = 88$ kJ stays in the steam, so only 802 kJ comes out as heat.

Data-book values are measured under <b>standard conditions</b>: 298 K (25 °C) and 100 kPa (1 bar), with each substance in its normal state. They are written $\Delta H^\circ$, said "delta H standard". Some books write $\Delta H^\ominus$.

**Callout (tip):** Always write the state symbols (s), (l), (g) and (aq) in an equation that has a ΔH.

**Changes:** `− the two arrows` · `+ a steam level and a liquid-water level` · `+ standard conditions card`

**Metrics:** sign = − (exothermic) · dh = −890 kJ/mol (liquid water) · heat = 890 kJ

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Two small enthalpy diagrams side by side: left "Exothermic" (level drops, arrow down "ΔH < 0", "surroundings warm up"); right "Endothermic" (level rises, arrow up "ΔH > 0", "surroundings cool down"). At the bottom: $\Delta H = H_\text{products} - H_\text{reactants}$.

**Body:**

- <b>Enthalpy</b> $H$ is the energy stored in chemicals; we measure only its change, $\Delta H = H_\text{products} - H_\text{reactants}$.
- Exothermic: chemicals lose energy, <b>ΔH is negative</b>, surroundings warm up.
- Endothermic: chemicals gain energy, <b>ΔH is positive</b>, surroundings cool down.
- ΔH is per mole of the equation as written: twice the moles, twice the heat.
- Reverse the reaction, flip the sign. Always give state symbols; $\Delta H^\circ$ means 298 K and 100 kPa.

**Callout (next):** Next: how do you actually measure ΔH? With a polystyrene cup and a thermometer.

**Changes:** `− the three-level diagram` · `+ exothermic and endothermic side by side`

**Metrics:** sign = − exo, + endo · dh = −890 kJ/mol (methane) · heat = 890 kJ per mol

## Recap

- Enthalpy H is the energy stored in chemicals; ΔH = H(products) − H(reactants).
- Exothermic: ΔH negative, heat goes out to the surroundings.
- Endothermic: ΔH positive, heat comes in from the surroundings.
- ΔH is per mole of the equation as written, so heat out = moles × (−ΔH).
- The reverse reaction has the same ΔH with the opposite sign.
- Thermochemical equations need state symbols; ΔH° is measured at 298 K and 100 kPa.

## Practice

1. A reaction has ΔH = +31 kJ/mol. Is it exothermic or endothermic? — **Answer:** endothermic — _Why:_ positive ΔH means the chemicals gain energy, taking heat from the surroundings.
2. For $\ce{2H2(g) + O2(g) -> 2H2O(l)}$, ΔH = −572 kJ/mol. What is ΔH for $\ce{H2(g) + 1/2O2(g) -> H2O(l)}$? — **Answer:** −286 kJ/mol — _Why:_ half the equation, half the ΔH: −572 ÷ 2 = −286.
3. What is ΔH for $\ce{2H2O(l) -> 2H2(g) + O2(g)}$? — **Answer:** +572 kJ/mol — _Why:_ it is the reverse of the reaction in question 2, so the sign flips.
4. How much heat comes out when 32.0 g of methane burns completely (ΔH = −890 kJ/mol)? — **Answer:** 1780 kJ — _Why:_ 32.0 g ÷ 16.0 g/mol = 2.00 mol, and 2.00 × 890 kJ = 1780 kJ.
5. A chuna kiln makes 1.00 kg of quicklime, $\ce{CaO}$, by $\ce{CaCO3(s) -> CaO(s) + CO2(g)}$, ΔH = +178 kJ/mol. How much heat must the kiln supply? — **Answer:** about 3170 kJ (3.17 MJ) — _Why:_ $\ce{CaO}$ = 40.1 + 16.0 = 56.1 g/mol; 1000 ÷ 56.1 = 17.8 mol; 17.8 × 178 kJ ≈ 3170 kJ.

## Visuals needed

- `burner` (bunsen) and `glass` (beaker): the stove heating water, and the reacting chemicals.
- Enthalpy level diagram (built from math-2d): level `segment`s with `text` labels, a vertical axis `segment` with an arrow, a ΔH arrow `segment`, a dotted guide.
- `molecule` (methane preset, ball mode): tokens for 0.5 mol each.
- `rect`: the heat bar; `panel`: enthalpy facts, the working, standard conditions.

## Next up

`calorimetry`: ΔH comes from a temperature rise, so next you measure one in a polystyrene cup and turn it into kJ/mol.
