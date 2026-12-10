---
id: molar-gas-volume
module: 07-mole-and-stoichiometry
title: '24 litres a mole: gas volumes'
summary: A balloon of helium is far too light to weigh, but its size tells you how many atoms are inside. One mole of any gas fills 24 litres at room temperature.
level: intermediate
minutes: 8
requires: [the-mole, solids-liquids-gases]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701, IGCSE]
---

# 24 litres a mole: gas volumes

## Why this matters

Gases are awkward to weigh: a party balloon of helium has a mass of less than half a gram. But gases are easy to measure by volume, with a syringe, a jar or a balloon. One surprising fact makes this work: a mole of any gas, light or heavy, takes up the same space at the same temperature and pressure.

## Goals

1. See that the volume of a gas is mostly empty space between its particles (ticks at step 2)
2. State Avogadro's law: equal volumes of gases hold equal numbers of particles (ticks at step 3)
3. Use the molar gas volume: 24 dm³ per mole at RTP, 22.4 dm³ at STP (ticks at step 4)
4. Find the volume of gas made in a reaction (ticks at step 6)

## Misconceptions this lesson fixes

- **Bigger or heavier molecules take up more room, so fewer fit in a jar** → a jar of hydrogen and a jar of carbon dioxide of the same size hold the same number of molecules (step 3).
- **24 dm³ per mole works for any substance** → only for gases; a mole of liquid water is 18 cm³, a thousand times less (step 4).
- **The molar volume is always 24 dm³** → it is 24 dm³ at RTP but 22.4 dm³ at STP; using the wrong one gives 56 cm³ instead of 60 cm³ (step 6).

## Metrics (HUD)

| key | label     | meaning                              |
| --- | --------- | ------------------------------------ |
| V   | Volume    | the volume of the gas                |
| n   | Moles     | moles of gas                         |
| N   | Particles | the number of gas atoms or molecules |

Constants and checks (python3): $N_A = 6.02 \times 10^{23}$ /mol; molar gas volume 24 dm³/mol at RTP (20 °C, 1 atm) and 22.4 dm³/mol at STP (0 °C, 1 atm), as in `ideal-gas-equation`; 1 dm³ = 1 litre = 1000 cm³; water 1.00 g/cm³. Kit masses H 1.0, He 4.0, C 12.0, O 16.0, Ca 40.1. Molar masses $\ce{H2}$ 2.0, $\ce{O2}$ 32.0, $\ce{CO2}$ 44.0. Balloon: $2.4 / 24 = 0.10$ mol; $0.10 \times 6.02 \times 10^{23} = 6.02 \times 10^{22}$ atoms; $0.10 \times 4.0 = 0.40$ g. 1 dm³ jars: $1 / 24 = 0.0417$ = "0.042 mol" each. Cube of 24 dm³: edge $24^{1/3} = 2.88$ dm = "about 29 cm". Molecules fill less than a thousandth of the space (nitrogen's van der Waals $b \approx 0.039$ dm³/mol is about 4 times the molecules' own volume, about 0.01 dm³ of 24, 0.04%). 1 mol of liquid water: 18 g ÷ 1.00 g/cm³ = 18 cm³; $24\,000 / 18 = 1333$, "over a thousand times". 240 cm³: $240 / 24\,000 = 0.0100$ mol. Syringe: $\ce{CaCO3 + 2HCl -> CaCl2 + H2O + CO2}$ (Ca 1, C 1, O 3 = 1 + 2, H 2, Cl 2); $0.250 / 100.1 = 0.002498$ mol → $0.002498 \times 24\,000 = 59.9$ = "60 cm³"; at STP $0.002498 \times 22\,400 = 56.0$ cm³; wrong: $0.25 \times 24 = 6$; 0.06 (dm³). Stove: $\ce{CH4 + 2O2 -> CO2 + 2H2O}$; 1 dm³ + 2 dm³ → 1 dm³ $\ce{CO2}$ (water condenses); air is about 21% oxygen: $2 / 0.21 = 9.5$, "about 10 dm³ of air". Practice: $3 \times 24 = 72$ dm³; $6.0 / 24 = 0.25$ mol × 32.0 = 8.0 g; 4.4 g $\ce{CO2}$ = 0.10 mol × 24 = 2.4 dm³; $\ce{2H2 + O2 -> 2H2O}$ gases: 50 cm³ $\ce{H2}$ needs 25 cm³ $\ce{O2}$; $\ce{Mg + 2HCl -> MgCl2 + H2}$ (Mg 1, H 2, Cl 2): 0.243 g = 0.0100 mol → 0.0100 × 24 000 = 240 cm³.

## Storyboard

### Step 1 · A helium balloon · problem

**Title:** How many atoms are in a balloon?

**Scene:** Left: a balloon (`circle`, r 80, centre (200, 190), tone `accent`, fill 0.35) with a string (`segment`, (200, 270) to (210, 400)), labelled "helium" inside. Right: `text` lines at x 560: "volume: 2.4 dm³ at RTP" (y 120), "mass: too small to weigh" (y 170), "moles: ?" (y 240, tone `unknown`), "atoms: ?" (y 290, tone `unknown`).

**Body:**

A balloon at a birthday party is filled with helium until it holds <b>2.4 dm³</b>, or 2.4 litres, at room temperature. The gas inside has a mass of well under a gram, too little for a kitchen scale.

You can't count the atoms by weighing them, as you did with solids. <b>How many helium atoms are inside?</b> The balloon's size will tell you.

**Callout (concept):** RTP means room temperature and pressure: 20 °C and 1 atmosphere. A cubic decimetre, 1 dm³, is the same as 1 litre, or 1000 cm³.

**Changes:** `+ a helium balloon` · `+ what we know and what we want`

**Metrics:** V = 2.4 dm³ · n = ? · N = ?

### Step 2 · Mostly empty · explore

**Title:** One mole of three different gases

**Scene:** The balloon goes. Left: a `particleBox` (x 70, y 70, 300 × 300, heat 2, n 12, arrows) of the chosen gas; its particle size follows the gas: hydrogen r 6, oxygen r 9, carbon dioxide r 11. Caption under it (y 400): "1 mol of hydrogen" (or oxygen, carbon dioxide). Right: `panel` "1 mol at RTP" (x 430, y 110, w 340): "formula: $\ce{H2}$" (or $\ce{O2}$, $\ce{CO2}$), "mass: 2.0 g" (or 32.0 g, 44.0 g), "particles: $6.02 \times 10^{23}$", "volume: 24 dm³" (highlighted).

**Body:**

Toggle between three gases. Each box holds <b>one mole</b>, $6.02 \times 10^{23}$ molecules, at room temperature and pressure. The masses are very different: 2.0 g, 32.0 g and 44.0 g.

Yet all three fill <b>24 dm³</b>. In a gas the molecules are far apart, about ten molecule-widths, and the molecules themselves fill less than a thousandth of the space. The volume is almost all the gaps between them, so the size of each molecule hardly matters.

**Callout (tip):** The picture is a model: real gas molecules are much farther apart than the box can show, and there are vastly more of them.

**Changes:** `− balloon` · `+ a box of gas molecules` · `+ one-mole card` · `+ gas toggle`

**Metrics:** V = 24 dm³ · n = 1 mol · N = $6.02 \times 10^{23}$

**Interaction:** `toggle`: gas, "hydrogen" (start) / "oxygen" / "carbon dioxide". The particle size, caption, formula and mass change; the volume stays 24 dm³.

### Step 3 · Two gas jars · predict

**Title:** Which jar holds more molecules?

**Scene:** The box and card go. Two gas jars (`glass` 'jar', w 120, h 220, stoppered) at x 230 and 570, base y 340, labelled "hydrogen, 1 dm³" and "carbon dioxide, 1 dm³" (y 370); "both at RTP" (y 410). Before the reveal a "?" in each jar (tone `unknown`). After the reveal each jar holds a `particleBox` (heat 2, n 10; hydrogen r 6, carbon dioxide r 11) and "0.042 mol each" appears at the top (y 60, tone `result`).

**Body:**

Two identical 1 dm³ jars are filled at room temperature and pressure: one with hydrogen, the lightest gas, the other with carbon dioxide, whose molecules are 22 times heavier.

Which jar holds more molecules?

After the reveal:

<b>They hold the same number.</b> The space a gas takes up depends on how far apart its molecules are, and at the same temperature and pressure that gap is the same for every gas. Each jar holds $1 \div 24 = 0.042$ mol. This is <b>Avogadro's law</b>: equal volumes of gases, at the same temperature and pressure, contain equal numbers of molecules.

**Callout (insight):** The carbon dioxide jar is 22 times heavier, but it holds exactly as many molecules. Each one is heavier, not bigger in any way that matters.

**Changes:** `− box and card` · `+ two gas jars` · `~ (after you answer) molecules appear in both jars`

**Metrics:** V = 1 dm³ each · n = ? (after the answer: 0.042 mol each) · N = ?

**Interaction:** `predict`: "At the same temperature and pressure, the jar with more molecules is…" Choices: (a) "hydrogen: its molecules are smaller, so more fit" (b) "carbon dioxide: it is heavier" (c) "neither: they hold the same number" ✔. Hint for (a): "The molecules fill less than a thousandth of the jar. Their size hardly changes how many fit." Hint for (b): "Heavier molecules make a heavier jar, not a fuller one. Count molecules, not grams."

### Step 4 · 24 dm³ a mole · derive

**Title:** One mole of any gas fills 24 dm³

**Scene:** The jars go. Left: a box drawn in 2D perspective (`rect` front 200 × 200 at (60, 150), plus two `polygon`s for the top and side, tone `blue`, fill 0.2), with "29 cm" along the bottom and side, and "24 dm³" inside. Right: `panel` (x 400, y 70, w 375): "Avogadro: same volume → same number", "so 1 mol of any gas: same volume", "RTP, 20 °C: 24 dm³", "STP, 0 °C: 22.4 dm³", "volume = moles × 24 dm³" (highlighted), "moles = volume ÷ 24 dm³".

**Body:**

If equal volumes hold equal numbers of molecules, then equal numbers of molecules fill equal volumes. So <b>one mole of any gas takes up the same volume</b>: the <b>molar gas volume</b>. At room temperature and pressure it is <b>24 dm³</b>, a box about 29 cm on each side.

So $V = n \times 24$ dm³ at RTP, and $n = V \div 24$. At STP, standard temperature and pressure (0 °C and 1 atm), the gas is colder and its molecules sit closer together, so a mole fills only 22.4 dm³.

**Callout (warn):** This works only for gases. A mole of liquid water, 18 g, fills only 18 cm³: over a thousand times less than 24 dm³. In liquids and solids the particles touch, so their size does matter.

**Changes:** `− the gas jars` · `+ a 24 dm³ box` · `+ the molar volume rule`

**Metrics:** V = 24 dm³ · n = 1 mol · N = $6.02 \times 10^{23}$

### Step 5 · Back to the balloon · technique

**Title:** Atoms in the balloon

**Scene:** The box goes; the balloon from step 1 returns on the left (same ids). Right: `panel` (x 380, y 90, w 390): "$V$ = 2.4 dm³ at RTP", "$n = 2.4 \div 24 = 0.10$ mol", "atoms $= 0.10 \times 6.02 \times 10^{23}$", "$= 6.02 \times 10^{22}$ atoms" (highlighted), "mass $= 0.10 \times 4.0 = 0.40$ g".

**Body:**

Now the balloon is easy to read. 2.4 dm³ at RTP is $2.4 \div 24 = 0.10$ mol of helium. Each mole has $6.02 \times 10^{23}$ atoms, so the balloon holds <b>$6.02 \times 10^{22}$ helium atoms</b>.

Their mass is $0.10 \times 4.0 = 0.40$ g, less than half a gram. Measuring the volume gave the number of atoms without weighing anything.

**Callout (tip):** Volumes in cm³ use 24 000 cm³ per mole: 240 cm³ of gas at RTP is $240 \div 24\,000 = 0.0100$ mol.

**Changes:** `− the box` · `+ the balloon again` · `+ working from volume to atoms`

**Metrics:** V = 2.4 dm³ · n = 0.10 mol · N = $6.02 \times 10^{22}$

### Step 6 · Gas from marble · technique

**Title:** How much carbon dioxide fills the syringe?

**Scene:** The balloon and panel go. Top: "$\ce{CaCO3 + 2HCl -> CaCl2 + H2O + CO2}$" (size 20, y 40). Left: a conical flask (`glass` 'conical', x 140, base y 330, dilute acid, white marble chips, bubbles) with a delivery tube (`polygon`, open) from its neck up to y 130 and across to a gas syringe on the right: a barrel (`rect`, x 400–600, y 110–150, 2 units per cm³) with ticks every 10 cm³ (0, 50 and 100 labelled above) and a plunger (`rect`s for head and handle joined by a `segment` rod) at 0 cm³. Labels: "0.250 g of marble chips" (y 360, x 140), "gas syringe, 0–100 cm³" (y 185, x 500). Right below: `text` lines at x 570: "0.250 g ÷ 100.1 = 0.00250 mol" (y 240), "ratio 1 : 1 → 0.00250 mol $\ce{CO2}$" (y 280), "volume = ? cm³" (y 330, tone `unknown`). After the reveal the plunger slides out to 60 cm³ and the last line reads "$0.00250 \times 24\,000 = 60$ cm³" (tone `result`).

**Body:**

0.250 g of marble chips, calcium carbonate, reacts completely with dilute hydrochloric acid at room temperature. The carbon dioxide pushes out the plunger of a gas syringe.

What volume of carbon dioxide is made, in cm³?

After the reveal:

<b>60 cm³.</b> 0.250 g is $0.250 \div 100.1 = 0.00250$ mol of calcium carbonate, which makes 0.00250 mol of carbon dioxide. At RTP that is $0.00250 \times 24\,000 = 60$ cm³.

**Callout (tip):** In class this uses a few small marble chips and dilute acid, with goggles on. The gas made is the same carbon dioxide you breathe out.

**Changes:** `− balloon and working` · `+ flask, delivery tube and gas syringe` · `+ the marble equation` · `~ (after you answer) the plunger moves out`

**Metrics:** V = ? (after the answer: 60 cm³) · n = 0.00250 mol · N = ?

**Interaction:** `input`: "Volume of carbon dioxide: … cm³" Answer 60, tolerance 0.6. Hint for 56: "That uses 22.4 dm³ per mole, the value at STP (0 °C). This reaction is at room temperature: use 24 000 cm³." Hint for 6: "Turn the mass into moles first: divide 0.250 g by 100.1 g/mol." Hint for 0.06: "That is the volume in dm³. The answer asks for cm³: multiply by 1000." Other: "Moles of $\ce{CaCO3}$ = moles of $\ce{CO2}$. Then multiply by 24 000 cm³."

### Step 7 · Volumes react · insight

**Title:** Gases react in simple volume ratios

**Scene:** The flask and syringe go. Top: "$\ce{CH4 + 2O2 -> CO2 + 2H2O}$" (size 22, y 60). Three gas blocks (`rect`s, 100 units tall, 80 units wide per dm³) at y 150: methane "1 dm³" (x 60, w 80, tone `blue`), "+", oxygen "2 dm³" (x 200, w 160, tone `teal`), arrow, carbon dioxide "1 dm³" (x 480, w 80, tone `muted`), then "+ water: a liquid" (x 680). Names under the blocks (y 275). Bottom: `text` "2 dm³ of oxygen ≈ 10 dm³ of air" (y 350, tone `result`).

**Body:**

Because a mole of every gas has the same volume, <b>gas volumes react in the same ratio as moles</b>. On a gas stove, 1 dm³ of methane needs 2 dm³ of oxygen and makes 1 dm³ of carbon dioxide, all measured at the same temperature and pressure.

Air is only about one-fifth oxygen, so each litre of methane needs about <b>10 litres of air</b>. That is why burners have air holes and kitchens need fresh air.

**Callout (insight):** The water made here condenses to a liquid at room temperature, so it doesn't count as a gas volume. Volume ratios work for gases only.

**Changes:** `− flask and syringe` · `+ the methane equation` · `+ blocks for gas volumes`

**Metrics:** V = 1 : 2 : 1 by volume · n = 1 : 2 : 1 by moles · N = —

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the 24 dm³ box from step 4 (same ids) with "1 mol of any gas" under it (y 400). Right: `panel` "Rules" (x 420, y 60, w 355): "Gas volume is mostly empty space", "Same V, T, p → same number", "1 mol of gas = 24 dm³ at RTP", "1 mol of gas = 22.4 dm³ at STP", "moles = volume ÷ 24 dm³", "Gas volumes react in mole ratio".

**Body:**

<ul class="takeaways"><li>A gas is mostly empty space, so the size of its molecules hardly affects its volume.</li><li><b>Avogadro's law</b>: equal volumes of gases at the same temperature and pressure hold equal numbers of molecules.</li><li>One mole of any gas fills <b>24 dm³ at RTP</b> (20 °C) or <b>22.4 dm³ at STP</b> (0 °C).</li><li>$n = V \div 24$ dm³ and $V = n \times 24$ dm³ at RTP; use 24 000 cm³ for volumes in cm³.</li><li>Gases react in simple volume ratios, the same as their mole ratios. None of this works for liquids or solids.</li></ul>

**Callout (next):** Next: most reactions in a lab happen in solution. Concentration tells you how many moles hide in each litre.

**Changes:** `− the gas blocks` · `+ the 24 dm³ box` · `+ recap card`

**Metrics:** V = 24 dm³ · n = 1 mol · N = $6.02 \times 10^{23}$

## Recap

- In a gas, the particles are far apart; the volume is mostly space.
- Avogadro's law: equal volumes, same temperature and pressure, same number of molecules.
- Molar gas volume: 24 dm³/mol at RTP, 22.4 dm³/mol at STP.
- moles = volume ÷ molar volume; volume = moles × molar volume.
- Gas volumes react in the same ratio as moles.

## Practice

1. What volume do 3 mol of nitrogen fill at RTP? — **Answer:** 72 dm³ — _Why:_ $3 \times 24 = 72$ dm³.
2. What is the mass of 6.0 dm³ of oxygen, $\ce{O2}$, at RTP? — **Answer:** 8.0 g — _Why:_ $6.0 \div 24 = 0.25$ mol; $0.25 \times 32.0 = 8.0$ g.
3. What volume does 4.4 g of carbon dioxide fill at RTP? — **Answer:** 2.4 dm³ — _Why:_ $4.4 \div 44.0 = 0.10$ mol; $0.10 \times 24 = 2.4$ dm³.
4. Hydrogen burns: $\ce{2H2 + O2 -> 2H2O}$. What volume of oxygen burns 50 cm³ of hydrogen, at the same temperature and pressure? — **Answer:** 25 cm³ — _Why:_ volumes react in the mole ratio 2 : 1, so $50 \div 2 = 25$ cm³.
5. 0.243 g of magnesium reacts with excess acid: $\ce{Mg + 2HCl -> MgCl2 + H2}$. What volume of hydrogen forms at RTP? — **Answer:** 240 cm³ — _Why:_ $0.243 \div 24.3 = 0.0100$ mol Mg → 0.0100 mol $\ce{H2}$; $0.0100 \times 24\,000 = 240$ cm³.

## Visuals needed

- Balloon: a `circle` with a `segment` string.
- `particleBox` (gas, heat 2) with particle radius per gas; also inside two gas jars.
- `glass`: gas jars (w 120, h 220, stoppered) and a conical flask with marble chips and bubbles.
- A 24 dm³ box drawn in 2D perspective from a `rect` and two `polygon`s.
- Gas syringe built from `rect`s, tick `segment`s and an open `polygon` delivery tube; the plunger's position tweens.
- Gas-volume blocks as `rect`s.

## Next up

`concentration`: in solution, moles are counted by volume too: concentration in mol/dm³ tells you how many moles are in each litre.
