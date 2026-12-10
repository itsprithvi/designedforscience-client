---
id: ionisation-energy
module: 08-atomic-structure
title: 'Ionisation energy: what it takes to pull one off'
summary: Sodium gives up one electron for 496 kJ/mol, but the next costs 4562. Measure what it takes to pull electrons off atoms, and the shells and subshells show up as jumps and dips.
level: intermediate
minutes: 9
requires: [electron-configuration]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Ionisation energy: what it takes to pull one off

## Why this matters

In table salt sodium is always $\ce{Na+}$, never $\ce{Na^2+}$, while magnesium forms $\ce{Mg^2+}$ and aluminium $\ce{Al^3+}$. The energy needed to pull electrons off an atom explains why. Measured element by element and electron by electron, it is also the strongest evidence that the shells and subshells of the last lesson are real.

## Goals

1. Define first ionisation energy and write its equation (ticks at step 2)
2. Describe how first ionisation energy changes across a period and down a group (ticks at step 3)
3. Explain the changes with nuclear charge, distance and shielding (ticks at step 4)
4. Explain the dips at aluminium and sulfur with subshells and paired electrons (ticks at step 5)
5. Use successive ionisation energies to find shells and an element's group (ticks at step 7)

## Misconceptions this lesson fixes

- **Atoms want to lose electrons, so it gives out energy** → removing an electron always takes energy; ionisation energies are all positive (step 2).
- **Ionisation energy rises at every step across a period** → it dips at aluminium and at sulfur (step 5).
- **The second electron is as easy as the first** → each one costs more, and a new shell costs far more (step 6).

## Metrics (HUD)

| key  | label         | meaning                                   |
| ---- | ------------- | ----------------------------------------- |
| el   | Element       | the atom (or ion) losing an electron      |
| from | Electron from | the subshell the electron is removed from |
| ie   | Energy needed | ionisation energy, kJ/mol                 |

Checked (python3; ionisation energies from NIST, rounded to whole kJ/mol, matching the other chemistry lessons). First ionisation energies: H 1312 (as in "Bohr's atom": $2.18 \times 10^{-18} \times 6.02 \times 10^{23} = 1312$ kJ), He 2372, Li 520, Be 899, B 801, C 1086, N 1402, O 1314, F 1681, Ne 2081, Na 496, Mg 738, Al 578, Si 787, P 1012, S 1000, Cl 1251, Ar 1521, K 419, Ca 590; highest is He. Dips: Be 899 → B 801, N 1402 → O 1314, Mg 738 → Al 578, P 1012 → S 1000. Core charge (protons − inner electrons): Li $3 - 2 = +1$, Na $11 - 10 = +1$, Cl $17 - 10 = +7$, K $19 - 18 = +1$. Sodium's successive energies: 496, 4562, 6910, 9543, 13354, 16613, 20117, 25496, 28932, 141362, 159076; $\log_{10}$: 2.70, 3.66, 3.84, 3.98, 4.13, 4.22, 4.30, 4.41, 4.46, 5.15, 5.20; $4562 / 496 = 9.2$, $141362 / 28932 = 4.9$. Electron $k$ comes from 3s ($k = 1$), 2p (2–7), 2s (8–9), 1s (10–11). Element X (aluminium): 578, 1817, 2745, 11577; ratios 3.1, 1.5, 4.2. Magnesium: 738, 1451, 7733, 10543; $7733 / 1451 = 5.3$. Model pictures: outer-shell radius $0.4 \times$ atomic radius (Li 152 pm → 61, Na 186 → 74, Cl 99 → 40).

## Storyboard

### Step 1 · Na⁺, not Na²⁺ · problem

**Title:** Why is it always Na⁺ and never Na²⁺?

**Scene:** Left: a sodium `atom` (2, 8, 1, nucleus "Na") at (210, 200), label "sodium: 2, 8, 1". Right: a `table` (x 420, y 120, columns 160, 200): "electron removed" · "energy needed"; "1st" · "? kJ/mol"; "2nd" · "? kJ/mol". Bottom: "Why does sodium stop at one?" (y 400, tone `unknown`).

**Body:**

In table salt, sodium is always $\ce{Na+}$: each atom has lost one electron, never two. Yet magnesium becomes $\ce{Mg^2+}$ and aluminium $\ce{Al^3+}$. What decides how many electrons an atom gives up?

To find out, measure the <b>energy it takes to pull each electron off</b>. The numbers will show the shells and subshells you filled in the last lesson.

**Callout (concept):** Turning an atom into an ion is called <b>ionisation</b> (ionization), so this energy is the <b>ionisation energy</b>.

**Changes:** `+ sodium atom` · `+ table of unknown energies`

**Metrics:** el = sodium · from = ? · ie = ?

### Step 2 · Pulling one off · insight

**Title:** First ionisation energy

**Scene:** The table goes. The sodium atom (at (200, 200)) loses its outer electron and becomes $\ce{Na+}$ (2, 8, square brackets with "+"), labelled "$\ce{Na+}$: 2, 8". The electron (a blue dot, x 480, y 200) with "$\ce{e-}$" above it (y 172), and an arrow (`segment`) from x 300 to x 465 showing it pulled away. Below: "$\ce{Na(g) -> Na+(g) + e-}$" (y 330, size 22) and "energy needed: 496 kJ/mol" (y 385, tone `result`).

**Body:**

The <b>first ionisation energy</b> is the energy needed to remove one electron from each atom in a mole of gaseous atoms: $\ce{Na(g) -> Na+(g) + e-}$. For sodium it is 496 kJ/mol. The atoms are a gas so that each one is on its own, with no neighbours tugging.

You have met one already. In "Bohr's atom", freeing hydrogen's electron from $n = 1$ took 1312 kJ/mol: that is hydrogen's first ionisation energy.

**Callout (warn):** Removing an electron <b>always takes energy</b>, even from sodium. Atoms don't "want" to lose electrons: the negative electron is attracted to the positive nucleus and has to be pulled away.

**Changes:** `− the table` · `~ sodium loses its outer electron` · `+ the equation and 496 kJ/mol`

**Metrics:** el = sodium · from = 3s · ie = 496 kJ/mol

### Step 3 · Twenty elements · explore

**Title:** First ionisation energies from hydrogen to calcium

**Scene:** The atom and equation go. A bar `chart` (x 80, y 80, w 680, h 280) with categories H … Ca, max 2500, ticks 500, title "first ionisation energy (kJ/mol)"; bars appear up to the element on the slider, whose bar is labelled with its value; group 1 bars (H, Li, Na, K) in the `error` tone, noble gases (He, Ne, Ar) in `blue`, the rest `given`. Top right: the element and its energy, e.g. "neon: 2081 kJ/mol" (x 600, y 45). A slider adds elements.

**Body:**

Drag the slider to add elements one at a time, from hydrogen to calcium. The energy climbs across each row, peaks at a noble gas (helium, neon, argon), then <b>crashes</b> at the next group 1 metal (lithium, sodium, potassium).

Each crash comes where a new shell starts. An electron alone in a new shell is further from the nucleus, and it is held much more loosely.

**Callout (tip):** Helium has the highest first ionisation energy of all, 2372 kJ/mol. Its two electrons sit in 1s, close to a nucleus with a charge of +2.

**Changes:** `− sodium and the equation` · `+ bar chart of first ionisation energies` · `+ slider: element`

**Metrics:** el = neon · from = 2p · ie = 2081 kJ/mol (live for each element, e.g. 11 → sodium · 3s · 496 kJ/mol; 19 → potassium · 4s · 419 kJ/mol)

**Interaction:** `slider`: element (atomic number), 1 to 20, step 1, starts at 10. Bars appear, the newest bar shows its value, and the label and metrics update.

### Step 4 · Three tugs · derive

**Title:** What sets the energy: charge, distance, shielding

**Scene:** The chart goes. Three atoms drawn as a core and an outer shell (`atom`, one shell, nucleus showing the core charge, shell radius $0.4 \times$ the atomic radius): lithium (core "+1", 1 electron, radius 61) at (150, 180), sodium ("+1", 1 electron, radius 74) at (400, 180), chlorine ("+7", 7 electrons, radius 40) at (650, 180). Labels: "lithium: 520 kJ/mol", "sodium: 496 kJ/mol", "chlorine: 1251 kJ/mol". Below: "core charge = protons − inner electrons" (y 320), "Na: 11 − 10 = +1 Cl: 17 − 10 = +7" (y 360), "closer, or bigger core charge → harder to remove" (y 400, tone `result`).

**Body:**

Three things decide how tightly the outer electron is held. <b>Nuclear charge</b>: more protons pull harder. <b>Distance</b>: an electron further out is pulled less. <b>Shielding</b>: the inner electrons sit between the nucleus and the outer electron and cancel part of its pull.

Charge and shielding together give the <b>core charge</b>: protons minus inner electrons. Sodium's outer electron feels $11 - 10 = +1$. Chlorine's feel $17 - 10 = +7$ in the same shell, so they are much harder to remove. Lithium's electron also feels +1, but it is one shell closer, so it costs more than sodium's.

**Callout (insight):** So across a period the energy rises (bigger core charge, same shell), and down a group it falls (same core charge, one shell further out).

**Changes:** `− the chart` · `+ lithium, sodium and chlorine as core + outer shell` · `+ core charges`

**Metrics:** el = Li, Na, Cl · from = 2s, 3s, 3p · ie = 520, 496, 1251 kJ/mol

### Step 5 · Mg to Al · predict

**Title:** Does aluminium need more energy than magnesium?

**Scene:** The atoms go. Left: a bar `chart` of period 3 (x 90, y 80, w 400, h 260, categories Na … Ar, max 1600, ticks 400): Na 496 and Mg 738 shown, Al a dashed bar with "?", the rest not shown yet. Right: magnesium's outer `orbitalBoxes` (3s, 3p; size 34; x 560, y 140) under "Mg: $[\text{Ne}]\,3s^2$" (y 95), and aluminium's (x 560, y 260) under "Al: $[\text{Ne}]\,3s^2\,3p^1$" (y 215). After the answer all eight bars appear (Na 496, Mg 738, Al 578, Si 787, P 1012, S 1000, Cl 1251, Ar 1521) with Al and S highlighted, and "Al: lone 3p electron" (y 345, tone `result`) and "S: paired 3p electron" (y 385) appear on the right.

**Body:**

Across period 3 the core charge rises, so you might expect each element to need more energy than the one before. Magnesium needs 738 kJ/mol. Aluminium has one more proton. Look at their configurations and predict.

After the reveal:

<b>Less: 578 kJ/mol.</b> Aluminium's outer electron is alone in <b>3p</b>, which is a little higher in energy than 3s and partly shielded by the 3s pair, so it comes off more easily. A second dip comes at sulfur (1000, below phosphorus's 1012). Sulfur's fourth 3p electron has to share a box, and the two electrons in it repel each other.

**Callout (warn):** The rise across a period is a trend, not a rule for every step. The dips at aluminium and sulfur are the evidence that subshells and electron pairs are real.

**Changes:** `− the three atoms` · `+ period 3 chart, Al unknown` · `+ Mg and Al outer boxes` · `~ (after you answer) all of period 3`

**Metrics:** el = aluminium · from = 3p · ie = ? (after the answer: 578 kJ/mol)

**Interaction:** `predict`: "Aluminium's first ionisation energy is…" Choices: (a) "more than 738 kJ/mol: one more proton pulls harder" (b) "less than 738 kJ/mol" ✔ (c) "exactly 738 kJ/mol: same shell, same energy". Hint for (a): "The extra proton does pull harder. But look where the new electron sits: alone in 3p, not in 3s." Hint for (c): "Same shell, but not the same subshell. A 3p electron has a little more energy than a 3s electron."

### Step 6 · One by one · explore

**Title:** Pull sodium's electrons off one at a time

**Scene:** The period 3 chart and boxes go. Left: a bar `chart` (x 90, y 80, w 400, h 260, categories 1 … 11, min 2, max 5.5, ticks 1, title "$\log_{10}$ of energy (kJ/mol)") of $\log_{10}$ of sodium's successive ionisation energies, bars shown up to the number removed; shell 3 electron in `error`, shell 2 in `given`, shell 1 in `blue`. Under it: "3 = 1000, 4 = 10 000, 5 = 100 000 kJ/mol" (y 405, tone `muted`). Right: the sodium ion left behind (`atom` at (640, 190), shells shrinking as electrons go, square brackets and the charge "+", "2+", …), label e.g. "$\ce{Na+}$: 2, 8" (at 11 removed: "no electrons"). A slider sets how many electrons are removed.

**Body:**

The <b>second ionisation energy</b> takes an electron from each 1+ ion, $\ce{Na+(g) -> Na^2+(g) + e-}$, and so on. Each electron costs more than the last, because the ion left behind is more positive. Drag the slider and look for the <b>jumps</b>.

The values run from 496 to 159 076 kJ/mol, too spread out for an ordinary scale, so the bars show $\log_{10}$ of each: one step up means 10 times the energy. The 2nd costs 9 times the 1st, and the 10th almost 5 times the 9th. Each jump is a <b>new shell</b>, closer to the nucleus: 1 electron in shell 3, 8 in shell 2, 2 in shell 1.

**Callout (insight):** That is why sodium is always $\ce{Na+}$: its first electron is cheap, and the next one comes from a full inner shell.

**Changes:** `− period 3 chart and boxes` · `+ chart of sodium's successive energies` · `+ the ion left behind` · `+ slider: electrons removed`

**Metrics:** el = Na → Na⁺ · from = 3s · ie = 496 kJ/mol (live: 2 → Na⁺ → Na²⁺ · 2p · 4562 kJ/mol; 9 → 2s · 28 932; 10 → 1s · 141 362; 11 → 1s · 159 076)

**Interaction:** `slider`: electrons removed, 1 to 11, step 1, starts at 1. Bars appear, the ion shrinks and its charge grows, and the metrics update.

### Step 7 · Your turn · technique

**Title:** How many outer electrons does element X have?

**Scene:** The sodium chart and ion go. Left: a bar `chart` (x 100, y 80, w 340, h 260, categories 1st, 2nd, 3rd, 4th, max 12000, ticks 2000, values on the bars, title "energy (kJ/mol)") of element X: 578, 1817, 2745, 11577. Right: a `panel` "Element X" (x 500, y 90, w 260): "1st: 578", "2nd: 1817", "3rd: 2745", "4th: 11 577". After the answer the 4th bar is highlighted, the panel adds "4th ÷ 3rd = 4.2: new shell" (highlighted), and "3 outer electrons: group 13, aluminium" appears (y 405, tone `result`).

**Body:**

An unknown element X needs 578, 1817, 2745 and 11 577 kJ/mol to remove its first four electrons. Find the big jump. How many electrons does X have in its outer shell?

After the reveal:

The jump is from the 3rd (2745) to the 4th (11 577), over 4 times as much. So the first <b>3</b> electrons are in the outer shell and the 4th comes from a full inner shell. X is in <b>group 13</b>: it is aluminium, which forms $\ce{Al^3+}$.

**Callout (tip):** Divide each energy by the one before: 3.1, 1.5, 4.2. The biggest ratio marks the start of a new shell.

**Changes:** `− sodium's chart and ion` · `+ element X's energies` · `~ (after you answer) the jump and the group`

**Metrics:** el = X · from = ? · ie = 578, 1817, 2745, 11 577 (after the answer: el = aluminium · from = 3p, 3s, 3s, 2p)

**Interaction:** `input`: "Outer electrons in X: …" Answer 3, tolerance 0. Hint for 4: "The 4th electron is the expensive one: it comes from the next shell in. Count the electrons before the jump." Hint for 1: "Each electron costs more than the last. Look for the biggest jump, not the first rise." Hint for 2: "The 3rd costs only 1.5 times the 2nd: same shell. Where is the big jump?" Any other answer: "Find where the energy leaps, then count the electrons removed before it."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Top: "$\ce{X(g) -> X+(g) + e-}$ always takes energy" (y 60, size 20). Below: a `panel` "What sets ionisation energy" (x 80–720, y 100): "bigger core charge → harder (rises across a period)", "further from the nucleus → easier (falls down a group)", "dips: a lone p electron (Al) or a paired electron (S)", "a big jump in successive energies = a new shell".

**Body:**

- <b>First ionisation energy:</b> the energy to remove one electron from each atom in a mole of gaseous atoms, $\ce{X(g) -> X+(g) + e-}$. It is always positive.
- It depends on <b>nuclear charge, distance and shielding</b>; core charge = protons − inner electrons.
- It <b>rises across a period</b> and <b>falls down a group</b>; the peaks are the noble gases.
- Dips at <b>aluminium</b> (lone 3p electron) and <b>sulfur</b> (paired 3p electron) show the subshells.
- Successive energies jump at each <b>new shell</b>, which tells you an element's group.

**Callout (next):** Next: the same three tugs decide how big an atom is, and why $\ce{Na+}$ is smaller than a sodium atom while $\ce{Cl-}$ is bigger than a chlorine atom.

**Changes:** `− element X` · `+ the equation` · `+ what sets ionisation energy`

**Metrics:** el = any atom · from = outer subshell · ie = always positive

## Recap

- First ionisation energy: $\ce{X(g) -> X+(g) + e-}$, energy per mole, always positive.
- Nuclear charge, distance and shielding decide it (core charge = protons − inner electrons).
- Rises across a period, falls down a group; noble gases are the peaks.
- Dips at Al (3p) and S (paired 3p) are evidence for subshells.
- Jumps in successive ionisation energies mark new shells and give the group.

## Practice

1. Write the equation for the first ionisation energy of magnesium. — **Answer:** $\ce{Mg(g) -> Mg+(g) + e-}$ — _Why:_ one electron from each gaseous atom.
2. Which has the higher first ionisation energy, nitrogen or oxygen? — **Answer:** nitrogen (1402 against 1314 kJ/mol) — _Why:_ oxygen's fourth 2p electron shares a box and is repelled by its partner.
3. Potassium's first ionisation energy (419 kJ/mol) is lower than sodium's (496 kJ/mol). Why? — **Answer:** its outer electron is one shell further out — _Why:_ both feel a core charge of +1 ($19 - 18$ and $11 - 10$), but potassium's 4s electron is further from the nucleus.
4. An element's first four ionisation energies are 738, 1451, 7733 and 10 543 kJ/mol. Which group is it in? — **Answer:** group 2 (it is magnesium) — _Why:_ the big jump is after the 2nd: $7733 / 1451 = 5.3$, so it has 2 outer electrons.
5. Boron's first ionisation energy (801 kJ/mol) is lower than beryllium's (899 kJ/mol). Explain. — **Answer:** boron's outer electron is alone in 2p — _Why:_ 2p is higher in energy than 2s and is partly shielded by the 2s pair, like aluminium after magnesium.

## Visuals needed

- `atom`: sodium losing its outer electron ($\ce{Na+}$ with brackets); lithium, sodium and chlorine drawn as a core charge plus one outer shell; sodium's ion shrinking as electrons are removed one by one (charge 1+ to 11+).
- `chart`: first ionisation energies H–Ca (bars appear with a slider, group 1 and noble gases coloured); period 3 with a dashed "?" bar; $\log_{10}$ of sodium's 11 successive energies (min 2, coloured by shell); element X's four energies.
- `orbitalBoxes`: magnesium's and aluminium's 3s and 3p.
- `table`, `panel`, `text` for the equation.

## Next up

`atomic-radius`: the same core charge and distance that set ionisation energy also set the size of atoms and ions.
