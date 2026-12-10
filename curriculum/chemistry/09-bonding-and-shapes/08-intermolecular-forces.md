---
id: intermolecular-forces
module: 09-bonding-and-shapes
title: Forces between molecules
summary: Fluorine is a gas and iodine is a solid, yet neither molecule is polar. Weak, flickering pulls between molecules decide what boils, and when.
level: intermediate
minutes: 10
requires: [bond-polarity]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Forces between molecules

## Why this matters

When a liquid made of molecules boils, the molecules move apart but stay whole. Something must have been holding them together, and it is much weaker than a covalent bond. These intermolecular forces decide whether a substance is a gas, a liquid or a solid at room temperature, why petrol evaporates faster than engine oil, and how gases stop behaving ideally.

## Goals

1. Explain London forces as flickering, lopsided electron clouds (ticks at step 2)
2. Explain why London forces grow with the number of electrons (ticks at step 3)
3. Explain why polar molecules also have dipole–dipole forces (ticks at step 5)
4. Tell forces between molecules apart from bonds inside them (ticks at step 7)

## Misconceptions this lesson fixes

- **Non-polar molecules don’t attract each other at all** → flickering dipoles give every molecule London forces; iodine is a solid (steps 1–3).
- **Heavier molecules boil higher because they are heavier** → F₂ and HCl have nearly equal mass and equal electrons, yet HCl boils 103 °C higher (step 4); isomers of equal mass boil 26 °C apart (step 6).
- **Boiling breaks the bonds in the molecules** → chlorine molecules stay whole; pulling them apart takes about 20 kJ/mol against 242 for the Cl–Cl bond (step 7).

## Metrics (HUD)

| key | label                  | meaning                                     |
| --- | ---------------------- | ------------------------------------------- |
| e   | Electrons per molecule | total electrons in one molecule             |
| pol | Polar?                 | whether the molecule has a permanent dipole |
| f   | Forces                 | the intermolecular forces at work           |
| bp  | Boils at               | boiling point at 1 atm                      |

Checks (python3): boiling points (data book, whole degrees; halogens the same as in "Halogens"): $\ce{F2}$ −188, $\ce{Cl2}$ −34, $\ce{Br2}$ 59, $\ce{I2}$ 184, $\ce{HCl}$ −85, pentane 36 (36.1), 2,2-dimethylpropane 10 (9.5) °C. Electrons: F₂ $2 \times 9 = 18$, Cl₂ $2 \times 17 = 34$, Br₂ $2 \times 35 = 70$, I₂ $2 \times 53 = 106$, HCl $1 + 17 = 18$, $\ce{C5H12}$ $5 \times 6 + 12 = 42$. $M_r$: F₂ $2 \times 19.0 = 38.0$, HCl $1.0 + 35.5 = 36.5$, $\ce{C5H12}$ $60 + 12 = 72$. HCl − F₂: $-85 - (-188) = 103$ °C; $36 - 10 = 26$ °C. Electronegativity (as in "Polar bonds"): H 2.1, Cl 3.0, difference 0.9. Cl–Cl bond enthalpy 242 kJ/mol (as in "Bond enthalpy"); enthalpy of vaporisation of chlorine 20.4 kJ/mol ("about 20"); $242 / 20.4 = 11.9$, "about 12 times". Practice: Br₂ 70 electrons, ICl $17 + 53 = 70$ electrons, I 2.5 and Cl 3.0 so difference 0.5 (polar), bp 97 °C (97.4) against 59 °C; butane $\ce{C4H10}$ $4 \times 6 + 10 = 34$ electrons, bp −1 °C (−0.5); hexane $\ce{C6H14}$ $36 + 14 = 50$ electrons, bp 69 °C (68.7); methane $6 + 4 = 10$ electrons, bp −162 °C (as in "What is chemistry?").

## Storyboard

### Step 1 · Gas or solid? · problem

**Title:** What holds molecules together?

**Scene:** Left: bar `chart` (x 70, y 90, w 360, h 250, −200 to 200 °C, ticks 100, "boiling point, °C") of $\ce{F2}$ −188, $\ce{Cl2}$ −34, $\ce{Br2}$ 59, $\ce{I2}$ 184. Right: `panel` "When a halogen boils" (x 480, y 110, w 295): "the molecules move apart", "the X–X bonds stay whole", "what pulls them together?" (highlighted); under it "Non-polar, yet they stick" (tone `unknown`).

**Body:**

Fluorine, $\ce{F2}$, boils at −188 °C. Iodine, $\ce{I2}$, is a solid that boils only at 184 °C. Both are made of two-atom molecules, and both are non-polar.

When a liquid boils, its molecules move apart, but every molecule stays whole. So <b>something pulls whole molecules towards each other</b>, and it is stronger in iodine. What is it?

**Callout (concept):** Forces between molecules are called <b>intermolecular forces</b> ("inter" means between). Bonds inside a molecule are intramolecular.

**Changes:** `+ boiling points of the halogens` · `+ the question`

**Metrics:** e = ? · pol = non-polar · f = ? · bp = ?

### Step 2 · A flicker of charge · derive

**Title:** Lopsided for an instant: London forces

**Scene:** The chart goes. Top: two atoms as even electron clouds (filled blue `circle`s, r 45, with a red nucleus `counter`) at (150, 120) and (280, 120), "on average: even, no charge". Bottom: the same pair at y 300 with both clouds shifted left off their nuclei, "δ−" and "δ+" over each side, and "an instant: lopsided, and the neighbour follows" (tone `result`). Right: `panel` "A flicker of charge" (x 440, y 100, w 335): "electrons move all the time", "an instant: δ− here, δ+ there", "that pushes the next cloud", "δ+ next to δ−: they attract", "London (dispersion) forces" (highlighted).

**Body:**

The electrons in an atom or molecule are always moving. On average the cloud is even, but at any instant it may be <b>lopsided</b>: a little more negative on one side ($\delta-$), a little positive on the other ($\delta+$).

That flicker pushes the electrons of the next molecule away, so it turns lopsided too, lined up the same way. Now a $\delta+$ sits next to a $\delta-$, and they <b>attract</b>. These pulls are <b>London forces</b>, also called dispersion forces.

**Callout (insight):** Every flicker lasts a tiny fraction of a second, but new ones form all the time, so on average there is always a pull. Every molecule has London forces, polar or not.

**Changes:** `− the chart` · `+ two atoms, even` · `+ the same atoms, lopsided`

**Metrics:** e = ? · pol = non-polar · f = London · bp = ?

### Step 3 · More electrons · explore

**Title:** More electrons, stronger London forces

**Scene:** The atoms go. Two space-filling halogen molecules (`molecule` space mode, kit colours and sizes) at (170, 220) and (390, 220), "two $\ce{Cl2}$ molecules" and "more electrons: a bigger, softer cloud". `panel` "Halogens" (x 520, y 110, w 255): "$\ce{Cl2}$: 34 electrons", "bigger wobble", "stronger London forces", "boils at −34 °C" (highlighted).

**Body:**

A molecule with more electrons has a bigger cloud, held further from the nuclei. It is <b>easier to push lopsided</b>, so its flickers are bigger and the pull between molecules is stronger.

Drag the slider from fluorine to iodine. The electron count grows from 18 to 106, and the boiling point climbs from −188 °C to 184 °C.

**Callout (tip):** For similar molecules, more electrons usually means a higher boiling point. That is the halogen trend you met earlier.

**Changes:** `− the two atoms` · `+ two halogen molecules` · `+ slider: F₂ to I₂`

**Metrics:** e = 34 · pol = non-polar · f = London · bp = −34 °C (live: F₂ 18, −188 °C; Br₂ 70, 59 °C; I₂ 106, 184 °C)

**Interaction:** `slider` "Halogen (F₂ to I₂)", 0 to 3, step 1 (start 1 = Cl₂). Molecules grow and change colour; label, panel and metrics update.

### Step 4 · F₂ or HCl? · predict

**Title:** Same electrons, but one is polar

**Scene:** The slider goes. Left: F₂ and HCl ball models (HCl with δ+ and δ−) at (225, 160) and (345, 160) above a `table` (x 40, y 215): " | $\ce{F2}$ | $\ce{HCl}$", "electrons | 18 | 18", "$M_r$ | 38.0 | 36.5", "polar? | no | yes (0.9)", "boils at | ? | ?" (highlighted). `panel` "Same size, one polar" (x 450, y 110, w 325): "same electrons: same London", "HCl also has a dipole", "which boils higher: ?". After the reveal: "−188 °C" and "−85 °C" in the table; panel "London + dipole–dipole", "HCl boils 103 °C higher" (highlighted).

**Body:**

Fluorine, $\ce{F2}$, and hydrogen chloride, $\ce{HCl}$, both have 18 electrons and almost the same mass. Their London forces are about the same.

But H–Cl is a polar bond (difference 0.9), so every HCl molecule is a permanent dipole. Which one boils at the higher temperature?

After the reveal:

<b>HCl, at −85 °C</b>, 103 °C higher than fluorine at −188 °C. Its molecules have London forces <b>and</b> an extra pull between their permanent dipoles.

**Callout (insight):** Compare like with like: when the electron counts match, the polar molecule has the stronger forces between molecules.

**Changes:** `− the slider` · `+ F₂ and HCl side by side` · `~ (after you answer) their boiling points`

**Metrics:** e = 18 · pol = HCl polar · f = ? · bp = ? (after the answer: London + dipole–dipole, −85 °C)

**Interaction:** `predict`: "Which boils at the higher temperature?" Choices: (a) "$\ce{F2}$: it is slightly heavier" (b) "$\ce{HCl}$: its dipoles pull on each other too" ✔ (c) "the same: both have 18 electrons". Hint for (a): "Mass hardly matters here: 38.0 and 36.5 are close, and the electron counts are equal. Look at what HCl has that F₂ doesn’t." Hint for (c): "Same electrons gives about the same London forces. But HCl has a permanent δ+ and δ− end as well."

### Step 5 · Dipoles line up · derive

**Title:** Permanent dipoles attract: dipole–dipole forces

**Scene:** The table and F₂ go. Two rows of three HCl ball models (y 165 and 285, the second row shifted 40 right), each with δ+ on H and δ− on Cl, lined up head to tail; dashed `accent` lines join each Cl to the next H. "δ− Cl next to δ+ H: they attract" (tone `result`), "dashed: forces between molecules". `panel` "Dipole–dipole forces" (x 490, y 100, w 285): "HCl: a permanent dipole", "H 2.1, Cl 3.0: diff. 0.9", "δ+ end attracts δ− end", "London + dipole–dipole" (highlighted), "boils at −85 °C".

**Body:**

In liquid hydrogen chloride, each molecule has a $\delta+$ hydrogen end and a $\delta-$ chlorine end, all the time. Molecules turn so that the $\delta+$ end of one sits near the $\delta-$ end of the next.

Opposite charges attract, so this adds a <b>dipole–dipole force</b> on top of the London forces. More pull between molecules means more energy is needed to pull them apart: a higher boiling point.

**Callout (concept):** London forces come from flickering dipoles; dipole–dipole forces come from permanent ones. Polar molecules have both.

**Changes:** `− the table` · `+ rows of HCl molecules, lined up` · `+ the pulls between them`

**Metrics:** e = 18 · pol = polar · f = London + dipole–dipole · bp = −85 °C

### Step 6 · Shape matters · insight

**Title:** Long molecules touch more

**Scene:** The rows go. Top left: pentane as a skeletal zigzag (`molecule` skeletal at (210, 135)) inside a dashed blue capsule outline, "pentane: long chain". Bottom left: 2,2-dimethylpropane (skeletal cross at (210, 300)) inside a dashed circle, "2,2-dimethylpropane: a ball". `panel` "Same formula, two shapes" (x 450, y 100, w 325): "both $\ce{C5H12}$: 42 electrons", "chain: boils at 36 °C", "ball: boils at 10 °C", "chains touch along more length", "more contact: stronger London" (highlighted).

**Body:**

Pentane and 2,2-dimethylpropane have the same formula, $\ce{C5H12}$, and the same 42 electrons. Both are non-polar. Yet pentane boils at 36 °C and its ball-shaped isomer at only 10 °C.

Long, chain-shaped molecules lie alongside each other and <b>touch along their whole length</b>. Balls touch only at a point. More contact means stronger London forces.

**Callout (tip):** Isomers are molecules with the same formula but a different arrangement of atoms. In skeletal drawings each corner and end is a carbon.

**Changes:** `− the HCl rows` · `+ pentane, a chain` · `+ 2,2-dimethylpropane, a ball`

**Metrics:** e = 42 · pol = non-polar · f = London · bp = 36 °C vs 10 °C

### Step 7 · Forces, not bonds · insight

**Title:** Weak next to bonds, but they decide boiling

**Scene:** The isomers go. Left: two bars on a baseline (y 380, 1 unit per kJ/mol) under "energy, kJ/mol": "Cl–Cl bond" 242 (`accent`) and "between molecules" 20 (blue). `panel` "Bonds and forces" (x 400, y 100, w 375): "break one Cl–Cl bond: 242 kJ/mol", "pull $\ce{Cl2}$ molecules apart: 20", "about 12 times weaker" (highlighted), "boiling: molecules move apart", "every Cl–Cl bond stays whole".

**Body:**

Breaking one mole of Cl–Cl bonds takes 242 kJ/mol. Pulling one mole of chlorine molecules apart from each other, as when liquid chlorine boils, takes only about <b>20 kJ/mol</b>: about 12 times less.

So substances made of small molecules melt and boil at low temperatures, even though the bonds inside their molecules are strong.

**Callout (warn):** Boiling doesn’t break covalent bonds. When chlorine boils, the $\ce{Cl2}$ molecules move apart but each one stays whole. Only the forces between molecules are overcome.

**Changes:** `− the two isomers` · `+ bars: bond against intermolecular forces` · `+ the comparison`

**Metrics:** e = 34 · pol = non-polar · f = London · bp = −34 °C

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the halogen boiling-point chart again. Right: `panel` "Rules" (x 470, y 80, w 305): "forces pull whole molecules", "boiling: bonds stay whole", "London: every molecule", "more electrons: stronger", "longer shape: stronger", "polar: + dipole–dipole".

**Body:**

<ul class="takeaways"><li><b>Intermolecular forces</b> pull whole molecules together; boiling overcomes them, and the bonds inside stay whole.</li><li><b>London forces</b>: flickering lopsided clouds attract neighbours. Every molecule has them.</li><li>More electrons and more contact (long shapes) give stronger London forces and higher boiling points.</li><li>Polar molecules add <b>dipole–dipole forces</b>: HCl boils at −85 °C, $\ce{F2}$ at −188 °C.</li><li>Intermolecular forces are much weaker than covalent bonds: about 20 against 242 kJ/mol for chlorine.</li></ul>

**Callout (next):** Next: one force between molecules is far stronger than the rest. Hydrogen bonds, and why ice floats.

**Changes:** `− the bars` · `+ the halogen chart again` · `+ recap card`

**Metrics:** e = 18 → 106 · pol = either · f = London (+ dipole–dipole) · bp = −188 → 184 °C

## Recap

- Intermolecular forces hold whole molecules together; boiling overcomes them, not the bonds.
- London forces come from flickering dipoles and act between all molecules.
- More electrons and longer shapes give stronger London forces.
- Polar molecules also have dipole–dipole forces.
- These forces are about a tenth of a covalent bond or less.

## Practice

1. Which has the higher boiling point, $\ce{Cl2}$ or $\ce{Br2}$? Why? — **Answer:** $\ce{Br2}$ — _Why:_ 70 electrons against 34, so stronger London forces (59 °C against −34 °C).
2. Butane, $\ce{C4H10}$, and hexane, $\ce{C6H14}$, are both chains. Which boils higher? — **Answer:** hexane — _Why:_ 50 electrons against 34 and a longer chain, so stronger London forces (69 °C against −1 °C).
3. ICl and $\ce{Br2}$ both have 70 electrons. I is 2.5 and Cl 3.0 on our scale. Which boils higher? — **Answer:** ICl — _Why:_ same London forces, but I–Cl is polar (difference 0.5), so ICl adds dipole–dipole forces (it boils at 97 °C against 59 °C).
4. When water boils, what happens to its O–H bonds? — **Answer:** nothing: they stay whole — _Why:_ boiling only pulls whole $\ce{H2O}$ molecules apart; steam is still $\ce{H2O}$.
5. Methane, $\ce{CH4}$, boils at −162 °C, much lower than chlorine (−34 °C). Use electrons to explain. — **Answer:** methane has only 10 electrons, chlorine 34 — _Why:_ both non-polar, so only London forces, which are much weaker for the small cloud of methane.

## Visuals needed

- `electronCloud` (new; built here): a filled `circle` with a small nucleus `counter`; a lopsided cloud is the circle moved off the nucleus, with δ− and δ+ texts.
- `molecule`: space-filling halogens (kit sizes and colours), ball F₂ and HCl with δ charges, skeletal pentane and 2,2-dimethylpropane inside dashed `polygon` outlines.
- `chart` with negative values (halogen boiling points), `table`, hand-built bars (`rect`), dashed `segment`s for the pulls between molecules, `panel`.

## Next up

`hydrogen-bonding`: when hydrogen is bonded to nitrogen, oxygen or fluorine, the pull between molecules is far stronger, which is why water boils at 100 °C and ice floats.
