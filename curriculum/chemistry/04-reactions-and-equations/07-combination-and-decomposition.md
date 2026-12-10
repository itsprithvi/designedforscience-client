---
id: combination-and-decomposition
module: 04-reactions-and-equations
title: Combination and decomposition
summary: Chuna for whitewash is made in two steps: heat breaks limestone apart, and water joins up with what is left. Learn to spot reactions that join and reactions that split.
level: beginner
minutes: 8
requires: [balancing-equations]
curricula: [CBSE 10, ICSE 9, TN 10, IGCSE]
---

# Combination and decomposition

## Why this matters

Before Diwali, many homes are whitewashed with chuna. It is made in two reactions: heat breaks limestone apart into quicklime, and quicklime joins up with water. Thousands of reactions follow one of these two patterns, joining or splitting, and once you can spot them you can predict what a reaction makes and what it needs.

## Goals

1. Recognise a combination reaction: many substances make one (ticks at step 2)
2. Recognise a decomposition reaction: one substance makes many (ticks at step 3)
3. Explain why decompositions usually need energy put in (ticks at step 4)
4. Sort reactions by counting the substances on each side (ticks at step 5)
5. Name heat, electricity and light as ways to split a compound (ticks at step 6)

## Misconceptions this lesson fixes

- **Heat is a reactant that joins on** → heat is energy, not a substance; with nothing added, one substance can only split (step 3).
- **Limestone loses mass when heated, so matter is destroyed** → carbon dioxide gas escapes; 100.1 g gives 56.1 g + 44.0 g (step 3).
- **The 2 in $\ce{2H2O}$ makes it two reactants** → coefficients count molecules of one substance (step 5).
- **Splitting a compound should release energy** → splitting is joining run backwards, so it needs the energy back (step 4).

## Metrics (HUD)

| key   | label                | meaning                                       |
| ----- | -------------------- | --------------------------------------------- |
| type  | Reaction type        | combination or decomposition                  |
| count | Reactants → products | how many substances on each side of the arrow |

Checked (python3, kit masses Ca 40.1, C 12.0, O 16.0): $\ce{CaCO3}$ = 40.1 + 12.0 + 48.0 = 100.1; $\ce{CaO}$ = 56.1; $\ce{CO2}$ = 44.0; 56.1 + 44.0 = 100.1 g. Atom counts: $\ce{CaO + H2O -> Ca(OH)2}$ (Ca 1, O 2, H 2); $\ce{CaCO3 -> CaO + CO2}$ (Ca 1, C 1, O 3); $\ce{2H2 + O2 -> 2H2O}$ and $\ce{2H2O -> 2H2 + O2}$ (H 4, O 2); $\ce{C + O2 -> CO2}$; $\ce{2Mg + O2 -> 2MgO}$; $\ce{N2 + 3H2 -> 2NH3}$ (N 2, H 6); $\ce{2AgCl -> 2Ag + Cl2}$; $\ce{CuCO3 -> CuO + CO2}$ (Cu 1, C 1, O 3); $\ce{2H2O2 -> 2H2O + O2}$ (H 4, O 4). Practice: $\ce{2Na + Cl2 -> 2NaCl}$; $\ce{ZnCO3 -> ZnO + CO2}$; $\ce{H2 + Cl2 -> 2HCl}$; $\ce{2NaCl -> 2Na + Cl2}$; $\ce{Ca(OH)2 + CO2 -> CaCO3 + H2O}$ (Ca 1, O 4, H 2, C 1).

## Storyboard

### Step 1 · Chuna for whitewash · problem

**Title:** Where does chuna come from?

**Scene:** Three `card`s in a row (y 190): "limestone" (x 130), "quicklime" (x 400), "slaked lime (chuna)" (x 670), with their formulas as `text` under them (y 255): $\ce{CaCO3}$, $\ce{CaO}$, $\ce{Ca(OH)2}$. Arrows (`segment`) between the cards, labelled above (y 140) "heat: ?" and "+ water: ?".

**Body:**

Before Diwali, many homes are whitewashed with chuna, slaked lime. Painters make it by pouring water onto lumps of quicklime, which hisses and gets very hot.

Quicklime itself is made by heating limestone in a kiln. Two reactions, one after the other. In one, things <b>join up</b>. In the other, something <b>breaks apart</b>. Which is which?

**Callout (tip):** Quicklime burns skin and eyes, especially when water is added. Painters wear gloves and goggles, and children should only watch.

**Changes:** `+ limestone, quicklime and slaked lime` · `+ heat and water arrows` · `+ the question`

**Metrics:** type = ? · count = ?

### Step 2 · Two become one · explore

**Title:** Quicklime and water join up

**Scene:** The cards go. One ball-and-stick `molecule` (centre x 400, y 200) holding Ca, O, O, H, H. Before: calcium oxide (Ca and O touching, no stick, because it is ionic) at the left, "+" (x 285), and a water molecule; labels "quicklime" and "water" (y 260). After: the atoms slide right into H–O–Ca–O–H (one O–H bond fades out of the water and a new one fades in on the other oxygen); label "slaked lime: one product" (x 590, y 260, tone `result`). Bottom: $\ce{CaO + H2O -> Ca(OH)2}$ (y 380, size 30; tone `result` after).

**Body:**

Switch from before to after. The calcium oxide and the water molecule come together, and their atoms end up in <b>one new substance</b>: calcium hydroxide, slaked lime.

Two reactants, one product. A reaction like this is called a <b>combination</b> reaction. In letters: $\ce{A + B -> AB}$.

**Callout (concept):** Combination reactions are also called synthesis reactions: “synthesis” means putting together.

**Changes:** `− the chain of cards` · `+ quicklime and a water molecule` · `+ toggle: before | after`

**Metrics:** type = ? (live: combination after) · count = 2 → ? (live: 2 → 1 after)

**Interaction:** `toggle`: before | after (starts at before). The atoms slide together; labels, equation tone and metrics update.

### Step 3 · Heating limestone · predict

**Title:** What does heat do to limestone?

**Scene:** The molecules go. Left: a `glass` tube (x 200, base y 295, h 160) with a pale solid at the bottom, `text` "limestone, heated strongly" above it (y 110), and a Bunsen `burner` (x 200, base y 425) with a small flame under it. Right: `text` "one substance: $\ce{CaCO3}$" (x 560, y 120) and a big "→ ?" (tone `unknown`). After the reveal: the "?" becomes $\ce{CaCO3 ->[heat] CaO + CO2}$ (y 200, tone `result`), with "100.1 g → 56.1 g + 44.0 g" (y 270) and "the gas escapes, so the solid gets lighter" (y 320, tone `muted`).

**Body:**

Limestone is calcium carbonate, $\ce{CaCO3}$. It is heated strongly in a kiln, with nothing else added. What comes out?

After the reveal:

The limestone <b>breaks apart</b> into quicklime and carbon dioxide gas: $\ce{CaCO3 ->[heat] CaO + CO2}$.

One reactant, two products. This is a <b>decomposition</b> reaction: $\ce{AB -> A + B}$. No mass is lost: 100.1 g of limestone gives 56.1 g of quicklime and 44.0 g of carbon dioxide.

**Callout (warn):** Heat is not a substance, so it is not a reactant. It is energy, written over the arrow. With nothing else added, one substance can only split up.

**Changes:** `− the molecules` · `+ limestone heated in a tube` · `~ (after you answer) the equation and the masses`

**Metrics:** type = ? (after the reveal: decomposition) · count = 1 → ? (after the reveal: 1 → 2)

**Interaction:** `predict`: "Limestone is heated strongly, with nothing added. What happens?" Choices: (a) "Nothing new forms: it only gets hot" (b) "It splits into quicklime and carbon dioxide gas" ✔ (c) "It joins with the heat to make a bigger compound" (d) "Part of it is destroyed, so it weighs less". Hint for (a): "The white solid left behind reacts with water and gets hot; limestone doesn’t. So it is a new substance." Hint for (c): "Heat is energy, not a substance. There is nothing for the limestone to join with." Hint for (d): "It does weigh less, but nothing is destroyed: a gas escapes into the air."

### Step 4 · Opposites · derive

**Title:** Why splitting needs energy

**Scene:** The tube and burner go. Two `panel`s: left (x 40, y 70, w 340) "Combination": "many → one", $\ce{A + B -> AB}$, $\ce{2H2 + O2 -> 2H2O}$, "gives out energy" (highlighted); right (x 420, w 340) "Decomposition": "one → many", $\ce{AB -> A + B}$, $\ce{2H2O -> 2H2 + O2}$, "needs energy put in" (highlighted). Under them: `text` "Same atoms, opposite direction" (y 340) and "energy out when joining = energy in to split" (y 385, tone `result`).

**Body:**

Hydrogen burns in oxygen to make water and gives out energy as heat and light. Run it backwards and water splits into hydrogen and oxygen. The <b>same atoms</b>, in the opposite direction.

Energy can’t be made or destroyed. So the energy given out when the atoms join is exactly the energy you must <b>put back in</b> to split them. That is why most decompositions need heat, electricity or light.

**Callout (insight):** Most combinations give out energy, so most decompositions take energy in. Count the substances to name the type: many → one is combination, one → many is decomposition.

**Changes:** `− tube and burner` · `+ combination panel` · `+ decomposition panel` · `+ the energy rule`

**Metrics:** type = combination ⇄ decomposition · count = 2 → 1, 1 → 2

### Step 5 · Sort the reactions · explore

**Title:** Which of these are decompositions?

**Scene:** The panels go. Six `card`s (w 220, h 62) in a 3 × 2 grid (x 150, 400, 650; y 130, 260): $\ce{C + O2 -> CO2}$, $\ce{2H2O -> 2H2 + O2}$, $\ce{2Mg + O2 -> 2MgO}$, $\ce{2AgCl -> 2Ag + Cl2}$, $\ce{N2 + 3H2 -> 2NH3}$, $\ce{CuCO3 -> CuO + CO2}$. Bottom `text` "Count the substances on each side." (y 400, tone `muted`). Tapped cards turn orange. After the answer: the three decompositions turn green, and every card gets a note under it: "decomposition: 1 → 2" or "combination: 2 → 1".

**Body:**

Tap every reaction where <b>one substance</b> splits into two or more. Count the substances on each side of the arrow; the numbers in front don’t matter.

After the reveal:

Water, silver chloride and copper carbonate each break apart: one reactant, two products. The other three are combinations: two reactants, one product.

**Callout (tip):** The 2 in $\ce{2H2O}$ counts molecules of one substance. It is still one reactant.

**Changes:** `− the two panels` · `+ six reactions to sort` · `~ (after you answer) the three decompositions turn green`

**Metrics:** type = ? (after: 3 decompositions) · count = ? (after: 1 → 2 each)

**Interaction:** `tap` (many), answer: the water, silver chloride and copper carbonate cards. Hint for carbon: "Carbon and oxygen join into one product: a combination." Hint for magnesium: "Two reactants, one product. The 2s count particles, not substances." Hint for ammonia: "Nitrogen and hydrogen join into ammonia: a combination."

### Step 6 · Three ways to split · explore

**Title:** Heat, electricity or light

**Scene:** The cards go. Left, a picture for the chosen energy; right, a `panel` (x 450, y 110, w 330) and the equation as `text` (x 600, y 300, tone `result`):

- **Heat:** a `glass` tube with a black solid above a Bunsen `burner`, `text` "was green, now black"; panel "Energy: heat", "Green copper carbonate", "turns into black copper oxide"; $\ce{CuCO3 ->[heat] CuO + CO2}$.
- **Electricity:** a `glass` beaker of water with two upturned tubes (`rect`s), the hydrogen tube with twice as much gas as the oxygen tube, wires (open `polygon`) to a battery (`rect`), labels "hydrogen", "oxygen", "battery"; panel "Energy: electricity", "Water splits into two gases", "twice as much hydrogen"; $\ce{2H2O ->[electricity] 2H2 + O2}$.
- **Light:** a sun (`circle`) with rays (`segment`s) shining on a dish (`polygon`) of grey solid, `text` "silver chloride in sunlight"; panel "Energy: light", "White silver chloride", "turns grey in sunlight"; $\ce{2AgCl ->[light] 2Ag + Cl2}$.

**Body:**

A decomposition needs energy, and it can come in three forms. Switch between them.

Heat splits copper carbonate. An <b>electric current</b> splits water into hydrogen and oxygen. <b>Light</b> splits silver chloride, which is how old black-and-white photographs were made.

**Callout (insight):** In the water cell, twice as much hydrogen collects as oxygen: the 2 in $\ce{2H2}$ and the 1 in $\ce{O2}$, seen as gas.

**Changes:** `− the six cards` · `+ the picture for each energy` · `+ panel and equation` · `+ toggle: heat | electricity | light`

**Metrics:** type = decomposition · count = 1 → 2

**Interaction:** `toggle`: heat | electricity | light (starts at heat). Picture, panel and equation change.

### Step 7 · Your turn · technique

**Title:** Balance a decomposition

**Scene:** The picture and panel go. Left: a `glass` conical flask of hydrogen peroxide with bubbles (x 180, base y 330), `text` "oxygen bubbles" above it. Right: `text` "H₂O₂ → H₂O + O₂: not balanced" (x 530, y 110, tone `error`) and a count `table` (x 410, y 160): "H | 2 | 2", "O | 2 | 3" (the O row red). After the answer: $\ce{2H2O2 -> 2H2O + O2}$ (tone `result`) and the table "H | 4 | 4", "O | 4 | 4".

**Body:**

Hydrogen peroxide, a mild antiseptic, slowly decomposes into water and oxygen. That is why it is sold in dark bottles: light speeds it up.

$\ce{H2O2}$ → $\ce{H2O}$ + $\ce{O2}$ is not balanced. What smallest number goes in front of both $\ce{H2O2}$ and $\ce{H2O}$?

**Callout (tip):** Leave the element on its own, $\ce{O2}$, until last, and count again at the end.

**Changes:** `− picture and panel` · `+ fizzing hydrogen peroxide` · `+ atom count table` · `~ (after you answer) the balanced equation`

**Metrics:** type = decomposition · count = 1 → 2

**Interaction:** `input`: "Number in front of H₂O₂ and H₂O" Answer 2. Hint for 1: "With 1, oxygen is 2 on the left and 3 on the right." Hint for 4: "4 balances too, but it is not the smallest. Divide by 2." Any other answer: "Try 2: then each side has 4 hydrogen and 4 oxygen atoms."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The flask and table go. The chain of cards from step 1 returns, with the arrow labels now "heat: decomposition" and "+ water: combination". Under it: $\ce{CaCO3 ->[heat] CaO + CO2}$ (y 330) and $\ce{CaO + H2O -> Ca(OH)2}$ (y 380).

**Body:**

- <b>Combination</b>: two or more substances join into one, $\ce{A + B -> AB}$.
- <b>Decomposition</b>: one substance splits into two or more, $\ce{AB -> A + B}$.
- Count substances, not coefficients, to tell them apart.
- A decomposition is a combination run backwards, so it needs the energy back: heat, electricity or light.
- Chuna: heat splits limestone into quicklime, then quicklime and water join.

**Callout (next):** Next: reactions where one element pushes another out of its compound and takes its place.

**Changes:** `− tube and table` · `+ the chuna chain, both types named`

**Metrics:** type = combination, decomposition · count = many → 1, 1 → many

## Recap

- Combination: many reactants, one product ($\ce{A + B -> AB}$).
- Decomposition: one reactant, many products ($\ce{AB -> A + B}$).
- Count substances, not coefficients.
- Decompositions usually need energy: heat, electricity or light.

## Practice

1. Is $\ce{2Na + Cl2 -> 2NaCl}$ a combination or a decomposition? — **Answer:** combination — _Why:_ two reactants make one product.
2. Zinc carbonate is heated: $\ce{ZnCO3 -> ZnO + CO2}$. Which type is it, and what supplies the energy? — **Answer:** decomposition, by heat — _Why:_ one reactant gives two products.
3. Balance $\ce{H2 + Cl2 -> HCl}$ and name the type. — **Answer:** $\ce{H2 + Cl2 -> 2HCl}$, combination — _Why:_ 2 H and 2 Cl on the left need 2HCl; two reactants, one product.
4. An electric current splits molten sodium chloride into sodium and chlorine. Balance $\ce{NaCl -> Na + Cl2}$ and name the type. — **Answer:** $\ce{2NaCl -> 2Na + Cl2}$, decomposition by electricity — _Why:_ $\ce{Cl2}$ needs 2NaCl, which gives 2Na.
5. On the wall, whitewash slowly reacts with carbon dioxide from the air: $\ce{Ca(OH)2 + CO2 -> CaCO3 + H2O}$. Is this a combination, a decomposition, or neither? — **Answer:** neither — _Why:_ two reactants and two products: nothing joins into one product or splits from one reactant. (It turns the whitewash back into shiny calcium carbonate.)

## Visuals needed

- `card`: the chuna chain; six reactions to tap.
- `molecule`: one entity with Ca, O, O, H, H whose atoms slide from CaO + H₂O to Ca(OH)₂ (union bond list, orders 0 ↔ 1; Ca–O ionic, touching without a stick).
- `glass` + `burner`: limestone and copper carbonate heated in a tube; beaker for the water cell; conical flask of hydrogen peroxide.
- Built from math-2d: the electrolysis cell (`rect` tubes and battery, `polygon` wires) and the sunlit dish (`circle` sun, `segment` rays, `polygon` dish).
- `panel`: combination vs decomposition; facts for each energy. `table`: atom counts.

## Next up

`displacement-reactions`: after joining and splitting comes swapping, where a more reactive metal pushes a less reactive one out of its compound.
