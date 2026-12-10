---
id: mass-spectrometry
module: 17-biomolecules-and-analysis
title: 'Mass spectrometry: weighing molecules'
summary: 'A drop too small to see is enough to name a chemical. Turn its molecules into ions, bend them with a magnet, and the heavier ones turn less: the pattern of peaks is a fingerprint.'
level: advanced
minutes: 9
requires: [isotopes, molar-mass]
curricula: [A Level 9701]
---

# Mass spectrometry: weighing molecules

## Why this matters

Sports testing labs, forensic labs and food-safety labs all have to name chemicals from specks far too small for a boiling point or a test-tube reaction. A mass spectrometer does it by turning molecules into ions and sorting them by mass. This lesson shows how the machine works, where chlorine's 35.5 comes from, and how the peaks of a spectrum reveal $M_r$ and the pieces a molecule breaks into.

## Goals

1. Describe how a mass spectrometer sorts ions by m/z (ticks at step 2)
2. Calculate a relative atomic mass from isotope peaks (ticks at step 3)
3. Predict the molecular-ion peaks of a molecule with isotopes (ticks at step 4)
4. Read $M_r$ from the molecular-ion peak (ticks at step 5)
5. Identify lost pieces from the gaps between peaks (ticks at step 6)

## Misconceptions this lesson fixes

- **Some chlorine atoms have mass 35.5** → 35.5 is an abundance-weighted average; the spectrum shows only 35 and 37 (step 3).
- **$\ce{Cl2}$ molecules weigh 71** → each molecule holds two real atoms, so peaks appear at 70, 72 and 74 in the ratio 9 : 6 : 1 (step 4).
- **The tallest peak is the molecule** → the tallest (base) peak is the commonest ion, often a fragment; $\ce{M+}$ is the last big peak on the right (step 5).
- **The machine weighs molecules on a scale** → it weighs nothing; it bends ions with a magnet and heavier ones turn less (step 2).

## Metrics (HUD)

| key  | label          | meaning                                     |
| ---- | -------------- | ------------------------------------------- |
| ar   | Ar of chlorine | relative atomic mass from the isotope peaks |
| mr   | Mr from M⁺     | relative molecular mass read from $\ce{M+}$ |
| lost | Mass lost      | mass of the neutral piece that broke off    |

Checks (python3, C 12.0, H 1.0, O 16.0): Cl $(35 \times 75 + 37 \times 25)/100 = 3550/100 = 35.5$ (kit Cl 35.5 ✓). $\ce{Cl2}$: $0.75^2 = 0.5625$, $2 \times 0.75 \times 0.25 = 0.375$, $0.25^2 = 0.0625$; ratio 9 : 6 : 1 ✓. Ethanol $\ce{C2H6O}$ = 24 + 6 + 16 = 46; propanone $\ce{C3H6O}$ = 58; ethanoic acid $\ce{C2H4O2}$ = 60. Fragments: $\ce{CH2OH+}$ = 12 + 2 + 16 + 1 = 31 = 46 − 15; $\ce{C2H5+}$ = 29 = 46 − 17; $\ce{CH3CO+}$ = 43 = 58 − 15; $\ce{COOH+}$ = 45. Ionisation $\ce{M + e- -> M+ + 2e-}$: charge −1 = +1 − 2 ✓. Fragmentation $\ce{[CH3CH2OH]+ -> CH2OH+ + CH3}$: C2 H6 O1 each side, charge +1 ✓. Accurate masses: CO 12.000 + 15.995 = 27.995; $\ce{N2}$ 2 × 14.003 = 28.006; $\ce{C2H4}$ 24.000 + 4 × 1.0078 = 28.031. Spectrometer path radius ∝ √m (same accelerating voltage). Practice 2: $(24 \times 79 + 25 \times 10 + 26 \times 11)/100 = 24.32 ≈ 24.3$ (kit Mg 24.3 ✓). Practice 5: $\ce{Br2}$ 158 : 160 : 162 = 0.25 : 0.5 : 0.25 = 1 : 2 : 1. Peak heights are rounded from reference spectra (ethanol 31 = 100, 45 ≈ 50, 46 ≈ 22).

## Storyboard

### Step 1 · A tiny drop · problem

**Title:** How do you name a drop you can hardly see?

**Scene:** Left: a stoppered test tube (`glass` tube, base (150, 330)) with a trace of liquid, labelled "less than 1 µg", with a big "?" (tone `unknown`) above. Right: a mass spectrum (`axes`, frame x 300–750, y 80–340, m/z 0–50, abundance 0–100 %) with orange peaks (`segment`s) at 15, 27, 29, 31, 45, 46; no labels.

**Body:**

A sports testing lab receives a drop of liquid with less than a millionth of a gram (1 µg) of a chemical in it. That is far too little to measure a boiling point or try test-tube reactions. Yet within minutes the lab can name the compound.

Its machine draws a chart of spikes like this one. <b>How can a machine weigh molecules, and what do the spikes tell you?</b>

**Callout (concept):** The chart is a mass spectrum, and the machine is a mass spectrometer. Each spike stands for one kind of particle with one mass.

**Changes:** `+ a tube with a tiny sample` · `+ the spectrum of the drop` · `+ question`

**Metrics:** ar = ? · mr = ? · lost = ?

### Step 2 · Inside the machine · explore

**Title:** Make ions, speed them up, bend them

**Scene:** The tube and spectrum go. Top: `text` $\ce{M + e- -> M+ + 2e-}$. Left: an "ionise" box (`rect`, teal), two pairs of accelerating plates (`segment`s) labelled "accelerate", the ion beam (`segment`, orange) running right into a pale blue "magnet" region (`rect`, x 300–750, y 110–380). Inside, the beam curves down (open `polygon` arc, radius ∝ √(m/z)) onto a grey "detector" strip (y 380). Where it lands: "m/z 46". Under the source: `panel` "lighter: turns more", "heavier: turns less", "this ion: m/z 46".

**Body:**

First, fast electrons knock one electron out of each molecule, M: $\ce{M + e- -> M+ + 2e-}$. The molecule becomes a positive ion, $\ce{M+}$. An electric field speeds the ions up, and then a magnet bends their path.

Drag the slider to change the mass of the ion. <b>Heavier ions turn less</b>, so each mass lands at its own place on the detector, which counts how many ions arrive there.

**Callout (concept):** The machine really sorts by m/z: mass divided by charge. Almost all the ions carry a charge of +1, so m/z is the mass of the ion.

**Changes:** `− tube and spectrum` · `+ ion source, accelerating plates, magnet and detector` · `~ the ion path bends less as the mass rises (slider)`

**Metrics:** ar = ? · mr = ? · lost = ?

**Interaction:** `slider` "Ion mass (m/z)", 15 to 60, step 1, start 46. The arc's radius grows with √m: m/z 15 curls tightly and lands near x 420; m/z 60 lands near x 590. The landing label and the panel's last line show the value.

### Step 3 · Chlorine's two peaks · derive

**Title:** Why chlorine's $A_r$ is 35.5

**Scene:** The machine goes. Left: spectrum of chlorine atoms (frame x 80–410, m/z 30–40) with peaks at 35 (75 %) and 37 (25 %), labelled $\ce{^{35}Cl+}$ and $\ce{^{37}Cl+}$. Right: `panel` "$\ce{^{35}Cl}$: 75 %", "$\ce{^{37}Cl}$: 25 %", "$A_r = \dfrac{35 \times 75 + 37 \times 25}{100}$", "$= \dfrac{3550}{100} = 35.5$" (last line highlighted).

**Body:**

Chlorine atoms give two peaks, at m/z 35 and 37. They are its two <b>isotopes</b>: atoms with 17 protons but 18 or 20 neutrons. The heights show how common each one is, 75 % and 25 %, a ratio of 3 : 1.

The relative atomic mass is the <b>average mass, weighted by abundance</b>. Out of 100 atoms, 75 have mass 35 and 25 have mass 37. Together they weigh 3550, so the average is 35.5.

**Callout (warn):** No chlorine atom has a mass of 35.5. It is an average, like an average family having 2.4 children: no family has 2.4. The spectrum only ever shows 35 and 37.

**Changes:** `− the spectrometer` · `+ spectrum of chlorine atoms` · `+ average panel`

**Metrics:** ar = 35.5 · mr = ? · lost = ?

### Step 4 · Chlorine molecules · predict

**Title:** How many peaks does $\ce{Cl2}$ give?

**Scene:** Empty axes (m/z 68–76, abundance 0–60 %) with a "?" (tone `unknown`). Right: `panel` "$\ce{^{35}Cl}$: 75 %", "$\ce{^{37}Cl}$: 25 %", "$\ce{Cl2}$: two atoms". After the reveal: peaks at 70 (56 %), 72 (38 %) and 74 (6 %), labelled "35 + 35", "35 + 37", "37 + 37"; the panel becomes "35 + 35: $0.75 \times 0.75 = 0.5625$", "35 + 37: $2 \times 0.75 \times 0.25 = 0.375$", "37 + 37: $0.25 \times 0.25 = 0.0625$", "ratio $9 : 6 : 1$".

**Body:**

A chlorine molecule, $\ce{Cl2}$, holds two chlorine atoms, and each one has mass 35 or 37. Where do the $\ce{Cl2+}$ ions land?

After the reveal:

<b>Three peaks.</b> Each molecule picks its two atoms at random: 35 + 35 = 70, 35 + 37 = 72 and 37 + 37 = 74.

Multiply the chances. The 72 peak counts twice, because either atom can be the heavy one. The heights come out <b>9 : 6 : 1</b>.

**Callout (insight):** The two atoms behave like two coin tosses: the chances multiply, and "one of each" can happen two ways. 0.5625 : 0.375 : 0.0625 = 9 : 6 : 1.

**Changes:** `− chlorine-atom spectrum` · `+ empty axes` · `~ (after you answer) three peaks and their chances`

**Metrics:** ar = 35.5 · mr = ? · lost = ?

**Interaction:** `predict`: "The $\ce{Cl2+}$ ions give…" Choices: (a) one peak at 71, because $2 \times 35.5 = 71$ (b) two peaks, at 70 and 74 (c) three peaks, at 70, 72 and 74 ✔ (d) one peak at 70, because most atoms are chlorine-35. Hint for (a): "No chlorine atom weighs 35.5, so no molecule weighs 71. Each molecule holds two real atoms of mass 35 or 37." Hint for (b): "A molecule can also have one atom of each kind: 35 + 37 = 72." Hint for (d): "One atom in four is chlorine-37, so plenty of molecules contain one."

### Step 5 · The molecular ion · explore

**Title:** The last big peak gives $M_r$

**Scene:** Spectrum (frame x 80–480, m/z 10–65) of the chosen liquid. The $\ce{M+}$ peak is green (tone `result`) and labelled $\ce{M+}$ on its right; the tallest peak is labelled with its m/z. Right: `panel` titled with the liquid's name: formula, the $M_r$ sum, "$\ce{M+}$ peak: m/z …" (highlighted). Ethanol: peaks 15, 27, 29, 31 (base), 45, 46 ($\ce{M+}$); propanone: 15, 42, 43 (base), 58; ethanoic acid: 15, 43 (base), 45, 60.

**Body:**

A molecule that is ionised whole gives the <b>molecular ion</b>, $\ce{M+}$: the peak with the highest m/z, apart from a tiny one right after it from atoms of carbon-13. Its m/z equals the relative molecular mass, $M_r$.

Switch between three liquids. Each $\ce{M+}$ peak matches the $M_r$ worked out from the formula: 46, 58 and 60.

**Callout (tip):** The tallest peak, the base peak, is the most common ion, and it is often a broken piece. Look at the far right for $\ce{M+}$.

**Changes:** `− chlorine spectrum` · `+ spectrum of a liquid with $\ce{M+}$ marked` · `~ switch the liquid (toggle)` · `+ formula panel`

**Metrics:** ar = 35.5 · mr = 46 · lost = ? (live: 58, 60)

**Interaction:** `toggle` "Liquid": ethanol (start) / propanone / ethanoic acid. The peaks, labels, panel ("$\ce{C2H6O}$, $24 + 6 + 16 = 46$"; "$\ce{C3H6O}$, $36 + 6 + 16 = 58$"; "$\ce{C2H4O2}$, $24 + 4 + 32 = 60$") and the metric mr change.

### Step 6 · Broken pieces · technique

**Title:** What broke off ethanol?

**Scene:** Ethanol's spectrum stays (same ids). An arrow (`segment`, tone `unknown`) runs left from above the 46 peak to the 31 peak, labelled "− ?". Panel: "$\ce{M+}$: m/z 46", "tallest peak: m/z 31", "lost: $46 - 31 =$ ?". After the answer the arrow label reads "− 15", the panel reads "lost: $46 - 31 = 15$", "$\ce{CH3}$: $12 + 3 = 15$", "ion left: $\ce{CH2OH+}$", and `text` $\ce{[CH3CH2OH]+ -> CH2OH+ + CH3}$ appears at the bottom.

**Body:**

Many molecular ions shake apart into a smaller ion and a neutral piece. Only the ion is detected. Ethanol's $\ce{M+}$ is at 46 and its tallest peak is at 31. What mass broke off?

After the reveal:

<b>15: a $\ce{CH3}$ group.</b> $46 - 31 = 15 = 12 + 3 \times 1$. The ion left behind is $\ce{CH2OH+}$.

Atoms balance: 2 C, 6 H and 1 O on each side, and the +1 charge stays on one piece.

**Callout (tip):** Common losses are clues to the groups inside: 15 = $\ce{CH3}$, 17 = OH, 29 = $\ce{C2H5}$ or CHO.

**Changes:** `~ ethanol's spectrum stays` · `+ an arrow from 46 to 31` · `~ (after you answer) the lost piece and the equation`

**Metrics:** ar = 35.5 · mr = 46 · lost = ? (after the answer: lost = 15)

**Interaction:** `input`: "Mass that broke off:" Answer 15, tolerance 0. Hint for 31: "31 is the piece that stayed and was detected. Subtract it from 46." Hint for 77: "Subtract rather than add: the piece is smaller than the molecule." Hint for 17: "Losing 17 (OH) gives the small peak at 29. The tallest peak is at 31." Other: "Take the fragment's m/z from the $\ce{M+}$ value: 46 − 31."

### Step 7 · Back to the drop · insight

**Title:** The drop was ethanol

**Scene:** The spectrum of the drop from step 1 returns (same ids), with the 46 peak green and labels $\ce{M+}$ (46), $\ce{CH2OH+}$ (31) and $\ce{C2H5+}$ (29). Left: `panel` "$\ce{M+}$ 46: $M_r = 46$", "$46 - 15 = 31$: lost $\ce{CH3}$", "$46 - 17 = 29$: lost OH", "ethanol, $\ce{C2H5OH}$" (highlighted).

**Body:**

Put the clues together. $\ce{M+}$ at 46 gives $M_r = 46$. Losing 15 ($\ce{CH3}$) gives 31, and losing 17 (OH) gives 29: a molecule with a $\ce{CH3}$ and an OH. <b>Ethanol, $\ce{C2H5OH}$</b>, fits every peak.

Real labs also compare the pattern with a library of hundreds of thousands of known spectra. Only a speck is needed, because the machine counts single ions.

**Callout (insight):** Machines that measure m/z to 3 decimal places can tell apart molecules with the same whole-number mass: CO is 27.995, $\ce{N2}$ is 28.006 and $\ce{C2H4}$ is 28.031.

**Changes:** `− ethanol worksheet` · `+ the drop's spectrum again, labelled` · `+ clue panel`

**Metrics:** ar = 35.5 · mr = 46 · lost = 15

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the chlorine isotope spectrum (35 and 37). Right: `panel` "Rules": "Ionise: $\ce{M + e- -> M+ + 2e-}$", "Magnet sorts ions by m/z", "Isotope peaks give $A_r$ (Cl: 35.5)", "Last big peak $\ce{M+}$ gives $M_r$", "Gaps between peaks: lost pieces".

**Body:**

<ul class="takeaways"><li>A mass spectrometer <b>ionises</b> molecules ($\ce{M + e- -> M+ + 2e-}$), speeds the ions up and sorts them by <b>m/z</b>: heavier ions bend less.</li><li>Isotopes give separate peaks; the abundance-weighted average is $A_r$: chlorine $(35 \times 75 + 37 \times 25) / 100 = 35.5$.</li><li>Molecules with two Cl atoms give peaks at 70, 72 and 74 in the ratio 9 : 6 : 1.</li><li>The <b>molecular ion</b> $\ce{M+}$, the last big peak, gives $M_r$.</li><li>Gaps between peaks show the pieces lost: 15 = $\ce{CH3}$, 17 = OH.</li></ul>

**Callout (next):** Next: infrared spectroscopy, which shows which bonds a molecule contains.

**Changes:** `− labelled spectrum and clues` · `+ chlorine spectrum` · `+ recap card`

**Metrics:** ar = 35.5 · mr = 46 · lost = 15

## Recap

- Ionise, accelerate, deflect, detect: ions are sorted by m/z, and heavier ions bend less.
- $A_r$ = abundance-weighted mean of isotope masses: Cl = 35.5 from 35 (75 %) and 37 (25 %).
- Two Cl atoms: peaks at M, M + 2, M + 4 in the ratio 9 : 6 : 1.
- The molecular ion $\ce{M+}$ (last big peak) gives $M_r$; the base peak is the tallest.
- Fragment gaps: 15 = $\ce{CH3}$, 17 = OH, 29 = $\ce{C2H5}$ or CHO.

## Practice

1. An ion has mass 44 and charge +1. Where does it appear? — **Answer:** m/z 44 — _Why:_ m/z = 44 ÷ 1.
2. Magnesium is 79 % $\ce{^{24}Mg}$, 10 % $\ce{^{25}Mg}$ and 11 % $\ce{^{26}Mg}$. Find $A_r$. — **Answer:** 24.3 — _Why:_ $(24 \times 79 + 25 \times 10 + 26 \times 11)/100 = 2432/100 = 24.32$.
3. Propanone has $\ce{M+}$ at 58 and its tallest peak at 43. What broke off? — **Answer:** $\ce{CH3}$ (mass 15) — _Why:_ $58 - 43 = 15$, leaving $\ce{CH3CO+}$.
4. Ethanol's spectrum has a tiny peak at 47. What causes it? — **Answer:** molecules containing one carbon-13 atom — _Why:_ about 1 % of carbon atoms are carbon-13, one mass unit heavier.
5. Bromine is about half $\ce{^{79}Br}$ and half $\ce{^{81}Br}$. Predict the $\ce{Br2+}$ peaks. — **Answer:** 158, 160, 162 in the ratio 1 : 2 : 1 — _Why:_ $0.5 \times 0.5 = 0.25$, $2 \times 0.5 \times 0.5 = 0.5$, $0.5 \times 0.5 = 0.25$.

## Visuals needed

- Mass spectrum (built in the lesson): math-2d `axes` (m/z, abundance %) with one thick `segment` per peak, `text` labels above or beside peaks; $\ce{M+}$ peaks in tone `result`.
- Mass spectrometer (built in the lesson): `rect` ion source, `segment` plates, a `rect` magnet region and detector strip, and the ion path as an open `polygon` arc of 31 points whose radius ∝ √(m/z), so the slider tweens it.
- `glass` test tube; `panel`, `text`.

## Next up

`infrared-spectroscopy`: mass spectra give the mass and pieces of a molecule; infrared shows which bonds it contains.
