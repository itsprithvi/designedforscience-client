---
id: lattice-energy
module: 11-thermodynamics
title: Lattice energy and the Born–Haber cycle
summary: Turning sodium into an ion costs energy, yet sodium and chlorine make salt with a burst of heat. Climb a Hess's law cycle and find the hidden payment that holds every salt crystal together.
level: intermediate
minutes: 10
requires: [hess-law, ionic-lattices, ionisation-energy]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Lattice energy and the Born–Haber cycle

## Why this matters

Sodium metal and chlorine gas react to make table salt, giving out 411 kJ for every mole. But pulling an electron off a sodium atom costs 496 kJ/mol, and chlorine pays back only 349 kJ/mol when it takes the electron. So where does all the heat come from? It comes from the ions pulling together into a crystal: the lattice energy. Nobody can measure it directly, but a Hess's law cycle can.

## Goals

1. Explain why moving an electron from sodium to chlorine costs energy overall (ticks at step 2)
2. Define lattice energy and say why it is negative (ticks at step 3)
3. Build a Born–Haber cycle and use it to find a lattice energy (ticks at step 5)
4. Explain how ion charge and ion size change the lattice energy (ticks at step 7)

## Misconceptions this lesson fixes

- **Atoms give out energy when they swap electrons to get full shells** → for sodium and chlorine the swap costs +147 kJ/mol overall (step 2).
- **Ionic compounds form because the electron transfer is favourable** → the transfer costs energy; the lattice forming pays for it, with 411 kJ/mol to spare (step 5).
- **Lattice energy can be measured like any ΔH** → you can't make a gas of separate ions and catch the heat; it is found from a cycle (step 3).
- **Lattice energy is always positive** → it depends on the definition: forming the lattice gives out energy (negative); some books, including NCERT, use breaking it apart (positive) (step 3).

## Metrics (HUD)

| key  | label           | meaning                                                             |
| ---- | --------------- | ------------------------------------------------------------------- |
| dfh  | ΔfH°            | standard enthalpy of formation of the salt, kJ/mol                  |
| ions | Making gas ions | enthalpy change from the elements to the separate gas ions, kJ/mol  |
| latt | Lattice energy  | enthalpy change when 1 mol of the solid forms from gas ions, kJ/mol |

Checked values (python3; kJ/mol, data-book values rounded to whole numbers, chlorine atomisation as half the Cl–Cl bond enthalpy 242 used in `bond-enthalpy`). Sodium chloride: ΔfH° −411; atomise Na +107; atomise ½Cl₂ +121; first ionisation energy of Na +496 (as in `why-atoms-bond`); first electron affinity of Cl −349. Electron swap: 496 − 349 = +147. Levels above the elements: 107, 228, 724, 375; climb = 107 + 121 + 496 − 349 = 375; lattice energy = −411 − 375 = −786 (data books −787). Diagram scale 0.32 units per kJ/mol, elements at y 282: levels at y 248, 209, 50, 162, and NaCl(s) at 413. Potassium chloride: ΔfH° −437, atomise K +89, ionise K +419: climb 89 + 121 + 419 − 349 = 280, lattice energy −437 − 280 = −717. Mistakes: −437 + 280 = −157; with +349, climb 978 and −1415. Magnesium oxide: ΔfH° −602, atomise Mg +148, ionise Mg 738 + 1451, atomise ½O₂ +248 (half of O=O 496), electron affinities of O −141 and +798: climb 3242, lattice energy −3844. Ion radii (pm): Na⁺ 102, K⁺ 138, Mg²⁺ 72, Cl⁻ 181, O²⁻ 140, drawn at 0.3 units per pm (r 30, 41, 21, 53, 41); centre distances 0.28, 0.32, 0.21 nm. Charge product ÷ distance: NaCl 3.5, KCl 3.1, MgO 18.9 (ratios 0.89 and 5.3; lattice energies 0.91 and 4.9 times NaCl). Bars: 280 units for 3844 kJ/mol → 57, 52, 280. Practice: LiF −616 − (159 + 520 + 79 − 328) = −616 − 430 = −1046; bromine electron affinity −361 − (107 + 496 + 112 − 751) = −361 + 36 = −325.

## Storyboard

### Step 1 · Salt from elements · problem

**Title:** Where does the heat come from?

**Scene:** Left: a lump of sodium (`rect`, x 40–110, y 240–280, muted) labelled "sodium" (y 310), a gas jar of pale green chlorine (`glass` jar, base (175, 330)) labelled "chlorine", an arrow (`segment`, x 225 → 265, y 260) and a 4 × 4 salt crystal (`counter`s, sodium `accent` r 9, chloride `teal` r 12, spacing 26, x 288–366) labelled "salt" (y 330). Right: equation `text` $\ce{Na(s) + 1/2Cl2(g) -> NaCl(s)}$ (x 590, y 90), "$\Delta_f H^\circ = -411$ kJ/mol" (y 140), "Making $\ce{Na+}$ costs 496 kJ/mol" (y 220), "Who pays?" (y 290, `unknown`).

**Body:**

Hot sodium metal burns in chlorine gas with a bright yellow flame and makes table salt. Each mole of salt formed gives out <b>411 kJ</b> of heat. This is only done as a demonstration, in a fume cupboard behind a safety screen, because chlorine is poisonous.

But salt is made of ions, and pulling an electron off a sodium atom costs 496 kJ/mol. So where does all that heat come from?

**Callout (concept):** $\Delta_f H^\circ$ is the standard enthalpy of formation from the last lesson: 1 mol of the compound made from its elements in their standard states.

**Changes:** `+ sodium, chlorine and salt` · `+ the formation equation` · `+ the question`

**Metrics:** dfh = −411 kJ/mol · ions = ? · latt = ?

### Step 2 · Swap one electron · predict

**Title:** Does swapping the electron give out energy?

**Scene:** The elements and equation go. Two Bohr `atom`s as gases, far apart: sodium [2, 8, 1] at (180, 200) and chlorine [2, 8, 7] at (420, 200), with an arrow (`segment`, x 262 → 330, y 200) carrying sodium's outer electron. Labels "sodium atom (gas)" and "chlorine atom (gas)" (y 300). Right: a `panel` (x 530, y 90, w 245) titled "For 1 mol of atoms": "Pull off Na's electron: +496", "Cl takes the electron: −349", "Overall: ?" (highlighted). After the reveal the last line reads "Overall: +147 kJ/mol" and the atoms become ions $\ce{Na+}$ [2, 8] and $\ce{Cl-}$ [2, 8, 8], with labels "$\ce{Na+}$ ion (gas)" and "$\ce{Cl-}$ ion (gas)".

**Body:**

Take sodium and chlorine as single atoms in a gas, far apart. Pulling the outer electron off a sodium atom costs 496 kJ/mol: this is sodium's <b>ionisation energy</b>. When a chlorine atom takes an electron, 349 kJ/mol comes out: chlorine's <b>electron affinity</b>.

Both end up with full outer shells. Overall, is energy given out or taken in?

After the reveal:

Taken in: $+496 - 349 = $ <b>+147 kJ/mol</b>. Making separate ions costs energy. So the heat from making salt must come from somewhere else.

**Callout (warn):** Full shells don't pay for themselves. Moving the electron costs energy overall; something else has to pay, and the next step shows what.

**Changes:** `− elements and equation` · `+ a sodium atom and a chlorine atom` · `+ the electron-swap card` · `~ (after you answer) the atoms become ions`

**Metrics:** dfh = −411 kJ/mol · ions = ? · latt = ?

**Interaction:** `predict`: "Sodium atoms give one electron each to chlorine atoms, all as a gas. Overall, energy is…" Choices: (a) "given out, because both get full outer shells" (b) "taken in, because pulling the electron off costs more than chlorine gives back" ✔ (c) "zero, because the electron only moves from one atom to the other". Hint for (a): "A full shell doesn't make energy. Add the two numbers on the card: +496 and −349." Hint for (c): "Pulling the electron off sodium and giving it to chlorine involve different amounts of energy: 496 and 349 kJ/mol."

### Step 3 · Ions snap together · explore

**Title:** Lattice energy: the ions pull together

**Scene:** The atoms and card go. Left: a dashed `rect` (x 40–440, y 70–380) holding 8 ions (`counter`s: 4 $\ce{Na+}$ `accent` r 14 "+", 4 $\ce{Cl-}$ `teal` r 25 "−"). A muted caption under the box (y 405). Right: two levels (`segment`s, x 520–700): "$\ce{Na+(g) + Cl-(g)}$" (y 120, label above) and "$\ce{NaCl(s)}$" (y 350, label below), an arrow down (x 610) labelled "lattice energy = ?" and a marker dot (`counter`, x 690) sitting just above one level. A `toggle` picks:

- **Ions far apart:** the ions are scattered through the box; caption "ions in a gas, far apart"; the dot sits on the upper level.
- **Ions in a lattice:** the ions slide into a 2 × 4 block, alternating, spacing 52 (x 162–318, y 204–256); caption "ions packed in a crystal"; the dot sits on the lower level.

**Body:**

Opposite charges attract. Let the gas ions go and they rush together, each $\ce{Na+}$ surrounded by $\ce{Cl-}$ and each $\ce{Cl-}$ by $\ce{Na+}$. Switch between the two pictures.

The <b>lattice energy</b> (lattice enthalpy) is the enthalpy change when <b>1 mol of an ionic solid forms from its ions as a gas</b>: $\ce{Na+(g) + Cl-(g) -> NaCl(s)}$. The ions fall together, so energy comes out: it is negative.

You can't measure it directly: nobody can make a gas of separate ions and catch the heat as they meet.

**Callout (warn):** Some books, including NCERT, define lattice enthalpy the other way round: breaking 1 mol of solid into gas ions. That is the same size with the opposite sign, so it is positive. Always check which way a book defines it.

**Changes:** `− atoms and card` · `+ eight ions in a box` · `+ the lattice-energy levels` · `+ switch: far apart, in a lattice`

**Metrics:** dfh = −411 kJ/mol · ions = ? · latt = ?

**Interaction:** `toggle`: "Ions far apart", "Ions in a lattice". The ions slide, the caption changes and the dot moves between the levels.

### Step 4 · Climb the cycle · explore

**Title:** From the elements to gas ions, one step at a time

**Scene:** The ions go. An enthalpy diagram to scale (0.32 units per kJ/mol): axis (`segment`, x 35, y 425 → 25) "Enthalpy, H". Levels (`segment`s): elements $\ce{Na(s) + 1/2Cl2(g)}$ (x 200–330, y 282); $\ce{NaCl(s)}$ (x 60–330, y 413); labels to the right at x 340. Formation arrow (x 215, down to y 413) "−411". A slider "Step" (1–5) adds, in order: $\ce{Na(g) + 1/2Cl2(g)}$ (y 248) with arrow x 250 "+107"; $\ce{Na(g) + Cl(g)}$ (y 209) with arrow x 280 "+121"; $\ce{Na+(g) + e- + Cl(g)}$ (y 50) with arrow x 310 "+496"; $\ce{Na+(g) + Cl-(g)}$ (x 60–240, y 162, label above at x 70) with arrow down at x 220 "−349"; the lattice arrow (x 90, y 162 → 413) labelled "?". A `panel` (x 505, y 90, w 270) names the newest step, its equation and its ΔH.

**Body:**

Go round instead. Start from the elements, sodium metal and chlorine gas, and build the gas ions step by step. Drag the slider to add each step.

First turn solid sodium into gas atoms, then split chlorine molecules into atoms. Then pull an electron off each sodium atom and give it to a chlorine atom. Finally let the gas ions fall together into the crystal: that last drop is the lattice energy.

**Callout (concept):** Turning an element into gas atoms is called atomisation. Splitting ½ mol of $\ce{Cl2}$ costs half the Cl–Cl bond enthalpy from the bond-enthalpy lesson: 242 ÷ 2 = 121 kJ/mol.

**Changes:** `− ions and toggle` · `+ enthalpy diagram to scale` · `+ slider: one step at a time`

**Metrics:** dfh = −411 kJ/mol · ions = ? · latt = ? (at step 4 and 5: ions = +375 kJ/mol)

**Interaction:** `slider`: "Step", 1 to 5, step 1, starts at 1. Each step adds a level and its arrow; the panel shows that step: 1 "Atomise sodium" $\ce{Na(s) -> Na(g)}$ +107; 2 "Atomise chlorine" $\ce{1/2Cl2(g) -> Cl(g)}$ +121; 3 "Ionise sodium" $\ce{Na(g) -> Na+(g) + e-}$ +496; 4 "Chlorine gains the electron" $\ce{Cl(g) + e- -> Cl-(g)}$ −349; 5 "Ions form the lattice" $\ce{Na+(g) + Cl-(g) -> NaCl(s)}$ ?.

### Step 5 · Close the loop · derive

**Title:** The Born–Haber cycle gives the lattice energy

**Scene:** The full diagram from step 5 of the slider. The lattice arrow is labelled "$L$" and then "−786" (`result`). The `panel` (x 505, y 90, w 270) is titled "Route 1 = route 2": "$-411 = 107 + 121$", "$\qquad + 496 - 349 + L$", "$-411 = 375 + L$", "$L = -411 - 375$", "$L = -786$ kJ/mol" (highlighted).

**Body:**

Both routes start at the elements and end at solid salt. By Hess's law they give the same total: $-411 = 107 + 121 + 496 - 349 + L$, where $L$ is the lattice energy.

The climbing steps add up to 375, so $L = -411 - 375 = $ <b>−786 kJ/mol</b> (data books give −787). This loop is called the <b>Born–Haber cycle</b>.

Look at the picture: the lattice drop is the biggest arrow. It pays for making the ions and still leaves 411 kJ/mol to spare.

**Callout (insight):** So salt forms because the ions attract each other so strongly in the crystal, not because the electron swap gives out energy.

**Changes:** `~ the slider goes; every step stays drawn` · `+ working` · `~ the lattice arrow becomes −786`

**Metrics:** dfh = −411 kJ/mol · ions = +375 kJ/mol · latt = −786 kJ/mol

### Step 6 · Your turn: KCl · technique

**Title:** Find the lattice energy of potassium chloride

**Scene:** The diagram and panel go. Left: a `table` (x 40, y 70; columns 300, 130; row height 40): "Step | kJ/mol"; "Atomise potassium | +89"; "Atomise chlorine | +121"; "Ionise potassium | +419"; "Chlorine gains an electron | −349"; "$\Delta_f H^\circ$ of $\ce{KCl(s)}$ | −437". Under it `text` "Lattice energy of $\ce{KCl}$ = ?" (x 235, y 360, `unknown`). After the reveal, a `panel` (x 500, y 70, w 270) titled "Route 1 = route 2": "Climb: $89 + 121 + 419 - 349$", "$= 280$", "$L = -437 - 280$", "$L = -717$ kJ/mol" (highlighted).

**Body:**

Potassium chloride, $\ce{KCl}$, is sold as a low-sodium salt. Its cycle has the same steps as salt's, with potassium in place of sodium. Use the data to find its lattice energy.

Hint: add up the climbing steps first, then use route 1 = route 2.

After the reveal:

Climb: $89 + 121 + 419 - 349 = 280$. So $L = -437 - 280 = $ <b>−717 kJ/mol</b>, a little less negative than salt's −786.

**Changes:** `− the diagram` · `+ potassium chloride data` · `~ (after you answer) the working`

**Metrics:** dfh = −437 kJ/mol · ions = ? · latt = ? (after the reveal: ions = +280 kJ/mol · latt = −717 kJ/mol)

**Interaction:** `input`: "Lattice energy of KCl in kJ/mol (include the sign)". Answer −717, tolerance 1. Hint for 717: "Right size. The ions fall together, so energy comes out: negative." Hint for −157: "You added the climb. Route 1 = route 2 means −437 = 280 + L, so L = −437 − 280." Hint for −1415: "Chlorine gaining an electron gives energy out: count it as −349, not +349." Other answers: "Add the four climbing steps (280), then L = −437 − 280."

### Step 7 · Charge and size · explore

**Title:** Smaller ions and bigger charges pull harder

**Scene:** The table goes. Left: one cation and one anion touching (`counter`s centred around x 230, y 190; radii to scale, 0.3 units per pm), with charges written on them; under them `text` lines naming the ions (y 280), the distance between centres (y 315) and the charges (y 350). Right: a bar chart of lattice energy (`rect`s, bottom y 370, width 60, x 520, 620, 720; 280 units for 3844 kJ/mol): $\ce{NaCl}$ −786, $\ce{KCl}$ −717, $\ce{MgO}$ −3844 (value above, formula below at y 395); the chosen bar `accent`, the others `muted`. Title "Lattice energy (kJ/mol)" (x 620, y 45). A `toggle` picks:

- **NaCl:** $\ce{Na+}$ r 30, $\ce{Cl-}$ r 53; "centres 0.28 nm apart"; "charges +1 and −1".
- **KCl:** $\ce{K+}$ r 41, $\ce{Cl-}$ r 53; "centres 0.32 nm apart"; "charges +1 and −1".
- **MgO:** $\ce{Mg^2+}$ r 21, $\ce{O^2-}$ r 41; "centres 0.21 nm apart"; "charges +2 and −2".

**Body:**

Switch between the three salts. A potassium ion is bigger than a sodium ion, so in $\ce{KCl}$ the charges sit further apart and pull less: −717 instead of −786 kJ/mol.

Magnesium oxide has ions with <b>double charges</b>, +2 and −2, which pull four times as hard, and they sit closer together. Its lattice energy is about five times salt's: −3844 kJ/mol. That is why it melts at 2852 °C, against 801 °C for salt.

**Callout (insight):** <b>Smaller ions and bigger charges give a more negative lattice energy.</b> Magnesium oxide's cycle needs two ionisation energies and two electron gains, but the method is the same.

**Changes:** `− KCl data and working` · `+ one pair of ions to scale` · `+ lattice-energy bars` · `+ switch: NaCl, KCl, MgO`

**Metrics:** dfh = −411 kJ/mol · ions = +375 kJ/mol · latt = −786 kJ/mol (KCl: −437 · +280 · −717; MgO: −602 · +3242 · −3844)

**Interaction:** `toggle`: "NaCl", "KCl", "MgO" (starts at NaCl). The ions resize, the captions, the highlighted bar and the metrics update.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The ions and bars go. The full Born–Haber diagram for salt returns with every value, the lattice arrow "−786" in `result` tone. Right: `text` "route 1 = route 2" (x 640, y 220) and "$-411 = 375 + (-786)$" (y 265).

**Body:**

- Making gas ions from atoms costs energy: for sodium and chlorine, $+496 - 349 = +147$ kJ/mol.
- <b>Lattice energy:</b> the enthalpy change when 1 mol of ionic solid forms from its gas ions. It is negative and can't be measured directly.
- <b>Born–Haber cycle:</b> elements → gas atoms → gas ions → lattice equals elements → solid, so $\Delta_f H^\circ$ = sum of the steps + lattice energy.
- Smaller ions and bigger charges make the lattice energy more negative.

**Callout (next):** Next: entropy. Why do some changes happen on their own even when they take in heat?

**Changes:** `− ion pair and bars` · `+ the salt cycle with every value filled in`

**Metrics:** dfh = −411 kJ/mol · ions = +375 kJ/mol · latt = −786 kJ/mol

## Recap

- Ionisation energy (removing an electron) costs energy; electron affinity (gaining one) usually gives some back, but less.
- Lattice energy: $\ce{Na+(g) + Cl-(g) -> NaCl(s)}$, ΔH = −786 kJ/mol; negative because the ions attract.
- Born–Haber cycle: $\Delta_f H^\circ$ = atomisation + ionisation + electron affinity + lattice energy.
- Lattice energy is found from the cycle, never measured directly.
- Smaller ions and higher charges give more negative lattice energies and higher melting points.

## Practice

1. Write the equation whose ΔH is the lattice energy of potassium bromide, $\ce{KBr}$. — **Answer:** $\ce{K+(g) + Br-(g) -> KBr(s)}$ — _Why:_ 1 mol of solid forms from its ions as a gas.
2. Which has the more negative lattice energy, sodium fluoride or sodium chloride? — **Answer:** sodium fluoride — _Why:_ the fluoride ion is smaller than the chloride ion, so the charges sit closer and pull harder.
3. Find the lattice energy of lithium fluoride: atomise Li +159, ionise Li +520, atomise ½F₂ +79, F gains an electron −328, ΔfH° of LiF −616 kJ/mol. — **Answer:** −1046 kJ/mol — _Why:_ climb 159 + 520 + 79 − 328 = 430; L = −616 − 430 = −1046.
4. For sodium bromide: atomise Na +107, ionise Na +496, atomise ½Br₂ +112, lattice energy −751, ΔfH° −361 kJ/mol. Find the electron affinity of bromine. — **Answer:** −325 kJ/mol — _Why:_ −361 = 107 + 496 + 112 + EA − 751, so EA = −361 − (−36) = −325.
5. Find the lattice energy of magnesium oxide: atomise Mg +148, first and second ionisation energies of Mg +738 and +1451, atomise ½O₂ +248, first electron affinity of O −141, second +798, ΔfH° of MgO −602 kJ/mol. — **Answer:** −3844 kJ/mol — _Why:_ climb 148 + 738 + 1451 + 248 − 141 + 798 = 3242; L = −602 − 3242 = −3844. The second electron is pushed onto an ion that is already negative, which is why it costs energy.

## Visuals needed

- `rect`, `glass` (jar) and `counter`s: sodium, chlorine and a small salt crystal.
- `atom`: sodium and chlorine atoms becoming ions (r0 30, gap 22, as in `ionic-bonding`).
- `counter`s with "+" and "−": ions sliding from a gas into a 2 × 4 lattice (stable ids), and a pair of ions drawn to scale.
- Enthalpy diagram to scale (built from math-2d): level `segment`s, arrow `segment`s, labels; levels and arrows appear one by one with the slider.
- `panel`: the electron swap, the current cycle step, the working.
- `table`: potassium chloride data.
- Bar chart of lattice energies (built from `rect`s and `text`), with the chosen salt highlighted.

## Next up

`entropy`: energy is not the whole story. Some changes take in heat and still happen on their own, because their particles spread out.
