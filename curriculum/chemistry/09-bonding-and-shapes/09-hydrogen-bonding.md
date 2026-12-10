---
id: hydrogen-bonding
module: 09-bonding-and-shapes
title: 'Hydrogen bonds: why ice floats'
summary: Most solids sink in their own liquid, and water should boil far below zero. Hydrogen bonds explain both, and keep lakes alive in winter.
level: intermediate
minutes: 10
requires: [intermolecular-forces]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Hydrogen bonds: why ice floats

## Why this matters

Going by its size, water should be a gas at room temperature, boiling below −60 °C. It boils at 100 °C, and its solid floats on its liquid, which almost nothing else does. One special force between molecules, the hydrogen bond, explains both. It also holds DNA’s two strands together, shapes proteins and lets fish survive under frozen lakes.

## Goals

1. Spot the boiling points that break the trend: NH₃, H₂O and HF (ticks at step 2)
2. Say which molecules form hydrogen bonds, and why (ticks at step 4)
3. Count hydrogen bonds per molecule to compare H₂O, HF and NH₃ (ticks at step 5)
4. Explain why ice is less dense than water (ticks at step 6)

## Misconceptions this lesson fixes

- **A hydrogen bond is the covalent bond to hydrogen inside the molecule** → it is a pull between molecules, more than 20 times weaker than O–H (step 4).
- **Any molecule with hydrogen makes hydrogen bonds** → only H on N, O or F, with a lone pair on N, O or F to meet; methane follows the normal trend (steps 2 and 3).
- **The more electronegative the atom, the higher the boiling point: HF should beat water** → water makes 4 hydrogen bonds per molecule, HF only 2 (step 5).
- **Solids are always denser than their liquids** → ice’s hydrogen-bonded rings leave gaps (step 6).

## Metrics (HUD)

| key | label                        | meaning                                    |
| --- | ---------------------------- | ------------------------------------------ |
| bp  | Boils at                     | boiling point at 1 atm                     |
| hb  | Hydrogen bonds per molecule  | hydrogen bonds each molecule takes part in |
| dx  | Electronegativity difference | between H and the atom it is bonded to     |
| rho | Density                      | mass per cm³                               |

Checks (python3): boiling points (data book, whole degrees; CH₄ as in "What is chemistry?"): group 14 $\ce{CH4}$ −162, $\ce{SiH4}$ −112, $\ce{GeH4}$ −88, $\ce{SnH4}$ −52; group 15 $\ce{NH3}$ −33, $\ce{PH3}$ −88, $\ce{AsH3}$ −62, $\ce{SbH3}$ −17; group 16 $\ce{H2O}$ 100, $\ce{H2S}$ −60, $\ce{H2Se}$ −41, $\ce{H2Te}$ −2; group 17 $\ce{HF}$ 20, $\ce{HCl}$ −85, $\ce{HBr}$ −67, $\ce{HI}$ −35 °C. Electronegativity (as in "Polar bonds"): H 2.1, C 2.5, N 3.0, O 3.5, F 4.0, Cl 3.0; differences C–H 0.4, N–H 0.9, O–H 1.4, F–H 1.9. O–H bond length 96 pm (95.8) and enthalpy 460 kJ/mol (as in "Bond enthalpy"); hydrogen bond in water about 180 pm (175–197) and about 20 kJ/mol; $460 / 20 = 23$. Hydrogen bonds per molecule: H₂O $2 + 2 = 4$; HF gives 1, takes 1 = 2; NH₃ gives 1, takes 1 = 2. Densities: ice 0.92 g/cm³ (0.917 at 0 °C), water 1.00 g/cm³; $1 / 0.92 = 1.087$, $1 / 0.917 = 1.091$: about 9 % bigger. Water is densest at 4 °C (3.98 °C). Practice: ethanol O–H yes; methoxymethane no H on O; HCl no; hydrogen bonds in ethanol 2 per molecule on average (1 H to give).

## Storyboard

### Step 1 · Ice floats · problem

**Title:** Why does ice float?

**Scene:** Left: a beaker of water (`glass` beaker at (170, 370), fill 0.6, blue, "water") with an ice cube (`rect`) floating at the surface, "ice floats" (tone `result`) above it. Middle: a beaker of melted wax (`glass` at (380, 370), golden, "melted wax") with a lump of solid wax on the bottom, "solid wax sinks" (tone `error`). Right: `panel` "Densities" (x 500, y 110, w 275): "ice: 0.92 g/cm³", "water: 1.00 g/cm³", "most solids sink", "why is ice lighter?" (highlighted).

**Body:**

Drop an ice cube into water and it floats. Drop a lump of solid candle wax into melted wax and it sinks. Almost every solid sinks in its own liquid, because the solid’s particles pack closer.

Ice is the odd one out: 0.92 g/cm³ against 1.00 g/cm³ for water. Something holds water molecules <b>further apart</b> in ice than in the liquid. What?

**Callout (tip):** The ice half is safe to try at home. Melted wax is hot enough to burn, so the wax half needs an adult, with the wax melted in a bowl over hot water.

**Changes:** `+ ice floating in water` · `+ solid wax sunk in melted wax` · `+ densities`

**Metrics:** bp = ? · hb = ? · dx = ? · rho = ice 0.92 g/cm³

### Step 2 · Off the trend · explore

**Title:** Three boiling points that break the trend

**Scene:** The beakers go. Left: bar `chart` (x 70, y 90, w 380, h 260, −200 to 150 °C, ticks 50, "boiling point, °C") of the four hydrides of the chosen group, the first bar red (`error`) except in group 14. Right: `panel` "Down the group" (x 500, y 110, w 275), e.g. group 16: "$\ce{H2O}$: 100 °C", "expected: below −60 °C", "first one: far too high" (highlighted); group 14: "$\ce{CH4}$: −162 °C", "smallest: lowest", "follows the trend"; group 15: "$\ce{NH3}$: −33 °C", "expected: the lowest", "first one: far too high"; group 17: "$\ce{HF}$: 20 °C", "expected: below −85 °C", "first one: far too high".

**Body:**

Down a group, the hydrides get more electrons, so their London forces and boiling points should rise. Water, the smallest in group 16, should boil lowest, below −60 °C.

It boils at 100 °C. Switch between groups 14 to 17. Only group 14 follows the rule all the way. $\ce{NH3}$, $\ce{H2O}$ and $\ce{HF}$ boil <b>far higher</b> than their size says.

**Callout (concept):** A hydride is a compound of an element with hydrogen, such as $\ce{H2S}$ or $\ce{CH4}$.

**Changes:** `− the beakers` · `+ boiling points of four hydrides` · `+ switch: group 14 to 17`

**Metrics:** bp = 100 °C · hb = ? · dx = 1.4 · rho = – (live: group 14 −162 °C, 0.4; group 15 −33 °C, 0.9; group 17 20 °C, 1.9)

**Interaction:** `toggle` Group: 14 · 15 · 16 (start) · 17. Bars, panel and metrics change.

### Step 3 · What they share · predict

**Title:** What do NH₃, H₂O and HF have in common?

**Scene:** The chart goes. A row of four letter molecules with their lone pairs at y 190: $\ce{CH4}$ (x 110), $\ce{NH3}$ (300), $\ce{H2O}$ (490), $\ce{HF}$ (680); under each its difference "C–H: 0.4", "N–H: 0.9", "O–H: 1.4", "F–H: 1.9" and "electronegativity difference". Bottom: "What do the last three share?" (tone `unknown`). After the reveal N, O and F are ringed (`accent`) and the line reads "H on small, very electronegative N, O or F, with lone pairs" (tone `result`).

**Body:**

Methane follows the trend. Ammonia, water and hydrogen fluoride don’t. Look at the four molecules and their electronegativity differences.

What do the last three share that methane doesn’t?

After the reveal:

<b>Each has hydrogen bonded to N, O or F.</b> These are small atoms that pull very hard (3.0, 3.5 and 4.0), and each also has lone pairs. Carbon (2.5) barely pulls on its hydrogens and has no lone pairs.

**Callout (insight):** N, O and F are the three most electronegative elements in period 2. Only they make the hydrogen bonds you will meet next.

**Changes:** `− the chart` · `+ CH₄, NH₃, H₂O and HF` · `~ (after you answer) N, O and F ringed`

**Metrics:** bp = ? · hb = ? · dx = 0.4 to 1.9 · rho = –

**Interaction:** `predict`: "NH₃, H₂O and HF all…" Choices: (a) "are the heaviest in their groups" (b) "have H bonded to small, very electronegative N, O or F, with lone pairs" ✔ (c) "have double bonds" (d) "are ionic". Hint for (a): "They are the lightest. Lighter molecules usually boil lower, so mass can’t explain it." Hint for (c): "Look at the drawings: every bond is a single bond." Hint for (d): "They are molecules with shared pairs. Differences of 0.9 to 1.9 are polar covalent, not ionic."

### Step 4 · The hydrogen bond · derive

**Title:** A bare proton meets a lone pair

**Scene:** The four molecules go. Left: two water molecules (letters with lone pairs) side by side, O at (115, 225) and (315, 225); the right-pointing δ+ H of the first faces the lone pairs of the δ− O of the second, joined by a dashed `accent` line. Under them "dashed: a hydrogen bond", "between two molecules" (tone `accent`). `panel` "A hydrogen bond" (x 420, y 100, w 355): "H on O: δ+, nearly a bare proton", "it gets close to a lone pair", "O–H bond: 96 pm, 460 kJ/mol", "H···O: about 180 pm", "hydrogen bond: about 20 kJ/mol" (highlighted).

**Body:**

Hydrogen has only one electron. When it is bonded to O, oxygen pulls the shared pair far over, so the H end is left almost bare: a <b>tiny, strongly δ+</b> proton. Being tiny, it can get very close to a lone pair on the O of the next molecule.

That strong pull is a <b>hydrogen bond</b>, drawn as a dashed line. It forms between H on N, O or F and a lone pair on N, O or F. Chlorine pulls as hard as nitrogen, but it is bigger, so its lone pairs are too spread out.

**Callout (warn):** A hydrogen bond is not a covalent bond to hydrogen. It is a pull between molecules: about 20 kJ/mol, more than 20 times weaker than the O–H bond (460 kJ/mol) inside each molecule. But it is the strongest intermolecular force.

**Changes:** `− the four molecules` · `+ two water molecules` · `+ the hydrogen bond between them`

**Metrics:** bp = 100 °C · hb = 1 · dx = 1.4 · rho = –

### Step 5 · Count the bonds · technique

**Title:** Why water boils highest: count the bonds

**Scene:** One molecule in the middle at (230, 222) (letters, its N, O or F ringed, lone pairs shown), with each neighbour it hydrogen-bonds to (letter `molecule`s, ids q0–q3) joined by dashed `accent` lines: water has 4 neighbours (2 at its H atoms, 2 at its lone pairs); HF 2 (in a chain); NH₃ 2 (one at its lone pair, one at one H). Label "$\ce{H2O}$: every H and lone pair used" / "$\ce{HF}$: 2 lone pairs left over" / "$\ce{NH3}$: 2 H atoms left over" (tone `result`). `panel` "Hydrogen bonds per molecule" (x 470, y 110, w 305): water "H atoms to give: 2", "lone pairs to take: 2", "hydrogen bonds: 4 each" (highlighted), "boils at 100 °C"; HF "1", "3", "only 1 H: 2 each", "boils at 20 °C"; NH₃ "3", "1", "only 1 lone pair: 2 each", "boils at −33 °C".

**Body:**

Each hydrogen bond needs a δ+ H on one molecule and a lone pair on another. Water has 2 H atoms and 2 lone pairs, a perfect match: each molecule makes <b>4 hydrogen bonds</b>.

Switch to HF and NH₃. HF has 3 lone pairs but only 1 H; NH₃ has 3 H but only 1 lone pair. Each runs out of partners at 2 bonds per molecule. That is why water boils at 100 °C, above HF (20 °C) even though F pulls harder.

**Callout (tip):** Strength of each bond matters, but so does the number. Water wins on number.

**Changes:** `~ one molecule in the middle` · `+ its hydrogen-bonded neighbours` · `+ switch: H₂O, HF, NH₃`

**Metrics:** bp = 100 °C · hb = 4 · dx = 1.4 · rho = – (live: HF 20 °C, 2, 1.9; NH₃ −33 °C, 2, 0.9)

**Interaction:** `toggle` Molecule: H₂O (start) · HF · NH₃. The centre molecule, neighbours, label, panel and metrics change.

### Step 6 · Open rings in ice · derive

**Title:** Ice is an open cage of hydrogen bonds

**Scene:** Left: ice as a flat honeycomb of O `counter`s (teal) joined by dashed `accent` hydrogen bonds, with empty six-sided gaps; "ice: open rings with gaps", "0.92 g/cm³" (tone `result`), "a flat slice of a 3D pattern". Right: the same number of O counters packed closer at random, a few dashed links; "water: some bonds break, molecules fill the gaps", "1.00 g/cm³".

**Body:**

In ice, every water molecule makes all 4 hydrogen bonds, pointing to the corners of a tetrahedron, as its regions do. Locked at those angles, the molecules build <b>open rings of six with gaps</b> in the middle.

When ice melts, some hydrogen bonds break. The cage falls in and molecules slip into the gaps, so liquid water packs <b>closer</b>: 1.00 g/cm³ against 0.92 g/cm³ for ice. Less dense, ice floats.

**Callout (insight):** The same water takes about 9 % more room as ice ($1 \div 0.92 = 1.09$). That is why a full bottle of water cracks in the freezer.

**Changes:** `− the molecule and its neighbours` · `+ ice: rings with gaps` · `+ water: packed closer`

**Metrics:** bp = 100 °C · hb = 4 · dx = 1.4 · rho = ice 0.92, water 1.00 g/cm³

### Step 7 · Lakes in winter · insight

**Title:** Floating ice keeps lakes alive

**Scene:** Left: a lake in cross-section (`rect`s): a thin ice layer on top ("ice floats on top, 0 °C"), water below ("the ice layer keeps the cold out", "densest water sinks: 4 °C" (tone `result`)), "fish live through the winter here". Right: `panel` "Hydrogen bonds at work" (x 460, y 110, w 315): "lakes freeze from the top" (highlighted), "water is densest at 4 °C", "freezing: 9 % bigger", "so frozen pipes can burst", "DNA strands: H bonds".

**Body:**

In winter a lake cools from the top. Water is densest at 4 °C, so that water sinks to the bottom. The surface freezes, and the floating ice covers the lake like a lid, slowing further cooling.

Fish live through the winter in 4 °C water below. If ice sank, lakes would freeze from the bottom up. Hydrogen bonds also hold the two strands of DNA together and give water its high boiling point.

**Callout (concept):** Hydrogen bonds are strong enough to shape water, ice and DNA, but weak enough to break and re-form all the time at room temperature.

**Changes:** `− ice and water molecules` · `+ a frozen lake` · `+ where hydrogen bonds matter`

**Metrics:** bp = 100 °C · hb = 4 · dx = 1.4 · rho = densest at 4 °C

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the two hydrogen-bonded water molecules from step 4, "hydrogen bond: about 20 kJ/mol" (tone `accent`). Right: `panel` "Rules" (x 440, y 70, w 335): "H on N, O or F + a lone pair", "strongest force between molecules", "still far weaker than a bond", "water: 4 per molecule", "ice: open rings, so it floats".

**Body:**

<ul class="takeaways"><li>A <b>hydrogen bond</b> is a pull between a δ+ H bonded to N, O or F and a lone pair on N, O or F of another molecule.</li><li>It is the strongest intermolecular force (about 20 kJ/mol), but far weaker than a covalent bond (O–H 460 kJ/mol).</li><li>Hydrogen bonds make $\ce{NH3}$, $\ce{H2O}$ and $\ce{HF}$ boil far higher than their size suggests.</li><li>Water has 2 H and 2 lone pairs, so it makes 4 hydrogen bonds per molecule and boils highest.</li><li>In ice, hydrogen bonds hold molecules in open rings, so ice (0.92 g/cm³) floats on water (1.00 g/cm³).</li></ul>

**Callout (next):** Next: what happens to gases when their molecules are squeezed and heated.

**Changes:** `− the lake` · `+ two hydrogen-bonded water molecules` · `+ recap card`

**Metrics:** bp = 100 °C · hb = 4 · dx = 1.4 · rho = ice 0.92, water 1.00 g/cm³

## Recap

- Hydrogen bond: δ+ H on N, O or F attracted to a lone pair on N, O or F of another molecule.
- About 20 kJ/mol: the strongest intermolecular force, far weaker than a covalent bond.
- It makes NH₃, H₂O and HF boil far above the trend.
- Water makes 4 per molecule (2 H, 2 lone pairs); HF and NH₃ only 2.
- Ice’s open, hydrogen-bonded rings make it less dense than water.

## Practice

1. Which of these form hydrogen bonds between their molecules: $\ce{CH4}$, $\ce{H2S}$, $\ce{CH3OH}$ (methanol)? — **Answer:** methanol only — _Why:_ only methanol has H on O; in $\ce{CH4}$ H is on C, and S is too big and pulls too little (2.5).
2. Why does HCl not form strong hydrogen bonds, although Cl (3.0) pulls as hard as N? — **Answer:** Cl is a bigger atom — _Why:_ its lone pairs are spread over a bigger cloud, so the δ+ H can’t get close to a concentrated lone pair.
3. Ethanol, $\ce{C2H5OH}$ (bp 78 °C), and methoxymethane, $\ce{CH3OCH3}$ (bp −24 °C), have the same formula. Explain the difference. — **Answer:** ethanol has H on O and makes hydrogen bonds; methoxymethane has no H on O — _Why:_ all its H atoms are on carbon, so it has only London and dipole–dipole forces.
4. How many hydrogen bonds can one water molecule make, and why? — **Answer:** 4 — _Why:_ 2 through its δ+ H atoms and 2 through its lone pairs.
5. A 500 cm³ bottle is filled to the top with water and frozen. Roughly what volume does the ice take up? — **Answer:** about 543 cm³ — _Why:_ 500 g of water; ice $500 \div 0.92 = 543$ cm³, about 9 % more, so the bottle cracks.

## Visuals needed

- `glass` beakers (water with a floating `rect` ice cube; melted wax with a sunken block).
- `chart`: hydride boiling points with negative values, one group at a time, the first bar highlighted.
- `molecule` letters built in scene coordinates with lone pairs and δ charges; dashed `segment` hydrogen bonds; neighbours placed along each H or lone-pair direction.
- `iceLattice` (new; built here): a flat honeycomb of `counter`s with dashed edges, next to the same number of counters packed closer at random (fixed seed).
- `lake` (built here from `rect`s and `text`). `panel`s.

## Next up

`gas-laws`: the next module starts with gases, where molecules are so far apart that the forces between them hardly matter at all.
