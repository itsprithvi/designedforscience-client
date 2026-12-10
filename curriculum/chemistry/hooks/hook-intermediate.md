---
id: hook-intermediate
module: hooks
title: A sip of water
summary: How many molecules are in one sip of water, and how long would it take to count them?
level: intermediate
minutes: 3
requires: []
curricula: [Hook for the Intermediate layer (Modules 07–14)]
---

# A sip of water

## Why this matters

Chemists can't see molecules, yet they count them every day, by weighing. The number in a single sip of water is so big it breaks every everyday comparison. The Intermediate layer turns that counting into a tool: moles, formulas, energy, rates, equilibrium and the first steps in organic chemistry.

## Metrics (HUD)

| key       | label         | meaning                                        |
| --------- | ------------- | ---------------------------------------------- |
| mass      | Water         | mass of water, in grams (1 g is 1 cm³)         |
| molecules | Molecules     | how many water molecules that is               |
| time      | Counting time | years to count them at one molecule per second |

## Storyboard

### Step 1 · The puzzle · problem

**Title:** Count the molecules in a sip

**Scene:** Left: a small beaker (`glass` beaker) with 18 cm³ of water, label "18 g of water". A zoom `circle` above-right of it with five water `molecule`s (ball model), labelled "molecules (a model)". Right: `text` "How many molecules? ?" and "Counting 1 per second: how long? ?" (tone `unknown`).

**Body:**

Take one big sip of water: <b>18 g</b>, which is 18 cm³ (a tablespoon and a bit). It is made of water molecules, $\ce{H2O}$, far too small to see.

How many molecules are in that sip? And if you counted them, <b>one every second</b>, without ever stopping, how long would it take?

**Changes:** `+ beaker of water` · `+ zoom with molecules` · `+ questions`

**Metrics:** mass = 18 g · molecules = ? · time = ?

### Step 2 · Your guess · predict

**Title:** How many molecules?

**Scene:** As step 1, with four answer cards on the right.

**Body:**

A drop of water is about 0.05 g. A sip is a few hundred drops. Make a guess.

**Interaction:** `predict`

- Question: "About how many molecules are in 18 g of water?"
- "A few thousand" — hint: "Molecules are far too small to see even with a good microscope. A few thousand of them would be far smaller than a drop."
- "About a billion (10⁹)" — hint: "A billion is big, but one water molecule is very light: a billion of them weigh only about 3 × 10⁻¹⁴ g."
- "As many as the grains of sand on all Earth's beaches" — hint: "Closer! Estimates for all beach sand are around 10¹⁸ to 10¹⁹ grains. The sip holds tens of thousands of times more than that."
- "About 6 × 10²³ (6 with 23 zeros)" ✓

**After the reveal:** "About <b>6.02 × 10²³</b> molecules: 602,000,000,000,000,000,000,000. Now see how long counting them would take."

**Changes:** `+ answer cards`

**Metrics:** mass = 18 g · molecules = ? · time = ?

### Step 3 · Start counting · explore

**Title:** Longer than the universe

**Scene:** Beaker on the left fills as the slider moves (fill ∝ mass, label "m g of water"). Right: three big readouts as `text`: "molecules: N" · "counting at 1 per second: T years" · "= k × the age of the universe". Under them a reference line: "the universe is about 13.8 billion years old".

**Body:**

Drag the slider to change the amount of water. The number of molecules grows in step with the mass: twice the water, twice the molecules.

Counting the 18 g sip at one molecule a second would take about <b>1.9 × 10¹⁶ years</b>. The universe is only about 13.8 billion years old, so that is <b>1.4 million times</b> its age.

**Interaction:** `slider` mass, 1–36 g, step 1, start 18.

**Changes:** `+ slider` · `+ readouts` · `− answer cards` · `− questions`

**Metrics:** mass = m g · molecules = m ÷ 18 × 6.02 × 10²³ (3 sf) · time = molecules ÷ 3.156 × 10⁷ s per year (2 sf)

Check values (1 year = 365.25 × 86,400 s = 3.156 × 10⁷ s): 1 g → 3.34 × 10²², 1.1 × 10¹⁵ years · 9 g → 3.01 × 10²³, 9.5 × 10¹⁵ years · 18 g → 6.02 × 10²³, 1.9 × 10¹⁶ years, 1.38 × 10⁶ × 13.8 × 10⁹ years · 36 g → 1.20 × 10²⁴, 3.8 × 10¹⁶ years.

### Step 4 · Why so many? · derive

**Title:** Molecules are very, very light

**Scene:** Beaker and readouts fade; zoom circle shows one large water `molecule` (ball model) with "H 1.0 · O 16.0 · H 1.0" under it, and "like a dozen = 12, a mole is a count" below. Right: `panel`, lines revealed together: "$\ce{H2O}$: 1.0 + 16.0 + 1.0 = 18" · "1 unit = 1.66 × 10⁻²⁴ g" · "1 molecule = 18 × 1.66 × 10⁻²⁴ g" · "= 2.99 × 10⁻²³ g" · "18 g ÷ 2.99 × 10⁻²³ g" · "= 6.02 × 10²³ molecules". Under the panel: "6.02 × 10²³ = 1 mole" (tone `result`).

**Body:**

One unit on the relative-mass scale (about the mass of one hydrogen atom) is <b>1.66 × 10⁻²⁴ g</b>. A water molecule is 18 units, so it weighs 2.99 × 10⁻²³ g.

Divide 18 g by that tiny mass and you get <b>6.02 × 10²³</b>. Chemists call this many particles <b>one mole</b>. Weigh out the relative mass in grams (18 g of water, 12 g of carbon) and you always get one mole.

**Callout (warn):** "A mole is a weight" is the trap. A mole is a <b>count</b>, like a dozen: 6.02 × 10²³ things. A mole of water weighs 18 g and a mole of iron weighs 55.8 g, but both hold the same number of particles.

**Changes:** `− beaker and readouts` · `+ one big molecule` · `+ panel`

**Metrics:** mass = 18 g · molecules = 6.02 × 10²³ · time = 1.9 × 10¹⁶ years

Check: 18 × 1.66 × 10⁻²⁴ = 2.988 × 10⁻²³ ≈ 2.99 × 10⁻²³; 18 ÷ 2.988 × 10⁻²³ = 6.024 × 10²³ ≈ 6.02 × 10²³.

### Step 5 · Your Intermediate path · recap

**Title:** What you'll learn next

**Scene:** Module cards in two rows of four: "07 The mole and stoichiometry" · "08 Atomic structure" · "09 Bonding and shape" · "10 States and solutions" · "11 Energetics" · "12 Kinetics and equilibrium" · "13 Ionic equilibria and electrochemistry" · "14 Organic foundations". Under them: `text` "18 g of water = 1 mole = 6.02 × 10²³ molecules" (tone `result`).

**Body:**

You just counted particles by weighing them. That one idea, the mole, runs through the whole Intermediate layer: reacting masses, atomic structure, bonding and shape, energy, rates and equilibrium, acids and cells, and organic molecules.

<b>You can't see a molecule, but you can count them by weighing.</b>

**Callout (next):** Start by counting atoms by weighing them.

**Changes:** `− panel` · `− molecule` · `+ module cards`

**Metrics:** mass = 18 g · molecules = 6.02 × 10²³ · time = 1.9 × 10¹⁶ years

## Visuals needed

- Beaker from `glass`, water molecules from the `molecule` preset `water`, zoom ring from `circle`.
- Big readouts from `text` (numbers in scientific notation with superscripts).
- Module cards (as in the physics hooks).
