---
id: carbon-compounds
module: 06-metals-carbon-planet
title: 'Carbon: the element of life'
summary: Carbon is only 0.02 % of the Earth's crust, yet about 18 % of your body. Find out what lets one element build chains, rings and millions of compounds.
level: beginner
minutes: 8
requires: [covalent-bonding]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# Carbon: the element of life

## Why this matters

Carbon is rare in the ground: only about 0.02 % of the Earth's crust. Yet about 18 % of your body is carbon, and so is a big share of the food you eat, the LPG in the kitchen cylinder and the plastic of a water bottle. Scientists know of millions of carbon compounds, more than the compounds of all the other elements put together. Two simple facts about the carbon atom explain why.

## Goals

1. Explain why carbon forms four covalent bonds instead of ions (ticks at step 2)
2. Check that carbon makes four bonds in every compound, single or double (ticks at step 3)
3. See that carbon atoms join into long chains, and find the hydrogens in a chain: $2n + 2$ (ticks at step 5)
4. Explain how chains, branches and rings give carbon millions of compounds (ticks at step 6)

## Misconceptions this lesson fixes

- **Carbon makes ions like sodium or chlorine do** → losing or gaining four electrons costs far too much energy, so carbon shares (step 2).
- **A carbon atom with a double bond has fewer bonds** → each double bond counts as two: carbon in $\ce{CO2}$ still has four (step 3).
- **Carbon compounds can only be made by living things** → Wöhler made urea in a laboratory in 1828 (step 7).
- **The same atoms always make the same compound** → $\ce{C4H10}$ can be a straight chain or a branched one: two different compounds (step 6).

## Metrics (HUD)

| key       | label            | meaning                               |
| --------- | ---------------- | ------------------------------------- |
| bonds     | Bonds per carbon | how many bonds each carbon atom makes |
| carbons   | Carbons in a row | carbon atoms joined in the chain      |
| hydrogens | Hydrogens        | hydrogen atoms on the chain           |

Checked values: carbon (Z = 6) has shells 2, 4 (kit `shellsOf(6)`). Chain of $n$ carbons with single bonds holds $2n + 2$ hydrogens: n = 1…6 → 4, 6, 8, 10, 12, 14 ($\ce{CH4}$, $\ce{C2H6}$, $\ce{C3H8}$, $\ce{C4H10}$, $\ce{C5H12}$, $\ce{C6H14}$). Bond count check: n carbons × 4 = 4n bond ends; n − 1 C–C bonds use 2(n − 1); 4n − 2(n − 1) = 2n + 2. Earth's crust about 0.02 % carbon (NCERT); human body about 18 % carbon by mass. Wöhler made urea, $\ce{CO(NH2)2}$, in 1828.

## Storyboard

### Step 1 · Rare, but everywhere · problem

**Title:** Why does life build with carbon?

**Scene:** Two horizontal bars (`rect`s, 30 units per %): "Earth's crust" with a tiny sliver (0.02 %, drawn 3 units long) and "your body" with a long bar (18 %, 540 units, tone result), each labelled with its percentage. Above: `text` "How much of it is carbon?". Bottom: `text` "Rare in rock, yet a big part of every living thing. Why?" (tone unknown).

**Body:**

Only about <b>0.02 %</b> of the Earth's crust is carbon: two parts in every ten thousand. Yet about <b>18 %</b> of your body is carbon.

Sugar, rice, your hair, LPG, petrol, plastic and medicines are all built on carbon. Scientists know of millions of carbon compounds, more than all the other elements put together. What makes carbon so special?

**Callout (concept):** A carbon compound has carbon atoms in it, nearly always bonded to hydrogen. Chemists call most of them organic compounds.

**Changes:** `+ two bars: carbon in the crust and in your body` · `+ the question`

**Metrics:** bonds = ? · carbons = ? · hydrogens = ?

### Step 2 · Four to share · predict

**Title:** How does carbon get a full outer shell?

**Scene:** The bars go. Left: a carbon `atom` (x 230, y 210, shells 2, 4, nucleus "C"), labelled "carbon: 2, 4", with its 4 outer electrons highlighted. `text` "needs 8 in its outer shell". After the reveal: a methane `molecule` (letters mode) appears on the right (x 570), labelled "methane, $\ce{CH4}$", with `text` "4 shared pairs → 8 outer electrons".

**Body:**

Carbon has 6 electrons: 2 in the first shell and <b>4</b> in its outer shell. To be stable, like a noble gas, it needs 8 in its outer shell. How does it get them?

After the reveal:

Carbon <b>shares</b>. It makes four covalent bonds, each a pair of shared electrons. In methane, the gas in biogas and CNG, carbon shares one pair with each of four hydrogen atoms, so it has 8 outer electrons.

Because it always has four bonds to make, chemists say carbon has a <b>valency of 4</b>.

**Changes:** `+ carbon atom, 2, 4` · `~ (after you answer) methane: four shared pairs`

**Metrics:** bonds = ? · carbons = 1 · hydrogens = ? (after the reveal: bonds = 4 · hydrogens = 4)

**Interaction:** `predict`: "Carbon has 4 outer electrons. How does it get a full shell of 8?" Choices: (a) "It loses 4 electrons to become $\ce{C^4+}$" (b) "It gains 4 electrons to become $\ce{C^4-}$" (c) "It shares 4 pairs of electrons in covalent bonds" ✔ (d) "It doesn't need to: 4 is already enough". Hint for (a): "Pulling off four electrons takes a huge amount of energy: the six protons hold them tightly." Hint for (b): "Six protons can't hold on to ten electrons. Gaining four costs too much energy too." Hint for (d): "Atoms bond to reach a full outer shell. Four is only half of eight."

### Step 3 · Always four · explore

**Title:** Every carbon atom makes four bonds

**Scene:** The atom goes. A `molecule` in letters mode (x 400, y 200) chosen by a `toggle`, labelled with its name and formula. Under it: `text` counting the bonds on carbon (tone result).

- **Methane:** $\ce{CH4}$; "C: 1 + 1 + 1 + 1 = 4 bonds".
- **Carbon dioxide:** $\ce{CO2}$, O=C=O; "C: 2 + 2 = 4 bonds (two double bonds)".
- **Ethanol:** $\ce{C2H5OH}$; "each C: 4 bonds".

**Body:**

Switch between three carbon compounds and count the bonds on each carbon atom. A double bond is two shared pairs, so it counts as <b>two</b>.

Whatever it is joined to, hydrogen, oxygen or another carbon, every carbon atom ends up with exactly <b>four bonds</b>.

**Callout (warn):** A double bond is not one bond. In carbon dioxide, carbon has only two neighbours but still four bonds: two to each oxygen.

**Changes:** `− carbon atom and methane` · `+ one molecule at a time, with the bonds counted` · `+ switch: methane, carbon dioxide, ethanol`

**Metrics:** bonds = 4 · carbons = 1 (ethanol: 2) · hydrogens = 4 (carbon dioxide: 0; ethanol: 6)

**Interaction:** `toggle`: "Methane", "Carbon dioxide", "Ethanol". The molecule, its label and the bond count update.

### Step 4 · Carbon chains · explore

**Title:** Carbon atoms join into chains

**Scene:** The molecule changes to a straight chain of carbon atoms in letters mode (`molecule`, centred at x 400, y 210), each carbon with an H above and below and one H at each end. `text` above: the formula ($\ce{CH4}$, $\ce{C2H6}$ … $\ce{C6H14}$). A slider sets the number of carbons, 1 to 6 (starts at 3).

**Body:**

Carbon can also bond to <b>other carbon atoms</b>, and the C–C bond is strong. So carbon atoms link up into chains: 2, 3, 6, even thousands long.

Drag the slider to grow the chain. Each carbon still makes four bonds; the spare ones go to hydrogen atoms. This joining of an element to itself in chains is called <b>catenation</b>, and carbon is better at it than any other element.

**Callout (tip):** These chain compounds are fuels: methane (1 carbon) is in biogas, propane (3) and butane (4) are in LPG. You will name them properly in the next lesson.

**Changes:** `~ the molecule becomes a carbon chain` · `+ slider: number of carbons` · `+ the formula`

**Metrics:** bonds = 4 · carbons = 3 · hydrogens = 8 (live: 1 → 4, 2 → 6, 3 → 8, 4 → 10, 5 → 12, 6 → 14)

**Interaction:** `slider`: carbons, 1–6 (starts at 3). The chain, the formula and the metrics update.

### Step 5 · Count the H · derive

**Title:** A chain of n carbons holds 2n + 2 hydrogens

**Scene:** The chain is fixed at 4 carbons (butane), with the hydrogens above and below each carbon ringed blue and the two end hydrogens ringed orange (`atomTones`). Right side below: a `panel` (x 120, y 290, w 560): "Above and below each C: 2 × n", "One more at each end: + 2", "Hydrogens = 2n + 2", "n = 4: 2 × 4 + 2 = 10 → $\ce{C4H10}$" (highlighted).

**Body:**

Why does the number of hydrogens follow a pattern? Look at the chain. Every carbon has <b>one H above and one below</b>: that is 2 for each carbon, so $2n$ for $n$ carbons.

The two carbons at the ends each have one more H, because they have only one carbon neighbour. So the total is <b>$2n + 2$</b>. For butane, $n = 4$: $2 \times 4 + 2 = 10$, so it is $\ce{C4H10}$.

**Callout (insight):** Another way to see it: $n$ carbons have $4n$ bonds to make; the $n - 1$ C–C links use up $2(n - 1)$ of them; $4n - 2(n - 1) = 2n + 2$ are left for hydrogen.

**Changes:** `~ chain fixed at 4 carbons` · `~ hydrogens ringed: blue above and below, orange at the ends` · `+ the counting panel`

**Metrics:** bonds = 4 · carbons = 4 · hydrogens = 2n + 2 = 10

### Step 6 · Chains, branches, rings · insight

**Title:** Same atoms, different shapes, different compounds

**Scene:** The chain and panel go. Three carbon skeletons (`molecule`, letters mode, hydrogens not drawn): left "straight chain" (4 C in a zigzag, "butane, $\ce{C4H10}$"), middle "branched" (3 C in a line with 1 C off the middle, "methylpropane, $\ce{C4H10}$"), right "ring" (6 C in a hexagon, "cyclohexane, $\ce{C6H12}$"). `text` above: "carbon skeletons (H atoms not shown)". Bottom: `text` "Same formula $\ce{C4H10}$, two shapes: two different compounds".

**Body:**

Carbon chains don't have to be straight. They can <b>branch</b>, and they can close up into <b>rings</b>.

Four carbons and ten hydrogens can make a straight chain or a branched one. Both are $\ce{C4H10}$, but they are <b>two different compounds</b> that boil at different temperatures. Add longer chains, more branches, rings and other atoms such as oxygen and nitrogen, and the number of possible compounds runs into millions.

**Callout (concept):** Different compounds with the same formula are called isomers. You will meet them properly later in the course.

**Changes:** `− chain and panel` · `+ three carbon skeletons: chain, branch, ring`

**Metrics:** bonds = 4 · carbons = 4 to 6 · hydrogens = 10 to 12

### Step 7 · All around you · insight

**Title:** Carbon compounds in your day

**Scene:** The skeletons go. A `table` (x 40, y 50): compound · formula · where you meet it. Rows: methane · $\ce{CH4}$ · biogas, CNG; butane · $\ce{C4H10}$ · LPG cylinders; ethanol · $\ce{C2H5OH}$ · hand sanitiser; ethanoic acid · $\ce{CH3COOH}$ · vinegar; glucose · $\ce{C6H12O6}$ · fruit, energy for your cells; urea · $\ce{CO(NH2)2}$ · fertiliser.

**Body:**

Carbon compounds are everywhere: the fuel that cooks your food, the vinegar in pickles, the sugar in a mango, the fertiliser on a farm.

People once believed that carbon compounds could only be made by living things, with a special "life force". Then, in 1828, Friedrich Wöhler made urea in a laboratory from non-living chemicals.

**Callout (warn):** Carbon compounds do not have to come from living things. Today chemists make millions of them in laboratories and factories, from medicines to plastics.

**Changes:** `− skeletons` · `+ table of six everyday carbon compounds`

**Metrics:** bonds = 4 · carbons = 1 to 6 · hydrogens = 4 to 12

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The table goes. Left: the carbon `atom` (2, 4) small, labelled "4 outer electrons". Middle: a 3-carbon chain (letters mode), labelled "$\ce{C3H8}$". Right: the hexagon ring, labelled "ring". Bottom: `text` "4 bonds + chains = millions of compounds".

**Body:**

- Carbon has 4 outer electrons and <b>shares</b> them: it always makes <b>four covalent bonds</b>.
- A double bond counts as two: carbon in $\ce{CO2}$ still has four bonds.
- Carbon atoms bond to each other in <b>chains</b>, branches and rings (catenation).
- A single-bonded chain of $n$ carbons holds $2n + 2$ hydrogens: $\ce{C4H10}$.
- Four bonds plus chains give millions of compounds, made by living things and in laboratories.

**Callout (next):** Next: hydrocarbons, the compounds of only carbon and hydrogen. You will name the chains and meet alkenes with a double bond.

**Changes:** `− table` · `+ atom, chain and ring side by side`

**Metrics:** bonds = 4 · carbons = chains of any length · hydrogens = 2n + 2

## Recap

- Carbon has 4 outer electrons; it can't easily lose or gain four, so it shares them in four covalent bonds (valency 4).
- Single, double and triple bonds all count: carbon always ends up with four bonds.
- Carbon atoms join into chains, branches and rings: catenation.
- A chain of $n$ carbons with single bonds holds $2n + 2$ hydrogens.
- Carbon compounds can be made in a laboratory as well as by living things.

## Practice

1. How many electrons does carbon have in its outer shell, and how many bonds does it make? — **Answer:** 4 outer electrons; 4 bonds — _Why:_ each bond is one shared pair, and 4 + 4 shared = 8.
2. Why doesn't carbon form a $\ce{C^4+}$ ion? — **Answer:** removing four electrons takes far too much energy — _Why:_ the six protons hold the electrons tightly; sharing is much easier.
3. How many bonds does the carbon atom have in carbon dioxide, O=C=O? — **Answer:** 4 — _Why:_ two double bonds, and each double bond counts as two.
4. A chain of 5 carbon atoms has only single bonds. How many hydrogens does it hold? Write its formula. — **Answer:** 12; $\ce{C5H12}$ — _Why:_ $2 \times 5 + 2 = 12$.
5. Two bottles are both labelled $\ce{C4H10}$, but the liquids boil at different temperatures. How can this be? — **Answer:** they are different compounds with the same formula: one a straight chain, one branched — _Why:_ the same atoms can be joined in different shapes, and shape changes the properties.

## Visuals needed

- `rect`: the two percentage bars.
- `atom`: carbon, shells 2, 4.
- `molecule` (letters mode): methane, carbon dioxide, ethanol (presets); custom chains of 1–6 carbons with hydrogens; carbon skeletons (zigzag chain, branch, hexagon ring) without hydrogens; `atomTones` to ring the hydrogens.
- `panel`: the $2n + 2$ counting.
- `table`: six everyday carbon compounds.

## Next up

`hydrocarbons`: the chains you built are alkanes; next you name them and meet alkenes, chains with a carbon–carbon double bond.
