---
id: formation-and-combustion
module: 11-thermodynamics
title: Enthalpies of formation and combustion
summary: India's E20 petrol is one-fifth ethanol. With one short table of formation enthalpies you can work out the heat of burning ethanol, or of almost any reaction you like.
level: intermediate
minutes: 10
requires: [hess-law]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Enthalpies of formation and combustion

## Why this matters

Petrol pumps across India now sell E20: petrol with 20 % ethanol made from sugarcane. How much heat does ethanol give when it burns, and how does it compare with other fuels? There are millions of reactions, far too many to list. Instead, data books list one number per compound, its enthalpy of formation, and Hess's law turns that list into the ΔH of any reaction.

## Goals

1. Define the standard enthalpy of formation, and say why it is zero for elements (ticks at step 3)
2. Find ΔH of a reaction from formation enthalpies: products − reactants (ticks at step 4)
3. Define the standard enthalpy of combustion and compare fuels per gram (ticks at step 5)
4. Find an enthalpy of formation from combustion data (ticks at step 6)

## Misconceptions this lesson fixes

- **Elements like $\ce{O2}$ have a formation enthalpy equal to their bond energy** → forming $\ce{O2(g)}$ from $\ce{O2(g)}$ is no change at all, so ΔfH° = 0 (step 3).
- **Every compound has a negative enthalpy of formation** → ethyne sits 227.4 kJ/mol above its elements (step 2).
- **The fuel that gives most heat per mole is the best per gram** → butane gives 2877 kJ/mol but hydrogen gives far more per gram, 142.9 kJ/g (step 5).
- **It is always "products − reactants"** → with combustion data it is reactants − products; drawing the cycle shows why (step 6).

## Metrics (HUD)

| key  | label         | meaning                                 |
| ---- | ------------- | --------------------------------------- |
| dfh  | ΔfH° of fuel  | standard enthalpy of formation, kJ/mol  |
| dch  | ΔcH° of fuel  | standard enthalpy of combustion, kJ/mol |
| perg | Heat per gram | heat from burning 1 g, kJ/g             |

Checked values (python3; standard ΔfH° in kJ/mol: $\ce{CO2(g)}$ −393.5, $\ce{H2O(l)}$ −285.8, $\ce{CH4(g)}$ −74.8, $\ce{C2H5OH(l)}$ −277.7, $\ce{C4H10(g)}$ −125.6, $\ce{C2H2(g)}$ +227.4, $\ce{CaCO3(s)}$ −1206.9, $\ce{CaO(s)}$ −635.1, $\ce{C3H8(g)}$ −103.8, glucose −1273.3; masses from the kit, C 12.0, H 1.0, O 16.0). Ethanol: products 2(−393.5) + 3(−285.8) = −787.0 − 857.4 = −1644.4; ΔcH° = −1644.4 + 277.7 = −1366.7 (data book −1367). Methane −890.3; butane 4(−393.5) + 5(−285.8) + 125.6 = −2877.4; hydrogen −285.8. Per gram: 285.8/2.0 = 142.9; 890.3/16.0 = 55.6; 1366.7/46.0 = 29.7; 2877.4/58.0 = 49.6 kJ/g. Methane from combustion: −393.5 + 2(−285.8) + 890.3 = −74.8. Level picture: 0.5 units per kJ/mol, zero at y 150. Cycle: 0.1824 units per kJ/mol, 1644.4 → 300. Practice: CaCO3 +178.3; propane −2219.9 ≈ −2220; glucose 6(−393.5) + 6(−285.8) + 1273.3 = −2802.5, M = 180.0, 15.6 kJ/g.

## Storyboard

### Step 1 · E20 petrol · problem

**Title:** How much heat does burning ethanol give?

**Scene:** Left: a spirit lamp (`burner`, lamp, base (150, 380)) burning ethanol, labelled "ethanol". Right: the equation `text` $\ce{C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)}$ (x 500, y 110) and "$\Delta H = ?$" in `unknown` tone (y 170). Under it: "E20 petrol: 20 % ethanol" (y 250, muted), "Millions of possible reactions…" (y 310) and "Can one short table cover them all?" (y 345, `unknown`).

**Body:**

Many petrol pumps in India now sell E20: petrol mixed with 20 % ethanol, $\ce{C2H5OH}$, made from sugarcane. Ethanol also burns in spirit lamps. How much heat does one mole of it give out?

You could measure it. But chemists need ΔH for millions of reactions, far too many to measure and list one by one. Is there a shortcut?

**Callout (concept):** Ethanol burns completely like this when there is plenty of air. Check the balance: 2 C, 6 H and 7 O on each side.

**Changes:** `+ spirit lamp burning ethanol` · `+ the equation with ΔH = ?` · `+ the question`

**Metrics:** dfh = ? · dch = ? · perg = ?

### Step 2 · Sea level · explore

**Title:** Enthalpy of formation: height above or below the elements

**Scene:** The lamp and equation go. A dashed zero line (`segment`, x 90–760, y 150) with muted label "elements in their standard states: 0" (right-aligned at x 760, y 130). Five short levels (`segment`s, to scale at 0.5 units per kJ/mol), each with a thin dashed drop line from zero and two labels (formula, then value) below it, or beside it for the level above zero: $\ce{C2H2(g)}$ +227.4 (x 110–190, y 36), $\ce{CH4(g)}$ −74.8 (x 230–310, y 187), $\ce{C2H5OH(l)}$ −277.7 (x 350–430, y 289), $\ce{H2O(l)}$ −285.8 (x 470–550, y 293), $\ce{CO2(g)}$ −393.5 (x 590–670, y 347). Bottom `text`: $\ce{C(s) + O2(g) -> CO2(g)}$ "$\Delta_f H^\circ = -393.5$ kJ/mol" (y 418).

**Body:**

The <b>standard enthalpy of formation</b>, $\Delta_f H^\circ$, is the enthalpy change when <b>1 mole of a compound is made from its elements</b>, each in its standard state (its normal form at 298 K and 100 kPa). For carbon dioxide: $\ce{C(s) + O2(g) -> CO2(g)}$, −393.5 kJ/mol.

Think of the elements as sea level. Most compounds sit below it: they are lower in enthalpy than their elements. A few, like ethyne (acetylene), sit above.

**Callout (insight):** Every reaction moves atoms from one compound to others. So if you know where every compound sits relative to the elements, you know ΔH for any reaction between them.

**Changes:** `− lamp and equation` · `+ zero line for the elements` · `+ five compounds at their formation enthalpies`

**Metrics:** dfh = −277.7 kJ/mol (ethanol) · dch = ? · perg = ?

### Step 3 · Elements are zero · predict

**Title:** What is ΔfH° for oxygen gas?

**Scene:** The same level picture. The bottom `text` changes to "$\ce{O2(g)}$: $\Delta_f H^\circ = ?$" (`unknown`). After the reveal: it reads "$\ce{O2(g)}$: $\Delta_f H^\circ = 0$, already an element" (`result`), and the zero line turns solid.

**Body:**

Oxygen gas, $\ce{O2(g)}$, is how oxygen normally exists at 298 K and 100 kPa. What is its standard enthalpy of formation?

After the reveal:

Making $\ce{O2(g)}$ from its element in its standard state means making $\ce{O2(g)}$ from $\ce{O2(g)}$: <b>no change at all</b>. So $\Delta_f H^\circ = 0$ for every element in its standard state: $\ce{O2(g)}$, $\ce{H2(g)}$, $\ce{C}$(graphite), $\ce{Fe(s)}$.

**Callout (warn):** Zero only for the standard state. Ozone, $\ce{O3}$, oxygen atoms and diamond are not the standard forms, so their ΔfH° is not zero.

**Changes:** `~ the bottom line asks about O2` · `~ (after you answer) O2 sits on the zero line`

**Metrics:** dfh = −277.7 kJ/mol (ethanol) · dch = ? · perg = ?

**Interaction:** `predict`: "ΔfH° of $\ce{O2(g)}$ is…" Choices: (a) "+496 kJ/mol, the energy to break O=O" (b) "0 kJ/mol" ✔ (c) "−496 kJ/mol, the energy released making O=O". Hint for (a): "Breaking O=O gives oxygen atoms, not $\ce{O2}$. Formation means making $\ce{O2(g)}$ from the element in its standard state, which is $\ce{O2(g)}$ itself." Hint for (c): "There are no atoms to start from. The standard state of oxygen is already $\ce{O2(g)}$, so nothing has to happen."

### Step 4 · Through the elements · derive

**Title:** ΔH = formation of products − formation of reactants

**Scene:** The level picture goes. A cycle drawn to scale (0.1824 units per kJ/mol): elements level (x 40–400, y 70) labelled $\ce{2C(s) + 3H2(g) + 7/2O2(g)}$ above; reactants level (x 40–240, y 121) labelled $\ce{C2H5OH(l) + 3O2(g)}$ below; products level (x 40–400, y 370) labelled $\ce{2CO2(g) + 3H2O(l)}$ below. Arrows: up from reactants to elements at x 230, "+277.7"; down from elements to products at x 380, "−1644.4"; the direct route at x 55, "$\Delta_c H^\circ$ = −1366.7" (`result`). Right: a `panel` (x 480, w 290) titled "Products − reactants": "Products:", "$2(-393.5) + 3(-285.8)$", "$= -1644.4$", "Reactants: $-277.7 + 3(0)$", "$\Delta H = -1644.4 - (-277.7)$", "$= -1366.7$ kJ/mol" (highlighted).

**Body:**

Take a detour through the elements. First un-make the reactants into elements: that reverses their formation, so it costs $+277.7$ kJ (the oxygen is already an element: 0). Then make the products from those elements: $2(-393.5) + 3(-285.8) = -1644.4$ kJ.

By Hess's law the direct route gives the same total: $-1644.4 + 277.7 = $ <b>−1366.7 kJ/mol</b>. In general, <b>ΔH = ΣΔfH°(products) − ΣΔfH°(reactants)</b>, where Σ means "add up".

**Callout (tip):** Multiply each ΔfH° by its number in the equation: 2 moles of $\ce{CO2}$ means $2 \times (-393.5)$.

**Changes:** `− level picture` · `+ cycle through the elements` · `+ working`

**Metrics:** dfh = −277.7 kJ/mol · dch = −1366.7 kJ/mol · perg = ?

### Step 5 · Which fuel? · explore

**Title:** Enthalpy of combustion: fuels compared

**Scene:** The cycle goes. Top: the fuel's burning equation `text` (y 60). Left: a `panel` (x 60, y 110, w 380) titled with the fuel's name: "ΔfH° of fuel: …", "$\Delta_c H^\circ$ = … kJ/mol", "Molar mass: … g/mol", "Heat per gram: … kJ/g" (highlighted). Right: a bar chart of heat per gram (`rect`s, bottom y 380, 1.6 units per kJ/g, x 500, 570, 640, 710, width 50) with formulas under them and values on top; the chosen fuel's bar in `accent`, others `muted`. A `toggle` picks the fuel:

- **Hydrogen:** $\ce{H2(g) + 1/2O2(g) -> H2O(l)}$; 0 (an element); −285.8; 2.0; 142.9 kJ/g.
- **Methane:** $\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(l)}$; −74.8; −890.3; 16.0; 55.6 kJ/g.
- **Ethanol:** $\ce{C2H5OH(l) + 3O2(g) -> 2CO2(g) + 3H2O(l)}$; −277.7; −1366.7; 46.0; 29.7 kJ/g.
- **Butane (LPG):** $\ce{C4H10(g) + 13/2O2(g) -> 4CO2(g) + 5H2O(l)}$; −125.6; −2877.4; 58.0; 49.6 kJ/g.

**Body:**

The <b>standard enthalpy of combustion</b>, $\Delta_c H^\circ$, is the enthalpy change when <b>1 mole of a substance burns completely in oxygen</b> under standard conditions. Every value here comes from the formation table, using products − reactants.

Switch between the fuels. Butane gives the most per mole, but hydrogen gives by far the most <b>per gram</b>. Ethanol already contains an oxygen atom, so it is partly burnt: it gives only about 30 kJ/g. That is why an E20 car goes a little less far on each litre.

**Callout (insight):** $\Delta_c H^\circ$ of hydrogen and $\Delta_f H^\circ$ of water are the same number, −285.8 kJ/mol, because they describe the same reaction.

**Changes:** `− cycle` · `+ fuel card` · `+ heat-per-gram bar chart` · `+ switch: hydrogen, methane, ethanol, butane`

**Metrics:** dfh = −277.7 kJ/mol · dch = −1366.7 kJ/mol · perg = 29.7 kJ/g (hydrogen: 0 · −285.8 · 142.9 kJ/g; methane: −74.8 · −890.3 · 55.6 kJ/g; butane: −125.6 · −2877.4 · 49.6 kJ/g)

**Interaction:** `toggle`: "Hydrogen", "Methane", "Ethanol", "Butane (LPG)" (starts at Ethanol). The equation, the card, the highlighted bar and the metrics update.

### Step 6 · Formation from burning · technique

**Title:** Your turn: ΔfH° of methane from combustion data

**Scene:** The card and chart go. A triangle cycle of `text` boxes: top left $\ce{C(s) + 2H2(g) + 2O2(g)}$ (x 170, y 110); top right $\ce{CH4(g) + 2O2(g)}$ (x 630, y 110); bottom $\ce{CO2(g) + 2H2O(l)}$ (x 400, y 330). Arrows (`segment`): top left → top right labelled "$\Delta_f H^\circ = ?$" (`unknown`, y 85); top left → bottom labelled "$-393.5 + 2(-285.8)$"; top right → bottom labelled "−890.3". After the reveal: `text` "$x + (-890.3) = -393.5 + 2(-285.8)$" (y 380) and "$x = -965.1 + 890.3 = -74.8$ kJ/mol" (y 412, `result`).

**Body:**

Carbon and hydrogen won't react cleanly to make methane, so its ΔfH° can't be measured directly. But all three of them burn easily: carbon −393.5, hydrogen −285.8 and methane −890.3 kJ/mol.

Both routes from the top left reach $\ce{CO2}$ and water. Use the cycle to find ΔfH° of methane, in kJ/mol.

After the reveal:

Route 1 (burn the elements) = route 2 (make methane, then burn it): $x + (-890.3) = -393.5 + 2(-285.8) = -965.1$. So $x = $ <b>−74.8 kJ/mol</b>, the value in the table.

**Callout (warn):** With combustion data the rule turns round: ΔH = ΣΔcH°(reactants) − ΣΔcH°(products). Don't memorise which way; draw the cycle and the arrows show you.

**Changes:** `− fuel card and chart` · `+ triangle cycle with combustion arrows` · `~ (after you answer) the working`

**Metrics:** dfh = ? · dch = −890.3 kJ/mol · perg = 55.6 kJ/g (after the reveal: dfh = −74.8 kJ/mol)

**Interaction:** `input`: "ΔfH° of methane in kJ/mol (include the sign)". Answer −74.8, tolerance 0.1. Hint for 74.8: "Right size. Methane sits below its elements: the elements burn to give more heat than methane does." Hint for −1855.4: "Methane's burning is the route you reverse, so its −890.3 changes sign." Hint for −965.1: "That is route 1 alone. Now take away methane's burning: x = −965.1 − (−890.3)." Hint for 211: "Hydrogen appears twice: 2 × (−285.8)." Other answers: "x + (−890.3) = −393.5 + 2 × (−285.8). Solve for x."

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The cycle goes. Four `text` lines: "$\Delta H = \Sigma\Delta_f H^\circ(\text{products}) - \Sigma\Delta_f H^\circ(\text{reactants})$" (y 130), "$\Delta H = \Sigma\Delta_c H^\circ(\text{reactants}) - \Sigma\Delta_c H^\circ(\text{products})$" (y 210), "Elements in their standard states: $\Delta_f H^\circ = 0$" (y 290), "Not sure which way? Draw the cycle." (y 360, `result`).

**Body:**

- <b>$\Delta_f H^\circ$:</b> enthalpy change making 1 mol of a compound from its elements in their standard states. Zero for those elements.
- <b>$\Delta_c H^\circ$:</b> enthalpy change when 1 mol of a substance burns completely in oxygen.
- From formation data: ΔH = Σ(products) − Σ(reactants).
- From combustion data: ΔH = Σ(reactants) − Σ(products).
- Both come from Hess's law. Multiply each value by its number in the equation.

**Callout (next):** Next: lattice energy. A Hess's law cycle, the Born–Haber cycle, measures how strongly ions hold together in a crystal.

**Changes:** `− triangle cycle` · `+ the two rules and the zero rule`

**Metrics:** dfh = −74.8 kJ/mol (methane) · dch = −890.3 kJ/mol · perg = 55.6 kJ/g

## Recap

- Standard enthalpy of formation, ΔfH°: 1 mol of compound from its elements in their standard states, at 298 K and 100 kPa.
- ΔfH° of an element in its standard state is zero.
- Standard enthalpy of combustion, ΔcH°: 1 mol of substance burned completely in oxygen.
- ΔH = ΣΔfH°(products) − ΣΔfH°(reactants).
- ΔH = ΣΔcH°(reactants) − ΣΔcH°(products).
- Heat per gram = −ΔcH° ÷ molar mass; hydrogen is highest, ethanol is low because it is partly oxidised.

## Practice

1. Write the equation whose ΔH is the standard enthalpy of formation of ammonia, $\ce{NH3(g)}$. — **Answer:** $\ce{1/2N2(g) + 3/2H2(g) -> NH3(g)}$ — _Why:_ exactly 1 mol of product, made from the elements in their standard states.
2. What is ΔfH° of chlorine gas, $\ce{Cl2(g)}$? — **Answer:** 0 kJ/mol — _Why:_ it is an element in its standard state.
3. Use ΔfH°: $\ce{CaCO3(s)}$ −1206.9, $\ce{CaO(s)}$ −635.1, $\ce{CO2(g)}$ −393.5 kJ/mol to find ΔH for making chuna, $\ce{CaCO3(s) -> CaO(s) + CO2(g)}$. — **Answer:** +178.3 kJ/mol — _Why:_ (−635.1 − 393.5) − (−1206.9) = −1028.6 + 1206.9 = +178.3.
4. Propane, $\ce{C3H8(g)}$, has ΔfH° = −103.8 kJ/mol. Find its ΔcH° for $\ce{C3H8 + 5O2 -> 3CO2 + 4H2O(l)}$. — **Answer:** about −2220 kJ/mol — _Why:_ 3(−393.5) + 4(−285.8) − (−103.8) = −1180.5 − 1143.2 + 103.8 = −2219.9.
5. Glucose, $\ce{C6H12O6(s)}$, has ΔfH° = −1273.3 kJ/mol. Your body releases about the same energy from it as burning does. How much energy is in 1.0 g of glucose? — **Answer:** about 15.6 kJ — _Why:_ ΔcH° = 6(−393.5) + 6(−285.8) − (−1273.3) = −2802.5 kJ/mol; molar mass 6 × 12.0 + 12 × 1.0 + 6 × 16.0 = 180.0 g/mol; 2802.5 ÷ 180.0 = 15.6 kJ/g.

## Visuals needed

- `burner` (lamp): ethanol burning.
- Formation level picture (built from math-2d): a dashed zero line, short level `segment`s to scale with dashed drop lines and two-line labels.
- Cycle to scale (built from math-2d): level `segment`s, arrow `segment`s, labels.
- Bar chart of heat per gram (built from `rect`s and `text`), with the chosen fuel highlighted; ids stay fixed.
- Triangle cycle: `text` formulas at three corners, arrow `segment`s with labels.
- `panel`: working and the fuel card.

## Next up

`lattice-energy`: the Born–Haber cycle uses formation enthalpies and Hess's law to find how strongly ions hold together in a crystal.
