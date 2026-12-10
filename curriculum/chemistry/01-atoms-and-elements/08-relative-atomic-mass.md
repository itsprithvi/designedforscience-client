---
id: relative-atomic-mass
module: 01-atoms-and-elements
title: 'Relative atomic mass: why chlorine is 35.5'
summary: No atom can hold half a neutron, yet the periodic table says chlorine's mass is 35.5. Mix chlorine's two isotopes yourself and watch the average land on it.
level: beginner
minutes: 8
requires: [isotopes]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE]
---

# Relative atomic mass: why chlorine is 35.5

## Why this matters

The masses in the periodic table are used in almost every calculation in chemistry, from how much salt makes a solution to how much fuel a rocket needs. They are not the masses of single atoms but averages over each element's natural mix of isotopes. Knowing that tells you why most are not whole numbers, and how to work one out.

## Goals

1. Say that relative atomic mass, $A_r$, compares an atom's mass with carbon-12 (exactly 12) and has no unit (ticks at step 2)
2. Explain that $A_r$ is the average mass of an element's atoms, weighted by how common each isotope is (ticks at step 4)
3. Calculate $A_r$ from the isotopes and their percentages (ticks at step 6)
4. Explain why most periodic-table masses aren't whole numbers (ticks at step 7)

## Misconceptions this lesson fixes

- **Some chlorine atoms weigh 35.5** → every chlorine atom is 35 or 37; 35.5 is the average of the mix (step 4).
- **The average is halfway between the isotopes** → it is pulled towards the more common isotope: 35.5, not 36 (step 3).
- **Relative atomic mass is the mass of one atom in grams** → it is a comparison with carbon-12, with no unit (step 2).
- **The mass in the table is the mass number** → a mass number is a whole count for one isotope; the table gives an average (steps 1 and 7).

## Metrics (HUD)

| key   | label                | meaning                                    |
| ----- | -------------------- | ------------------------------------------ |
| light | Lighter isotope      | share of the lighter isotope (e.g. Cl-35)  |
| heavy | Heavier isotope      | share of the heavier isotope (e.g. Cl-37)  |
| Ar    | Relative atomic mass | average mass of the element's atoms, $A_r$ |

Checks (python3): chlorine $(35 + 35 + 35 + 37) \div 4 = 142 \div 4 = 35.5$; $75 \times 35 = 2625$, $25 \times 37 = 925$, $2625 + 925 = 3550$, $3550 \div 100 = 35.5$ (kit Cl 35.5; measured 75.76% × 34.969 + 24.24% × 36.966 = 35.45). Slider: $A_r = (35p + 37(100 - p)) \div 100$: $p = 0$ → 37.0, 50 → 36.0, 75 → 35.5, 100 → 35.0; every multiple of 5 gives one decimal place. Predict wrong answers: 36 (halfway), 37, $35 + 37 = 72$. Twelve hydrogen-1 atoms: $12 \times 1.008 = 12.09$, "almost exactly" a carbon-12 atom. Boron: $20 \times 10 = 200$, $80 \times 11 = 880$, $1080 \div 100 = 10.8$ (kit B 10.8); wrong answers 10.5, $10 + 11 = 21$, 1080. Carbon $0.989 \times 12 + 0.011 \times 13 = 12.011$ → 12.0 (kit). Magnesium $0.79 \times 24 + 0.10 \times 25 + 0.11 \times 26 = 24.32$ → 24.3 (kit). Copper 63.5 (kit), about 69% copper-63 and 31% copper-65. Sodium 23.0 and fluorine 19.0 (kit): one natural isotope each. Practice: Ne $0.9 \times 20 + 0.1 \times 22 = 20.2$ (kit 20.2); Li $0.075 \times 6 + 0.925 \times 7 = 6.925$ → 6.9 (kit 6.9); Br 50/50 of 79 and 81 → 80 (kit 79.9); Ga $0.6 \times 69 + 0.4 \times 71 = 69.8$ (kit 69.7, measured 60.1%/39.9%).

## Storyboard

### Step 1 · Half a neutron? · problem

**Title:** How can a mass be 35.5?

**Scene:** Left: chlorine's periodic-table box (`rect` x 100–300, y 80–340, tone `teal`, light fill) with `text` "17" (200, 120), "Cl" (200, 200, size 72), "chlorine" (200, 262) and "35.5" (200, 305, tone `unknown`). Right: `text` "chlorine-35: 17 p + 18 n" (545, 130), "chlorine-37: 17 p + 20 n" (545, 185), "no atom has 35.5 particles" (545, 265, tone `unknown`) and a big "?" (545, 345, tone `unknown`).

**Body:**

The periodic table gives chlorine's mass as <b>35.5</b>. But you met chlorine's atoms in the last lesson: chlorine-35 has 17 protons and 18 neutrons, and chlorine-37 has 17 protons and 20 neutrons.

An atom can't hold half a neutron. <b>So where does the .5 come from?</b>

**Callout (concept):** Most masses in the periodic table aren't whole numbers: copper is 63.5 and magnesium 24.3.

**Changes:** `+ chlorine's box` · `+ its two isotopes` · `+ a question mark`

**Metrics:** light = ? · heavy = ? · Ar = ?

### Step 2 · Compared with carbon · insight

**Title:** Relative means "compared with carbon-12"

**Scene:** The box and text go. Top: a level `balance` (pivot (400, 120), w 320) with "1 carbon-12 atom" on the left pan and "12 hydrogen-1 atoms" on the right. Below: a `panel` (x 150, y 280, w 500): "carbon-12 atom: exactly 12", "a proton or neutron: about 1", "$A_r$ = average mass of an element's atoms" (highlighted).

**Body:**

One atom is far too light to weigh in grams, so chemists compare atoms with each other. They give a carbon-12 atom a mass of <b>exactly 12</b>. On this scale a proton or a neutron is about 1, and a hydrogen-1 atom is about 1: twelve of them balance one carbon-12 atom.

An element's <b>relative atomic mass</b>, $A_r$, is the average mass of its atoms on this scale. "Relative" means compared with carbon-12, so it has no unit.

**Callout (tip):** The mass of a carbon-12 atom is exactly 12 by choice, in the same way that a metre is exactly 100 cm. Everything else is measured against it.

**Changes:** `− chlorine's box` · `+ a balance: carbon-12 against 12 hydrogens` · `+ what relative atomic mass means`

**Metrics:** light = ? · heavy = ? · Ar = ?

### Step 3 · Guess the average · predict

**Title:** Three of one, one of the other

**Scene:** The balance goes. A row of four chlorine atoms (`counter`s, r 34, at y 180, x 220, 340, 460, 580): three tone `teal` with "35", one tone `accent` with "37". Under them: "3 × chlorine-35" (340, 255) and "1 × chlorine-37" (580, 255). Below: "average = ?" (400, 340, tone `unknown`). After the reveal it reads "$(35 + 35 + 35 + 37) \div 4 = 35.5$" (tone `result`).

**Body:**

In natural chlorine, <b>3 atoms out of every 4 are chlorine-35</b> and 1 is chlorine-37. Take four atoms like these. What is their average mass?

After the reveal:

<b>35.5.</b> Add the four masses and share them out: $(35 + 35 + 35 + 37) \div 4 = 142 \div 4 = 35.5$.

The average is not halfway (36). It sits closer to 35, because most of the atoms are chlorine-35.

**Callout (concept):** This kind of average, where the common things count for more, is called a weighted average.

**Changes:** `− the balance` · `+ four chlorine atoms` · `~ (after you answer) the average appears`

**Metrics:** light = 75% · heavy = 25% · Ar = ? (after the answer: Ar = 35.5)

**Interaction:** `predict`: "The average mass of these four atoms is…" Choices: (a) "36" (b) "35.5" ✔ (c) "37" (d) "72". Hint for (a): "36 is halfway. That would be the average only if there were equal numbers of each." Hint for (c): "Only 1 atom in 4 is chlorine-37, so the average sits nearer 35." Hint for (d): "That adds 35 and 37. An average shares the total out between the atoms."

### Step 4 · A hundred atoms · derive

**Title:** The average of a hundred atoms

**Scene:** The four atoms go. Left: a 10 × 10 grid of `counter`s (r 9, 22 apart, top-left (60, 110)): 75 tone `teal` (chlorine-35) and 25 tone `accent` (chlorine-37), with `text` "75 × chlorine-35" (160, 345, tone `teal`) and "25 × chlorine-37" (160, 378, tone `accent`). Right: a `panel` "Average of 100 atoms" (x 330, y 110, w 445): "total mass: $75 \times 35 + 25 \times 37$", "$= 2625 + 925 = 3550$", "average: $3550 \div 100 = 35.5$" (highlighted).

**Body:**

Percentages make it neat. Chlorine is 75% chlorine-35 and 25% chlorine-37, so take <b>100 atoms</b>: 75 of mass 35 and 25 of mass 37.

Their total mass is $75 \times 35 + 25 \times 37 = 2625 + 925 = 3550$. Share it between 100 atoms: $3550 \div 100 = 35.5$. That is chlorine's relative atomic mass.

**Callout (warn):** No chlorine atom has a mass of 35.5. Each one is 35 or 37. The 35.5 is the average of the mix, like a class average mark of 7.5 when every student scored a whole number.

**Changes:** `− four atoms` · `+ 100 chlorine atoms` · `+ the average, worked out`

**Metrics:** light = 75% · heavy = 25% · Ar = 35.5

### Step 5 · Change the mix · explore

**Title:** What if the mix were different?

**Scene:** The grid stays; its colours follow the slider (first p atoms tone `teal`, the rest tone `accent`), as do the two legend lines. The panel shows "p atoms × 35 = …", "(100 − p) atoms × 37 = …", "average: total ÷ 100 = …". Below the panel: a scale from 35 to 37 (`segment` x 360–740, y 330, ticks at 35, 36 and 37 with labels; "real chlorine" (455, 385) under 35.5), a dot (tone `result`) at the average, and `text` "average = 35.5" (550, 290).

**Body:**

Drag the slider to change how many of the 100 atoms are chlorine-35. Watch the average slide between 35 and 37.

All chlorine-35 gives exactly 35; all chlorine-37 gives 37. Half and half gives 36, halfway. The more common an isotope, the closer the average gets to its mass.

**Callout (insight):** Chlorine anywhere on Earth, in sea salt or in a swimming pool, has almost exactly the same mix, so its relative atomic mass is always 35.5.

**Changes:** `~ the grid follows the slider` · `+ a scale from 35 to 37` · `+ slider: % chlorine-35`

**Metrics:** light = 75% · heavy = 25% · Ar = 35.5 (live: light = p%, heavy = (100 − p)%, Ar = $(35p + 37(100 - p)) \div 100$: 0 → 37.0, 50 → 36.0, 100 → 35.0)

**Interaction:** `slider`: "% chlorine-35", 0 to 100 in steps of 5 (start 75). The grid colours, legend, working, dot and average update.

### Step 6 · Your turn · technique

**Title:** Boron's relative atomic mass

**Scene:** The scale goes. The grid recolours: 20 tone `blue` (boron-10) and 80 tone `accent` (boron-11), legend "20 × boron-10" and "80 × boron-11". The `panel` "Average of 100 atoms": "20 atoms × 10 = 200", "80 atoms × 11 = 880", "average: $1080 \div 100$ = ?" (highlighted). After the answer the last line reads "average: $1080 \div 100 = 10.8$".

**Body:**

Boron, used in heat-proof glass for ovens and laboratories, has two isotopes: <b>20% boron-10 and 80% boron-11</b>. What is boron's relative atomic mass?

After the reveal:

<b>10.8.</b> In 100 atoms: $20 \times 10 + 80 \times 11 = 200 + 880 = 1080$, and $1080 \div 100 = 10.8$. It's nearer 11 because most boron atoms are boron-11. The periodic table agrees: 10.8.

**Callout (tip):** Check your answer: it must lie between the two mass numbers, nearer the more common one.

**Changes:** `− the scale` · `~ the grid becomes boron` · `~ (after you answer) the average appears`

**Metrics:** light = 20% · heavy = 80% · Ar = ? (after the answer: Ar = 10.8)

**Interaction:** `input`: "Boron's relative atomic mass is …" Answer 10.8, tolerance 0.05. Hint for 10.5: "10.5 is halfway, which needs equal numbers. Most boron atoms are boron-11." Hint for 21: "That adds the two mass numbers. Find the total mass of 100 atoms, then share it out." Hint for 1080: "That is the total mass of 100 atoms. Divide by 100." Other: "Work out 20 × 10 + 80 × 11, then divide by 100."

### Step 7 · Read the table · insight

**Title:** The masses in the periodic table

**Scene:** The grid and panel go. A periodic table (`periodicTable`, full layout, periods 1–4, show symbol and mass, cell 40, cellH 48, at (40, 60)), with chlorine, copper, boron and magnesium highlighted. Under it, `text` "whole-looking: one main isotope (Na 23.0, F 19.0, C 12.0)" (400, 300) and "in between: a mix (B 10.8, Mg 24.3, Cl 35.5, Cu 63.5)" (400, 345).

**Body:**

Every mass in the periodic table is a <b>relative atomic mass</b>: an average over the element's natural isotopes. Boron (10.8), magnesium (24.3), chlorine (35.5) and copper (63.5) are mixes.

Sodium (23.0) and fluorine (19.0) look whole because nature has only one isotope of each. Carbon is 12.0: its 1.1% of carbon-13 only nudges the average to 12.011.

**Callout (concept):** Magnesium has three isotopes: 79% magnesium-24, 10% magnesium-25 and 11% magnesium-26. The same method gives $18.96 + 2.5 + 2.86 = 24.32$, which rounds to 24.3.

**Changes:** `− grid and working` · `+ periodic table with masses` · `+ two kinds of mass`

**Metrics:** light = − · heavy = − · Ar = −

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: chlorine's box again (`rect` x 100–300, y 80–340), now with "35.5" in tone `result` and "= 75% × 35 + 25% × 37" under it (200, 380). Right: `panel` "Rules" (x 360, y 80, w 415): "$A_r$: compared with carbon-12 = 12", "$A_r$ has no unit", "$A_r$ = average over the isotopes", "Common isotopes count for more", "100 atoms: add masses, ÷ 100".

**Body:**

<ul class="takeaways"><li><b>Relative atomic mass</b>, $A_r$, compares an atom's mass with carbon-12, which is exactly 12. It has no unit.</li><li>It is the <b>average</b> mass of an element's atoms, over its natural mix of isotopes.</li><li>Common isotopes count for more: chlorine's average is 35.5, not 36.</li><li>To work it out, take 100 atoms, add up their masses and divide by 100.</li><li>No single atom has the mass $A_r$; it is the average of the mix.</li></ul>

**Callout (next):** Next: inside the atom again. Electrons sit in shells, 2, then 8, then 8, and that pattern explains how atoms react.

**Changes:** `− periodic table` · `+ chlorine's box, solved` · `+ rules`

**Metrics:** light = 75% · heavy = 25% · Ar = 35.5

## Recap

- Relative atomic mass $A_r$: an atom's mass compared with carbon-12 = 12; no unit.
- $A_r$ is the average mass of an element's atoms over its isotopes.
- More common isotopes count for more.
- For 100 atoms: $A_r = (\text{number} \times \text{mass} + \ldots) \div 100$.
- Chlorine: $(75 \times 35 + 25 \times 37) \div 100 = 35.5$.

## Practice

1. Why is chlorine's relative atomic mass not a whole number? — **Answer:** it is the average of chlorine-35 and chlorine-37 atoms — _Why:_ each atom is 35 or 37; the 3 : 1 mix averages 35.5.
2. Neon is 90% neon-20 and 10% neon-22. Find its relative atomic mass. — **Answer:** 20.2 — _Why:_ $(90 \times 20 + 10 \times 22) \div 100 = (1800 + 220) \div 100 = 20.2$.
3. Lithium is 7.5% lithium-6 and 92.5% lithium-7. Will its $A_r$ be nearer 6 or 7? Work it out. — **Answer:** nearer 7: 6.9 — _Why:_ $(7.5 \times 6 + 92.5 \times 7) \div 100 = (45 + 647.5) \div 100 = 6.925$, which rounds to 6.9.
4. Bromine is about half bromine-79 and half bromine-81. Estimate its $A_r$. — **Answer:** about 80 — _Why:_ equal numbers give the halfway value, $(79 + 81) \div 2 = 80$ (the table says 79.9, because bromine-79 is a little more common).
5. Gallium, used in LED lights, is 60% gallium-69 and 40% gallium-71. Find its relative atomic mass. — **Answer:** 69.8 — _Why:_ $(60 \times 69 + 40 \times 71) \div 100 = (4140 + 2840) \div 100 = 69.8$ (the table gives 69.7, from the exact percentages).

## Visuals needed

- `rect` + `text`: chlorine's periodic-table box.
- `balance`: one carbon-12 atom against 12 hydrogen-1 atoms.
- `counter`s: four chlorine atoms labelled 35 and 37; a 10 × 10 grid of 100 atoms whose colours follow a slider.
- `segment` + `counter` + `text`: a scale from 35 to 37 with a dot at the average.
- `periodicTable`: periods 1–4 with masses, B, Mg, Cl and Cu highlighted.
- `panel`: the working.

## Next up

`electron-shells`: back inside the atom, electrons fill shells of 2, 8 and 8, and the outer shell decides how an atom reacts.
