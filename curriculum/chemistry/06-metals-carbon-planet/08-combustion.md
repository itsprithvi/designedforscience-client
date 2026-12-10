---
id: combustion
module: 06-metals-carbon-planet
title: 'Burning: complete and incomplete combustion'
summary: A blue gas flame cooks clean; a yellow one blackens the pan and can make a poison you can't smell. Follow the atoms to see why.
level: beginner
minutes: 9
requires: [hydrocarbons, exothermic-and-endothermic]
curricula: [CBSE 8, CBSE 10, ICSE 8, IGCSE]
---

# Burning: complete and incomplete combustion

## Why this matters

A gas stove with a blue flame cooks fast and keeps the pans clean. A clogged burner gives a lazy yellow flame that leaves black soot on the bottom of the pan, and in a closed room it can make carbon monoxide, a poison with no colour and no smell. The difference is how much oxygen reaches the fuel, and you can follow it atom by atom.

## Goals

1. Say where the atoms of a fuel go when it burns, and that burning is exothermic (ticks at step 2)
2. Balance the equation for complete combustion and check that mass is conserved (ticks at step 3)
3. Describe incomplete combustion and its products, carbon monoxide and soot (ticks at step 4)
4. Explain why carbon monoxide is dangerous and how to stay safe (ticks at step 5)
5. Test for the products of burning: water and carbon dioxide (ticks at step 6)

## Misconceptions this lesson fixes

- **Burning destroys matter, turning it into heat and light** → every atom is still there, in carbon dioxide and water (step 2).
- **The products of burning weigh less than the fuel** → they weigh more than the fuel, because they include oxygen from the air: 16.0 + 64.0 = 44.0 + 36.0 (step 3).
- **A yellow flame is only a different colour** → it means incomplete combustion: soot, carbon monoxide and less heat (steps 4 and 7).
- **You would notice carbon monoxide** → it has no colour, smell or taste (step 5).

## Metrics (HUD)

| key      | label          | meaning                                          |
| -------- | -------------- | ------------------------------------------------ |
| o2       | O₂ per methane | oxygen molecules that react with each $\ce{CH4}$ |
| products | Products       | what the burning makes                           |
| energy   | Heat from 1 g  | heat given out by burning 1 g of methane         |

Checked values (python3, kit masses C 12.0, H 1.0, O 16.0): $\ce{CH4}$ = 16.0, $\ce{O2}$ = 32.0, $\ce{CO2}$ = 44.0, $\ce{H2O}$ = 18.0. $\ce{CH4 + 2O2 -> CO2 + 2H2O}$: C 1 = 1, H 4 = 4, O 4 = 2 + 2; mass 16.0 + 64.0 = 80.0 = 44.0 + 36.0. $\ce{2CH4 + 3O2 -> 2CO + 4H2O}$: C 2 = 2, H 8 = 8, O 6 = 2 + 4. $\ce{CH4 + O2 -> C + 2H2O}$: C 1, H 4, O 2 each side. O₂ per methane: 2, 3 ÷ 2 = 1.5, 1. Heat (data-book enthalpies, liquid water, the same −890 kJ/mol used in the thermodynamics lessons): complete 890 ÷ 16.0 = 55.6 ≈ 56 kJ/g; to CO 890 − 283 = 607 kJ/mol → 37.9 ≈ 38 kJ/g; to soot 890 − 393.5 = 496.5 kJ/mol → 31.0 ≈ 31 kJ/g. Carbon monoxide binds haemoglobin about 200 times more strongly than oxygen. Practice: $\ce{C3H8 + 5O2 -> 3CO2 + 4H2O}$ (C 3, H 8, O 10 each side).

## Storyboard

### Step 1 · Blue or yellow? · problem

**Title:** Same gas, same burner: why does the flame change?

**Scene:** Two Bunsen burners (`burner`, base y 400): left (x 230) air hole open, roaring blue flame, labelled "air hole open: blue"; right (x 570) air hole closed, yellow flame, labelled "air hole closed: yellow". Over the right flame, a cold dish (`rect`) with a black layer of soot under it (`rect`, tone ink). Top: `text` "Same gas. Why does the flame change colour?" (tone unknown).

**Body:**

On a gas stove the flame is blue and the pans stay clean. Close the air hole of a Bunsen burner, or let a stove clog up, and the flame turns yellow and leaves black <b>soot</b> on anything above it.

Both flames burn the same gas, methane, the main gas in piped natural gas and biogas. What is different, and does it matter?

**Callout (concept):** Combustion is the chemical name for burning: a fuel reacting with oxygen and giving out heat and light.

**Changes:** `+ two Bunsen burners, blue and yellow` · `+ a sooty dish over the yellow flame` · `+ the question`

**Metrics:** o2 = ? · products = ? · energy = ?

### Step 2 · Where do atoms go? · predict

**Title:** When gas burns, what happens to its atoms?

**Scene:** The burners go. Ball-and-stick atoms (one 9-atom `molecule`, ball mode, centred at x 400, y 200): a methane molecule and two oxygen molecules in a row with `text` "+" signs between them. Below: `text` "methane + oxygen → ?" and "9 atoms". After the reveal, the same atoms slide to new partners: one carbon dioxide and two water molecules, the equation $\ce{CH4 + 2O2 -> CO2 + 2H2O}$ (tone result) and "9 atoms before, 9 atoms after".

**Body:**

When methane burns, the gas seems to disappear: nothing is left in the burner. Here is one methane molecule and the oxygen it reacts with. What happens to the atoms?

After the reveal:

Every atom is still there. The carbon joins two oxygen atoms to make <b>carbon dioxide</b>; the hydrogens join oxygen to make <b>water</b>, as steam. Both are invisible gases, so the fuel seems to vanish.

Making the new bonds gives out more energy than breaking the old ones took in, so burning is <b>exothermic</b>: it releases heat and light.

**Changes:** `− the burners` · `+ one methane and two oxygen molecules` · `~ (after you answer) the atoms regroup into carbon dioxide and water`

**Metrics:** o2 = ? · products = ? · energy = ? (after the reveal: o2 = 2 · products = CO₂ + H₂O)

**Interaction:** `predict`: "When methane burns, the gas seems to disappear. What happens to its atoms?" Choices: (a) "They are destroyed: burning turns matter into heat and light" (b) "They join with oxygen from the air to make new gases" ✔ (c) "They turn into smoke and ash that stay in the burner" (d) "They escape unchanged as methane". Hint for (a): "Atoms are never destroyed in a chemical reaction. Count them before and after." Hint for (c): "A clean blue gas flame leaves no ash at all. The products are invisible gases." Hint for (d): "Then there would be no heat: the heat comes from a reaction that makes new substances."

### Step 3 · Count and weigh · derive

**Title:** The atoms balance, so the masses balance

**Scene:** The atoms go. Top: `text` $\ce{CH4 + 2O2 -> CO2 + 2H2O}$. Left: a `table` (x 40, y 110): atom · left · right; C · 1 · 1; H · 4 · 2 × 2 = 4; O · 2 × 2 = 4 · 2 + 2 = 4. Right: a `panel` (x 380, y 110, w 390): "$\ce{CH4}$ = 12.0 + 4 × 1.0 = 16.0", "$\ce{2O2}$ = 2 × 32.0 = 64.0", "$\ce{CO2}$ = 12.0 + 2 × 16.0 = 44.0", "$\ce{2H2O}$ = 2 × 18.0 = 36.0", "16.0 + 64.0 = 80.0 = 44.0 + 36.0" (highlighted). Bottom: `text` "complete combustion: hydrocarbon + oxygen → carbon dioxide + water" (tone result).

**Body:**

First check the equation balances. Count each kind of atom on both sides: 1 carbon, 4 hydrogen and 4 oxygen on the left, and the same on the right.

Now weigh, using relative masses C = 12.0, H = 1.0, O = 16.0. Before: 16.0 + 64.0 = <b>80.0</b>. After: 44.0 + 36.0 = <b>80.0</b>. Mass is conserved. The products weigh more than the fuel only because they include oxygen taken from the air.

**Callout (insight):** With plenty of oxygen, any hydrocarbon burns to only carbon dioxide and water. This is complete combustion.

**Changes:** `− the atoms` · `+ the equation, the atom count and the mass check`

**Metrics:** o2 = 2 · products = CO₂ + H₂O · energy = ?

### Step 4 · Turn down the air · explore

**Title:** Too little oxygen: carbon monoxide and soot

**Scene:** The table and panel go. Left: one Bunsen burner (`burner`, x 200, base y 400) under a cold dish (`rect`). Right (x 520): `text` lines: the equation (tone result), "O₂ per methane: …", "makes: …", "flame: …". A `toggle` switches the air supply:

- **Plenty of air:** air hole open, blue flame; $\ce{CH4 + 2O2 -> CO2 + 2H2O}$; O₂ per methane 2; "makes: carbon dioxide and water"; "flame: blue, clean"; no soot.
- **Less air:** air hole closed, yellow flame; $\ce{2CH4 + 3O2 -> 2CO + 4H2O}$; 1.5; "makes: carbon monoxide (poison) and water"; "flame: yellow"; a thin soot layer on the dish.
- **Very little air:** air hole closed, smaller yellow flame; $\ce{CH4 + O2 -> C + 2H2O}$; 1; "makes: soot (carbon) and water"; "flame: yellow, sooty"; a thick soot layer.

**Body:**

Switch the air supply. With plenty of oxygen, every carbon atom ends up in carbon dioxide: <b>complete combustion</b>.

With less oxygen there isn't enough to go round. Some carbon ends up as <b>carbon monoxide</b>, CO, with only one oxygen, or as <b>soot</b>, bare carbon. This is <b>incomplete combustion</b>. Tiny glowing specks of soot are what make a flame yellow.

**Callout (tip):** Check each equation: every one balances. Only the share of oxygen changes: 2, 1.5 or 1 oxygen molecule for each methane.

**Changes:** `− table and panel` · `+ a burner under a cold dish` · `+ switch: plenty of air, less air, very little air` · `+ the equation for each`

**Metrics:** o2 = 2 · products = CO₂ + H₂O · energy = ? (less air: 1.5 · CO + H₂O; very little air: 1 · C + H₂O)

**Interaction:** `toggle`: "Plenty of air", "Less air", "Very little air". The flame, the soot, the equation, the text and the metrics update.

### Step 5 · The silent poison · insight

**Title:** Why carbon monoxide kills

**Scene:** The burner goes. Two red blood cells (`circle`s, r 75, tone error) with `text` "haemoglobin" inside. Left (x 220, y 200): two $\ce{O2}$ molecules (`molecule`, ball) sit on its edge; label "carries oxygen round your body". Right (x 580): two CO molecules (`molecule`, ball) stuck on its edge; label "CO sticks: no room for oxygen" (tone error).

**Body:**

Carbon monoxide has <b>no colour, no smell and no taste</b>. You cannot tell it is there.

In your blood, oxygen rides on haemoglobin, a substance in red blood cells. Carbon monoxide sticks to haemoglobin about <b>200 times</b> more strongly than oxygen, and stays stuck. So the blood carries less and less oxygen: first headache and sleepiness, and with enough of it, death.

**Callout (warn):** Never burn charcoal in an angithi or sigri, or run a generator, in a closed room. Keep stoves and heaters where fresh air can reach them, and fit a carbon monoxide alarm.

**Changes:** `− the burner` · `+ two red blood cells: one carrying oxygen, one blocked by carbon monoxide`

**Metrics:** o2 = less than 2 · products = CO: poisonous · energy = ?

### Step 6 · Prove the products · prove

**Title:** Testing for water and carbon dioxide

**Scene:** The cells go. Left: a candle (`burner` candle, x 120, base y 400) under an upside-down funnel (two open `polygon`s). A pipe (open `polygon`) leads from the funnel to a test tube (`glass` tube, x 330) holding anhydrous copper(II) sulfate, now blue (`solid` 0.3), then to a test tube of limewater (x 560), now milky, then to a pump (`rect`, x 650–750) pulling the gases through. Under the tubes: "copper(II) sulfate" / "white → blue: water" and "limewater" / "clear → milky: $\ce{CO2}$".

**Body:**

To prove what burning makes, a pump draws the gases from a candle flame through two tubes. Candle wax is a hydrocarbon too.

In the first tube, white anhydrous copper(II) sulfate turns <b>blue</b>: water is there. In the second, limewater turns <b>milky</b>: carbon dioxide is there. So the wax burned to water and carbon dioxide, as the equation says.

Safety: a small candle on a heatproof mat, goggles on, hair and paper kept away.

**Callout (tip):** The same limewater test works on your breath. Breathe out gently through a straw into limewater and it turns milky: your cells use oxygen to turn food into carbon dioxide and water too.

**Changes:** `− the blood cells` · `+ candle, funnel, two test tubes and a pump`

**Metrics:** o2 = plenty · products = water and carbon dioxide · energy = ?

### Step 7 · Clean burning pays · insight

**Title:** Incomplete combustion wastes fuel

**Scene:** The apparatus goes. A bar `chart` (x 110, y 100, w 420, h 250): heat from 1 g of methane, "plenty of air" 56 kJ, "less air (CO)" 38 kJ, "very little (soot)" 31 kJ, values shown. Right (x 580): `text` lines "yellow flame:", "less heat", "soot on pans", "poisonous CO" (tone error).

**Body:**

Incomplete combustion wastes fuel. 1 g of methane gives about <b>56 kJ</b> of heat when it burns completely, but only about 38 kJ if it makes carbon monoxide, and about 31 kJ if it makes soot.

So a blue flame cooks faster, keeps pans clean and makes no poison. That is why burners are built to mix plenty of air into the gas, and why a yellow flame on a stove means it needs cleaning.

**Callout (concept):** Where 56 comes from: burning 1 mole of methane (16.0 g) completely gives out 890 kJ, and 890 ÷ 16.0 ≈ 56 kJ for each gram.

**Changes:** `− the apparatus` · `+ chart of heat from 1 g of methane in each case` · `+ the cost of a yellow flame`

**Metrics:** o2 = 2 / 1.5 / 1 · products = CO₂ / CO / C · energy = 56 / 38 / 31 kJ

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The chart goes. The two burners from step 1 return (same ids), each with its equation under it: left $\ce{CH4 + 2O2 -> CO2 + 2H2O}$ ("complete"), right $\ce{2CH4 + 3O2 -> 2CO + 4H2O}$ ("incomplete").

**Body:**

- <b>Combustion</b> is a fuel reacting with oxygen; it is exothermic, giving out heat and light.
- Atoms are not destroyed: they regroup, and the mass before equals the mass after.
- <b>Complete</b> combustion (plenty of oxygen) makes carbon dioxide and water: a blue flame.
- <b>Incomplete</b> combustion (too little oxygen) makes carbon monoxide or soot as well: a yellow flame and less heat.
- Carbon monoxide is a poison you can't see or smell: burn fuels only where fresh air can reach.
- Water turns white copper(II) sulfate blue; carbon dioxide turns limewater milky.

**Callout (next):** Next: the air itself, and what all this carbon dioxide and smoke does to the planet.

**Changes:** `− the chart` · `+ the two burners with their equations`

**Metrics:** o2 = 2 complete, less incomplete · products = CO₂ + H₂O, or CO and C · energy = up to 56 kJ per gram

## Recap

- Combustion: fuel + oxygen → new substances + heat and light (exothermic).
- Complete combustion of a hydrocarbon: carbon dioxide and water only; $\ce{CH4 + 2O2 -> CO2 + 2H2O}$.
- Mass is conserved: the products include the oxygen taken from the air.
- Incomplete combustion makes carbon monoxide (poisonous, invisible, no smell) and soot, and gives out less heat.
- Tests: water turns anhydrous copper(II) sulfate from white to blue; carbon dioxide turns limewater milky.

## Practice

1. Propane, $\ce{C3H8}$, burns completely. Name the products and balance the equation. — **Answer:** carbon dioxide and water; $\ce{C3H8 + 5O2 -> 3CO2 + 4H2O}$ — _Why:_ 3 C → 3 $\ce{CO2}$; 8 H → 4 $\ce{H2O}$; oxygen atoms on the right: 6 + 4 = 10, so 5 $\ce{O2}$.
2. Why is carbon monoxide so dangerous? — **Answer:** it has no colour or smell, and it sticks to haemoglobin so the blood can't carry oxygen — _Why:_ it binds about 200 times more strongly than oxygen.
3. A stove's flame has turned yellow and the bottom of the pan is going black. What is happening, and what should be done? — **Answer:** incomplete combustion is making soot; clean the burner so more air mixes in — _Why:_ with plenty of oxygen, the carbon burns to carbon dioxide instead of soot.
4. 16.0 g of methane burns completely in 64.0 g of oxygen. What total mass of carbon dioxide and water is made? — **Answer:** 80.0 g — _Why:_ mass is conserved: 16.0 + 64.0 = 80.0 g (44.0 g of $\ce{CO2}$ and 36.0 g of water).
5. Balance this equation for incomplete combustion: $\ce{CH4 + O2 -> CO + H2O}$. — **Answer:** $\ce{2CH4 + 3O2 -> 2CO + 4H2O}$ — _Why:_ each $\ce{CH4}$ gives 1 CO and 2 $\ce{H2O}$, which need 3 O atoms; that is 1.5 $\ce{O2}$, so double everything.

## Visuals needed

- `burner`: Bunsen with the air hole open (blue) or closed (yellow); candle.
- `molecule` (ball mode): one 9-atom molecule (C, 4 H, 4 O) whose positions and bond orders switch from $\ce{CH4 + 2O2}$ to $\ce{CO2 + 2H2O}$ so the atoms slide; $\ce{O2}$ and CO on the blood cells.
- `table` and `panel`: atom count and mass check.
- `glass` (tube): copper(II) sulfate turning blue, limewater turning milky.
- `chart`: heat from 1 g of methane in three cases.
- Funnel, pipes and pump (built from `polygon`s and `rect`s).

## Next up

`air-and-the-atmosphere`: burning fuels puts carbon dioxide, carbon monoxide, soot and other gases into the air; next you see what they do there.
