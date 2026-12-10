---
id: alkenes-and-addition
module: 14-organic-foundations
title: Alkenes and addition reactions
summary: Orange bromine water turns colourless the moment it meets an alkene. Follow two curly arrows to see the double bond open up and grab both bromine atoms.
level: intermediate
minutes: 10
requires: [curly-arrows, sigma-and-pi]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Alkenes and addition reactions

## Why this matters

Shake orange bromine water with an alkene and it turns colourless in seconds; with an alkane, nothing happens. The difference is the π bond, an exposed pair of electrons that attracts electron-seekers. The same reaction type turns ethene into ethanol and vegetable oil into vanaspati, and one simple idea, the stability of the positive ion in the middle, tells you which product you get.

## Goals

1. Explain why the π bond makes alkenes attract electrophiles (ticks at step 2)
2. Explain how a non-polar $\ce{Br2}$ molecule becomes an electrophile near a C=C (ticks at step 3)
3. Draw the mechanism of electrophilic addition of bromine with curly arrows (ticks at step 4)
4. Give the products and conditions for adding $\ce{H2}$, HBr and steam (ticks at step 5)
5. Predict the major product of HBr adding to propene from carbocation stability (ticks at step 7)

## Misconceptions this lesson fixes

- **Bromine is non-polar, so it can't be attacked** → near the π cloud the Br–Br electrons are pushed away, so the near Br becomes δ+ (step 3).
- **Both bromine atoms join at the same moment** → one Br joins first, leaving a carbocation; the bromide ion joins second (step 4).
- **Addition to an unsymmetrical alkene gives a 50 : 50 mix** → the H⁺ goes where it leaves the more stable carbocation, so 2-bromopropane is the major product (steps 6 and 7, warn).

## Metrics (HUD)

| key   | label        | meaning                                 |
| ----- | ------------ | --------------------------------------- |
| el    | Electrophile | the electron-pair taker that adds first |
| inter | Middle step  | the intermediate formed                 |
| prod  | Product      | what forms                              |

Checks (python3): bond enthalpies as in `bond-enthalpy`: C=C 610, C–C 350, so the π bond ≈ 610 − 350 = 260 kJ/mol (as in `stereoisomers`). $\ce{C2H4 + H2 -> C2H6}$: broken 610 + 436 = 1046, made 350 + 2 × 410 = 1170, ΔH ≈ −124 kJ/mol (measured −137), the same working as the `bond-enthalpy` practice. Equations: $\ce{CH2=CH2 + Br2 -> CH2BrCH2Br}$ (C 2, H 4, Br 2 ✔); $\ce{CH2=CH2 + H2 -> CH3CH3}$ (C 2, H 6 ✔); $\ce{CH2=CH2 + HBr -> CH3CH2Br}$ (C 2, H 5, Br 1 ✔); $\ce{CH2=CH2 + H2O -> CH3CH2OH}$ (C 2, H 6, O 1 ✔); $\ce{CH3CH=CH2 + HBr -> CH3CHBrCH3}$ (C 3, H 7, Br 1 ✔). Charges through the mechanism: 0 (ethene + $\ce{Br2}$) → +1 (carbocation) + (−1) ($\ce{Br-}$) = 0 → 0 (product). Carbocations from propene: H⁺ on carbon 1 gives $\ce{CH3-CH+-CH3}$ (2 alkyl groups on C⁺, secondary); H⁺ on carbon 2 gives $\ce{CH3CH2CH2+}$ (1 alkyl group, primary). Hydration conditions: phosphoric acid catalyst, about 300 °C and 60 atm. Hydrogenation: nickel catalyst, about 150 °C. Practice: but-2-ene + $\ce{Br2}$ → 2,3-dibromobutane $\ce{CH3CHBrCHBrCH3}$ (C 4, H 8, Br 2); propene + $\ce{H2}$ → propane $\ce{C3H8}$, ΔH ≈ −124 kJ/mol (same bonds broken and made).

## Storyboard

### Step 1 · Orange to colourless · problem

**Title:** Why does one liquid lose its colour?

**Scene:** Two test tubes (`glass` tube, 34 × 150) with orange bromine water (fill 0.5). Left (base (240, 330)): label "+ hexane, shaken" (y 360), "stays orange" (y 390, muted). Right (base (560, 330)): after shaking the liquid is colourless; label "+ cyclohexene, shaken" (y 360), "colourless in seconds" (y 390, tone `result`). A "?" (tone `unknown`) at (400, 230).

**Body:**

Shake a little orange bromine water with hexane, an alkane: the orange stays. Shake it with cyclohexene, an alkene with a C=C double bond: the colour vanishes in seconds.

Both are hydrocarbons with six carbons. <b>What does the double bond do to the bromine?</b>

**Callout (concept):** Bromine water is dilute, but bromine irritates skin and lungs. Use goggles and gloves, small amounts, and a fume cupboard.

**Changes:** `+ two tubes of bromine water` · `+ one shaken with hexane, one with cyclohexene`

**Metrics:** el = ? · inter = ? · prod = ?

### Step 2 · The exposed π bond · explore

**Title:** A pair of electrons out in the open

**Scene:** The tubes go. Left: ethene (`molecule` id `eth`, letters, every H; carbons at (195, 220) and (265, 220)). Toggle: "σ only": a single C–C line, no lobes. "σ + π": the second line appears, and a p orbital (`orbital` pz, tone `blue`, alpha 0.35, r 46) stands on each carbon, the lobes above and below the bond. Right: `panel` (x 450, y 110, w 320) "The C=C bond": "σ bond: along the axis, 350 kJ/mol", "π bond: above and below", "π ≈ 610 − 350 = 260 kJ/mol", "π electrons: exposed, easy to reach" (lines 2–4 show with the π bond).

**Body:**

A C=C double bond is a σ bond along the line between the carbons, plus a π bond made by the sideways overlap of two p orbitals. Switch the π bond on.

The π electrons sit <b>above and below</b> the bond, away from the nuclei, and the π bond is weaker than the σ bond. So the C=C is a rich, exposed pair of electrons: a target for <b>electrophiles</b>, the electron-pair takers.

**Callout (insight):** Alkanes have only σ bonds, buried between the nuclei. That is why hexane ignored the bromine.

**Changes:** `− the tubes` · `+ ethene` · `+ a switch: the π bond` · `+ bond card`

**Metrics:** el = ? · inter = ? · prod = ? (live: σ only —)

**Interaction:** `toggle` "Show": σ only (start) / σ + π. The second line and the p orbitals appear; the card fills in.

### Step 3 · Bromine comes close · predict

**Title:** Which bromine atom turns δ+?

**Scene:** The orbitals and card go. Ethene lies flat at the bottom (carbons at (195, 300) and (265, 300)). A $\ce{Br2}$ molecule stands upright above the middle of the C=C (near Br at (230, 210), far Br at (230, 140)) in the same `molecule` id `rx`. Right: `panel` (x 450, y 110, w 320) "$\ce{Br2}$ alone": "two identical atoms", "no δ+ or δ−". After the reveal: "δ+" on the near Br, "δ−" on the far Br; the card reads "near the π cloud", "Br–Br pair pushed away", "near Br: δ+ (an electrophile)".

**Body:**

On its own, $\ce{Br2}$ is non-polar: two identical atoms share their pair equally. Now it drifts end-on towards the electron-rich C=C. Which bromine atom becomes slightly positive?

After the reveal:

<b>The near one.</b> The π electrons repel the Br–Br electrons, pushing them towards the far atom. The near Br is left short of electrons, δ+. Now it is an electrophile, ready to take the π pair.

**Callout (tip):** This is called an induced dipole: the polarity is caused by the neighbour, and it only lasts while the molecules are close.

**Changes:** `− the π lobes and card` · `+ a bromine molecule above the C=C` · `+ a card` · `~ (after you answer) δ+ and δ− appear`

**Metrics:** el = ? · inter = ? · prod = ? (after the answer: el = δ+ Br)

**Interaction:** `predict`: "Which Br becomes δ+?" Choices: (a) "The near one: the π electrons push the Br–Br pair away from it" ✔ (b) "The far one: it is further from the electrons, so it loses some" (c) "Neither: $\ce{Br2}$ is non-polar, so it can't react with ethene". Hint for (b): "Electrons repel electrons. The π cloud pushes the Br–Br pair away, towards the far atom, so the far one gains electrons." Hint for (c): "It is non-polar only on its own. Near the π cloud its electrons get pushed to one end."

### Step 4 · Two curly arrows · derive

**Title:** Electrophilic addition, one arrow at a time

**Scene:** The same `rx` molecule, switched by the toggle. Step 1: curly arrows (`arc`, tone `accent`) from the C=C to the near Br and from the Br–Br bond to the far Br. Step 2: the near Br is bonded to the left carbon, the right carbon carries "+" (a carbocation), the far Br has slid to (385, 240) as $\ce{Br-}$ with four lone pairs; an arrow runs from a lone pair to the C⁺. Product: the second Br is bonded below the right carbon: 1,2-dibromoethane. Right: `panel` (x 450, y 90, w 320) "Electrophilic addition", lines for each stage (below).

**Body:**

Step 1: the π pair moves to the δ+ bromine, making a C–Br bond, and the Br–Br pair moves to the far Br, which leaves as $\ce{Br-}$. The other carbon has lost its share of the π pair: it has only three bonds and a + charge. It is a <b>carbocation</b>.

Step 2: a lone pair on $\ce{Br-}$ moves to the C⁺ and makes the second C–Br bond. Two atoms have added across the double bond: an <b>electrophilic addition</b>. Total charge: 0, then +1 and −1, then 0.

**Callout (insight):** Bromine water's orange colour comes from $\ce{Br2}$. Once it has added across the C=C, the product is colourless. That is the test for a C=C bond.

**Changes:** `~ (switch) curly arrows, then the carbocation and bromide ion, then the product` · `+ mechanism card`

**Metrics:** el = δ+ Br · inter = ? · prod = ? (live: Step 1 inter = —; Step 2 inter = carbocation; Product inter = carbocation · prod = $\ce{CH2BrCH2Br}$)

**Interaction:** `toggle` "Stage": Step 1 (start) / Step 2 / Product. Atoms slide to their new partners; the card shows "π pair → δ+ Br", "Br–Br pair → far Br", "makes C⁺ and $\ce{Br-}$" / "$\ce{Br-}$ lone pair → C⁺", "carbocation: only 3 bonds on C" / "1,2-dibromoethane", "$\ce{C2H4 + Br2 -> C2H4Br2}$".

### Step 5 · Other partners · explore

**Title:** The same trick with other molecules

**Scene:** The mechanism goes. Top: the equation as big `text` (y 130, size 26). Below: `panel` (x 140, y 180, w 520) with the product, conditions and use. Toggle: $\ce{Br2}$: "$\ce{CH2=CH2 + Br2 -> CH2BrCH2Br}$"; "product: 1,2-dibromoethane", "conditions: room temperature", "use: the test for a C=C". $\ce{H2}$: "$\ce{CH2=CH2 + H2 -> CH3CH3}$"; "product: ethane", "conditions: nickel catalyst, about 150 °C", "use: hardening vegetable oil into vanaspati", "ΔH ≈ −124 kJ/mol from bond enthalpies". HBr: "$\ce{CH2=CH2 + HBr -> CH3CH2Br}$"; "product: bromoethane", "conditions: room temperature", "the electrophile: δ+ H of H–Br". Steam: "$\ce{CH2=CH2 + H2O -> CH3CH2OH}$"; "product: ethanol", "conditions: $\ce{H3PO4}$ catalyst, 300 °C, 60 atm", "use: making industrial ethanol".

**Body:**

Many small molecules add across a C=C the same way: one part goes on each carbon and the double bond becomes a single bond. Use the switch to see four of them.

Hydrogen needs a nickel catalyst and heat. Hydrogen bromide adds at room temperature, its δ+ hydrogen acting as the electrophile. Steam needs an acid catalyst, high temperature and pressure.

**Callout (concept):** Turning liquid oils into solid vanaspati is this reaction: hydrogen adds across some of the C=C bonds in the oil's long chains.

**Changes:** `− the mechanism and card` · `+ an equation` · `+ a switch: four partners` · `+ conditions card`

**Metrics:** el = δ+ Br (live: $\ce{H2}$ —; HBr δ+ H; steam $\ce{H+}$) · inter = carbocation (live: $\ce{H2}$ none) · prod = $\ce{CH2BrCH2Br}$ (live: ethane, bromoethane, ethanol)

**Interaction:** `toggle` "Add": $\ce{Br2}$ (start) / $\ce{H2}$ / HBr / Steam.

### Step 6 · Propene and HBr · predict

**Title:** Which carbon gets the bromine?

**Scene:** The card goes. Propene drawn condensed, `text` "$\ce{CH3-CH=CH2}$" (x 240, y 150, size 30), with "carbon 1" under the $\ce{CH2}$ and "carbon 2" under the CH (y 190, muted). "+ HBr" (x 470, y 150). A down arrow (`segment`, x 330, y 210 → 260) and a "?" (y 300). After the reveal: two products, "$\ce{CH3CHBrCH3}$" (x 230, y 300) with "2-bromopropane: major" under it (tone `result`) and "$\ce{CH3CH2CH2Br}$" (x 560, y 300) with "1-bromopropane: minor" (muted).

**Body:**

Propene's double bond is not the same at both ends: carbon 1 carries two H atoms, carbon 2 carries one H and a $\ce{CH3}$ group. When HBr adds, the H goes on one carbon and the Br on the other. Where does the Br end up?

After the reveal:

<b>Mostly on carbon 2</b>, the middle carbon. The main product is 2-bromopropane; only a little 1-bromopropane forms. The next step shows why the two are not made equally.

**Callout (tip):** "Major product" means the one that forms most; "minor" means less. Both form, because both routes are possible.

**Changes:** `− the equation and card` · `+ propene and HBr` · `~ (after you answer) the two products, major and minor`

**Metrics:** el = δ+ H · inter = ? · prod = ? (after the answer: prod = 2-bromopropane)

**Interaction:** `predict`: "Where does most of the Br end up?" Choices: (a) "Carbon 2, the middle carbon: 2-bromopropane" ✔ (b) "Carbon 1, the end carbon: 1-bromopropane" (c) "Half and half: the two ends are equally likely". Hint for (b): "Think about what forms first: the H⁺ adds and leaves a carbocation. Which carbocation is more stable?" Hint for (c): "The two routes go through different carbocations, and one is much more stable, so it forms faster."

### Step 7 · Why that carbon? · derive

**Title:** The more stable carbocation wins

**Scene:** The products go. Left: a carbocation drawn as three group labels (`text` at x 90, 200, 310, y 220) joined by `segment` bonds, switched by the toggle. H⁺ on carbon 1: labels "$\ce{H3C}$", "CH", "$\ce{CH3}$" with "+" on the middle carbon, and two small blue arrows (`segment`) from each $\ce{CH3}$ towards it. H⁺ on carbon 2: labels "$\ce{H3C}$", "$\ce{CH2}$", "$\ce{CH2}$" with "+" on the end carbon and one blue arrow. Under it (y 300): "secondary carbocation" or "primary carbocation". Right: `panel` (x 420, y 100, w 350). Carbon 1: "C⁺ has 2 alkyl groups", "each pushes electrons towards C⁺", "charge spread out: more stable", "forms faster → major product" (highlighted). Carbon 2: "C⁺ has 1 alkyl group", "less help spreading the charge", "less stable: forms slowly", "→ minor product" (highlighted).

**Body:**

The H⁺ adds first and leaves a carbocation. If it goes on carbon 1, the + sits on the middle carbon, which has <b>two</b> alkyl groups ($\ce{CH3}$ groups) beside it. If it goes on carbon 2, the + sits on an end carbon with only <b>one</b>.

Alkyl groups push electrons a little towards a positive carbon, spreading the charge out. More alkyl groups make a more stable carbocation, which forms faster. So the Br⁻ mostly finds the middle carbon.

**Callout (warn):** Markovnikov's rule ("the H goes to the carbon that already has more H atoms") is a shortcut, not a reason. The reason is the carbocation: H⁺ adds so as to leave the more stable one, with more alkyl groups on the C⁺.

**Changes:** `− propene and the products` · `+ a carbocation` · `+ a switch: where the H⁺ adds` · `+ stability card`

**Metrics:** el = δ+ H · inter = secondary C⁺ (live: carbon 2 → primary C⁺) · prod = 2-bromopropane (live: carbon 2 → 1-bromopropane, minor)

**Interaction:** `toggle` "H⁺ adds to": Carbon 1 (start) / Carbon 2. The labels and charge slide; the card changes.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The carbocation and card go. Left: the step-1 picture of the mechanism (ethene, $\ce{Br2}$, two curly arrows), as in step 4. Right: `panel` "Addition to alkenes" (x 360, y 60, w 410): "π bond: exposed electrons", "Electrophile adds first: carbocation", "Then the negative ion adds", "Bromine water: orange → colourless", "$\ce{H2}$ (Ni), HBr, steam ($\ce{H3PO4}$) add too", "More stable carbocation → major product".

**Body:**

<ul class="takeaways"><li>The C=C π bond is an exposed, electron-rich pair: it attracts <b>electrophiles</b>.</li><li>Near the π cloud, $\ce{Br2}$ becomes polarised; its δ+ end takes the π pair.</li><li><b>Electrophilic addition</b>: π pair → electrophile, giving a <b>carbocation</b>; then a negative ion adds to the C⁺.</li><li>Bromine water turns from orange to colourless: the test for C=C.</li><li>$\ce{H2}$ (nickel, 150 °C), HBr and steam ($\ce{H3PO4}$, 300 °C, 60 atm) add the same way.</li><li>With unsymmetrical alkenes, the route through the <b>more stable carbocation</b> gives the major product.</li></ul>

**Callout (next):** Next: haloalkanes, where a δ+ carbon is attacked by nucleophiles in two different ways, SN1 and SN2.

**Changes:** `− the carbocation and card` · `+ the bromine mechanism, small` · `+ recap card`

**Metrics:** el = electrophile · inter = carbocation · prod = addition product

## Recap

- Alkenes react by electrophilic addition because the π electrons are exposed.
- Mechanism: π pair → δ+ end of the electrophile, carbocation forms; nucleophile (e.g. $\ce{Br-}$) adds to C⁺.
- Bromine water decolourises with alkenes: the test for C=C.
- $\ce{H2}$/Ni, HBr, $\ce{H2O}$(g)/$\ce{H3PO4}$ all add across C=C.
- Unsymmetrical alkenes: the major product comes from the more stable (more alkyl-substituted) carbocation.

## Practice

1. Name the product when bromine adds to but-2-ene, $\ce{CH3CH=CHCH3}$. — **Answer:** 2,3-dibromobutane, $\ce{CH3CHBrCHBrCH3}$ — _Why:_ one Br adds to each carbon of the C=C, carbons 2 and 3.
2. Bromine water is shaken with hexane and, separately, with hex-1-ene. What do you see? — **Answer:** hexane: stays orange; hex-1-ene: turns colourless — _Why:_ only the alkene has a π bond to add bromine across.
3. What is the electrophile when HBr adds to ethene, and what forms? — **Answer:** the δ+ H of H–Br; bromoethane, $\ce{CH3CH2Br}$ — _Why:_ H is less electronegative than Br, so it is the δ+ end that takes the π pair.
4. Which product forms most when HBr adds to propene, and why? — **Answer:** 2-bromopropane — _Why:_ adding H⁺ to carbon 1 leaves a secondary carbocation (two alkyl groups), more stable than the primary one.
5. Estimate ΔH for $\ce{CH3CH=CH2 + H2 -> CH3CH2CH3}$ (C=C 610, H–H 436, C–C 350, C–H 410 kJ/mol). — **Answer:** −124 kJ/mol — _Why:_ broken C=C + H–H = 1046; made C–C + 2 C–H = 1170; 1046 − 1170 = −124, as for ethene.

## Visuals needed

- `glass` tube ×2 (orange and colourless liquid).
- `molecule` (letters): ethene; one 8-atom molecule (2 C, 4 H, 2 Br) whose positions and bonds change through the mechanism so the atoms slide; a 3-carbon carbocation with `atomLabels` and a "+" charge.
- `orbital` pz ×2 for the π bond.
- `curlyArrow` (new): `arc` with arrowhead, as in `curly-arrows`.
- `panel`, `segment` (small blue arrows for electron push), `text`.

## Next up

`haloalkanes`: the C–Br bond made here is polar, so nucleophiles attack its δ+ carbon, by one route or two.
