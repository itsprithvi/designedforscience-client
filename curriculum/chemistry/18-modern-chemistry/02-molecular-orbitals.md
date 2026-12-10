---
id: molecular-orbitals
module: 18-modern-chemistry
title: Molecular orbitals: why O₂ is magnetic
summary: Pour liquid oxygen past a magnet and it sticks; liquid nitrogen falls straight through. Let the atoms' electron waves add and cancel, and the reason appears.
level: advanced
minutes: 10
requires: [schrodinger-atom, sigma-and-pi]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Molecular orbitals: why O₂ is magnetic

## Why this matters

Lewis structures and dot-and-cross diagrams work well for most molecules, but they get oxygen wrong: they show every electron paired, yet liquid oxygen sticks to a magnet. Molecular orbital theory treats the electrons as waves spread over the whole molecule. It explains oxygen's magnetism, why helium never forms $\ce{He2}$, and gives bond orders such as 1.5 that no Lewis structure can.

## Goals

1. Explain how two atomic orbitals make a lower bonding and a higher antibonding molecular orbital (ticks at step 2)
2. Find a bond order: (bonding − antibonding electrons) ÷ 2 (ticks at step 3)
3. Fill the molecular orbitals of $\ce{B2}$ to $\ce{Ne2}$ and say which are magnetic (ticks at step 5)
4. Explain why $\ce{O2}$ has a double bond and is still magnetic (ticks at step 6)

## Misconceptions this lesson fixes

- **More electrons always means more bonding** → in $\ce{He2}$ the extra pair goes into an antibonding orbital and cancels the bond (step 4).
- **A double bond means every electron is paired** → $\ce{O2}$ has bond order 2 and two unpaired electrons (step 6).
- **Antibonding electrons take no part** → each one undoes a bonding electron (steps 3 and 4).
- **Bonds come only in whole numbers** → $\ce{O2-}$ has bond order 1.5 (step 7).

## Metrics (HUD)

| key | label              | meaning                                         |
| --- | ------------------ | ----------------------------------------------- |
| mol | Molecule           | the molecule or ion on the stage                |
| bo  | Bond order         | (bonding − antibonding electrons) ÷ 2           |
| unp | Unpaired electrons | electrons alone in an orbital                   |
| mag | Magnetic?          | pulled into a magnet (needs unpaired electrons) |

Checks: outer (valence) electrons in a second-row $\ce{X2}$: $2(Z - 2)$. Fill order σ2s, σ*2s, then π2p (×2) before σ2p for B, C, N, and σ2p before π2p for O, F, Ne; then π*2p (×2), σ*2p. $\ce{B2}$ 6: bonding 4, antibonding 2, BO 1, 2 unpaired (one in each π). $\ce{C2}$ 8: 6 − 2, BO 2, 0 unpaired. $\ce{N2}$ 10: 8 − 2, BO 3, 0. $\ce{O2}$ 12: 8 − 4, BO 2, 2 unpaired (π*). $\ce{F2}$ 14: 8 − 6, BO 1, 0. $\ce{Ne2}$ 16: 8 − 8, BO 0. $\ce{O2+}$ 11: 8 − 3, BO 2.5, 1 unpaired; $\ce{O2-}$ 13: 8 − 5, BO 1.5, 1 unpaired. $\ce{H2}$: (2 − 0)/2 = 1; $\ce{He2}$: (2 − 2)/2 = 0; $\ce{He2+}$: (2 − 1)/2 = 0.5. Bond data (textbook values): $\ce{N2}$ 110 pm, 945 kJ/mol; $\ce{O2}$ 121 pm, 498 kJ/mol; $\ce{F2}$ 142 pm, 158 kJ/mol. Liquid oxygen boils at −183 °C.

## Storyboard

### Step 1 · A magnetic liquid · problem

**Title:** Why does liquid oxygen stick to a magnet?

**Scene:** Left: a magnet's two poles (`rect`s, red "N" and blue "S", x 100–150 and 170–220, y 120–250) with pale blue liquid (`rect`, tone `blue`) hanging in the gap; "liquid oxygen:" / "sticks in the gap" under it. Middle: a second magnet (x 360–480) with a thin teal stream (`rect`) falling straight through the gap; "liquid nitrogen:" / "falls straight through". Right: oxygen's Lewis structure (`molecule` oxygen, letters, two lone pairs on each atom) at (670, 170), "Lewis: every electron" / "in a pair" and "So why magnetic?" (tone `unknown`).

**Body:**

Cool oxygen to −183 °C and it becomes a pale blue liquid. Pour it between the poles of a strong magnet and it <b>sticks there</b>, hanging in the gap. Liquid nitrogen poured the same way falls straight through.

Being pulled into a magnet needs <b>unpaired electrons</b>. But the Lewis structure of oxygen, $\ce{O=O}$, has every electron in a pair. So why is oxygen magnetic?

**Callout (concept):** Liquid oxygen is very cold and makes fuels burn fiercely, so this is done only by trained people with face shields, far from anything that can burn.

**Changes:** `+ liquid oxygen held by a magnet` · `+ liquid nitrogen falling through` · `+ Lewis structure of oxygen`

**Metrics:** mol = $\ce{O2}$ · bo = ? · unp = ? · mag = yes

### Step 2 · Waves add or cancel · explore

**Title:** Two electron waves meet

**Scene:** The magnets go. Two hydrogen nuclei (`counter`s "H") at (300, 230) and (500, 230) on a dashed rest line. Each one's 1s wave is a faint dashed `plot`; their combination is a thick `plot`. In step: the sum (tone `result`), high between the nuclei; top "in step: the waves add", bottom "more electron between the nuclei" / "it pulls both in: a bonding orbital, σ". Out of step: the second wave flips, the difference (tone `error`) crosses zero midway, where a red dot marks the node; "out of step: the waves cancel", "a node between the nuclei" / "it pushes them apart: antibonding, σ*".

**Body:**

Bring two hydrogen atoms together. Each electron is a 1s wave. Where the waves overlap they combine, and they can do it in two ways.

<b>In step</b>, they add: more electron wave sits between the nuclei, pulling both nuclei towards it. <b>Out of step</b>, they cancel: a node appears between the nuclei. Switch between the two.

**Callout (concept):** Two atomic orbitals always make two <b>molecular orbitals</b>, which belong to the whole molecule: a bonding one (σ) and an antibonding one (σ*, "sigma star").

**Changes:** `− magnets and Lewis structure` · `+ two 1s waves on two nuclei` · `+ toggle: in step / out of step`

**Metrics:** mol = $\ce{H2}$ · bo = ? · unp = ? · mag = ?

**Interaction:** `toggle`: In step / Out of step, starts on In step. The combined wave, the node dot and the captions update.

### Step 3 · Bond order · derive

**Title:** Fill the molecular orbitals of hydrogen

**Scene:** An energy diagram: an "energy" arrow up the left; one box (`orbitalBoxes`) for each H 1s at (80–120, 225) and (400–440, 225), each with one arrow; σ*1s (red) at (240–280, 125), empty; σ1s (green) at (240–280, 325) with a pair; dashed lines join each 1s to both. Right: `panel` (x 490–780) "Hydrogen, $\ce{H2}$": "bonding electrons: 2", "antibonding electrons: 0", "bond order $= \tfrac{2 - 0}{2} = 1$" (highlighted), "one bond: H–H".

**Body:**

Draw it as an energy diagram. The bonding orbital σ1s is <b>lower</b> in energy than the 1s orbitals it came from; the antibonding σ*1s is <b>higher</b>, by about the same amount.

Fill from the bottom, two electrons per orbital, as in atoms. Hydrogen's 2 electrons both go into σ1s, so the molecule is lower in energy than two separate atoms. That is a bond.

Antibonding electrons undo bonding ones, so count: <b>bond order = (bonding − antibonding) ÷ 2</b>. For $\ce{H2}$, $(2 - 0) \div 2 = 1$: one bond.

**Callout (tip):** Bond order 1 is a single bond, 2 a double bond, 3 a triple bond. It can also be a half, as you will see.

**Changes:** `− waves and toggle` · `+ energy diagram: two 1s → σ1s and σ*1s` · `+ working: bond order`

**Metrics:** mol = $\ce{H2}$ · bo = 1 · unp = 0 · mag = no

### Step 4 · Helium pairs? · predict

**Title:** Can two helium atoms make $\ce{He2}$?

**Scene:** The same diagram, but each He 1s box holds a pair and the molecular orbitals are empty; the panel "Helium, $\ce{He2}$?" reads "4 electrons to place", "bond order = ?". After the answer: σ1s and σ*1s both hold a pair, and the panel reads "bonding electrons: 2", "antibonding electrons: 2", "bond order $= \tfrac{2 - 2}{2} = 0$", "no bond: no $\ce{He2}$" (highlighted).

**Body:**

Each helium atom brings two electrons, so $\ce{He2}$ would have four. More electrons than hydrogen: does that make a stronger bond?

After the reveal:

Two electrons fill σ1s, and the other two must go into σ*1s. Bond order $= (2 - 2) \div 2 = 0$. <b>No bond.</b>

That is why helium is a gas of single atoms. The antibonding pair cancels everything the bonding pair gained.

**Callout (warn):** More electrons does not mean more bonding. Electrons in antibonding orbitals weaken a bond; enough of them cancel it.

**Changes:** `~ helium atoms with 2 electrons each` · `~ (after you answer) σ1s and σ*1s both filled`

**Metrics:** mol = $\ce{He2}$ · bo = ? · unp = ? · mag = ? (after the answer: 0 · 0 · no molecule)

**Interaction:** `predict`: "Two helium atoms (4 electrons in all)…" Choices: (a) "make a stronger bond than hydrogen: more electrons" (b) "make no bond: the antibonding pair cancels it" ✔ (c) "make a single bond, like hydrogen". Hint for (a): "Only two electrons fit in σ1s. The other two must go up into σ*1s, which works against the bond." Hint for (c): "Count both pairs: 2 bonding and 2 antibonding give $(2 - 2) \div 2 = 0$."

### Step 5 · B₂ to Ne₂ · explore

**Title:** Fill the diagram for the second row

**Scene:** The hydrogen diagram goes. A molecular orbital column (`orbitalBoxes` centred at x 250, levels 60 units apart from y 390 upwards): σ2s, σ*2s, then π2p (two boxes) and σ2p (their order swaps between $\ce{N2}$ and $\ce{O2}$, so the boxes slide), π*2p (two boxes), σ*2p; bonding levels green, antibonding red, names on the left. Right (x 580): the formula, "10 outer electrons", "bonding 8, antibonding 2", "bond order $= \tfrac{8 - 2}{2} = 3$" (green), "all paired → not magnetic" and, for $\ce{N2}$, $\ce{O2}$ and $\ce{F2}$, "bond: 110 pm, 945 kJ/mol" (muted). A slider steps from $\ce{B2}$ to $\ce{Ne2}$.

**Body:**

From lithium on, the 2s and 2p orbitals combine too. Two 2s give σ2s and σ*2s. Six 2p give a σ2p, two π2p, two π*2p and a σ*2p. The two π orbitals have the same energy.

Fill them from the bottom, using Hund's rule for each pair of π orbitals: one electron in each before any pair up. Slide from $\ce{B2}$ to $\ce{Ne2}$ and watch the bond order and the unpaired electrons.

**Callout (tip):** For $\ce{B2}$, $\ce{C2}$ and $\ce{N2}$ the π2p level lies below σ2p; from $\ce{O2}$ on it lies above. The fill order changes, but the counting doesn't.

**Changes:** `− hydrogen and helium diagrams` · `+ molecular orbital diagram for the second row` · `+ slider: molecule`

**Metrics:** mol = $\ce{N2}$ · bo = 3 · unp = 0 · mag = no (live: $\ce{B2}$ 1, 2, yes; $\ce{C2}$ 2, 0, no; $\ce{O2}$ 2, 2, yes; $\ce{F2}$ 1, 0, no; $\ce{Ne2}$ 0, —, no molecule)

**Interaction:** `slider`: molecule, Z = 5 ($\ce{B2}$) to 10 ($\ce{Ne2}$), step 1, starts at 7 ($\ce{N2}$). The electrons, level order, readout and metrics update.

### Step 6 · Oxygen explained · insight

**Title:** Oxygen: a double bond and two unpaired electrons

**Scene:** The column set to $\ce{O2}$, with the π*2p boxes outlined (accent) and an arrow pointing at them from the right: "two unpaired electrons" / "in π*: two tiny magnets" (accent), "bond order 2: a double bond" (green). Below right: a small magnet with liquid oxygen in its gap.

**Body:**

Oxygen has 12 outer electrons. The last two go into the two π* orbitals, which have the same energy, so by Hund's rule they sit <b>one in each, unpaired</b>.

Each unpaired electron acts as a tiny magnet, so liquid oxygen is pulled into the field. And the bond order is $(8 - 4) \div 2 = 2$: the double bond the Lewis structure shows. One diagram explains both.

**Callout (insight):** Nitrogen has two fewer electrons, so its π* orbitals are empty: bond order 3, all paired, not magnetic. That is why it fell through the magnet.

**Changes:** `~ the diagram set to O₂` · `+ the two unpaired π* electrons marked` · `+ magnet`

**Metrics:** mol = $\ce{O2}$ · bo = 2 · unp = 2 · mag = yes

### Step 7 · Your turn · technique

**Title:** The bond order of the superoxide ion, $\ce{O2-}$

**Scene:** The column with 13 electrons (three in π*, outlined). Right: `panel` "Worked: remove one electron": "$\ce{O2+}$: 11 outer electrons", "bonding 8, antibonding 3", "bond order $= \tfrac{8 - 3}{2} = 2.5$". Below: `panel` "Your turn: add one electron": "$\ce{O2-}$: 13 outer electrons", "bond order = ?". After the answer: "bonding 8, antibonding 5", "bond order $= \tfrac{8 - 5}{2} = 1.5$".

**Body:**

Potassium superoxide, $\ce{KO2}$, is used in breathing kits. It contains the ion $\ce{O2-}$: oxygen with one extra electron. The worked example removes an electron instead. What is the bond order of $\ce{O2-}$?

After the reveal:

The extra electron goes into a π* orbital: bonding 8, antibonding 5, so the bond order is $(8 - 5) \div 2 = 1.5$.

So the bond gets weaker and longer from $\ce{O2+}$ (2.5) to $\ce{O2}$ (2) to $\ce{O2-}$ (1.5). Lewis structures can't give half bonds; molecular orbitals can.

**Callout (concept):** $\ce{O2-}$ still has one unpaired electron, so it is magnetic too.

**Changes:** `~ the diagram with 13 electrons` · `+ worked example: O₂⁺` · `+ your turn: O₂⁻`

**Metrics:** mol = $\ce{O2-}$ · bo = ? (after the answer: 1.5) · unp = 1 · mag = yes

**Interaction:** `input`: "The bond order of $\ce{O2-}$ is …" Answer 1.5, tolerance 0.01. Hint for 2.5: "That is $\ce{O2+}$, with one electron fewer. $\ce{O2-}$ has one more: where does it go?" Hint for 2: "That is neutral $\ce{O2}$. The extra electron goes into an antibonding π* orbital." Hint for 3: "An extra electron in an antibonding orbital lowers the bond order; it can't raise it." Any other answer: "Count: 13 outer electrons. Bonding: σ2s 2, σ2p 2, π2p 4 = 8. The rest are antibonding. Then (bonding − antibonding) ÷ 2."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The $\ce{O2}$ column on the left; a `panel` of rules on the right (x 400–780).

**Body:**

- Two atomic orbitals combine into two <b>molecular orbitals</b>: a lower bonding one (waves in step) and a higher antibonding one (waves out of step, with a node).
- Fill them from the bottom, two per orbital, with Hund's rule for orbitals of equal energy.
- <b>Bond order = (bonding − antibonding electrons) ÷ 2.</b> Zero means no molecule, as for $\ce{He2}$ and $\ce{Ne2}$.
- Unpaired electrons make a substance magnetic. $\ce{O2}$ has bond order 2 and two unpaired electrons in π*.

**Callout (next):** Next: put not two atoms together but billions. The molecular orbitals merge into bands, and they explain why metals conduct and diamond doesn't.

**Changes:** `− worked examples` · `~ the O₂ diagram` · `+ rules`

**Metrics:** mol = $\ce{O2}$ · bo = 2 · unp = 2 · mag = yes

## Recap

- Atomic orbitals in step → bonding MO (lower); out of step → antibonding MO (higher).
- Bond order = (bonding − antibonding) ÷ 2.
- Unpaired electrons → magnetic (paramagnetic).
- $\ce{O2}$: bond order 2, two unpaired π* electrons.

## Practice

1. Find the bond order of $\ce{He2+}$. Can it exist? — **Answer:** 0.5; yes, it has been detected — _Why:_ 3 electrons: σ1s², σ*1s¹; $(2 - 1) \div 2 = 0.5$, more than zero.
2. Is $\ce{N2}$ magnetic? — **Answer:** no — _Why:_ 10 outer electrons fill σ2s, σ*2s, π2p and σ2p in pairs; no unpaired electrons.
3. Find the bond order of $\ce{C2}$ and say whether it is magnetic. — **Answer:** 2; not magnetic — _Why:_ 8 outer electrons: bonding 6 (σ2s 2, π2p 4), antibonding 2; $(6 - 2) \div 2 = 2$, all paired.
4. Put $\ce{O2+}$, $\ce{O2}$ and $\ce{O2-}$ in order of bond length, shortest first. — **Answer:** $\ce{O2+}$, $\ce{O2}$, $\ce{O2-}$ — _Why:_ bond orders 2.5, 2 and 1.5; a higher bond order is a shorter, stronger bond.
5. The peroxide ion $\ce{O2^2-}$ is in hydrogen peroxide. Find its bond order and say whether it is magnetic. — **Answer:** 1; not magnetic — _Why:_ 14 outer electrons: bonding 8, antibonding 6 (π* full); $(8 - 6) \div 2 = 1$, all paired, matching the single O–O bond in $\ce{H2O2}$.

## Visuals needed

- Molecular orbital energy diagram (built from chem-2d `orbitalBoxes`, one per level, plus `segment` connectors and `text` names). Level order swaps between $\ce{N2}$ and $\ce{O2}$ with the same ids, so the boxes slide.
- Combining waves: `plot`s on a scene-unit frame, `counter` nuclei and node.
- Magnets: `rect` poles; liquid as a translucent `rect`; `molecule` (oxygen, letters, lone pairs) for the Lewis structure.
- `panel` for working, worked example and rules.

## Next up

`band-theory`: with billions of atoms, molecular orbitals crowd into bands, and how full a band is decides whether a solid is a metal, a semiconductor or an insulator.
