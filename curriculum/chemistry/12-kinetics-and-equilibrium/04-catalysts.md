---
id: catalysts
module: 12-kinetics-and-equilibrium
title: 'Catalysts: a shortcut over the hill'
summary: A pinch of black powder makes hydrogen peroxide froth with oxygen, and is all still there afterwards. See how a catalyst opens a lower road over the energy hill.
level: intermediate
minutes: 9
requires: [collision-theory]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Catalysts: a shortcut over the hill

## Why this matters

Most of the chemicals industry, the exhaust pipe of every modern car and every cell in your body depend on catalysts. Chew a piece of roti long enough and it starts to taste sweet: an enzyme in your saliva is breaking starch into sugar. This lesson shows how a substance can speed a reaction up enormously without being used up.

## Goals

1. Say what a catalyst is: it speeds a reaction up and is not used up (ticks at step 2)
2. Show on an energy profile that a catalyst gives a route with a lower $E_a$ (ticks at step 3)
3. Explain why a lower $E_a$ means many more successful collisions (ticks at step 4)
4. Describe how a solid catalyst works at its surface (ticks at step 5)

## Misconceptions this lesson fixes

- **A catalyst gets used up in the reaction** → all 0.50 g of $\ce{MnO2}$ comes back unchanged (step 2).
- **A catalyst gives the particles extra energy** → it leaves the energy curve alone and lowers $E_a$ instead (steps 4 and 6).
- **A catalyst makes more product or changes ΔH** → the start and end levels don't move (step 6).

## Metrics (HUD)

| key  | label             | meaning                                  |
| ---- | ----------------- | ---------------------------------------- |
| Ea   | Activation energy | height of the hill on the route taken    |
| dH   | ΔH                | energy change from reactants to products |
| cat  | Catalyst left     | how much catalyst is left afterwards     |
| rate | Rate              | how fast the reaction goes               |

Checked values (python3): $\ce{2H2O2 -> 2H2O + O2}$ balances (H 4, O 4). ΔH = −98 kJ per mole of $\ce{H2O2}$ (−196 kJ for the equation as written). Textbook activation energies: about 75 kJ/mol uncatalysed, about 56 kJ/mol with iodide ions, about 23 kJ/mol with catalase. Ratio of hard-enough collisions at 25 °C: $e^{(75000 - 56000)/(8.31 \times 298)}$ = 2148, "about 2000". $M(\ce{H2O2})$ = 2 × 1.0 + 2 × 16.0 = 34.0 g/mol; 0.34 g = 0.010 mol → 0.0050 mol $\ce{O2}$ → 0.0050 × 24 000 = 120 cm³ at RTP. $\ce{2CO + O2 -> 2CO2}$ balances (C 2, O 4).

## Storyboard

### Step 1 · Black powder · problem

**Title:** What does the black powder do?

**Scene:** Two test tubes (`glass` tube, 50 × 190). Left: pale peroxide with one bubble, label "peroxide alone", "a bubble now and then" above. Right: frothing grey liquid full of bubbles with black powder at the bottom, label "+ 0.50 g black powder", "froths with oxygen" (green) above. Equation $\ce{2H2O2 -> 2H2O + O2}$ at the bottom; "What does the powder do?" on the right.

**Body:**

Hydrogen peroxide is sold as a mild antiseptic. It breaks down into water and oxygen, but so slowly you only see a bubble now and then.

Add a pinch (0.50 g) of black manganese(IV) oxide, $\ce{MnO2}$, and the tube <b>froths</b> with oxygen. A glowing splint held in it bursts into flame. What is the powder doing?

**Callout (concept):** Safe in class: dilute (3 %) peroxide, a small pinch of powder, goggles on, and the tube pointed away from faces.

**Changes:** `+ peroxide alone` · `+ peroxide with black powder` · `+ the equation`

**Metrics:** Ea = ? · dH = ? · cat = ? · rate = ?

### Step 2 · Used up? · predict

**Title:** How much powder is left at the end?

**Scene:** Tubes go. Left: a filter funnel (`polygon`) with black powder on the paper, "filter and dry". Arrow to a balance (`rect`s) with a small black pile on the pan; display "? g"; "put in: 0.50 g" under it; bottom "weigh the powder after the reaction". After the reveal the display reads "0.50 g" (green) and the bottom line "all of it is still there, unchanged".

**Body:**

When the fizzing stops, filter the powder out, dry it and weigh it. You put in 0.50 g. How much do you get back?

After the reveal:

<b>All 0.50 g</b>, and it is still the same black $\ce{MnO2}$. Add it to fresh peroxide and it works again.

A substance that speeds up a reaction without being used up is a <b>catalyst</b>. Notice that it is not in the equation: it is neither a reactant nor a product.

**Changes:** `− test tubes` · `+ filter and balance` · `~ (after you answer) the reading appears`

**Metrics:** Ea = ? · dH = ? · cat = ? (after: 0.50 g of 0.50 g) · rate = much faster

**Interaction:** `predict`: "After the reaction, the powder weighs…" (a) "0 g: it was used up making the oxygen" — hint: "The oxygen comes from the peroxide: $\ce{2H2O2 -> 2H2O + O2}$. Manganese isn’t in the products." (b) "about 0.30 g: some of it reacted" — hint: "Weigh it and the balance reads 0.50 g every time, however much peroxide you use." (c) "0.50 g: none of it is used up" ✔ (d) "more than 0.50 g: it soaked up oxygen" — hint: "The oxygen bubbles away, and the powder is still pure $\ce{MnO2}$ afterwards."

### Step 3 · A lower hill · explore

**Title:** A different route with a lower $E_a$

**Scene:** Balance goes. Left: `energyProfile` (x 90–470, y 60–380; reactants 0, products −98, peak 75 kJ/mol) with the $E_a$ arrow labelled "75", "$\ce{H2O2}$" and "$\ce{H2O + 1/2 O2}$" under the levels. Right: "solid: no catalyst, $E_a$ = 75 kJ/mol", a second line, and "$\Delta H$ = −98 kJ/mol either way". A toggle adds the dashed catalysed hump:

- **None:** second line "pick a catalyst".
- **Iodide:** dashed hump at 56; "dashed: iodide ions", "$E_a$ = 56 kJ/mol".
- **Catalase:** dashed hump at 23; "dashed: catalase (an enzyme)", "$E_a$ = 23 kJ/mol".

**Body:**

A catalyst does not push particles harder. It gives the reaction a <b>different route</b>, with a lower hill to climb. Switch between catalysts for breaking down hydrogen peroxide.

Iodide ions lower $E_a$ from about 75 to 56 kJ/mol. Catalase, an enzyme in your blood and in a slice of potato, lowers it to about 23 kJ/mol.

**Callout (concept):** The start and end levels do not move: the reactants and products are the same, so $\Delta H$ stays −98 kJ/mol.

**Changes:** `− filter and balance` · `+ energy profile` · `+ switch: which catalyst`

**Metrics:** Ea = 75 kJ/mol (iodide 56; catalase 23) · dH = −98 kJ/mol · cat = not used up · rate = slow (with a catalyst: faster)

**Interaction:** `toggle`: "None", "Iodide", "Catalase". The dashed hump and the labels update.

### Step 4 · Why lower is faster · derive

**Title:** A lower hill lets far more through

**Scene:** Profile goes. Left: `axes` "collision energy" / "number of collisions" with one blue energy-distribution curve. Two dashed lines: "no catalyst" (orange, further right) and "catalyst" (green, further left). The tail beyond the orange line is shaded orange, the extra area between the lines green; key "green + orange: hard enough with the catalyst". Right: `panel` "Lower hill": "same temperature, same curve", "$E_a$: 75 → 56 kJ/mol", "hard-enough hits: × 2000" (highlighted), "(at 25 °C)".

**Body:**

Here are the collision energies at one temperature. The catalyst doesn’t change this curve. It moves the $E_a$ line to the left.

Every collision beyond the line can react, so the shaded area grows. Lowering $E_a$ from 75 to 56 kJ/mol at 25 °C gives about <b>2000 times</b> as many hard-enough collisions.

**Callout (insight):** Heating also enlarges the tail, by moving the curve. A catalyst does it by moving the line instead, with no extra heat needed.

**Changes:** `− energy profile` · `+ energy distribution with two $E_a$ lines` · `+ working`

**Metrics:** Ea = 75 → 56 kJ/mol · dH = −98 kJ/mol · cat = not used up · rate = × about 2000

### Step 5 · On the surface · explore

**Title:** How a solid catalyst works

**Scene:** Graph goes. A grey `rect` "platinum surface" across the bottom; atoms as `counter`s (C grey, O red, lettered) that keep their ids; key "grey C, red O"; $\ce{2CO + O2 -> 2CO2}$ underneath. A slider moves through four stages, with a caption at the top:

1. "1. CO and $\ce{O2}$ arrive at the metal": two CO molecules and one $\ce{O2}$ in the gas above.
2. "2. they stick; the O=O bond breaks": both CO stand on the surface; the two O atoms sit apart on it.
3. "3. each CO joins an O atom on the surface": two O=C=O groups lie on the surface.
4. "4. $\ce{CO2}$ leaves; the surface is free again": two $\ce{CO2}$ molecules float up.

**Body:**

A car’s catalytic converter turns poisonous carbon monoxide into carbon dioxide on a thin layer of platinum. Drag the slider through the four stages.

The gases <b>stick</b> to the metal surface. That weakens their bonds, so they react with a lower $E_a$. The product then <b>leaves</b>, and the same spot is ready for the next molecules.

**Callout (tip):** Only the surface works, which is why converters spread the metal thinly over a honeycomb with a huge surface area.

**Changes:** `− distribution` · `+ platinum surface with CO and O₂` · `+ slider: stage`

**Metrics:** Ea = lower route · dH = same · cat = in use (stage 4: free again) · rate = faster

**Interaction:** `slider`: stage 1–4. Atoms slide to their places; the caption and metric update.

### Step 6 · What stays the same · insight

**Title:** What a catalyst does not change

**Scene:** Surface goes. The profile returns with both routes (solid 75, dashed 56) and the ΔH arrow labelled "−98". Right: `panel` "A catalyst": "changes: $E_a$ (lower)" (highlighted), "same: start and end", "same: $\Delta H$", "same: amount of product", "not used up".

**Body:**

Put both routes on one profile. The catalysed hill is lower, but the reactants start at the same level and the products end at the same level.

So $\Delta H$ is unchanged, and so is the amount of product. A catalyst gets you to the same place <b>sooner</b>.

**Callout (warn):** A catalyst does not give the particles energy, and it is not a reactant. It changes the route, not the start or the end: same $\Delta H$, same amount of product.

**Changes:** `− platinum surface` · `+ both routes with $\Delta H$` · `+ what changes and what doesn’t`

**Metrics:** Ea = 75 → 56 kJ/mol · dH = −98 kJ/mol (same) · cat = not used up · rate = faster

### Step 7 · Your turn · technique

**Title:** How much oxygen?

**Scene:** Profile goes. Left: `panel` "Your turn": the equation, "0.34 g of $\ce{H2O2}$ ($M$ = 34.0 g/mol)", "volume of $\ce{O2}$ at RTP = ?". Right: a frothing test tube with "? cm³ of $\ce{O2}$". After the answer the panel shows "$\ce{H2O2}$: 0.34 ÷ 34.0 = 0.010 mol", "$\ce{O2}$: half as much = 0.0050 mol", "volume: 0.0050 × 24 000 = 120 cm³" (highlighted); the label reads "120 cm³ of $\ce{O2}$".

**Body:**

A tube holds 0.34 g of hydrogen peroxide. With a catalyst it all breaks down quickly. What volume of oxygen does it make at room temperature and pressure (RTP, 24 dm³/mol), in cm³?

After the reveal:

$0.34 \div 34.0 = 0.010$ mol of $\ce{H2O2}$. The equation gives 1 $\ce{O2}$ for every 2 $\ce{H2O2}$: 0.0050 mol. Volume $= 0.0050 \times 24\,000 = $ <b>120 cm³</b>.

Without the catalyst you would get the same 120 cm³, but only after a very long wait.

**Changes:** `− profile` · `+ working` · `~ (after you answer) the working fills in`

**Metrics:** Ea = 56 kJ/mol · dH = −98 kJ/mol · cat = not used up · rate = ? (after: same 120 cm³, sooner)

**Interaction:** `input`: "Volume of oxygen = … cm³", answer 120 (tolerance 1). Hints: 240 → "Look at the equation: 2 $\ce{H2O2}$ make only 1 $\ce{O2}$. Halve the moles."; 0.12 or 0.24 → "That is in dm³. Give the answer in cm³ (1 dm³ = 1000 cm³)."; 8.16 → "Turn grams into moles first: divide 0.34 g by 34.0 g/mol."; other → "Moles of $\ce{H2O2}$ = mass ÷ 34.0; moles of $\ce{O2}$ = half that; then × 24 000 cm³."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Both routes on a profile (dashed catalysed hump lower) on the left; `panel` "Rules": "Speeds a reaction up", "Not used up", "A new route, lower $E_a$", "Same $\Delta H$, same product", "Enzymes: living catalysts".

**Body:**

- A <b>catalyst</b> speeds up a reaction and is not used up; it is not written in the equation.
- It gives a different route with a <b>lower activation energy</b>.
- A lower $E_a$ means far more collisions are hard enough, at the same temperature.
- It does not change $\Delta H$ or the amount of product.
- Solid catalysts work at their surface; <b>enzymes</b> are the catalysts in living things.

**Callout (next):** Next: rate equations. How does the rate depend on each reactant’s concentration, and how do you find out?

**Changes:** `− working` · `+ both routes` · `+ rules`

**Metrics:** Ea = lower · dH = same · cat = all of it · rate = faster

## Recap

- A catalyst speeds up a reaction without being used up.
- It provides an alternative route with a lower activation energy.
- More collisions then have energy ≥ $E_a$ at the same temperature.
- ΔH and the amount of product are unchanged.
- Heterogeneous (solid) catalysts work at their surface; enzymes are biological catalysts.

## Practice

1. What is a catalyst? — **Answer:** a substance that speeds up a reaction without being used up — _Why:_ it is recovered unchanged at the end.
2. On an energy profile, what does a catalyst change, and what stays the same? — **Answer:** it lowers the hump ($E_a$); the reactant and product levels (and ΔH) stay the same — _Why:_ the reactants and products are unchanged; only the route differs.
3. 2.0 g of a catalyst is used to speed up a reaction. What mass is left at the end? — **Answer:** 2.0 g — _Why:_ a catalyst is not used up.
4. Why is the platinum in a catalytic converter spread thinly on a honeycomb rather than used as a solid block? — **Answer:** to give a huge surface area — _Why:_ only the surface atoms can catalyse, and platinum is expensive.
5. 0.68 g of $\ce{H2O2}$ breaks down with a catalyst. What volume of oxygen forms at RTP? — **Answer:** 240 cm³ — _Why:_ 0.68 ÷ 34.0 = 0.020 mol $\ce{H2O2}$ → 0.010 mol $\ce{O2}$ → 0.010 × 24 000 = 240 cm³.

## Visuals needed

- `glass` test tubes with bubbles and black solid.
- Filter funnel and balance built from `polygon` and `rect`.
- `energyProfile` with `catalysed` (dashed hump), `showEa`, `showDH`; level labels as `text`.
- `axes`, `plot` and framed `polygon`s for the energy distribution with two $E_a$ lines.
- Platinum surface: `rect`; atoms: lettered `counter`s keeping ids across a 4-stage slider.

## Next up

`rate-equations`: put numbers on how the rate depends on each concentration, using the iodine clock.
