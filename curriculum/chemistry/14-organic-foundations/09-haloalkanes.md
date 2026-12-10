---
id: haloalkanes
module: 14-organic-foundations
title: 'Haloalkanes: SN1 and SN2'
summary: Three almost identical liquids drop their silver precipitates at very different speeds. The answer is the weakest bond, and the way the molecule lets it go.
level: intermediate
minutes: 10
requires: [curly-arrows, reaction-mechanisms]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Haloalkanes: SN1 and SN2

## Why this matters

Haloalkanes, alkanes with a halogen atom (F, Cl, Br or I) in place of a hydrogen, are the starting points for medicines, plastics and the old refrigerator gases. Their carbon–halogen bond is attacked by nucleophiles, and how fast depends on which halogen it is and how crowded the carbon is. Two mechanisms, SN1 and SN2, explain every result and show how a rate equation reveals what molecules are doing.

## Goals

1. Explain why the carbon of a C–X bond attracts nucleophiles: nucleophilic substitution (ticks at step 2)
2. Use bond enthalpies to explain the rate order C–I > C–Br > C–Cl (ticks at step 4)
3. Describe the one-step SN2 mechanism and its rate equation (ticks at step 5)
4. Describe the two-step SN1 mechanism through a carbocation and its rate equation (ticks at step 6)
5. Decide which mechanism a primary or tertiary haloalkane follows, and why (ticks at step 7)

## Misconceptions this lesson fixes

- **The most polar bond reacts fastest** → C–Cl is the most polar but the slowest; C–I, barely polar, is the fastest because it is the weakest (steps 3 and 4).
- **The nucleophile attacks the halogen end** → it attacks the δ+ carbon, from the side opposite the halogen (step 5).
- **SN1 has one step and SN2 has two** → the number counts the particles in the slow step: SN1 has two steps, SN2 only one (step 7, warn).

## Metrics (HUD)

| key  | label     | meaning                                  |
| ---- | --------- | ---------------------------------------- |
| bond | C–X bond  | bond enthalpy of the carbon–halogen bond |
| rate | Rate      | the rate equation                        |
| mech | Mechanism | SN1 or SN2                               |

Checks (python3): electronegativity (Pauling, as in `bond-polarity`): C 2.5, Cl 3.0, Br 2.8, I 2.5; differences 0.5, 0.3, 0.0. Bond enthalpies (A Level data booklet, the same source as `bond-enthalpy`), kJ/mol: C–Cl 340, C–Br 280, C–I 240. Hydrolysis by water in the silver nitrate test: $\ce{C4H9Br + H2O -> C4H9OH + H+ + Br-}$ (C 4; H 9 + 2 = 11 = 9 + 1 + 1; O 1; Br 1; charge 0 = +1 − 1) then $\ce{Ag+ + Br- -> AgBr(s)}$; AgCl white, AgBr cream, AgI yellow. $\ce{CH3Br + OH- -> CH3OH + Br-}$ (C 1, H 4, O 1, Br 1, charge −1 both sides). $\ce{(CH3)3CBr + OH- -> (CH3)3COH + Br-}$ (C 4, H 10, O 1, Br 1, charge −1). Rate tests: SN2 rate = k[RBr][OH⁻]: doubling [OH⁻] from 0.10 to 0.20 mol/dm³ doubles the rate (×2); SN1 rate = k[RBr]: rate unchanged (×1). Practice: $\ce{CH3CH2CH2Br + OH- -> CH3CH2CH2OH + Br-}$ (C 3, H 8, O 1, Br 1, charge −1 ✔).

## Storyboard

### Step 1 · Three precipitates · problem

**Title:** Which tube clouds over first?

**Scene:** Three test tubes (`glass` tube) of clear silver nitrate solution in ethanol (fill 0.5), bases at (200, 300), (400, 300), (600, 300), in a warm water bath (`rect`, x 120–680, y 230–310, tone `blue`, fill 0.12) labelled "water bath, 50 °C" (x 300, y 290, between the first two tubes). Under each tube (y 340): "1-chlorobutane", "1-bromobutane", "1-iodobutane"; under those (y 370, tone `unknown`): "?".

**Body:**

Add a few drops of three haloalkanes to warm silver nitrate solution mixed with ethanol: 1-chlorobutane, 1-bromobutane and 1-iodobutane. Water slowly swaps the halogen off as a halide ion, which meets the silver ions and makes a cloudy precipitate.

The three molecules differ only in their halogen atom. <b>Which tube clouds over first?</b>

**Callout (concept):** Ethanol is flammable, so the tubes are warmed in a water bath, never over a flame. Wear goggles; silver nitrate stains skin.

**Changes:** `+ three tubes of silver nitrate` · `+ a warm water bath` · `+ three haloalkanes`

**Metrics:** bond = ? · rate = ? · mech = ?

### Step 2 · A polar C–X bond · explore

**Title:** A δ+ carbon for a nucleophile

**Scene:** The tubes go. Left: a halomethane (`molecule` id `cx`, letters: C at (220, 230), H up, left and down, the halogen to the right at (310, 230)), with δ+ on C and δ− on X when the bond is polar. A hydroxide ion (`molecule` id `nu`, letters, O at (90, 160) with H, "−" and three lone pairs) upper left, and a curly arrow from its lone pair to the C. Right: `panel` (x 450, y 110, w 320) "The C–X bond". Toggle: Cl: "C 2.5, Cl 3.0: difference 0.5", "C is δ+", "bond enthalpy 340 kJ/mol". Br: "C 2.5, Br 2.8: difference 0.3", "C is δ+", "bond enthalpy 280 kJ/mol". I: "C 2.5, I 2.5: difference 0.0", "hardly polar at all", "bond enthalpy 240 kJ/mol".

**Body:**

Halogens are usually more electronegative than carbon, so in a C–X bond the carbon is <b>δ+</b>. A nucleophile, such as $\ce{OH-}$ or a water molecule, sends a lone pair to that carbon, and the halogen leaves as a halide ion: $\ce{CH3Br + OH- -> CH3OH + Br-}$.

One group swaps for another, started by a nucleophile: <b>nucleophilic substitution</b>. Use the switch to compare chlorine, bromine and iodine.

**Callout (tip):** The halide that leaves takes the C–X pair with it. A group that leaves this way is called the leaving group.

**Changes:** `− the tubes` · `+ a halomethane and a hydroxide ion` · `+ a switch: Cl, Br, I` · `+ bond card`

**Metrics:** bond = 340 kJ/mol (live: Br 280, I 240) · rate = ? · mech = ?

**Interaction:** `toggle` "Halogen": Cl (start) / Br / I. The halogen label, the δ charges and the card change.

### Step 3 · Which is fastest? · predict

**Title:** Which haloalkane reacts fastest?

**Scene:** The molecules and card go. The three tubes come back (as step 1), with "AgCl, white", "AgBr, cream", "AgI, yellow" under the names (y 370, muted). After the reveal: precipitate (`solid`) in each tube, most in the iodo tube (0.8), less in the bromo (0.4), a trace in the chloro (0.08); the labels gain "first", "second", "last, very slowly" (y 400; `result`, ink, muted).

**Body:**

You have two clues: chlorine makes the most polar bond, with the biggest δ+ on carbon, while iodine makes the weakest bond. Which haloalkane gives its precipitate first?

After the reveal:

<b>1-iodobutane, by far.</b> Its yellow silver iodide appears first, cream silver bromide follows, and white silver chloride forms only very slowly. The order matches bond strength, not polarity.

**Callout (insight):** The same test tells you which halogen a haloalkane contains, from the colour of the precipitate.

**Changes:** `− the molecules and card` · `+ the three tubes again, with precipitate names` · `~ (after you answer) precipitates appear`

**Metrics:** bond = ? · rate = ? · mech = ? (after the answer: bond = C–I fastest)

**Interaction:** `predict`: "Which gives its precipitate first?" Choices: (a) "1-chlorobutane: the most polar bond attracts the nucleophile best" (b) "1-bromobutane: in the middle on both counts" (c) "1-iodobutane: the C–I bond is the weakest" ✔. Hint for (a): "Polarity helps the nucleophile find the carbon, but the C–X bond still has to break. Which bond is easiest to break?" Hint for (b): "Look at the extremes: which bond needs the least energy to break?"

### Step 4 · Bond strength wins · derive

**Title:** Breaking the bond is the hard part

**Scene:** The tubes go. A `table` (x 90, y 110) "Bond | Electronegativity difference | kJ/mol | Order": C–Cl 0.5 340 "slowest"; C–Br 0.3 280 "middle"; C–I 0.0 240 "fastest" (highlighted row). Under it, horizontal bars (`rect`, from x 260, 1 unit per kJ/mol) for 340, 280, 240 at y 300, 340, 380, labelled at x 245 (right-aligned).

**Body:**

Every nucleophilic substitution must break the C–X bond. C–I needs only 240 kJ/mol, C–Br 280, C–Cl 340. The less energy the bond needs, the more collisions can break it, and <b>the faster the reaction</b>.

Polarity points the other way, yet C–I still wins. So bond enthalpy, not polarity, controls the rate here.

**Callout (insight):** The C–F bond (485 kJ/mol) is so strong that fluoroalkanes hardly react at all. That is why fluorine compounds are used in non-stick pans.

**Changes:** `− the tubes` · `+ table of polarity and bond enthalpy` · `+ bond-enthalpy bars`

**Metrics:** bond = C–I 240 kJ/mol · rate = ? · mech = ?

### Step 5 · SN2: one step · explore

**Title:** In from the back, out the front

**Scene:** The table goes. Bromomethane and a hydroxide ion as one `molecule` (id `sn2`, letters): C at (330, 230), Br to its right, three H in an umbrella pointing left (one plain, one wedge, one hash), $\ce{OH-}$ at the far left (O at (150, 230)). Toggle: Start: two curly arrows (O lone pair → C; C–Br bond → Br). Halfway: O and Br both joined to C by dashed bonds, the three H flat (vertical), "‡" (y 130); label "transition state" (y 340). End: O bonded on the left, the H umbrella flipped to point right, $\ce{Br-}$ moved off to the right with "−". Right: `panel` (x 530, y 90, w 240) "SN2": "one step", "rate = k[RBr][$\ce{OH-}$]", "2 particles in the step", "molecule turns inside out".

**Body:**

The hydroxide ion attacks the δ+ carbon <b>from the back</b>, opposite the bromine, where it is not pushed away by the bromine's electrons. As the O–C bond forms, the C–Br bond breaks, all in <b>one step</b>.

Both the haloalkane and the hydroxide take part in that one step, so the rate depends on both: rate = k[RBr][$\ce{OH-}$]. This is <b>SN2</b>: substitution, nucleophilic, 2 particles in the slow step.

**Callout (concept):** Halfway, the carbon is partly bonded to both O and Br, with its three H atoms flat. Then the umbrella flips, like one blown inside out by the wind.

**Changes:** `− the table and bars` · `+ bromomethane and a hydroxide ion` · `+ a switch: start, halfway, end` · `+ SN2 card`

**Metrics:** bond = C–Br 280 kJ/mol · rate = k[RBr][OH⁻] · mech = SN2

**Interaction:** `toggle` "Stage": Start (start) / Halfway / End. Atoms slide; bonds fade in and out; the umbrella flips.

### Step 6 · SN1: two steps · explore

**Title:** Let go first, then catch

**Scene:** The SN2 picture goes. 2-bromo-2-methylpropane and a hydroxide ion as one `molecule` (id `sn1`, letters): central C at (220, 230) with $\ce{CH3}$ above, left and below, Br to the right; $\ce{OH-}$ at the right (O at (560, 230)). Toggle: Start: a curly arrow from the C–Br bond to the Br. Carbocation: the Br has slid to (420, 160) as $\ce{Br-}$ with four lone pairs; the three $\ce{CH3}$ spread to a flat triangle; "+" on C; a curly arrow from an O lone pair to the C⁺. Product: O bonded to the C (right), OH group; $\ce{Br-}$ stays aside. Below right: `panel` (x 470, y 262, w 300) "SN1": "step 1 (slow): C–Br breaks", "step 2 (fast): $\ce{OH-}$ adds", "rate = k[RBr]", "1 particle in the slow step".

**Body:**

Here the carbon carries three bulky $\ce{CH3}$ groups. First, the C–Br bond breaks <b>on its own</b>, slowly, giving a carbocation and $\ce{Br-}$. Then the hydroxide joins the C⁺ in a fast second step.

The slow step contains only the haloalkane, so the rate does not depend on the hydroxide at all: rate = k[RBr]. This is <b>SN1</b>: 1 particle in the slow step.

**Callout (insight):** The flat carbocation can be attacked from either side. If the carbon had four different groups, SN1 would give a 50 : 50 mix of mirror forms.

**Changes:** `− the SN2 picture and card` · `+ 2-bromo-2-methylpropane and a hydroxide ion` · `+ a switch: start, carbocation, product` · `+ SN1 card`

**Metrics:** bond = C–Br 280 kJ/mol · rate = k[RBr] · mech = SN1

**Interaction:** `toggle` "Stage": Start (start) / Carbocation / Product.

### Step 7 · Which route? · insight

**Title:** Crowding decides the route

**Scene:** The SN1 picture goes. Two bar pairs (`rect`, tone `blue`), switched by the toggle, showing the rate at [$\ce{OH-}$] = 0.10 and 0.20 mol/dm³ (x 120–360, baseline y 330): 1-bromobutane: heights 80 and 160, label "rate × 2"; 2-bromo-2-methylpropane: 80 and 80, label "rate × 1". Under the bars (y 360): "0.10" and "0.20 mol/dm³ $\ce{OH-}$". Right: `panel` (x 420, y 90, w 350): primary: "primary: one alkyl group on C", "back of the C is open", "primary carbocation: unstable", "→ SN2"; tertiary: "tertiary: three alkyl groups on C", "$\ce{CH3}$ groups block the back", "tertiary carbocation: stable", "→ SN1".

**Body:**

A primary haloalkane (one alkyl group on the C–X carbon) has an open back for the nucleophile, and would make an unstable carbocation: it reacts by SN2. A tertiary one (three alkyl groups) has its back blocked by $\ce{CH3}$ groups but makes a stable carbocation: SN1.

The rate equation tells them apart. Double [$\ce{OH-}$]: the SN2 rate doubles; the SN1 rate does not change.

**Callout (warn):** The 1 and 2 in SN1 and SN2 count the particles in the slow step, not the number of steps. SN1 has two steps; SN2 has only one.

**Changes:** `− the SN1 picture and card` · `+ rate bars` · `+ a switch: primary or tertiary` · `+ reasons card`

**Metrics:** bond = C–Br 280 kJ/mol · rate = k[RBr][OH⁻] (live: tertiary k[RBr]) · mech = SN2 (live: tertiary SN1)

**Interaction:** `toggle` "Haloalkane": Primary (start; 1-bromobutane) / Tertiary (2-bromo-2-methylpropane). The bars, labels and card change.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The bars go. Left: the SN2 start picture (bromomethane, $\ce{OH-}$, two curly arrows). Right: `panel` "Haloalkanes" (x 410, y 60, w 360): "C–X: δ+ carbon, nucleophile attacks", "Rate: C–I > C–Br > C–Cl", "Weaker bond, faster reaction", "SN2: one step, rate = k[RBr][$\ce{OH-}$]", "SN1: carbocation, rate = k[RBr]", "Primary → SN2; tertiary → SN1".

**Body:**

<ul class="takeaways"><li>In a C–X bond the carbon is δ+; nucleophiles attack it and the halide leaves: <b>nucleophilic substitution</b>.</li><li>Rate C–I > C–Br > C–Cl, following bond enthalpy (240, 280, 340 kJ/mol), not polarity.</li><li><b>SN2</b>: one step, attack from the back, the molecule turns inside out; rate = k[RBr][$\ce{OH-}$].</li><li><b>SN1</b>: the C–X bond breaks first (slow), then the nucleophile joins the carbocation; rate = k[RBr].</li><li>Primary haloalkanes react by SN2; tertiary by SN1.</li></ul>

**Callout (next):** Next: alcohols, the products of these reactions, and how oxidation turns them into aldehydes, ketones and acids.

**Changes:** `− the bars and card` · `+ the SN2 picture` · `+ recap card`

**Metrics:** bond = C–I 240 kJ/mol weakest · rate = depends on route · mech = SN1 or SN2

## Recap

- Haloalkanes undergo nucleophilic substitution at the δ+ carbon.
- Reactivity C–I > C–Br > C–Cl because bond enthalpy falls (340 → 280 → 240 kJ/mol).
- SN2: one step, backside attack, inversion; rate = k[RX][Nu].
- SN1: slow ionisation to a carbocation, then fast attack; rate = k[RX].
- Primary → SN2 (open, unstable cation); tertiary → SN1 (crowded, stable cation).

## Practice

1. Put 2-chloropropane, 2-bromopropane and 2-iodopropane in order of how fast they react with water. — **Answer:** 2-iodopropane > 2-bromopropane > 2-chloropropane — _Why:_ C–I (240) is the weakest bond and C–Cl (340) the strongest.
2. Write the equation for 1-bromopropane with aqueous hydroxide ions, and name the product. — **Answer:** $\ce{CH3CH2CH2Br + OH- -> CH3CH2CH2OH + Br-}$; propan-1-ol — _Why:_ OH replaces Br (C 3, H 8, O 1, Br 1, charge −1 both sides).
3. A reaction has rate = k[RBr][$\ce{OH-}$]. Which mechanism is it? — **Answer:** SN2 — _Why:_ both particles appear in the rate equation, so both are in the slow (only) step.
4. Why does 2-bromo-2-methylpropane react by SN1? — **Answer:** its three $\ce{CH3}$ groups block attack from the back and stabilise the carbocation — _Why:_ tertiary carbocations are stable, and the crowded back stops SN2.
5. A haloalkane gives a cream precipitate in the silver nitrate test. Which halogen does it contain? — **Answer:** bromine — _Why:_ AgBr is cream; AgCl is white and AgI is yellow.

## Visuals needed

- `glass` tube ×3 with `solid` precipitate (white, cream, yellow); `rect` water bath.
- `molecule` (letters): halomethane + hydroxide with δ charges; one 7-atom molecule (C, 3 H, Br, O, H) whose positions, bonds and `bondStyles` (wedge, hash, dashed) change through SN2; one 7-atom molecule (4 C, Br, O, H) with $\ce{CH3}$ `atomLabels` through SN1.
- `curlyArrow` (new): `arc` with arrowhead, as in `curly-arrows`.
- `table`, `rect` bars, `panel`, `text`.

## Next up

`alcohols`: substitution makes alcohols; now see how they are classified and oxidised.
