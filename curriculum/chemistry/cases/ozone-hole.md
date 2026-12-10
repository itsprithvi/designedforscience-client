---
id: ozone-hole
module: cases
category: planet
uses: [alkanes-and-radicals, catalysts]
title: How one chlorine atom wrecks the ozone
summary: High above Antarctica, a few chlorine atoms tear a hole in the ozone layer every spring. Follow one chlorine radical round its loop and count how much ozone it destroys.
level: intermediate
minutes: 7
requires: []
---

# How one chlorine atom wrecks the ozone

## Why this matters

The ozone layer stops most of the Sun's harmful ultraviolet light. In the 1980s scientists found it thinning, worst of all over Antarctica each spring. The culprits were CFCs from old fridges and spray cans, and the reason a trace of them does so much harm is a radical chain in which chlorine acts as a catalyst.

## Metrics (HUD)

| key | label             | meaning                                         |
| --- | ----------------- | ----------------------------------------------- |
| o3  | Ozone per Cl atom | ozone molecules one chlorine atom destroys      |
| cl  | Chlorine used up  | how much of the chlorine the loop uses up       |
| dh  | ΔH overall        | enthalpy change of the overall reaction, kJ/mol |

## Storyboard

Notation as in the alkanes-and-radicals lesson: a radical is written with a dot, $\ce{Cl^.}$, and a fish-hook arrow moves one electron. The chlorine monoxide radical is $\ce{ClO^.}$. Bond enthalpy C–Cl 340 kJ/mol (as in that lesson). The two-radical loop is drawn as in that lesson's chain step (`text` radicals joined by two curly `arc` arrows). The sky, ozone layer, Sun, ground, spray can and ice clouds are math-2d `rect`, `circle` and `segment`. Ozone is a bent `molecule` of three O atoms (ball mode).

### Step 1 · A hole in the sky · problem

**Title:** How much ozone can one chlorine atom destroy?

**Scene:** Top left: the Sun (`circle` with rays). Three arrows “ultraviolet from the Sun” come down onto a blue band “ozone layer, about 15–35 km up”; under it, “most ultraviolet stops here” (muted). Bottom: the ground (`rect`), an old spray can “old CFC spray can” and a dashed arrow “CFCs drift up over years” to the band. Right: “chlorine: a few parts per billion”, “ozone: a few parts per million”, and “ozone destroyed by one Cl atom: ?” (tone `unknown`).

**Body:**

High in the sky, 15 to 35 km up, a thin spread of <b>ozone</b>, $\ce{O3}$, soaks up most of the Sun's ultraviolet light. Since the 1980s, the ozone over Antarctica has thinned every spring: in the worst years, to about a third of its usual amount.

The cause was chlorine from CFCs, gases once used in fridges and spray cans. Up there, chlorine is only a few parts per billion, while ozone is about a thousand times more plentiful. <b>How can so little chlorine destroy so much ozone?</b>

**Callout (concept):** Ozone is a form of oxygen with three atoms instead of two. Ultraviolet light causes sunburn and skin cancer, so less ozone means more of it reaches the ground.

**Changes:** `+ the Sun and the ozone layer` · `+ a spray can, CFCs drifting up` · `+ the question`

**Metrics:** o3 = ? · cl = ? · dh = ?

### Step 2 · Light frees chlorine · insight

**Title:** Ultraviolet splits a CFC

**Scene:** − the sky picture. Left: CFC-12, $\ce{CF2Cl2}$, drawn with letters (C in the middle, F above and below, Cl left and right), labelled “dichlorodifluoromethane (CFC-12)”. A “UV” arrow comes down onto the right C–Cl bond, with two fish-hook arrows from the bond, one to C and one to Cl. Right: `panel` “Ultraviolet splits a CFC”: “$\ce{CF2Cl2 -> CF2Cl^. + Cl^.}$”, “breaks C–Cl: 340 kJ/mol”, “absorbs only UV below about 220 nm”, “that light is found only high up”.

**Body:**

CFCs are as unreactive as the alkanes they are built from: at the ground they last for decades. Slowly they drift up into the stratosphere, the layer of air above about 15 km.

Up there, hard ultraviolet light splits a C–Cl bond <b>homolytically</b>: each atom keeps one electron, as the fish-hook arrows show. Out comes a chlorine radical, $\ce{Cl^.}$, just like the initiation step in the alkanes lesson.

**Callout (concept):** Light below 352 nm carries the 340 kJ/mol needed, but a CFC molecule soaks up only light shorter than about 220 nm. Oxygen and ozone soak that light up before it gets low, so CFCs break up only once they climb high into the stratosphere.

**Changes:** `− the sky picture` · `+ a CFC molecule` · `+ fish-hook arrows on a C–Cl bond` · `+ the initiation equation`

**Metrics:** o3 = ? · cl = ? · dh = ?

### Step 3 · Your guess · predict

**Title:** What happens to the chlorine?

**Scene:** Left: “$\ce{Cl^.}$” → an arrow → an ozone molecule labelled “ozone, $\ce{O3}$”. Right: `panel` “The first two moves”: “$\ce{Cl^. + O3 -> ClO^. + O2}$”, “$\ce{ClO^.}$ is still a radical”, “then it meets an O atom”, “$\ce{ClO^. + O -> ? + O2}$”. After the reveal: the left becomes the loop, $\ce{Cl^.}$ on top and $\ce{ClO^.}$ below, joined by two curly arrows: down the left “+ $\ce{O3}$, out $\ce{O2}$”, up the right “+ $\ce{O}$, out $\ce{O2}$”. The panel becomes “$\ce{Cl^. + O3 -> ClO^. + O2}$”, “$\ce{ClO^. + O -> Cl^. + O2}$”, “the same $\ce{Cl^.}$ comes back” (highlighted), “ready for the next ozone”.

**Body:**

A chlorine radical meets an ozone molecule and pulls one oxygen atom off it: $\ce{Cl^. + O3 -> ClO^. + O2}$. The chlorine monoxide, $\ce{ClO^.}$, still has an unpaired electron.

High up, ultraviolet light also splits some oxygen and ozone into single oxygen atoms, O. When $\ce{ClO^.}$ meets one of them, what happens to the chlorine?

**Interaction:** `predict`

- Question: "After both moves, what has become of the chlorine?"
- "It is stuck as $\ce{ClO}$: one chlorine atom, one ozone" — hint: "$\ce{ClO^.}$ is a radical, hungry for a partner. An oxygen atom pulls its O away to make $\ce{O2}$. What is left?"
- "It is used up, like any reactant" — hint: "Count the chlorine atoms: one goes into the first move, and one comes out of the second."
- "It comes back as $\ce{Cl^.}$, ready for another ozone" ✓

**After the reveal:** "<b>It comes back.</b> The oxygen atom takes the O from $\ce{ClO^.}$ to make $\ce{O2}$, and leaves the chlorine radical free again: $\ce{ClO^. + O -> Cl^. + O2}$. A radical in, a radical out: it is a propagation loop, like the one in the alkanes lesson."

**Changes:** `+ a chlorine radical and an ozone molecule` · `+ a card` · `~ (after you answer) the loop and the second equation`

**Metrics:** o3 = ? · cl = ? (after the reveal: o3 = 1 per loop · cl = none) · dh = ?

### Step 4 · Adding the loop · derive

**Title:** The chlorine cancels out

**Scene:** `panel` “Add the two steps (ΔH in kJ/mol)”: “$\ce{Cl^. + O3 -> ClO^. + O2}$ ΔH = −162”, “$\ce{ClO^. + O -> Cl^. + O2}$ ΔH = −230”, “$\ce{Cl^.}$ and $\ce{ClO^.}$ appear on both sides: cancel”, “$\ce{O3 + O -> 2O2}$ ΔH = −392” (highlighted), “the same as without chlorine”. Below: “chlorine in at the start, out at the end: a catalyst” (tone `result`) and “ozone + oxygen atom → two oxygen molecules” (muted).

**Body:**

Add the two moves. $\ce{Cl^.}$ and $\ce{ClO^.}$ each appear once on the left and once on the right, so they cancel. What is left is $\ce{O3 + O -> 2O2}$: one ozone molecule destroyed each time round. Check: 4 O atoms on each side.

The chlorine is not in the overall equation and is <b>not used up</b>. That is exactly what a catalyst is. As the catalysts lesson showed, ΔH is the same with or without it: −162 + (−230) = <b>−392 kJ/mol</b>.

**Callout (warn):** Don't count chlorine like a reactant, one atom for one ozone. A catalyst is handed back after every turn, so parts per billion of chlorine can wreck parts per million of ozone.

**Changes:** `− the loop` · `+ the two steps added up` · `+ chlorine is a catalyst`

**Metrics:** o3 = 1 per loop · cl = none · dh = −392 kJ/mol

### Step 5 · Round and round · explore

**Title:** Drag the number of loops

**Scene:** Left: the loop, smaller. Right: `panel` “One chlorine atom”: “times round the loop: 1”, “ozone destroyed: 1”, “oxygen made: 2 $\ce{O2}$”, “chlorine used up: none”. Bottom: a strip marked 1, 10, 100, 1,000, 10,000, 100,000 at equal spacing (each mark ten times the one before), with a pointer at the current number, and the caption “ozone molecules destroyed by one $\ce{Cl^.}$”.

**Body:**

Drag the slider. Each notch sends the same chlorine atom round the loop ten times as often. Every turn destroys one ozone molecule and makes two oxygen molecules, and the chlorine is still there at the end.

Before something finally locks it away, one chlorine atom can go round <b>up to about 100,000 times</b>.

**Interaction:** `slider` loops, notches 0 to 5 (step 1, start 0); the number of loops is $10^{\text{notch}}$.

| notch           | 0    | 1    | 2    | 3     | 4      | 5       |
| --------------- | ---- | ---- | ---- | ----- | ------ | ------- |
| loops           | 1    | 10   | 100  | 1,000 | 10,000 | 100,000 |
| ozone destroyed | 1    | 10   | 100  | 1,000 | 10,000 | 100,000 |
| oxygen made     | 2    | 20   | 200  | 2,000 | 20,000 | 200,000 |
| chlorine used   | none | none | none | none  | none   | none    |

**Changes:** `− the working card` · `+ the loop and a counting card` · `+ a ×10 strip and a slider`

**Metrics:** o3 = live · cl = none · dh = −392 kJ/mol

### Step 6 · Locked away · insight

**Title:** What stops the chain, and why Antarctica

**Scene:** Left: `panel` “Locked away, for a while”: “$\ce{Cl^. + CH4 -> HCl + CH3^.}$”, “$\ce{ClO^. + NO2 -> ClONO2}$”, “on ice clouds over Antarctica:”, “$\ce{HCl + ClONO2 -> Cl2 + HNO3}$” (highlighted), “spring sunlight: $\ce{Cl2 -> 2Cl^.}$”. Right: an ice cloud (overlapping `circle`s) labelled “ice clouds, below about −78 °C”, a Sun “spring” above it, and “chlorine set free all at once” (tone `result`).

**Body:**

The chain stops when chlorine is locked into a molecule that is not a radical. A chlorine radical can take an H atom from methane, the same move as in the alkanes lesson, making HCl. $\ce{ClO^.}$ can join nitrogen dioxide to make chlorine nitrate, $\ce{ClONO2}$.

Over Antarctica, the winter air drops below about −78 °C and thin <b>ice clouds</b> form. On the ice surface, HCl and $\ce{ClONO2}$ react to make $\ce{Cl2}$. When the Sun returns in spring, light splits it into radicals all at once, and the ozone falls fast.

**Callout (concept):** The ozone hole is not what drives global warming. It lets in more ultraviolet, not more heat. (CFCs do trap heat as greenhouse gases, but that is a separate effect.)

**Changes:** `− the loop, card and strip` · `+ the reactions that lock chlorine away` · `+ an ice cloud and the spring Sun`

**Metrics:** o3 = up to about 100,000 · cl = none · dh = −392 kJ/mol

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** Left: the loop, small. Right: `panel` “One chlorine atom”: “UV splits a CFC: $\ce{Cl^.}$”, “$\ce{Cl^. + O3 -> ClO^. + O2}$”, “$\ce{ClO^. + O -> Cl^. + O2}$”, “overall: $\ce{O3 + O -> 2O2}$”, “Cl is a catalyst: not used up”, “up to about 100,000 $\ce{O3}$ each”.

**Body:**

- Ultraviolet high in the stratosphere splits CFCs and frees chlorine radicals, $\ce{Cl^.}$.
- $\ce{Cl^. + O3 -> ClO^. + O2}$, then $\ce{ClO^. + O -> Cl^. + O2}$: a radical in, a radical out.
- Overall $\ce{O3 + O -> 2O2}$. The chlorine cancels: it is a catalyst, not used up.
- So one chlorine atom can destroy up to about 100,000 ozone molecules before it is locked away.
- Chemistry used: alkanes and free-radical substitution; catalysts.

**Callout (insight):** The Montreal Protocol of 1987 phased out CFCs worldwide. Chlorine in the stratosphere is now slowly falling, and the ozone over Antarctica is expected to recover to its 1980 level around 2066.

**Changes:** `− the ice cloud and card` · `+ the loop` · `+ recap card`

**Metrics:** o3 = up to about 100,000 · cl = none · dh = −392 kJ/mol

## Visuals needed

- Sun, ozone band, ground, spray can and ice cloud from math-2d `circle`, `rect` and `segment`; ozone as a three-atom `molecule` spec (ball mode); CFC-12 as a letters `molecule`; fish-hook and curly arrows built from `arc` as in alkanes-and-radicals; the ×10 strip from `rect`, `segment` and `text`.

## Numbers (checked with python3)

- Equations: $\ce{Cl^. + O3 -> ClO^. + O2}$ (Cl 1, O 3 each side); $\ce{ClO^. + O -> Cl^. + O2}$ (Cl 1, O 2); overall $\ce{O3 + O -> 2O2}$ (O 4 = 4). $\ce{CF2Cl2 -> CF2Cl^. + Cl^.}$ (C 1, F 2, Cl 2). $\ce{Cl^. + CH4 -> HCl + CH3^.}$ (C 1, H 4, Cl 1). $\ce{ClO^. + NO2 -> ClONO2}$ (Cl 1, N 1, O 3). $\ce{HCl + ClONO2 -> Cl2 + HNO3}$ (H 1, Cl 2, N 1, O 3).
- ΔH from standard enthalpies of formation (kJ/mol, data-book values): O 249.2, $\ce{O3}$ 142.7, Cl 121.3, ClO 101.6, $\ce{O2}$ 0. Step 1: 101.6 − 121.3 − 142.7 = −162.4 ≈ −162. Step 2: 121.3 − 101.6 − 249.2 = −229.5 ≈ −230. Sum −391.9 ≈ −392, equal to the direct $\ce{O3 + O -> 2O2}$: −249.2 − 142.7 = −391.9.
- C–Cl 340 kJ/mol (alkanes-and-radicals). Photon energy per mole 119,738 / λ(nm) kJ/mol, so 340 kJ/mol ↔ 119,738 / 340 = 352 nm. CFC-12 absorbs only below about 220 nm (typical textbook figure).
- Chlorine in the stratosphere about 3.5 parts per billion (peak late 1990s); ozone up to about 8 parts per million where it is richest: about 2300 : 1, “about a thousand times” as an order of magnitude.
- “Up to about 100,000 ozone molecules per Cl atom” is the commonly quoted figure (e.g. US EPA). Slider: loops $10^k$, ozone destroyed = loops, $\ce{O2}$ made = 2 × loops.
- Antarctic spring ozone: about 300 Dobson units in the 1970s, about 100 in the worst years (“about a third”). Polar stratospheric clouds form below about −78 °C. Montreal Protocol 1987; Antarctic recovery to 1980 levels expected around 2066 (WMO/UNEP 2022 assessment).
