---
id: f-block
module: 15-inorganic
title: Lanthanides and actinides
summary: The black sand on some Kerala beaches holds a dozen metals so alike that chemists took a century to separate them. Meet the f-block, where electrons fill orbitals buried deep inside the atom.
level: advanced
minutes: 10
requires: [d-block]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Lanthanides and actinides

## Why this matters

The magnets in your earphones, the red glow of many screens and the flint in a gas lighter all use lanthanides, metals found together in minerals such as the monazite sand of the Kerala coast. They are so alike that separating them took chemists a hundred years. This lesson shows why: their new electrons go into 4f orbitals buried inside the atom. It also meets the actinides, all radioactive, including uranium and the thorium India hopes to use as nuclear fuel.

## Goals

1. Place the lanthanides and actinides in the periodic table (ticks at step 2)
2. Write lanthanide configurations as the 4f subshell fills (ticks at step 3)
3. Describe the lanthanide contraction (ticks at step 4)
4. Explain the contraction by poor shielding of 4f electrons, and its effect on Zr and Hf (ticks at step 5)
5. Explain $\ce{Ce^4+}$ and $\ce{Eu^2+}$ with empty, half-full and full 4f subshells (ticks at step 6)
6. Compare the actinides' many oxidation states with the lanthanides' +3 (ticks at step 7)

## Misconceptions this lesson fixes

- **"Rare earths" are rare** → cerium is about as common in the Earth's crust as copper (step 2).
- **The f-block is a separate part of the table** → its rows belong inside periods 6 and 7, printed below to keep the table narrow (step 2).
- **More electrons make an ion bigger** → from $\ce{La^3+}$ to $\ce{Lu^3+}$ the ions shrink from 103 pm to 86 pm (step 4).
- **All f-block metals behave alike** → lanthanides are almost all +3, but uranium shows +3 to +6 and plutonium up to +7 (step 7).

## Metrics (HUD)

| key | label         | meaning                              |
| --- | ------------- | ------------------------------------ |
| el  | Element       | the element or ion on the stage      |
| cfg | Configuration | its configuration after xenon        |
| ox  | Ox. state     | oxidation state                      |
| r   | Ion radius    | radius of the ion (6-coordinate), pm |

Checks (python3). Configurations after [Xe]: La $5d^1 6s^2$, Ce $4f^1 5d^1 6s^2$, Pr $4f^3 6s^2$, Nd $4f^4 6s^2$, Pm $4f^5$, Sm $4f^6$, Eu $4f^7$, Gd $4f^7 5d^1 6s^2$, Tb $4f^9$, Dy $4f^{10}$, Ho $4f^{11}$, Er $4f^{12}$, Tm $4f^{13}$, Yb $4f^{14} 6s^2$, Lu $4f^{14} 5d^1 6s^2$; f + d + 2 = Z − 54 every time. $\ce{Ln^3+}$ is $4f^{Z-57}$: La³⁺ $4f^0$, Gd³⁺ $4f^7$, Lu³⁺ $4f^{14}$. Ionic radii (Shannon, 6-coordinate, pm, rounded): La³⁺ 103, Ce 101, Pr 99, Nd 98, Pm 97, Sm 96, Eu 95, Gd 94, Tb 92, Dy 91, Ho 90, Er 89, Tm 88, Yb 87, Lu 86; 103 − 86 = 17 pm. Ce⁴⁺ 87, Eu²⁺ 117, Yb²⁺ 102 pm. Protons/electrons: La³⁺ 57/54, Lu³⁺ 71/68: +14 each. Atomic radii Zr 160 pm, Hf 159 pm. Ce⁴⁺ $4f^0$ (58 − 4 − 54 = 0), Eu²⁺ $4f^7$ (63 − 2 − 54 = 7), Yb²⁺ $4f^{14}$ (70 − 2 − 54 = 14). Gd³⁺: 7 unpaired. $\ce{UO2^2+}$: $x - 4 = +2$, $x = +6$. $\ce{Nd2Fe14B}$. Crust: Ce about 60 ppm, Cu about 60 ppm.

## Storyboard

### Step 1 · Kerala's black sand · problem

**Title:** Why are these metals so hard to separate?

**Scene:** Left: a heap of sand (`polygon`, tan, x 60–360, y 250–360) dotted with dark grains (`circle`s), labelled "monazite sand" (210, 390). Right: `panel` "In one handful" (x 420, y 70, w 340): "cerium, $\ce{Ce^3+}$", "lanthanum, $\ce{La^3+}$", "neodymium, $\ce{Nd^3+}$", "praseodymium, $\ce{Pr^3+}$", "a little thorium, $\ce{Th^4+}$". Under it a big "?" (tone `unknown`, (590, 350)).

**Body:**

The black sand on some Kerala beaches, near Chavara, is rich in a mineral called <b>monazite</b>. One handful holds cerium, lanthanum, neodymium, praseodymium and more, plus a little radioactive thorium.

These metals are in your phone's speaker and in wind-turbine magnets. Yet chemists took a century to separate them. <b>Why are they so alike?</b>

**Callout (concept):** Monazite is mildly radioactive because of its thorium, so it is mined and processed by a government company under strict safety rules.

**Changes:** `+ monazite sand` · `+ the metals inside`

**Metrics:** el = ? · cfg = ? · ox = ? · r = ?

### Step 2 · Where they sit · insight

**Title:** The two rows under the table

**Scene:** The sand and panel go. A full `periodicTable` (18 columns, with the f-block rows, `colorBy: block`, cell 38, cell height 36) at (58, 20). Under it (y 405): "lanthanides: La to Lu (57–71)" (230) and "actinides: Ac to Lr (89–103)" (570).

**Body:**

The <b>f-block</b> is the two long rows printed under the main table. They belong inside periods 6 and 7: after barium, and after radium. Printed in place, the table would be 32 columns wide.

The first row, lanthanum (57) to lutetium (71), are the <b>lanthanides</b>. The second, actinium (89) to lawrencium (103), are the <b>actinides</b>.

**Callout (warn):** The lanthanides are often called "rare earths", but they are not rare. Cerium is about as common in the Earth's crust as copper. Rich, easy-to-mine deposits are what is rare.

**Changes:** `− the sand and panel` · `+ the periodic table, coloured by block`

**Metrics:** el = La–Lu, Ac–Lr · cfg = ? · ox = ? · r = ?

### Step 3 · Filling the 4f · explore

**Title:** One more 4f electron each time

**Scene:** The table goes. Left: `orbitalBoxes` (x 80, y 200, size 40): 4f (7 boxes), 5d (1), 6s (1) for the chosen element. Under it (300, 300, muted): "4f lies deep inside, under 5s and 5p". Right: the symbol (size 40, at (620, 110)), the name (620, 160), "Z = …" (620, 190), the configuration (620, 230) and the 3+ ion's configuration (620, 270, tone `accent`).

**Body:**

Across the lanthanides, each new electron goes into the <b>4f</b> subshell, which has seven orbitals and holds 14 electrons. Slide from lanthanum to lutetium to watch it fill.

The 4f orbitals lie deep inside the atom, under the filled 5s and 5p. Chemistry happens at the outside, so the 4f electrons barely take part. Every lanthanide loses its two 6s electrons and one more to form a $\ce{M^3+}$ ion.

**Callout (tip):** Gadolinium is $4f^7\,5d^1\,6s^2$, not $4f^8\,6s^2$: a half-full 4f subshell is extra stable, just as chromium keeps a half-full 3d.

**Changes:** `− the table` · `+ 4f, 5d and 6s boxes` · `+ element and configuration` · `+ atomic number slider`

**Metrics:** el = neodymium · cfg = 4f⁴ 6s² · ox = +3 · r = 98 pm (live: every element from La, 5d¹ 6s², 103 pm, to Lu, 4f¹⁴ 5d¹ 6s², 86 pm)

**Interaction:** `slider` "Atomic number", 57 to 71 (start 60, neodymium). The boxes fill by Hund's rule; the symbol, name, configurations and metrics update.

### Step 4 · Bigger or smaller? · predict

**Title:** What happens to the size of the ions?

**Scene:** The boxes go. Left: `axes` (x 90–510, y 70–360; Z 56 to 72, step 2; radius 80 to 110 pm, step 5; labels "atomic number" and "radius (pm)") with one dot for $\ce{La^3+}$ at 103 pm. Right: `panel` (x 560, y 90, w 215): "$\ce{La^3+}$: 103 pm", "$\ce{Lu^3+}$: ? pm". After the reveal: dots for all 15 ions joined by a line (tone `result`), and the panel reads "$\ce{La^3+}$: 103 pm", "$\ce{Gd^3+}$: 94 pm", "$\ce{Lu^3+}$: 86 pm", "shrinks by 17 pm".

**Body:**

From $\ce{La^3+}$ to $\ce{Lu^3+}$, each ion has one more proton and one more 4f electron: 14 more of each by the end. $\ce{La^3+}$ has a radius of 103 pm (1 pm is $10^{-12}$ m).

What happens to the size of the ions across the row?

After the reveal:

<b>They shrink</b>, steadily, from 103 pm to 86 pm. This is the <b>lanthanide contraction</b>. The extra electrons don't make the ions bigger, because they go into an inner subshell, not a new outer shell.

**Callout (insight):** Because neighbouring lanthanide ions differ by only about 1 pm, they behave almost identically. That is why separating them took so long.

**Changes:** `− the boxes` · `+ radius graph with La³⁺` · `~ (after you answer) all fifteen ions`

**Metrics:** el = La³⁺ to Lu³⁺ · cfg = 4f⁰ to 4f¹⁴ · ox = +3 · r = 103 → ? (after the answer: 103 → 86 pm)

**Interaction:** `predict`: "Across the row, the ions…" Choices: (a) "grow: more electrons take more room" (b) "shrink" ✔ (c) "stay the same: the extra protons and electrons cancel". Hint for (a): "The new electrons go into 4f, deep inside, not into a new outer shell. What does the extra nuclear charge do?" Hint for (c): "The charges cancel in the count, but not in their pull. Think about how well 4f electrons shield the outer ones."

### Step 5 · Why they shrink · derive

**Title:** Poor shielding pulls the outside in

**Scene:** The graph goes. Two circles drawn to scale (0.9 scene units per pm): $\ce{La^3+}$ (r 93, at (160, 220), tone `blue`) and $\ce{Lu^3+}$ (r 77, at (390, 220)), with "$\ce{La^3+}$" / "$\ce{Lu^3+}$" inside and "103 pm" / "86 pm" under them (y 345). Right: `panel` (x 520, y 70, w 255): "$\ce{La^3+}$: 57 p, 54 e⁻", "$\ce{Lu^3+}$: 71 p, 68 e⁻", "+14 protons pull harder", "+14 4f e⁻ shield poorly", "outer 5s, 5p pulled in".

**Body:**

Each step adds a proton, which pulls every electron harder, and a 4f electron. A 4f electron is spread out in a lumpy, diffuse cloud, so it is poor at <b>shielding</b>: blocking the outer 5s and 5p electrons from the extra pull.

So the pull on the outside grows a little at every step. Over 14 steps, the outer electrons are drawn in by 17 pm.

**Callout (insight):** The contraction makes hafnium (atomic radius 159 pm) almost exactly the size of zirconium above it (160 pm). The two are always found together and are one of the hardest pairs of elements to separate.

**Changes:** `− the graph` · `+ La³⁺ and Lu³⁺ to scale` · `+ proton and electron count`

**Metrics:** el = La³⁺ and Lu³⁺ · cfg = 4f⁰ and 4f¹⁴ · ox = +3 · r = 103 and 86 pm

### Step 6 · Odd oxidation states · explore

**Title:** Empty, half-full and full 4f

**Scene:** The circles and panel go. Left: the 4f boxes alone (`orbitalBoxes`, x 150, y 200, size 50) for the chosen ion, and under them its reason (325, 300). Right: the ion (size 34, at (650, 120)) and its configuration (650, 175).

**Body:**

Almost every lanthanide is +3, but a few also form other ions, and the 4f boxes show why. Cerium can lose a fourth electron: $\ce{Ce^4+}$ has an <b>empty</b> 4f, like xenon. Europium can stop at +2: $\ce{Eu^2+}$ keeps a <b>half-full</b> 4f.

Empty, half-full and full subshells are extra stable, the same reason behind chromium's and copper's configurations. Choose an ion.

**Callout (tip):** $\ce{Ce^4+}$ readily takes an electron back to become $\ce{Ce^3+}$, so cerium(IV) salts are strong oxidising agents, used in titrations to measure iron(II).

**Changes:** `− the circles and panel` · `+ 4f boxes of the chosen ion` · `+ ion toggle`

**Metrics:** el = Ce⁴⁺ · cfg = 4f⁰ · ox = +4 · r = 87 pm (live: Eu²⁺ 4f⁷, +2, 117 pm; Gd³⁺ 4f⁷, +3, 94 pm; Yb²⁺ 4f¹⁴, +2, 102 pm)

**Interaction:** `toggle` "Ion": Ce⁴⁺ (start) · Eu²⁺ · Gd³⁺ · Yb²⁺. Reasons: "empty 4f, like xenon", "half-full 4f", "half-full 4f", "full 4f".

### Step 7 · The actinides · insight

**Title:** Actinides: radioactive and many-charged

**Scene:** The boxes go. A `table` (x 40, y 70, columns 170, 200, 200, row height 44): "element | oxidation states | found or made"; thorium | +4 | monazite sand; uranium | +3, +4, +5, +6 | uranium ores; neptunium | +3 to +7 | made in reactors; plutonium | +3 to +7 | made in reactors; lanthanides | almost all +3 | (for comparison). Under it: "every actinide is radioactive" (325, 370, tone `accent`) and "$\ce{UO2^2+}$: $x - 4 = +2$, so U is +6" (325, 405).

**Body:**

In the actinides the 5f, 6d and 7s orbitals are close in energy, so more electrons can be used in bonding. Uranium shows +3, +4, +5 and +6, and neptunium and plutonium reach +7. Lanthanides are almost all +3.

Every actinide is radioactive. Only thorium and uranium occur in useful amounts in nature; the elements after uranium, the <b>transuranium</b> elements, are made in nuclear reactors.

**Callout (concept):** India's nuclear plan aims to use thorium from monazite sand as fuel. Radioactive materials are handled only by trained workers behind shielding; the tiny sealed speck of americium in a smoke detector is safe while the detector stays closed.

**Changes:** `− the 4f boxes` · `+ actinide oxidation states` · `+ uranyl oxidation state`

**Metrics:** el = Ac–Lr · cfg = 5f fills · ox = +3 to +7 · r = —

### Step 8 · Where you meet them · insight

**Title:** Lanthanides in your pocket

**Scene:** The table goes. A `table` (x 40, y 60, columns 170, 250, 300, row height 50): "element | in | why"; neodymium | earphones, EV motors, wind turbines | $\ce{Nd2Fe14B}$: strongest magnets; europium | screens, lamps, euro notes | sharp red glow; cerium | lighter flints, glass polish | sparks, hard oxide; gadolinium | MRI scans | 7 unpaired electrons. Under it (400, 385, muted): "4f electrons, tucked inside, give sharp colours and strong magnets".

**Body:**

Buried 4f electrons give the lanthanides special magnetic and glowing properties. <b>Neodymium</b> magnets, $\ce{Nd2Fe14B}$, are the strongest permanent magnets: they make earphones tiny and drive electric-car motors and wind turbines.

<b>Europium</b> gives the red glow in many screens and lamps. Cerium polishes glass and sparks in lighter flints. Gadolinium, with seven unpaired electrons, helps MRI scans show soft tissue.

**Callout (tip):** The colours are sharp and pure because 4f electrons jump between levels deep inside the ion, where ligands barely disturb them, unlike d electrons.

**Changes:** `− actinide table` · `+ uses of the lanthanides`

**Metrics:** el = Nd, Eu, Ce, Gd · cfg = 4f inside · ox = +3 · r = —

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The uses table goes. Left: $\ce{Gd^3+}$'s half-full 4f boxes (`orbitalBoxes`, x 40, y 200, size 44) with "$\ce{Gd^3+}$: [Xe] 4f⁷" under (190, 280). Right: `panel` "Rules" (x 400, y 70, w 375): "f-block: 4f (La–Lu), 5f (Ac–Lr)", "lanthanides: almost all +3", "contraction: La³⁺ 103 → Lu³⁺ 86 pm", "empty, half, full 4f: Ce⁴⁺, Eu²⁺", "actinides: radioactive, +3 to +7".

**Body:**

<ul class="takeaways"><li>The <b>f-block</b> rows sit inside periods 6 and 7: lanthanides (La–Lu) fill 4f, actinides (Ac–Lr) fill 5f.</li><li>The 4f electrons are buried, so the lanthanides are chemically alike and almost always +3.</li><li><b>Lanthanide contraction:</b> the ions shrink from 103 pm ($\ce{La^3+}$) to 86 pm ($\ce{Lu^3+}$), because 4f electrons shield poorly; so Hf is the size of Zr.</li><li>Empty, half-full and full 4f explain $\ce{Ce^4+}$, $\ce{Eu^2+}$ and $\ce{Yb^2+}$.</li><li>Actinides are all radioactive and show many oxidation states, up to +7.</li></ul>

**Callout (next):** Next: how metals are won from their ores, and how a graph of ΔG against temperature tells you which reducing agent will work.

**Changes:** `− uses table` · `+ Gd³⁺ boxes` · `+ rules card`

**Metrics:** el = Gd³⁺ · cfg = 4f⁷ · ox = +3 · r = 94 pm

## Recap

- f-block: lanthanides 57–71 (4f), actinides 89–103 (5f).
- Lanthanides: mostly +3; similar chemistry; hard to separate.
- Lanthanide contraction: $\ce{La^3+}$ 103 pm → $\ce{Lu^3+}$ 86 pm; poor 4f shielding.
- $\ce{Ce^4+}$ ($4f^0$), $\ce{Eu^2+}$ ($4f^7$), $\ce{Yb^2+}$ ($4f^{14}$).
- Actinides: radioactive; U +3 to +6; Np, Pu up to +7.

## Practice

1. Write the configuration of $\ce{Gd^3+}$. — **Answer:** [Xe] $4f^7$ — _Why:_ Gd is $4f^7 5d^1 6s^2$; it loses both 6s electrons and the 5d electron.
2. Why are cerium(IV) compounds good oxidising agents? — **Answer:** $\ce{Ce^4+}$ readily gains an electron to become the more common $\ce{Ce^3+}$ — _Why:_ +3 is the usual lanthanide state, so $\ce{Ce^4+}$ takes electrons from other substances.
3. Which ion is smaller, $\ce{Nd^3+}$ or $\ce{Er^3+}$? — **Answer:** $\ce{Er^3+}$ — _Why:_ erbium is further along the row, so the contraction has pulled it in: 89 pm against 98 pm.
4. Zirconium and hafnium are in the same group, one period apart, yet their atoms are almost the same size. Why? — **Answer:** the lanthanide contraction — _Why:_ the 14 lanthanides between them add 14 protons with poorly shielding 4f electrons, cancelling the size gain of a new shell (Zr 160 pm, Hf 159 pm).
5. What is the oxidation state of uranium in the uranyl ion, $\ce{UO2^2+}$, and could a lanthanide show it? — **Answer:** +6; no — _Why:_ $x + 2(-2) = +2$, so $x = +6$; lanthanides rarely go beyond +3 (cerium reaches +4), while uranium can use its 5f, 6d and 7s electrons.

## Visuals needed

- Sand heap: a tan `polygon` with dark grain `circle`s.
- `periodicTable` full with f-block rows, coloured by block.
- `orbitalBoxes`: 4f, 5d, 6s filling with a slider; 4f alone for Ce⁴⁺, Eu²⁺, Gd³⁺, Yb²⁺.
- `axes` + `plot` dots for the 15 ionic radii; scaled `circle`s for La³⁺ and Lu³⁺.
- `table`s for actinide oxidation states and lanthanide uses; `panel`s for counts and rules.

## Next up

`metallurgy`: from ore to pure metal: concentrating, roasting, reducing with the help of an Ellingham diagram, and refining.
