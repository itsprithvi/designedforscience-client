---
id: bond-enthalpy
module: 11-thermodynamics
title: 'Bond enthalpies: breaking costs, making pays'
summary: Bonds don't store energy that bursts out when they break. Pull molecules apart atom by atom, build new ones, and estimate the heat of a flame from a table of bonds.
level: intermediate
minutes: 9
requires: [hess-law, covalent-bonding]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Bond enthalpies: breaking costs, making pays

## Why this matters

A gas flame gives out 890 kJ for every mole of methane it burns. Where does that energy come from? Many people say "from breaking bonds", but that is backwards. Breaking a bond always costs energy. The heat comes from making new, stronger bonds, and a short table of bond energies lets you estimate ΔH for reactions nobody has measured.

## Goals

1. Explain why breaking a bond always takes energy in (ticks at step 2)
2. Picture a reaction as breaking every bond, then making new ones (ticks at step 3)
3. Calculate ΔH = bonds broken − bonds made (ticks at step 4)
4. Explain why bond enthalpies give only an estimate (ticks at step 6)

## Misconceptions this lesson fixes

- **Breaking bonds releases energy** → pulling two bonded atoms apart is like pulling two magnets apart: you must put energy in, 436 kJ/mol for H–H (step 2).
- **Fuels give out energy because their bonds are weak and break easily** → the energy comes from the new bonds in $\ce{CO2}$ and water being stronger than the old ones (steps 3–5).
- **Bond enthalpy calculations give the exact ΔH** → they use averages for gases, so methane comes out as −818 instead of the measured −802 or −890 (step 6).

## Metrics (HUD)

| key | label      | meaning                                   |
| --- | ---------- | ----------------------------------------- |
| in  | Energy in  | energy needed to break the bonds, kJ/mol  |
| out | Energy out | energy given out making new bonds, kJ/mol |
| dh  | ΔH         | bonds broken − bonds made, kJ/mol         |

Checked values (python3; average bond enthalpies from the A Level data booklet, kJ/mol: H–H 436, Cl–Cl 242, H–Cl 431, C–H 410, O=O 496, C=O in $\ce{CO2}$ 805, O–H 460, F–F 158, H–F 562, N≡N 944, N–H 388, C=C 610, C–C 350). $\ce{H2 + Cl2 -> 2HCl}$: in 436 + 242 = 678; out 2 × 431 = 862; ΔH = −184 (measured 2 × −92.3 = −184.6). Methane: in 4 × 410 + 2 × 496 = 1640 + 992 = 2632; out 2 × 805 + 4 × 460 = 1610 + 1840 = 3450; ΔH = −818 (measured −802 with steam, −890 with liquid water). Diagram scale 0.33 units per kJ/mol: 678 → 224, 184 → 61. Practice: HF 594 − 1124 = −530; water 1368 − 1840 = −472; ammonia 2252 − 2328 = −76; ethene + H2 1046 − 1170 = −124.

## Storyboard

### Step 1 · Where's the heat from? · problem

**Title:** Where does a flame's energy come from?

**Scene:** Ball-and-stick `molecule`s (presets). Top row (y 130): methane (x 160), "+" (x 260), two oxygen molecules (x 340, 450). A down arrow (`segment`, x 400, y 185 → 245). Bottom row (y 300): carbon dioxide (x 200), "+" (x 330), two water molecules (x 430, 560). Right: `text` "890 kJ of heat" (x 680, y 200) and "per mole of $\ce{CH4}$" (y 228). Bottom `text` in `unknown` tone: "Breaking bonds or making bonds?" (y 405).

**Body:**

When methane burns, every bond in the methane and oxygen molecules breaks, and the atoms join up again as carbon dioxide and water. For each mole of methane, 890 kJ of heat comes out.

So where does that energy come from: from <b>breaking</b> the old bonds, or from <b>making</b> the new ones?

**Callout (concept):** A covalent bond is a shared pair of electrons holding two atoms together. Each stick in the pictures is one bond.

**Changes:** `+ methane and oxygen molecules` · `+ carbon dioxide and water molecules` · `+ the question`

**Metrics:** in = ? · out = ? · dh = ?

### Step 2 · Pull it apart · predict

**Title:** To break a bond, do you put energy in or get it out?

**Scene:** The burning molecules go. Left: one hydrogen molecule, H–H (`molecule`, centre (220, 230), ball mode). Right: an enthalpy diagram: axis (`segment`, x 440, y 410 → 60), a lower level "$\ce{H2}$" (x 480–620, y 330) and an upper level "2 H atoms" (x 560–720, y 150) with a "?" between. After the reveal: the two H atoms slide 180 units apart and the bond fades; an up arrow (x 600, y 330 → 150) labelled "+436 kJ/mol".

**Body:**

The two atoms in a hydrogen molecule are held together: each nucleus is attracted to the shared pair of electrons between them. Now you pull the atoms apart.

To break one mole of H–H bonds, do you put energy in, or does energy come out?

After the reveal:

You must <b>put energy in</b>: 436 kJ for every mole of H–H bonds. It is like pulling two magnets apart. The atoms attract, so separating them takes work.

Run it backwards and the same 436 kJ comes out: when two H atoms snap together into a bond, energy is released.

**Callout (warn):** Bonds do not store energy that is let out when they break. Breaking a bond always costs energy. Energy comes out only when new bonds form.

**Changes:** `− methane, oxygen, carbon dioxide and water` · `+ one H–H molecule` · `+ enthalpy levels for H2 and 2 H atoms` · `~ (after you answer) the atoms pull apart, 436 kJ/mol up`

**Metrics:** in = ? · out = ? · dh = ? (after the reveal: in = 436 kJ/mol)

**Interaction:** `predict`: "Breaking 1 mole of H–H bonds…" Choices: (a) "takes energy in" ✔ (b) "gives energy out, because bonds store energy" (c) "takes no energy: the bond falls apart by itself". Hint for (b): "Think of two magnets stuck together. Do you get energy out by pulling them apart, or do you have to pull?" Hint for (c): "The atoms attract each other. Something has to do work to pull them apart."

### Step 3 · Break, then make · explore

**Title:** Hydrogen and chlorine: take apart, then rebuild

**Scene:** Left: one `molecule` of four atoms, H, H, Cl, Cl (centre (220, 230), ball mode), whose positions and bonds change with the slider. Under it, a stage `text` (y 390). Right: an enthalpy diagram to scale (0.33 units per kJ/mol): axis (x 440). Reactants level $\ce{H2 + Cl2}$ (x 470–560, y 300); atoms level $\ce{2H + 2Cl}$ (x 520–660, y 76); products level $\ce{2HCl}$ (x 620–740, y 361). A slider moves through three stages:

- **Stage 0:** an H–H molecule above a Cl–Cl molecule. Only the reactants level. Text "Stage 0: H–H and Cl–Cl molecules".
- **Stage 1:** all four atoms far apart, no bonds. The atoms level appears with an up arrow (x 545) "+678". Text "Stage 1: every bond broken".
- **Stage 2:** two H–Cl molecules. The products level appears with a down arrow (x 640) "−862", a dotted guide from the reactants level and a short arrow (x 760) "ΔH = −184". Text "Stage 2: new H–Cl bonds made".

**Body:**

Hydrogen and chlorine react to make hydrogen chloride: $\ce{H2(g) + Cl2(g) -> 2HCl(g)}$. Drag the slider to imagine it in two stages.

First break every bond: one H–H (436 kJ) and one Cl–Cl (242 kJ), <b>678 kJ in</b>. Then let the atoms join as two H–Cl bonds: $2 \times 431 = $ <b>862 kJ out</b>. More comes out than went in.

**Callout (concept):** The bond enthalpy is the energy needed to break one mole of a bond, with everything as a gas. H–H is 436 kJ/mol.

**Changes:** `− the single H–H molecule` · `+ H2 and Cl2 that come apart and rejoin` · `+ enthalpy ladder` · `+ slider for the stage`

**Metrics:** in = ? · out = ? · dh = ? (live: stage 1 → in = 678 kJ/mol; stage 2 → in = 678 · out = 862 · dh = −184 kJ/mol)

**Interaction:** `slider`: stage 0, 1, 2 (starts at 0). The atoms slide, bonds fade in or out, the ladder grows and the metrics update.

### Step 4 · Broken minus made · derive

**Title:** ΔH = bonds broken − bonds made

**Scene:** The slider goes; the molecule stays at stage 2, moved down (centre (200, 330)). Top left: a `table` (x 40, y 70) "Bond | kJ/mol": H–H 436, Cl–Cl 242, H–Cl 431. Right: a `panel` (x 400, w 370) titled "Bonds broken − bonds made": "Broken: H–H + Cl–Cl", "$436 + 242 = 678$ kJ", "Made: 2 × H–Cl", "$2 \times 431 = 862$ kJ", "$\Delta H = 678 - 862 = -184$ kJ/mol" (highlighted), "Measured: −184.6 kJ/mol".

**Body:**

Energy in for breaking, minus energy out for making: <b>ΔH = bonds broken − bonds made</b>. Here $678 - 862 = -184$ kJ/mol. Negative, so the reaction is exothermic, because the H–Cl bonds are stronger, together, than the bonds they replaced.

Why can we pretend the reaction goes through loose atoms? Hess's law: ΔH depends only on the start and the finish, so the route through atoms gives the same answer. The measured value is −184.6 kJ/mol.

**Callout (insight):** A reaction is exothermic when the new bonds are stronger, in total, than the old ones. The energy comes from making bonds, not from breaking them.

**Changes:** `− slider and ladder` · `+ bond table` · `+ broken − made working`

**Metrics:** in = 678 kJ/mol · out = 862 kJ/mol · dh = −184 kJ/mol

### Step 5 · Burning methane · technique

**Title:** Your turn: estimate ΔH for burning methane

**Scene:** Top row (y 110) of ball-and-stick `molecule`s: methane (x 90), two oxygen (x 200, 280), arrow (`segment`, x 330 → 380), carbon dioxide (x 470), two water (x 590, 690). Under them (y 200): "break: 4 C–H and 2 O=O" (x 190) and "make: 2 C=O and 4 O–H" (x 590). A `table` (x 150, y 250): "Bond | C–H | O=O | C=O | O–H" / "kJ/mol | 410 | 496 | 805 | 460". After the reveal: `text` "Broken: 4 × 410 + 2 × 496 = 2632 kJ" (y 365) and "Made: 2 × 805 + 4 × 460 = 3450 kJ, so ΔH = −818 kJ/mol" (y 400).

**Body:**

Count the bonds in $\ce{CH4(g) + 2O2(g) -> CO2(g) + 2H2O(g)}$. Methane has 4 C–H bonds and each oxygen molecule has one O=O. Carbon dioxide has 2 C=O bonds and each water molecule has 2 O–H.

Use the table to find ΔH = bonds broken − bonds made.

After the reveal:

Broken: $4 \times 410 + 2 \times 496 = 2632$ kJ. Made: $2 \times 805 + 4 \times 460 = 3450$ kJ. So $\Delta H = 2632 - 3450 = $ <b>−818 kJ/mol</b>. The strong C=O and O–H bonds pay back much more than it cost to break methane and oxygen apart.

**Changes:** `− hydrogen chloride picture and working` · `+ methane burning, with its bonds counted` · `+ bond table` · `~ (after you answer) the working`

**Metrics:** in = ? · out = ? · dh = ? (after the reveal: in = 2632 kJ/mol · out = 3450 kJ/mol · dh = −818 kJ/mol)

**Interaction:** `input`: "ΔH in kJ/mol (include the sign)". Answer −818, tolerance 1. Hint for 818: "Right size. More energy comes out making bonds than goes in breaking them, so ΔH is negative." Hint for 6082 or −6082: "Don't add the two totals. ΔH = broken − made." Hint for 2632, −2632, 3450 or −3450: "That is one of the totals. Now take made away from broken." Other answers: "Broken: 4 × 410 + 2 × 496. Made: 2 × 805 + 4 × 460. ΔH = broken − made."

### Step 6 · Only an estimate · insight

**Title:** Why −818 and not −890?

**Scene:** The molecules and table go. Three horizontal bars (`rect`, from x 330, length 0.4 units per kJ/mol): "Bond enthalpies" −818 (y 120), "Measured (steam)" −802 (y 200), "Measured (liquid water)" −890 (y 280); labels to the left (right-aligned at x 315) and values at the bar ends. Bottom `text`: "Bond enthalpies are averages over many molecules" (y 370) and "They give a good estimate, not an exact ΔH" (y 400).

**Body:**

Our estimate is −818 kJ/mol, but measurements give −802 with steam and −890 with liquid water. Why the difference?

A bond enthalpy is an <b>average</b>. A C–H bond in methane is not quite the same as one in ethanol, and even the four C–H bonds of methane need different amounts of energy to break, one after another. Bond enthalpies are also for gases, so they say nothing about the 88 kJ released when the steam condenses.

**Callout (tip):** Use bond enthalpies to estimate. For exact values, chemists use measured enthalpies of formation, the next lesson.

**Changes:** `− molecules and table` · `+ bars comparing the estimate with measured values`

**Metrics:** in = 2632 kJ/mol · out = 3450 kJ/mol · dh = −818 kJ/mol (estimate)

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The hydrogen chloride picture and ladder from step 3 return at stage 2. Bottom `text`: "ΔH = bonds broken − bonds made" (y 415, left half).

**Body:**

- <b>Breaking a bond always takes energy in</b>; making a bond gives the same energy out.
- Bond enthalpy: energy to break 1 mol of a bond, everything as a gas.
- Picture a reaction as breaking every bond, then making new ones. By Hess's law this route gives the same ΔH.
- <b>ΔH = bonds broken − bonds made.</b> Exothermic when the new bonds are stronger overall.
- Bond enthalpies are averages, so the answer is an estimate.

**Callout (next):** Next: enthalpies of formation and combustion, measured values that give exact ΔH for almost any reaction.

**Changes:** `− bars` · `+ hydrogen chloride ladder` · `+ the rule`

**Metrics:** in = 678 kJ/mol · out = 862 kJ/mol · dh = −184 kJ/mol

## Recap

- Breaking a bond is endothermic; making a bond is exothermic, by the same amount.
- Bond enthalpy is the energy to break one mole of a bond in gaseous molecules.
- ΔH = Σ(bonds broken) − Σ(bonds made).
- Fuels give out energy because the bonds in $\ce{CO2}$ and water are stronger than the bonds in the fuel and oxygen.
- Average bond enthalpies give estimates; measured enthalpy changes are more exact.

## Practice

1. Is breaking the Cl–Cl bond exothermic or endothermic? — **Answer:** endothermic — _Why:_ the atoms attract, so pulling them apart takes energy in (242 kJ/mol).
2. Estimate ΔH for $\ce{H2(g) + F2(g) -> 2HF(g)}$ (H–H 436, F–F 158, H–F 562 kJ/mol). — **Answer:** −530 kJ/mol — _Why:_ broken 436 + 158 = 594; made 2 × 562 = 1124; 594 − 1124 = −530.
3. Estimate ΔH for $\ce{2H2(g) + O2(g) -> 2H2O(g)}$ (H–H 436, O=O 496, O–H 460 kJ/mol). — **Answer:** −472 kJ/mol — _Why:_ broken 2 × 436 + 496 = 1368; made 4 × 460 = 1840; 1368 − 1840 = −472 (measured −484).
4. Estimate ΔH for making ammonia, $\ce{N2(g) + 3H2(g) -> 2NH3(g)}$ (N≡N 944, H–H 436, N–H 388 kJ/mol). — **Answer:** −76 kJ/mol — _Why:_ broken 944 + 3 × 436 = 2252; made 6 × 388 = 2328; 2252 − 2328 = −76 (measured −92).
5. Vanaspati is made by adding hydrogen across the C=C bonds of vegetable oil. Estimate ΔH per C=C, using ethene: $\ce{C2H4 + H2 -> C2H6}$ (C=C 610, H–H 436, C–C 350, C–H 410 kJ/mol). — **Answer:** −124 kJ/mol — _Why:_ broken: C=C + H–H = 610 + 436 = 1046; made: C–C + 2 C–H = 350 + 820 = 1170 (the other four C–H bonds stay); 1046 − 1170 = −124 (measured −137).

## Visuals needed

- `molecule` (ball mode): presets methane, oxygen, carbon-dioxide, water; a custom H–H; a custom four-atom H, H, Cl, Cl spec whose `xy` and bond orders change so atoms slide apart and rejoin.
- Enthalpy ladder (built from math-2d): level `segment`s, arrow `segment`s and labels, drawn to scale.
- `table`: bond enthalpies; `panel`: working; `rect` bars for the comparison.

## Next up

`formation-and-combustion`: measured enthalpies of formation and combustion give exact ΔH values, using the same Hess's law cycles.
