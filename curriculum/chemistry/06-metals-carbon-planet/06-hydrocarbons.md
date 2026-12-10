---
id: hydrocarbons
module: 06-metals-carbon-planet
title: 'Hydrocarbons: alkanes and alkenes'
summary: Ethane and ethene both have two carbons, yet one ripens mangoes and the other hardly reacts. One double bond makes the difference.
level: beginner
minutes: 8
requires: [carbon-compounds]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# Hydrocarbons: alkanes and alkenes

## Why this matters

Natural gas, LPG, petrol and candle wax are all made of compounds of only carbon and hydrogen. Two of the smallest, ethane and ethene, both have two carbon atoms. Yet ethene has two fewer hydrogens, ripens fruit and turns into plastic, while ethane hardly reacts at all. Learning to read one bond tells you which is which.

## Goals

1. Name the alkanes from 1 to 6 carbons and write their formula $\mathrm{C}_n\mathrm{H}_{2n+2}$ (ticks at step 2)
2. Explain how a C=C double bond lets ethene's carbons make four bonds (ticks at step 3)
3. Show why every alkene has the formula $\mathrm{C}_n\mathrm{H}_{2n}$ (ticks at step 4)
4. Tell an alkane from an alkene with bromine water (ticks at step 6)

## Misconceptions this lesson fixes

- **"Hydro" means water, so hydrocarbons contain water** → hydro- means hydrogen; a hydrocarbon has only C and H atoms (step 1).
- **Carbon makes only three bonds in ethene** → the two carbons share a double bond, which counts as two (step 3).
- **A double bond is stronger, so alkenes must be less reactive** → the second bond of the pair opens easily, so alkenes react more readily (step 6).
- **Two compounds with the same formula behave the same** → hexene and cyclohexane are both $\ce{C6H12}$, but only hexene decolourises bromine water (practice 5).

## Metrics (HUD)

| key       | label     | meaning                               |
| --------- | --------- | ------------------------------------- |
| carbons   | Carbons   | carbon atoms in the chain             |
| hydrogens | Hydrogens | hydrogen atoms in the molecule        |
| family    | Family    | alkane (single bonds) or alkene (C=C) |

Checked values (python3): alkanes $\mathrm{C}_n\mathrm{H}_{2n+2}$, n = 1…6 → 4, 6, 8, 10, 12, 14 H (methane, ethane, propane, butane, pentane, hexane); octane $\ce{C8H18}$ (2 × 8 + 2 = 18). Alkenes $\mathrm{C}_n\mathrm{H}_{2n}$, n = 2…6 → 4, 6, 8, 10, 12 H (ethene, propene, butene, pentene, hexene); 2n + 2 − 2 = 2n. Bonds on each ethene carbon: 2 (C=C) + 1 + 1 = 4. Bromine test equation $\ce{C6H12 + Br2 -> C6H12Br2}$: C 6 = 6, H 12 = 12, Br 2 = 2; for ethene $\ce{C2H4 + Br2 -> C2H4Br2}$: C 2, H 4, Br 2 on each side. Practice: $\ce{C5H12}$ (2 × 5 + 2), $\ce{C4H8}$ (2 × 4), $\ce{C7H16}$ is an alkane (2 × 7 + 2 = 16).

## Storyboard

### Step 1 · One bond apart · problem

**Title:** Two gases, two carbons: why so different?

**Scene:** Two `card`s (220 × 110): left (x 210, y 160) "$\ce{C2H6}$" with `text` under it "ethane: in natural gas", "burns, but hardly reacts otherwise"; right (x 590, y 160) "$\ce{C2H4}$" with "ethene: ripens mangoes", "reacts readily". Bottom: `text` "Same two carbons. Where did two hydrogens go?" (tone unknown).

**Body:**

A <b>hydrocarbon</b> is a compound made of only carbon and hydrogen. Natural gas, LPG, petrol and candle wax are all mixtures of hydrocarbons.

Ethane, $\ce{C2H6}$, is in natural gas. Ethene, $\ce{C2H4}$, is a gas fruit sellers use to ripen mangoes and bananas. Both have two carbons, but ethene has two fewer hydrogens and reacts far more readily. Why?

**Callout (concept):** Hydro- here means hydrogen, not water. A hydrocarbon has no oxygen and no water in it: only C and H atoms.

**Changes:** `+ ethane and ethene cards` · `+ the question`

**Metrics:** carbons = ? · hydrogens = ? · family = ?

### Step 2 · Name the chain · explore

**Title:** Alkanes: chains with only single bonds

**Scene:** The cards go. A straight carbon chain (`molecule`, letters mode, centred at x 400, y 220), each carbon with an H above and below and one H at each end (as in the last lesson). Above: `text` name and formula ("propane, $\ce{C3H8}$", tone result). Below: `text` "prop- = 3 carbons · -ane = single bonds only".

**Body:**

The chains you built in the last lesson have a family name: <b>alkanes</b>. Every bond in an alkane is a single bond.

Drag the slider. The start of each name counts the carbons: meth- 1, eth- 2, prop- 3, but- 4, pent- 5, hex- 6. The ending <b>-ane</b> names the family. An alkane has $2n + 2$ hydrogens, so its formula is $\mathrm{C}_n\mathrm{H}_{2n+2}$.

**Callout (tip):** The first four names are old ones you learn by using them. From five carbons on, the names come from Greek numbers: pent- (5), hex- (6), hept- (7), oct- (8).

**Changes:** `− the cards` · `+ an alkane chain` · `+ slider: number of carbons` · `+ the name and formula`

**Metrics:** carbons = 3 · hydrogens = 8 · family = alkane (live: 1 → methane, 4 H; 2 → ethane, 6; 3 → propane, 8; 4 → butane, 10; 5 → pentane, 12; 6 → hexane, 14)

**Interaction:** `slider`: carbons, 1–6 (starts at 3). The chain, the name, the formula and the metrics update.

### Step 3 · Two fewer H · predict

**Title:** How can ethene's carbons still make four bonds?

**Scene:** The chain goes. Left: ethane (`molecule`, letters, x 220, y 210), labelled "ethane, $\ce{C2H6}$". Right: ethene (`molecule`, letters, x 560, y 210): two C atoms 80 apart, each with two H atoms spread out at 45°, and **no line** between the carbons; a `text` "?" (tone unknown) sits in the gap. Label "ethene, $\ce{C2H4}$". After the reveal: the "?" goes, a double bond fades in between the carbons and `text` "each C: 2 + 1 + 1 = 4 bonds" (tone result) appears under ethene.

**Body:**

In ethane, each carbon has three hydrogens and one carbon neighbour: four bonds. In ethene, each carbon has only two hydrogens. Carbon always makes four bonds, so where is each carbon's fourth bond?

After the reveal:

The two carbons share <b>two pairs</b> of electrons: a <b>double bond</b>, written C=C. Each carbon now has 2 + 1 + 1 = 4 bonds.

Hydrocarbons with a C=C double bond are called <b>alkenes</b>. Their names end in <b>-ene</b>: ethene, propene, butene.

**Changes:** `− the long chain` · `+ ethane and ethene side by side` · `~ (after you answer) a double bond joins ethene's carbons`

**Metrics:** carbons = 2 · hydrogens = 4 · family = ? (after the reveal: family = alkene)

**Interaction:** `predict`: "Ethene, $\ce{C2H4}$, has only two hydrogens on each carbon. How does each carbon still make four bonds?" Choices: (a) "It doesn't: carbon makes only three bonds in ethene" (b) "The two carbons share a double bond" ✔ (c) "Each hydrogen bonds to both carbons" (d) "The carbon atoms become ions". Hint for (a): "Carbon makes four bonds in every compound. Look for a bond that could count twice." Hint for (c): "A hydrogen atom has only one electron to share, so it makes only one bond." Hint for (d): "Carbon shares rather than forming ions: losing or gaining four electrons costs too much energy."

### Step 4 · Lose two H · derive

**Title:** Every alkene has 2n hydrogens

**Scene:** Ethane and ethene go. Top: a 3-carbon chain (`molecule`, letters, x 290, y 115) drawn as propane, but the bond between the first two carbons is double and two hydrogens (below carbon 1 and below carbon 2) are faded ghosts with no bonds (`atomAlpha` 0.25), labelled `text` "2 H removed" (tone muted) below them. Label to the right: "propene, $\ce{C3H6}$". Below: a `panel` (x 120, y 235, w 560): "Alkane with n carbons: 2n + 2 H", "A C=C needs one more bond on each of 2 carbons", "So 2 hydrogens must go: 2n + 2 − 2 = 2n", "Alkene: n = 3 → 2 × 3 = 6 H → $\ce{C3H6}$" (highlighted).

**Body:**

Start with an alkane: $n$ carbons and $2n + 2$ hydrogens. To make a double bond, two neighbouring carbons each need one more bond, to each other.

So each of those two carbons gives up one hydrogen. An alkene has <b>$2n + 2 - 2 = 2n$</b> hydrogens: its formula is $\mathrm{C}_n\mathrm{H}_{2n}$. Propene has 3 carbons and 2 × 3 = 6 hydrogens: $\ce{C3H6}$.

**Callout (insight):** There is no alkene with one carbon: a double bond needs two carbons, so the alkenes start at ethene.

**Changes:** `− ethane and ethene` · `+ propene, with the two removed hydrogens as ghosts` · `+ the counting panel`

**Metrics:** carbons = 3 · hydrogens = 2n = 6 · family = alkene

### Step 5 · Two families · explore

**Title:** Alkanes and alkenes side by side

**Scene:** The panel and propene go. Top row: an alkane chain (`molecule`, letters, y 120) with its name and formula to the right (`text`, x 540, "butane, $\ce{C4H10}$"). Bottom row: the alkene with the same number of carbons (`molecule`, letters, y 310), double bond between the first two carbons, name to the right ("butene, $\ce{C4H8}$", tone result). A slider sets the carbons, 2 to 6 (starts at 4).

**Body:**

Drag the slider to compare the two families. For every number of carbons, the alkene has <b>two fewer hydrogens</b> than the alkane.

Each family is a <b>homologous series</b>: one general formula, and each member has one more $\ce{CH2}$ than the one before. Members of a series react in the same way, and their boiling points rise steadily as the chain grows.

**Callout (tip):** To name one, count the carbons for the start (but- = 4) and look at the bonds for the end: -ane for all single bonds, -ene for a C=C.

**Changes:** `~ propene becomes two chains: alkane above, alkene below` · `+ slider: number of carbons` · `+ both names and formulas`

**Metrics:** carbons = 4 · hydrogens = 10 and 8 · family = alkane and alkene (live: n → 2n + 2 and 2n)

**Interaction:** `slider`: carbons, 2–6 (starts at 4). Both chains, their names and formulas, and the metrics update.

### Step 6 · The bromine test · explore

**Title:** Orange to colourless: spotting a double bond

**Scene:** The chains go. Left: a test tube (`glass` tube, x 190, base y 360, w 50, h 200) half full of bromine water, shaken with the chosen liquid; label under it. Right: a model of what happens to the molecules (`molecule`, letters, x 520). A `toggle` switches between:

- **Hexane:** the tube stays orange ("hexane + bromine water: stays orange"); right: ethane (letters) labelled "only single bonds (ethane shown)"; `text` "saturated: no reaction" (tone muted).
- **Hexene:** the tube turns colourless ("hexene + bromine water: colourless"); right: ethene with a $\ce{Br2}$ molecule beside it becomes $\ce{C2H4Br2}$, one Br on each carbon and a single C–C bond, labelled "the C=C opens and Br adds (ethene shown)"; `text` "$\ce{C6H12 + Br2 -> C6H12Br2}$" (tone result).

**Body:**

Chemists test for a C=C double bond with <b>bromine water</b>, an orange solution. A few drops are shaken with each liquid. Switch between them.

Hexane stays orange: an alkane has only single bonds, so it is <b>saturated</b>, holding all the atoms it can. Hexene turns the bromine water colourless: one bond of the C=C opens and two bromine atoms add on. Alkenes are <b>unsaturated</b>.

Bromine water is harmful, so this is done with goggles and a few drops, by a teacher.

**Callout (warn):** A double bond is stronger than a single bond, yet alkenes react more readily than alkanes. The second bond of the pair opens more easily, so new atoms can add on.

**Changes:** `− the two chains` · `+ a test tube of bromine water` · `+ the molecules at the double bond` · `+ switch: hexane, hexene`

**Metrics:** carbons = 6 · hydrogens = 14 · family = alkane (hexene: hydrogens = 12 · family = alkene)

**Interaction:** `toggle`: "Hexane", "Hexene". The tube colour, the model molecules, the equation and the metrics update.

### Step 7 · Fuels and plastics · insight

**Title:** What each family is used for

**Scene:** The tube and molecules go. A `table` (x 30, y 60): name · formula · family · where you meet it. Rows: methane · $\ce{CH4}$ · alkane · biogas, CNG; propane · $\ce{C3H8}$ · alkane · LPG; butane · $\ce{C4H10}$ · alkane · LPG, lighters; octane · $\ce{C8H18}$ · alkane · petrol; ethene · $\ce{C2H4}$ · alkene · polythene bags, ripening fruit; propene · $\ce{C3H6}$ · alkene · plastic ropes and bottle caps.

**Body:**

Alkanes are not very reactive, but they burn well and give out lots of heat. That makes them good <b>fuels</b>: CNG, LPG and petrol are mostly alkanes.

Alkenes react more readily, so they are useful <b>building blocks</b>. Thousands of ethene molecules can join into one long chain to make polythene, the plastic of carry bags.

**Callout (concept):** Joining many small molecules into one giant chain is called polymerisation. You will meet plastics properly later in the course.

**Changes:** `− tube and molecules` · `+ table of six hydrocarbons and their uses`

**Metrics:** carbons = 1 to 8 · hydrogens = 4 to 18 · family = both

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The table goes. Left: ethane (`molecule`, letters, x 220, y 190), labelled "alkane: $\mathrm{C}_n\mathrm{H}_{2n+2}$". Right: ethene (x 580), labelled "alkene: $\mathrm{C}_n\mathrm{H}_{2n}$". Bottom: `text` "-ane: single bonds, saturated · -ene: C=C, unsaturated" (tone result).

**Body:**

- A <b>hydrocarbon</b> has only carbon and hydrogen atoms.
- <b>Alkanes</b> have only single bonds: $\mathrm{C}_n\mathrm{H}_{2n+2}$, named meth-, eth-, prop-, but- … + -ane.
- <b>Alkenes</b> have one C=C double bond: $\mathrm{C}_n\mathrm{H}_{2n}$, two fewer hydrogens, names ending in -ene.
- Alkenes are unsaturated: they turn orange bromine water colourless; alkanes don't.
- Alkanes make good fuels; alkenes are building blocks for plastics.

**Callout (next):** Next: crude oil, a black mixture of hundreds of hydrocarbons, and how a refinery sorts it into LPG, petrol and diesel.

**Changes:** `− table` · `+ ethane and ethene side by side`

**Metrics:** carbons = n · hydrogens = 2n + 2 or 2n · family = alkane or alkene

## Recap

- A hydrocarbon is a compound of only carbon and hydrogen.
- Alkanes have only single bonds; their formula is $\mathrm{C}_n\mathrm{H}_{2n+2}$ and their names end in -ane.
- Alkenes have one C=C double bond; their formula is $\mathrm{C}_n\mathrm{H}_{2n}$ and their names end in -ene.
- Bromine water turns from orange to colourless with an alkene (unsaturated), but not with an alkane (saturated).
- Alkanes are used as fuels; alkenes are used to make plastics.

## Practice

1. Name the alkane with 5 carbon atoms and write its formula. — **Answer:** pentane, $\ce{C5H12}$ — _Why:_ pent- means 5, and $2 \times 5 + 2 = 12$ hydrogens.
2. Write the formula of butene. — **Answer:** $\ce{C4H8}$ — _Why:_ but- means 4 carbons, and an alkene has $2 \times 4 = 8$ hydrogens.
3. Is $\ce{C7H16}$ an alkane or an alkene? — **Answer:** an alkane — _Why:_ $2 \times 7 + 2 = 16$, which fits $\mathrm{C}_n\mathrm{H}_{2n+2}$.
4. Why is there no alkene with only one carbon atom? — **Answer:** a double bond joins two carbon atoms — _Why:_ with one carbon there is no other carbon to make a C=C with.
5. Hexene and cyclohexane (a ring of six carbons, single bonds only) are both $\ce{C6H12}$. How could you tell them apart? — **Answer:** shake each with bromine water: hexene turns it colourless, cyclohexane leaves it orange — _Why:_ only hexene has a C=C double bond; the ring is saturated.

## Visuals needed

- `card`: ethane and ethene formulas.
- `molecule` (letters mode): straight alkane chains of 1–6 carbons; alkene chains of 2–6 carbons with the first C–C bond double; ethene with its C–C bond fading in (order 0 → 2); propene with two ghost hydrogens (`atomAlpha`); ethene + $\ce{Br2}$ as one 8-atom molecule so the Br atoms slide onto the carbons.
- `panel`: the $2n$ counting.
- `glass` (tube): bromine water, orange or colourless.
- `table`: six hydrocarbons and their uses.

## Next up

`crude-oil-and-fuels`: the alkanes you named are the main stuff in crude oil; next you see how a refinery separates them by boiling point.
