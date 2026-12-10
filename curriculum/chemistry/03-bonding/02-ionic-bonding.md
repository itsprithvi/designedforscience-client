---
id: ionic-bonding
module: 03-bonding
title: 'Ionic bonding: giving and taking electrons'
summary: A soft metal that fizzes in water and a poisonous green gas make the salt on your plate. Follow one electron to see how.
level: beginner
minutes: 8
requires: [why-atoms-bond, ions]
curricula: [CBSE 10, ICSE 9, TN 9, IGCSE]
---

# Ionic bonding: giving and taking electrons

## Why this matters

Sodium is a soft metal so reactive that it is stored under oil. Chlorine is a poisonous yellow-green gas. Put them together and you get sodium chloride, the salt you sprinkle on your food. One electron moving from one atom to another explains how two dangerous elements become something safe to eat, and what holds salt together.

## Goals

1. Follow one electron from a sodium atom to a chlorine atom (ticks at step 2)
2. Work out the charges of the ions formed, by counting protons and electrons (ticks at step 4)
3. Show electron transfer for other metals and non-metals, including two electrons for magnesium oxide (ticks at step 5)
4. Describe the ionic bond as the attraction between oppositely charged ions (ticks at step 6)
5. Explain why the ions in salt are safe when the elements are not (ticks at step 7)

## Misconceptions this lesson fixes

- **Losing an electron makes an atom negative** → electrons are negative, so losing one leaves sodium with one more proton than electrons: +1 (step 3).
- **The electron transfer is the bond** → the transfer makes the ions; the bond is the pull between the opposite charges afterwards (step 6).
- **Each sodium ion is bonded only to the chlorine that took its electron** → every ion pulls on all the oppositely charged ions around it, so salt is not made of NaCl pairs (step 6).
- **Salt should be dangerous because sodium and chlorine are** → the ions already have full outer shells and behave completely differently from the elements (step 7).

## Metrics (HUD)

| key   | label         | meaning                                        |
| ----- | ------------- | ---------------------------------------------- |
| pos   | Metal ion     | the charge on the metal after the transfer     |
| neg   | Non-metal ion | the charge on the non-metal after the transfer |
| total | Total charge  | the two charges added together                 |

Checked values (python3): Na 11 p, 11 e → Na⁺ 11 p, 10 e, charge +1; Cl 17 p, 17 e → Cl⁻ 17 p, 18 e, charge −1; Mg 2, 8, 2 (12 p) → Mg²⁺ 2, 8 (10 e); O 2, 6 (8 p) → O²⁻ 2, 8 (10 e); Li 2, 1 → Li⁺ 2; F 2, 7 → F⁻ 2, 8. Every total is 0. Equations: $\ce{2Na + Cl2 -> 2NaCl}$ (2 Na, 2 Cl each side); $\ce{Na -> Na+ + e-}$ and $\ce{Cl + e- -> Cl-}$ (charge 0 = +1 − 1 and 0 − 1 = −1); $\ce{2Mg + O2 -> 2MgO}$ (2 Mg, 2 O). Ion radii: Na⁺ 102 pm, Cl⁻ 181 pm, drawn as r 30 and 53.

## Storyboard

### Step 1 · Poison to salt · problem

**Title:** How do a dangerous metal and a poison make salt?

**Scene:** Left: a block of sodium (`rect` x 70–160, y 240–290, grey) with `text` "sodium" and "soft metal, kept in oil" under it. A "+" `text` at x 215. A gas jar (`glass` jar at (300, 300), pale yellow-green) with "chlorine" and "poisonous gas" under it. An arrow `segment` (x 380 → 460, y 230). Right: a 4 × 4 salt checkerboard (`counter`s, accent and teal, r 11) with "salt" and "safe to eat". At the bottom: the equation `text` "$\ce{2Na + Cl2 -> 2NaCl}$".

**Body:**

Sodium is a soft, shiny metal. It reacts so fast with water and air that it is kept under oil. Chlorine is a yellow-green gas that is poisonous to breathe.

When they react, they make <b>sodium chloride</b>: white table salt, which you eat every day. How can two dangerous elements make something safe? And what holds the salt together?

**Callout (concept):** Teachers show this reaction with a tiny piece of sodium, in a fume cupboard behind a safety screen. Never try it yourself.

**Changes:** `+ sodium` · `+ chlorine` · `+ salt` · `+ the equation`

**Metrics:** pos = ? · neg = ? · total = ?

### Step 2 · Meet the atoms · explore

**Title:** One atom has one too many, the other one too few

**Scene:** The step 1 picture goes. Two Bohr `atom`s: sodium [2, 8, 1] at (220, 210), electrons drawn as crosses (accent), its one outer electron on the right; chlorine [2, 8, 7] at (560, 210), electrons as dots (blue). An arrow `segment` from sodium's outer electron to chlorine's outer shell (x 304 → 474, y 210). Under each atom: "sodium 2, 8, 1" / "11 protons, 11 electrons" and "chlorine 2, 8, 7" / "17 protons, 17 electrons".

**Body:**

Sodium has <b>1</b> outer electron. Chlorine has <b>7</b>, one short of a full shell. From the last lesson: sodium loses 1, chlorine gains 1.

So the electron moves from sodium to chlorine. We draw sodium's electrons as crosses and chlorine's as dots, so you can follow the one that moves. Real electrons are all identical.

**Changes:** `− sodium, chlorine and salt pictures` · `+ sodium atom (crosses)` · `+ chlorine atom (dots)` · `+ arrow for the moving electron`

**Metrics:** pos = 0 · neg = 0 · total = 0

### Step 3 · Plus or minus? · predict

**Title:** What charges do they end up with?

**Scene:** Same two atoms and arrow. After the reveal: the arrow goes; sodium becomes [2, 8] in square brackets with "+" (`atom` with charge); chlorine becomes [2, 8, 8] with one cross in its outer shell, in square brackets with "−". `text` under each: "$\ce{Na+}$: 2, 8" and "$\ce{Cl-}$: 2, 8, 8".

**Body:**

The electron moves across. Electrons are negative, protons positive. What charge does each atom have now?

After the reveal:

Sodium lost a negative electron, so it now has more positive protons than electrons: <b>+1</b>. Chlorine gained a negative electron: <b>−1</b>.

Charged atoms are called <b>ions</b>. Both now have full outer shells: $\ce{Na+}$ is 2, 8 and $\ce{Cl-}$ is 2, 8, 8.

**Changes:** `~ (after you answer) the electron moves` · `~ sodium becomes $\ce{Na+}$` · `~ chlorine becomes $\ce{Cl-}$`

**Metrics:** pos = ? · neg = ? · total = ? (after the reveal: pos = +1 · neg = −1 · total = 0)

**Interaction:** `predict`: "After the electron moves from sodium to chlorine…" Choices: (a) "sodium is −1, chlorine is +1" — hint: "Electrons are negative. Losing a negative electron leaves sodium with more positive protons than electrons." (b) "sodium is +1, chlorine is −1" ✔ (c) "both stay neutral" — hint: "Count them: sodium now has 11 protons but only 10 electrons, so the charges no longer cancel." (d) "only chlorine is charged, −1" — hint: "Sodium changed too: it lost a negative electron, so its 11 positive protons outnumber its 10 electrons."

### Step 4 · Count the charges · derive

**Title:** Protons minus electrons gives the charge

**Scene:** The atoms go. A `table` (x 95, y 70; columns 190, 150, 150, 120; row height 48): header "Ion | Protons | Electrons | Charge"; "sodium ion | 11 (+11) | 10 (−10) | +1"; "chloride ion | 17 (+17) | 18 (−18) | −1"; "together | | | 0" (charge column highlighted). Under it two `text` equations: "$\ce{Na -> Na+ + e-}$" and "$\ce{Cl + e- -> Cl-}$".

**Body:**

Each proton is +1 and each electron is −1. A sodium ion has 11 protons and 10 electrons: $+11 - 10 = +1$. A chloride ion has 17 protons and 18 electrons: $+17 - 18 = -1$.

The charges add to <b>zero</b>. No charge was made or lost: one electron moved from one atom to the other. A negative ion from one element gets the ending <b>-ide</b>, so chlorine makes chloride.

**Callout (tip):** In each little equation, $\ce{e-}$ is the electron. The charges balance: $0 = (+1) + (-1)$, and $0 + (-1) = -1$.

**Changes:** `− the atoms` · `+ table of protons, electrons and charge` · `+ the two half-equations`

**Metrics:** pos = +1 · neg = −1 · total = 0

### Step 5 · Other pairs · explore

**Title:** Some metals give two electrons

**Scene:** The table goes. Two ions at y 160: a metal ion at x 260 (crosses, accent) and a non-metal ion at x 540 (dots, with the received electrons as crosses), both in brackets with their charge. Below, a `panel` (x 100, y 290, w 600) with three lines. A `toggle` picks the pair:

- **Sodium + chlorine:** $\ce{Na+}$ [2, 8] and $\ce{Cl-}$ [2, 8, 8], 1 cross. Panel: "Na: 2, 8, 1 → $\ce{Na+}$: 2, 8", "Cl: 2, 8, 7 → $\ce{Cl-}$: 2, 8, 8", "1 electron moves: $\ce{NaCl}$".
- **Magnesium + oxygen:** $\ce{Mg^2+}$ [2, 8] and $\ce{O^2-}$ [2, 8], 2 crosses. Panel: "Mg: 2, 8, 2 → $\ce{Mg^2+}$: 2, 8", "O: 2, 6 → $\ce{O^2-}$: 2, 8", "2 electrons move: $\ce{MgO}$".
- **Lithium + fluorine:** $\ce{Li+}$ [2] and $\ce{F-}$ [2, 8], 1 cross. Panel: "Li: 2, 1 → $\ce{Li+}$: 2", "F: 2, 7 → $\ce{F-}$: 2, 8", "1 electron moves: $\ce{LiF}$".

**Body:**

Switch between the pairs. Each time the metal loses its outer electrons and the non-metal gains exactly that many.

Magnesium has <b>2</b> outer electrons and oxygen needs <b>2</b>, so two electrons move. Magnesium becomes $\ce{Mg^2+}$ and oxygen becomes the oxide ion, $\ce{O^2-}$. The total charge is still zero.

**Callout (insight):** Magnesium burns with a dazzling white flame to make magnesium oxide, $\ce{2Mg + O2 -> 2MgO}$. That is why it is used in fireworks.

**Changes:** `− the table` · `+ a metal ion and a non-metal ion` · `+ panel of electron arrangements` · `+ switch: three pairs`

**Metrics:** pos = +1 · neg = −1 · total = 0 (magnesium + oxygen: +2 · −2 · 0; lithium + fluorine: +1 · −1 · 0)

**Interaction:** `toggle`: "Sodium + chlorine", "Magnesium + oxygen", "Lithium + fluorine". The ions, their charges, the panel and the metrics change.

### Step 6 · The bond · insight

**Title:** Opposite charges pull together

**Scene:** The panel goes. A sodium ion (`counter`, accent, r 30, "+") at (290, 200) and a chloride ion (`counter`, teal, r 53, "−") at (520, 200), drawn to scale. Two arrows `segment` pointing towards each other between them (x 326 → 388 and 462 → 400, y 200), `text` "pull" above. Under the ions: "$\ce{Na+}$" and "$\ce{Cl-}$". At the bottom: `text` "Opposite charges attract: the ionic bond".

**Body:**

A positive ion and a negative ion <b>attract</b> each other, like a balloon rubbed on your hair sticks to the wall. This strong pull between oppositely charged ions is the <b>ionic bond</b>.

The chloride ion is drawn much bigger than the sodium ion. Sodium lost its whole outer shell, so it shrank. Chlorine's extra electron makes its ion bigger than the atom.

**Callout (warn):** The moving electron is not the bond; it only makes the ions. The bond is the pull between them. And each sodium ion pulls on every chloride ion near it, not only the one that took its electron, so salt is not made of separate NaCl pairs.

**Changes:** `− the panel and ions` · `+ $\ce{Na+}$ and $\ce{Cl-}$ to scale` · `+ arrows: the pull between them`

**Metrics:** pos = +1 · neg = −1 · total = 0

### Step 7 · Why salt is safe · insight

**Title:** Full shells change everything

**Scene:** The ions go. Top: `text` equation "$\ce{2Na + Cl2 -> 2NaCl}$". A `table` (x 100, y 120; columns 190, 190, 220; row height 44): "Particle | Outer shell | Dangerous?"; "Na atom | 1 electron | yes: fizzes in water"; "$\ce{Na+}$ ion | full: 2, 8 | no"; "$\ce{Cl2}$ molecule | grabs electrons | yes: poisonous gas"; "$\ce{Cl-}$ ion | full: 2, 8, 8 | no". At the bottom: `text` "Same nuclei, new electron arrangement, new behaviour".

**Body:**

Chlorine gas is made of $\ce{Cl2}$ molecules, pairs of chlorine atoms. So two sodium atoms react with each chlorine molecule, making two lots of NaCl: $\ce{2Na + Cl2 -> 2NaCl}$. Count them: 2 Na and 2 Cl on each side.

Sodium atoms and chlorine molecules are dangerous because they react so easily. But $\ce{Na+}$ and $\ce{Cl-}$ already have <b>full outer shells</b>. They behave completely differently from the elements, so salt is safe to eat.

**Callout (concept):** A chemical reaction keeps every nucleus but rearranges the electrons. A new arrangement is a new substance, with new properties.

**Changes:** `− the two ions` · `+ the balanced equation` · `+ table: atoms and molecules against ions`

**Metrics:** pos = +1 · neg = −1 · total = 0

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The table goes. A sodium ion `atom` [2, 8] in brackets "+" at (240, 170) and a chloride ion `atom` [2, 8, 8] with one cross in brackets "−" at (540, 170). Under them: `text` "$\ce{Na+}$" and "$\ce{Cl-}$", and the equation "$\ce{2Na + Cl2 -> 2NaCl}$".

**Body:**

- A metal atom <b>gives</b> its outer electrons to a non-metal atom.
- Both become <b>ions</b> with full outer shells: the metal positive, the non-metal negative.
- Charge = protons − electrons: $\ce{Na+}$, $\ce{Mg^2+}$, $\ce{Cl-}$, $\ce{O^2-}$.
- The charges always add to zero: electrons only move.
- The <b>ionic bond</b> is the pull between opposite charges, in every direction.

**Callout (next):** Next: why is magnesium chloride $\ce{MgCl2}$, not MgCl? Balancing the charges.

**Changes:** `− the table` · `+ $\ce{Na+}$ and $\ce{Cl-}$ ions` · `+ the equation`

**Metrics:** pos = +1 · neg = −1 · total = 0

## Recap

- In ionic bonding a metal atom transfers its outer electrons to a non-metal atom.
- The metal becomes a positive ion, the non-metal a negative ion; both have full outer shells.
- An ion's charge = protons − electrons.
- The total charge stays zero: electrons are moved, never made or destroyed.
- The ionic bond is the strong attraction between oppositely charged ions.

## Practice

1. Potassium is 2, 8, 8, 1. What ion does it form? — **Answer:** $\ce{K+}$ — _Why:_ it loses its 1 outer electron: 19 protons, 18 electrons, charge +1.
2. Sulfur is 2, 8, 6. What ion does it form, and what is it called? — **Answer:** $\ce{S^2-}$, the sulfide ion — _Why:_ it gains 2 electrons to make 8: 16 protons, 18 electrons, charge −2; non-metal ions end in -ide.
3. An ion has 12 protons and 10 electrons. What is its charge, and which element is it? — **Answer:** +2, magnesium ($\ce{Mg^2+}$) — _Why:_ $+12 - 10 = +2$; 12 protons is always magnesium.
4. Is the chloride ion bigger or smaller than the sodium ion, and why? — **Answer:** bigger — _Why:_ $\ce{Cl-}$ keeps three shells (2, 8, 8) while $\ce{Na+}$ has lost its third shell (2, 8).
5. Calcium (2, 8, 8, 2) reacts with oxygen (2, 6) to make calcium oxide. How many electrons move, which way, and what are the ions? — **Answer:** 2 electrons, from calcium to oxygen; $\ce{Ca^2+}$ and $\ce{O^2-}$ — _Why:_ calcium loses its 2 outer electrons and oxygen needs exactly 2; charges +2 and −2 add to zero.

## Visuals needed

- `atom`: sodium with `electron: 'cross'` (accent) and the outer electron moved to the right with `angles`; ions with `charge` brackets ('+', '−', '2+', '2−') and `crosses` for the received electrons.
- `glass`: a gas jar of pale yellow-green chlorine.
- `counter`: salt checkerboard; the two ions to scale (r 30 and r 53) with "+" and "−".
- `table`: proton/electron counting; atoms against ions.
- `panel`: electron arrangements before and after for each pair.

## Next up

`ionic-formulas`: ions combine so their charges cancel, which tells you why magnesium chloride is $\ce{MgCl2}$ and aluminium oxide is $\ce{Al2O3}$.
