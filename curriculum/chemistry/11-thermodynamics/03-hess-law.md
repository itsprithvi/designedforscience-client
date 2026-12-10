---
id: hess-law
module: 11-thermodynamics
title: "Hess's law: the route doesn't matter"
summary: Nobody can burn carbon to pure carbon monoxide, yet its ΔH is in every data book. Walk two routes down an energy hill and find a ΔH you can never measure.
level: intermediate
minutes: 10
requires: [enthalpy-change]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Hess's law: the route doesn't matter

## Why this matters

When charcoal burns without enough air, some of it makes carbon monoxide, CO. Chemists need ΔH for that reaction, but they can never make CO alone: some carbon always burns on to $\ce{CO2}$. Hess's law gets around this. If two routes lead from the same start to the same finish, their ΔH values must add up to the same total.

## Goals

1. Explain why ΔH depends only on the start and the finish, not the route (ticks at step 2)
2. Show that two different routes must have the same total ΔH (ticks at step 4)
3. Use an enthalpy cycle to find a ΔH that can't be measured (ticks at step 5)
4. Reverse, multiply and add equations to find ΔH (ticks at step 8)

## Misconceptions this lesson fixes

- **A two-step route gives out more heat because there are two reactions** → both routes end at $\ce{CO2}$, so both total −393.5 kJ/mol (step 3).
- **Some energy is lost in the middle step** → energy is conserved: if the routes differed, a loop would make energy from nothing (step 4).
- **When you reverse or double an equation, ΔH stays the same** → reversing flips the sign; doubling doubles ΔH (step 6).

## Metrics (HUD)

| key    | label         | meaning                                          |
| ------ | ------------- | ------------------------------------------------ |
| direct | Route 1       | ΔH of $\ce{C + O2 -> CO2}$ in one step, kJ/mol   |
| via    | Route 2 total | ΔH of the two steps through CO, added up, kJ/mol |
| co     | C → CO        | ΔH of $\ce{C + 1/2O2 -> CO}$, kJ/mol             |

Checked values (python3, data-book standard values): $\ce{C(s) + O2(g) -> CO2(g)}$ −393.5; $\ce{CO(g) + 1/2O2(g) -> CO2(g)}$ −283.0; so $\ce{C(s) + 1/2O2(g) -> CO(g)}$ = −393.5 − (−283.0) = −110.5 kJ/mol (data book −110.5). Diagram scale 0.661 units per kJ/mol: 393.5 → 260, 110.5 → 73, 283.0 → 187. Loop: 400 − 393.5 = 6.5 kJ. Doubled: −566.0. Sulfur: $\ce{S + O2 -> SO2}$ −296.8; $\ce{S + 3/2O2 -> SO3}$ −395.7; $\ce{SO2 + 1/2O2 -> SO3}$ = −395.7 + 296.8 = −98.9 kJ/mol. Practice: −50 + 20 = −30; 2 × −283.0 = −566.0; 66.4 − 180.5 = −114.1; −393.5 + 395.4 = +1.9; −1411 − 286 + 1560 = −137.

## Storyboard

### Step 1 · Charcoal stove · problem

**Title:** How do you measure a reaction you can't do?

**Scene:** Left: a charcoal stove (`polygon` bucket, x 90–270, y 270–400) with glowing lumps (`counter`s, dark, some `error` tone) on top. Two arrows (`segment`) rise from it to `text` "$\ce{CO2}$" (y 120) and "$\ce{CO}$" (y 180) with "some of each" between. Right: equation `text` $\ce{C(s) + 1/2O2(g) -> CO(g)}$ (y 150) and, in `unknown` tone, "$\Delta H = ?$" (y 210). Under it "Burning always gives a mix of CO and $\ce{CO2}$" (y 290).

**Body:**

Charcoal is almost pure carbon. In a sigri (a charcoal stove) with too little air, some carbon burns only halfway, to carbon monoxide, CO. That is why a charcoal stove must never be used in a closed room.

Chemists want ΔH for carbon turning into CO. But you can't burn carbon to make only CO: some always goes on to $\ce{CO2}$, so the heat you measure is for a mixture. How do you find a ΔH you can't measure?

**Callout (warn):** Carbon monoxide has no colour and no smell, and it is poisonous. Burning charcoal, wood or gas indoors needs a good flow of fresh air.

**Changes:** `+ charcoal stove making CO and CO2` · `+ the reaction with ΔH = ?`

**Metrics:** direct = ? · via = ? · co = ?

### Step 2 · Two routes up a hill · explore

**Title:** Height gained depends only on start and finish

**Scene:** The stove goes. Left: a hill (`polygon`, base x 40–480, top (260, 110), `teal`). Start A at the foot (100, 395), "Start, 200 m"; top B (260, 115), "Top, 700 m". A steep straight path (dashed `segment`, A to B) and a road (`polygon` open, A → tea stall C (400, 300) → B), with C labelled "Tea stall, 450 m". Right: a `panel` (x 520, w 250) titled "Height gained": "Steep path: +500 m", "Road: +250 m, then +250 m", "Total: +500 m either way" (highlighted).

**Body:**

Two friends climb the same hill. One takes the steep path straight up. The other takes the road and stops for chai at a tea stall halfway. They gain exactly the same height: <b>500 m</b>.

The height gained depends only on where you start and where you finish, not on the route. Enthalpy works the same way: it depends only on which substances you have, and in which states.

**Callout (concept):** A quantity that depends only on the state you are in, not on how you got there, is called a state function. Enthalpy is one; height is like one.

**Changes:** `− charcoal stove` · `+ hill with a steep path and a road` · `+ height card`

**Metrics:** direct = ? · via = ? · co = ?

### Step 3 · Two routes to CO2 · predict

**Title:** One step or two: which gives out more?

**Scene:** The hill goes. An enthalpy diagram drawn to scale (0.661 units per kJ/mol): axis (`segment`, x 60, y 410 → 50) "Enthalpy, H". Top level (x 100–440, y 90) $\ce{C(s) + O2(g)}$; bottom level (x 100–440, y 350) $\ce{CO2(g)}$ (label below). Route 1: one arrow at x 150 from y 90 to 350, "route 1: −393.5". Route 2: a middle level (x 330–440, y 163) labelled $\ce{CO(g) + 1/2O2(g)}$ (to its left, below); arrow at x 430 from 90 to 163 labelled "?" and from 163 to 350 labelled "−283.0". Bottom `text` "route 2 total = ?" (y 410). After the reveal: "route 2 total = −393.5 kJ/mol".

**Body:**

Carbon can reach $\ce{CO2}$ in one step (route 1), or in two: first to CO, then CO burns on to $\ce{CO2}$ (route 2). Route 1 gives out 393.5 kJ for each mole of carbon.

Compared with route 1, what is the total ΔH of the two steps of route 2?

After the reveal:

Both routes start with carbon and oxygen and both end with $\ce{CO2}$. So the total must be the same: <b>−393.5 kJ/mol</b>, however many steps you take.

**Changes:** `− hill` · `+ enthalpy diagram with two routes` · `~ (after you answer) route 2's total`

**Metrics:** direct = −393.5 kJ/mol · via = ? · co = ? (after the reveal: via = −393.5 kJ/mol)

**Interaction:** `predict`: "The total ΔH of route 2 (via CO) is…" Choices: (a) "more negative: two reactions give out more heat" (b) "less negative: some energy is lost in the middle step" (c) "exactly the same, −393.5 kJ/mol" ✔. Hint for (a): "Two steps share out the same drop. Look at the diagram: both routes start at the same level and stop at the same level." Hint for (b): "Energy is never lost. Any heat from the first step is counted in route 2's total."

### Step 4 · Why it must be · prove

**Title:** A loop that would make energy from nothing

**Scene:** The same diagram. Route 1's arrow turns around (now up, `result` tone) labelled "back up: +393.5". Route 2 arrows stay down. Right: a `panel` (x 520, w 250) titled "Suppose route 2 gave −400": "Down route 2: get 400 kJ", "Up route 1: pay 393.5 kJ", "Left over: 6.5 kJ", "Every lap, from nothing!" (highlighted). Bottom `text` "Impossible, so the routes must be equal".

**Body:**

Suppose route 2 gave out a little more, say 400 kJ. Go down route 2 and collect 400 kJ. Then climb back up route 1, paying 393.5 kJ. You are back at carbon and oxygen with 6.5 kJ to spare.

Do it again and again, and you make energy out of nothing. That never happens: energy is conserved. So <b>every route between the same start and finish has the same total ΔH</b>. This is <b>Hess's law</b>.

**Callout (concept):** Germain Hess, a Swiss-born chemist working in Russia, found this rule in 1840 from careful heat measurements.

**Changes:** `~ route 1's arrow turns upward` · `+ the energy loop card`

**Metrics:** direct = −393.5 kJ/mol · via = −393.5 kJ/mol · co = ?

### Step 5 · The missing step · derive

**Title:** Find ΔH for carbon to CO

**Scene:** Route 1's arrow points down again. Route 2's first arrow is labelled "$x$" in `result` tone. Right: a `panel` (x 520, w 250) titled "Find the missing step": "Route 1 = route 2", "$-393.5 = x + (-283.0)$", "$x = -393.5 + 283.0$", "$x = -110.5$ kJ/mol" (highlighted). After this step the label reads "−110.5".

**Body:**

Now use the rule. Route 1 equals route 2, so $-393.5 = x + (-283.0)$, where $x$ is ΔH for carbon to CO.

Add 283.0 to both sides: $x = -393.5 + 283.0 = -110.5$ kJ/mol. We found <b>ΔH for a reaction nobody can do on its own</b>, using two reactions that anyone can measure.

**Callout (tip):** Both measured reactions burn something completely in plenty of oxygen, which works well in a calorimeter.

**Changes:** `~ route 1's arrow points down again` · `+ working for the missing step` · `~ the missing ΔH becomes −110.5`

**Metrics:** direct = −393.5 kJ/mol · via = −393.5 kJ/mol · co = −110.5 kJ/mol

### Step 6 · Moving equations · technique

**Title:** Reverse it, flip the sign; double it, double ΔH

**Scene:** The diagram and panel go. Top: an equation `text` (y 60), its ΔH (y 105) and a muted rule (y 145). Below: two short levels (x 330–470) with labels to their left, and a ΔH arrow at x 400. A `toggle` picks:

- **As measured:** $\ce{CO(g) + 1/2O2(g) -> CO2(g)}$, "$\Delta H = -283.0$ kJ/mol", "the measured reaction"; upper level y 200, lower y 300, arrow down.
- **Reversed:** $\ce{CO2(g) -> CO(g) + 1/2O2(g)}$, "$\Delta H = +283.0$ kJ/mol", "reverse it: flip the sign"; same levels, arrow up.
- **Doubled:** $\ce{2CO(g) + O2(g) -> 2CO2(g)}$, "$\Delta H = -566.0$ kJ/mol", "double it: double ΔH"; lower level y 400, arrow twice as long.

**Body:**

To build a route, you often need an equation backwards or twice over. Switch between the three versions of the same reaction.

<b>Reverse an equation, flip the sign of ΔH</b>: going back up costs what coming down gave. <b>Multiply an equation by a number, multiply ΔH by the same number</b>: twice the moles, twice the heat.

**Callout (warn):** The most common slip is reversing an equation but forgetting to flip the sign of its ΔH. Change both, every time.

**Changes:** `− diagram and working` · `+ one equation in three versions` · `+ switch: as measured, reversed, doubled`

**Metrics:** direct = −393.5 kJ/mol · via = −393.5 kJ/mol · co = −110.5 kJ/mol

**Interaction:** `toggle`: "As measured", "Reversed", "Doubled". The equation, ΔH, rule, levels and arrow update.

### Step 7 · Add the equations · technique

**Title:** Add equations like sums, and cancel

**Scene:** The levels go. Rows of `text` (equations at x 80, ΔH at x 720, right-aligned): $\ce{C(s) + O2(g) -> CO2(g)}$ −393.5 (y 100); $\ce{CO2(g) -> CO(g) + 1/2O2(g)}$ +283.0, with muted "reversed" (y 160); a rule line (`segment`, y 195); a muted note "Cancel what is on both sides: $\ce{CO2}$, and $\ce{1/2O2}$ of the $\ce{O2}$" (y 235); the result $\ce{C(s) + 1/2O2(g) -> CO(g)}$ −110.5 kJ/mol in `result` tone (y 290). Bottom: "Same answer as the cycle" (y 370).

**Body:**

You can also do Hess's law with equations alone. Write the burning of carbon as measured, and the burning of CO <b>reversed</b>, with its sign flipped. Then add them, left side to left side and right side to right side.

$\ce{CO2}$ appears on both sides, so it cancels. Half of the oxygen cancels too. What is left is $\ce{C(s) + 1/2O2(g) -> CO(g)}$, and its ΔH is the sum: $-393.5 + 283.0 = -110.5$ kJ/mol.

**Changes:** `− levels and toggle` · `+ two equations added up` · `+ the result, −110.5 kJ/mol`

**Metrics:** direct = −393.5 kJ/mol · via = −393.5 kJ/mol · co = −110.5 kJ/mol

### Step 8 · Your turn · technique

**Title:** Making sulfur trioxide

**Scene:** Muted `text` "Given:" (x 80, y 70). Rows: $\ce{S(s) + O2(g) -> SO2(g)}$ −296.8 kJ/mol (y 110); $\ce{S(s) + 3/2O2(g) -> SO3(g)}$ −395.7 kJ/mol (y 160). "Find:" (y 220). $\ce{SO2(g) + 1/2O2(g) -> SO3(g)}$ "$\Delta H = ?$" (y 260). After the reveal, three working lines: "Reverse the first: +296.8", "Add the second: −395.7", "Total: −98.9 kJ/mol" (y 315, 350, 385; last in `result` tone).

**Body:**

Sulfuric acid factories turn sulfur dioxide into sulfur trioxide. Use the two measured reactions to find ΔH for $\ce{SO2(g) + 1/2O2(g) -> SO3(g)}$.

Hint: you need $\ce{SO2}$ on the left, so one equation must be reversed.

After the reveal:

Reverse the first equation: $\ce{SO2 -> S + O2}$, ΔH = +296.8. Add the second: the sulfur cancels, and one $\ce{O2}$ cancels from the $\ce{3/2O2}$. Total: $296.8 - 395.7 = $ <b>−98.9 kJ/mol</b>.

**Changes:** `− the carbon equations` · `+ two sulfur reactions and a target` · `~ (after you answer) the working`

**Metrics:** direct = −393.5 kJ/mol · via = −393.5 kJ/mol · co = −110.5 kJ/mol

**Interaction:** `input`: "ΔH in kJ/mol (include the sign)". Answer −98.9, tolerance 0.1. Hint for 98.9: "Right size. The second reaction gives out more than the first costs back, so the total is negative." Hint for −692.5 or 692.5: "You added both as written. Reverse the first equation and flip its sign." Hint for −296.8, −395.7: "That is one of the given values. Combine both: reverse the first, then add the second." Other answers: "Reverse the first equation (+296.8), then add the second (−395.7)."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The to-scale diagram returns with both routes down, route 2's first arrow labelled "−110.5". Right: big `text` "route 1 = route 2" (y 200) and "$-393.5 = -110.5 + (-283.0)$" (y 250).

**Body:**

- Enthalpy depends only on the substances and their states, so <b>ΔH depends only on start and finish</b>.
- <b>Hess's law:</b> every route between the same start and finish has the same total ΔH. Otherwise energy could be made from nothing.
- Draw a cycle, set route 1 equal to route 2, and solve for the missing ΔH.
- Reverse an equation: flip the sign. Multiply it: multiply ΔH. Add equations: add their ΔH values.

**Callout (next):** Next: bond enthalpies. Breaking a bond costs energy, making one pays it back, and Hess's law adds them up.

**Changes:** `− sulfur rows` · `+ the carbon cycle with every value filled in`

**Metrics:** direct = −393.5 kJ/mol · via = −393.5 kJ/mol · co = −110.5 kJ/mol

## Recap

- ΔH depends only on the start and finish: enthalpy is a state function.
- Hess's law: the total ΔH is the same by every route between the same start and finish.
- Find an unknown ΔH with a cycle: route 1 = route 2.
- Reversing an equation flips the sign of ΔH; multiplying it multiplies ΔH; adding equations adds their ΔH.

## Practice

1. A → B has ΔH = −50 kJ/mol and B → C has ΔH = +20 kJ/mol. What is ΔH for A → C? — **Answer:** −30 kJ/mol — _Why:_ add the steps: −50 + 20 = −30.
2. $\ce{CO(g) + 1/2O2(g) -> CO2(g)}$ has ΔH = −283.0 kJ/mol. What is ΔH for $\ce{2CO(g) + O2(g) -> 2CO2(g)}$? — **Answer:** −566.0 kJ/mol — _Why:_ the equation is doubled, so ΔH doubles.
3. Given $\ce{N2 + 2O2 -> 2NO2}$, ΔH = +66.4 kJ/mol, and $\ce{N2 + O2 -> 2NO}$, ΔH = +180.5 kJ/mol, find ΔH for $\ce{2NO + O2 -> 2NO2}$. — **Answer:** −114.1 kJ/mol — _Why:_ reverse the second (−180.5) and add the first (+66.4): $\ce{N2}$ and one $\ce{O2}$ cancel; 66.4 − 180.5 = −114.1.
4. Burning graphite gives −393.5 kJ/mol and burning diamond gives −395.4 kJ/mol (both make $\ce{CO2}$). Find ΔH for graphite → diamond. — **Answer:** +1.9 kJ/mol — _Why:_ route: burn graphite (−393.5), then un-burn $\ce{CO2}$ back to diamond (+395.4): −393.5 + 395.4 = +1.9.
5. Ethene and hydrogen make ethane: $\ce{C2H4 + H2 -> C2H6}$. When burned, ethene gives −1411, hydrogen −286 and ethane −1560 kJ/mol. Find ΔH for the reaction. — **Answer:** −137 kJ/mol — _Why:_ route: burn ethene and hydrogen (−1411 − 286 = −1697), then reverse ethane's burning (+1560): −1697 + 1560 = −137. The water and $\ce{CO2}$ cancel.

## Visuals needed

- Charcoal stove (built from math-2d): bucket `polygon`, glowing lumps as `counter`s.
- Hill (built from math-2d): `polygon` hill, dashed `segment` path, open `polygon` road, `counter`/`text` for the tea stall.
- Enthalpy diagram to scale (built from math-2d): level `segment`s, arrow `segment`s, labels; arrow ids stay fixed so route 1's arrow can turn around.
- `panel`: height card, energy loop, working.
- `text` rows for adding equations.

## Next up

`bond-enthalpy`: a reaction can be imagined as breaking every bond and then making new ones; Hess's law says that route gives the same ΔH.
