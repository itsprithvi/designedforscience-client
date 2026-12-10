---
id: atomic-radius
module: 08-atomic-structure
title: Atomic and ionic radius
summary: A sodium atom is almost twice the size of a chlorine atom, yet in salt the chloride ion is the bigger one. The same tug of the nucleus explains both.
level: intermediate
minutes: 9
requires: [electron-configuration, periodic-trends]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Atomic and ionic radius

## Why this matters

As atoms, sodium is big and chlorine is small. As ions in a grain of salt, it is the other way round. How big an atom or ion is decides how closely it packs, how tightly it holds its electrons, and how strongly it bonds. Two ideas from the last lesson, core charge and shells, explain every size trend in the periodic table.

## Goals

1. Measure an atom's radius as half the distance between two bonded nuclei (ticks at step 2)
2. Describe how atomic radius changes across a period and down a group (ticks at step 3)
3. Explain the trends with core charge and shells (ticks at step 4)
4. Compare the size of an ion with its atom (ticks at step 5)
5. Order ions with the same number of electrons by size (ticks at step 6)

## Misconceptions this lesson fixes

- **More electrons always make a bigger atom** → across a period atoms gain electrons but shrink (step 3).
- **Losing one tiny electron hardly changes an atom's size** → sodium loses its whole outer shell and shrinks from 186 to 102 pm (step 5).
- **A charged ion is bigger because of its charge** → positive ions are smaller than their atoms, negative ions bigger (steps 5 and 6).

## Metrics (HUD)

| key    | label       | meaning                                                |
| ------ | ----------- | ------------------------------------------------------ |
| el     | Atom or ion | what is being measured                                 |
| r      | Radius      | in picometres (1 pm = $10^{-12}$ m)                    |
| core   | Core charge | protons − inner electrons, felt by the outer electrons |
| shells | Shells      | number of occupied shells                              |

Checked (python3). Radii in pm, metallic for metals and covalent for non-metals, same values as the other chemistry lessons: Li 152, Be 112, B 88, C 77, N 74, O 66, F 64; Na 186, Mg 160, Al 143, Si 117, P 110, S 104, Cl 99; K 227, Rb 248, Cs 265; Ca 197, Sr 215, Ba 222 (recap shading only). Ions (as in "Ionic bonding"): $\ce{Na+}$ 102, $\ce{Cl-}$ 181; $\ce{O^2-}$ 140, $\ce{F-}$ 133, $\ce{Mg^2+}$ 72, $\ce{Al^3+}$ 54. $\ce{Cl2}$ bond 198 pm → $198 / 2 = 99$ pm. Core charges: Na $11 - 10 = +1$, Cl $17 - 10 = +7$, K $19 - 18 = +1$; ions with 2, 8 (outer shell 2, 2 inner electrons): $\ce{O^2-}$ $8 - 2 = +6$, $\ce{F-}$ +7, $\ce{Na+}$ +9, $\ce{Mg^2+}$ +10, $\ce{Al^3+}$ +11; $\ce{Cl-}$ $17 - 10 = +7$ with 8 outer electrons. C–Cl: $77 + 99 = 176$ pm (measured in $\ce{CCl4}$ 177 pm). Br–Br 228 pm → 114 pm; C–Br $77 + 114 = 191$ pm. Drawing scales: step 1 0.4 units/pm (Na 74, Cl 40, $\ce{Na+}$ 41, $\ce{Cl-}$ 72); step 2 0.8 (Cl 79, nuclei 158 apart); step 3 0.3 (period 3: 56 … 30, row 647 wide; group 1: 46 … 80, 727 wide; period 2: 46 … 19); step 6 0.5 ($\ce{O^2-}$ 70, $\ce{F-}$ 67, $\ce{Na+}$ 51, $\ce{Mg^2+}$ 36, $\ce{Al^3+}$ 27); step 7 0.8 (C 62, Cl 79, nuclei 141 apart). Core-and-shell pictures at 0.4 × radius: K 91, Na 74, Cl 40.

## Storyboard

### Step 1 · The big swap · problem

**Title:** Why does sodium shrink and chlorine grow?

**Scene:** Circles drawn to one scale (0.4 units per pm). Left, under "atoms" (y 90): sodium (`circle` r 74 at (120, 210), "Na" inside) and chlorine (r 40 at (270, 210), "Cl"), with "186 pm" and "99 pm" under them (y 315). An arrow (`segment`, x 350–440, y 210). Right, under "ions in salt" (y 90): $\ce{Na+}$ (r 41 at (510, 210)) and $\ce{Cl-}$ (r 72 at (660, 210)), with "102 pm" and "181 pm" (y 315). Bottom: "Why does one electron make such a difference?" (y 395, tone `unknown`).

**Body:**

In "Ionic lattices" you saw that the chloride ions in salt are bigger than the sodium ions: 181 pm against 102 pm. But as atoms it is the other way round. A sodium atom (186 pm) is almost twice the size of a chlorine atom (99 pm).

Losing one electron shrinks sodium a lot, and gaining one swells chlorine. Why does <b>one electron</b> make such a difference? And why is sodium the bigger atom, when chlorine has more protons and more electrons?

**Callout (concept):** 1 pm (a picometre) is $10^{-12}$ m, a millionth of a millionth of a metre. All four circles are drawn to the same scale.

**Changes:** `+ sodium and chlorine atoms to scale` · `+ their ions to scale` · `+ the question`

**Metrics:** el = Na, Cl · r = 186, 99 pm · core = ? · shells = ?

### Step 2 · Half a bond · insight

**Title:** An atom has no edge: measure half a bond

**Scene:** The four circles go. A chlorine molecule drawn as two touching circles (r 79, centres (321, 190) and (479, 190), tone `given`), each with a nucleus dot and "Cl". A double arrow between the nuclei (y 300) labelled "198 pm", and a radius arrow from (479, 190) to (558, 190) labelled "99 pm" above it. Below: "radius = half the distance between two bonded nuclei" (y 355), "Cl: 198 ÷ 2 = 99 pm" (y 395, tone `result`).

**Body:**

An atom's electron cloud fades out gradually, like the smell around an open jar of pickle, so it has no sharp edge. Chemists measure size from the distance between nuclei instead. In a chlorine molecule, $\ce{Cl2}$, the nuclei are 198 pm apart, so a chlorine atom's <b>radius</b> is half that: 99 pm.

For a metal the same is done with neighbouring atoms in the solid metal. Sodium's radius measured this way is 186 pm.

**Callout (tip):** Noble gases are left out of these comparisons. They don't bond, so their size is measured a different way and can't be compared fairly.

**Changes:** `− atoms and ions` · `+ a chlorine molecule with its bond length` · `+ the radius`

**Metrics:** el = chlorine · r = 99 pm · core = ? · shells = ?

### Step 3 · Across and down · explore

**Title:** How size changes across a period and down a group

**Scene:** The molecule goes. A heading (y 60), e.g. "period 3: sodium → chlorine". A row of circles drawn to one scale (0.3 units per pm), centres at y 200, 16 units apart (20 for group 1), each with its symbol inside and its radius in pm under the row (y 310): period 2 Li 152, Be 112, B 88, C 77, N 74, O 66, F 64; period 3 Na 186, Mg 160, Al 143, Si 117, P 110, S 104, Cl 99; group 1 Li 152, Na 186, K 227, Rb 248, Cs 265. Bottom: "across: smaller" or "down: bigger" (y 380, tone `result`). A toggle picks the row or column.

**Body:**

Switch between two rows and one column of the periodic table. Every circle is drawn to the same scale. Across period 3, from sodium to chlorine, atoms get <b>smaller</b>, even though each has one more proton and one more electron than the last. Down group 1, from lithium to caesium (cesium), they get <b>bigger</b>.

**Callout (warn):** More electrons does not mean a bigger atom. Across a period the new electrons go into the same shell while the nucleus gets more positive, so the cloud is pulled in.

**Changes:** `− the chlorine molecule` · `+ a row of atoms to scale` · `+ toggle: period 2, period 3 or group 1`

**Metrics:** el = Na → Cl · r = 186 → 99 pm · core = +1 → +7 · shells = 3 (live: period 2 → Li → F · 152 → 64 pm · +1 → +7 · 2; group 1 → Li → Cs · 152 → 265 pm · +1 · 2 → 6)

**Interaction:** `toggle`: "period 2", "period 3", "group 1" (starts at period 3). The circles slide and resize; the heading, labels and metrics update.

### Step 4 · Pull and shells · derive

**Title:** Core charge pulls in; new shells push out

**Scene:** The row goes. Three atoms drawn as a core and an outer shell (`atom`, one shell, nucleus showing the core charge, shell radius 0.4 × the atomic radius): potassium ("+1", 1 electron, radius 91) at (150, 180), sodium ("+1", 1 electron, radius 74) at (400, 180), chlorine ("+7", 7 electrons, radius 40) at (650, 180). Labels: "potassium: 227 pm", "sodium: 186 pm", "chlorine: 99 pm". Below: "down: same core +1, one more shell → bigger" (y 340), "across: same shells, core +1 → +7 → smaller" (y 380, tone `result`).

**Body:**

The reasons are the ones that set ionisation energy. Across period 3 the outer electrons stay in shell 3, but the <b>core charge</b> they feel (protons minus inner electrons) rises from $11 - 10 = +1$ in sodium to $17 - 10 = +7$ in chlorine. The stronger pull draws the whole cloud in.

Down a group the core charge stays +1, but each atom has <b>one more shell</b>, further out. So potassium, with 4 shells, is bigger than sodium, with 3.

**Callout (insight):** Small atoms hold their outer electrons tightly, so they have high ionisation energies; big atoms hold them loosely. Size and ionisation energy are two views of the same pull.

**Changes:** `− the row of atoms` · `+ potassium, sodium and chlorine as core + outer shell`

**Metrics:** el = K, Na, Cl · r = 227, 186, 99 pm · core = +1, +1, +7 · shells = 4, 3, 3

### Step 5 · Na → Na⁺ · predict

**Title:** What happens to sodium's size when it loses an electron?

**Scene:** The three atoms go. Left: a sodium `atom` (2, 8, 1, nucleus "Na") at (220, 200), label "Na: 186 pm". An arrow (`segment`, x 330–460, y 200). Right: a large "?" (x 590, y 200, tone `unknown`). After the answer the "?" becomes $\ce{Na+}$ (`atom` 2, 8 with brackets and "+") at (590, 200), label "$\ce{Na+}$: 102 pm", and "shell 3 is gone; 11 protons hold 10 electrons" appears (y 395, tone `result`).

**Body:**

A sodium atom has a radius of 186 pm. It loses its single outer electron to become $\ce{Na+}$. What happens to its size?

After the reveal:

<b>It shrinks a lot</b>, from 186 pm to 102 pm. The lost electron was the only one in shell 3, so the outer shell is now shell 2, much closer in. Those 8 outer electrons feel a core charge of $11 - 2 = +9$, and 11 protons now pull on only 10 electrons.

**Callout (insight):** Every positive ion is smaller than its atom: $\ce{Mg^2+}$ is 72 pm against 160 pm for a magnesium atom.

**Changes:** `− the three atoms` · `+ sodium atom and a "?"` · `~ (after you answer) the sodium ion`

**Metrics:** el = $\ce{Na+}$ · r = ? · core = ? · shells = ? (after the answer: r = 102 pm · core = +9 · shells = 2)

**Interaction:** `predict`: "When sodium becomes $\ce{Na+}$, its radius…" Choices: (a) "hardly changes: an electron is tiny" (b) "grows: the ion is charged now" (c) "shrinks a lot" ✔. Hint for (a): "The electron is tiny, but it was the only one in shell 3. Removing it removes the whole outer shell." Hint for (b): "A positive ion has more protons than electrons, so the electrons left are pulled in harder, not pushed out."

### Step 6 · Ten electrons · explore

**Title:** Same electrons, more protons: smaller

**Scene:** The atoms go. Top: "$\ce{Cl}$ 99 pm → $\ce{Cl-}$ 181 pm: one more electron, same 17 protons" (y 50). Left: one ion drawn to scale (0.5 units per pm, `circle` at (190, 220)) with its symbol inside, and "10 electrons: 2, 8" under it (y 320). Right: a `table` (x 380, y 90, rows 40 high): "ion" · "protons" · "electrons" · "radius"; $\ce{O^2-}$ · 8 · 10 · 140 pm; $\ce{F-}$ · 9 · 10 · 133 pm; $\ce{Na+}$ · 11 · 10 · 102 pm; $\ce{Mg^2+}$ · 12 · 10 · 72 pm; $\ce{Al^3+}$ · 13 · 10 · 54 pm, the chosen row highlighted. Bottom: "more protons, same electrons → smaller" (y 395, tone `result`). A slider picks the number of protons.

**Body:**

Chlorine changes the other way. $\ce{Cl-}$ (181 pm) is much bigger than a chlorine atom (99 pm). It has the same 17 protons but one more electron in its outer shell, and the extra electron repels the others, so the cloud spreads out.

Now compare ions that all have <b>10 electrons</b> (2, 8), like a neon atom. Slide from the oxide ion to the aluminium ion. Each has one more proton pulling on the same 10 electrons, so each is <b>smaller</b> than the one before.

**Callout (tip):** Atoms or ions with the same number of electrons are <b>isoelectronic</b>. In an isoelectronic series, more protons always means a smaller radius.

**Changes:** `− sodium and its ion` · `+ one ion to scale` · `+ table of five ions with 10 electrons` · `+ slider: protons`

**Metrics:** el = $\ce{Na+}$ · r = 102 pm · core = +9 · shells = 2 (live: 8 → O²⁻ · 140 pm · +6; 9 → F⁻ · 133 · +7; 12 → Mg²⁺ · 72 · +10; 13 → Al³⁺ · 54 · +11)

**Interaction:** `slider`: protons, 8 to 13, snapping to 8, 9, 11, 12, 13 (starts at 11). The circle resizes, its symbol, the highlighted row and the metrics update.

### Step 7 · Your turn · technique

**Title:** Predict the length of a C–Cl bond

**Scene:** The ion and table go. A carbon circle (r 62, centre (300, 200), "C") touching a chlorine circle (r 79, centre (441, 200), "Cl"), drawn at 0.8 units per pm; "C: 77 pm" (x 300, y 300) and "Cl: 99 pm" (x 441, y 300). A double arrow between the nuclei (y 340) labelled "?". Right: "$\ce{CCl4}$ (tetrachloromethane)" (x 660, y 200). After the answer the "?" becomes "176 pm" and "measured in $\ce{CCl4}$: 177 pm" appears (y 395, tone `result`).

**Body:**

Covalent radii add up. A carbon atom's radius is 77 pm and a chlorine atom's is 99 pm. Predict the distance between the nuclei in a C–Cl bond, as in tetrachloromethane, $\ce{CCl4}$. Give it in pm.

After the reveal:

$77 + 99 =$ <b>176 pm</b>. The measured C–Cl distance in $\ce{CCl4}$ is 177 pm, so radii measured in one molecule work in others too.

**Callout (tip):** This is how chemists estimate bond lengths in molecules nobody has measured yet.

**Changes:** `− the ions` · `+ carbon and chlorine circles with their radii` · `~ (after you answer) the bond length`

**Metrics:** el = C–Cl · r = 77 + 99 · core = — · shells = 2, 3 (after the answer: r = 176 pm)

**Interaction:** `input`: "C–Cl distance in pm: …" Answer 176, tolerance 1. Hint for 88: "That is half of 176. Each radius is already a half-distance, so add the two radii." Hint for 198: "That is Cl–Cl: two chlorine radii. One atom here is carbon." Hint for 22: "That is the difference. The distance between nuclei is the sum of the two radii." Hint for 154: "That is C–C: two carbon radii. One atom here is chlorine." Any other answer: "Distance between the nuclei = radius of C + radius of Cl."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** A `periodicTable` (main layout, periods 1–6, cell 40) at (240, 70), shaded by radius (heat = radius ÷ 265) for the elements in this lesson. An arrow under it (`segment`, x 240–560, y 340) with "across a period: smaller" (y 365), and an arrow down its left side (x 215, y 75–305) with "down a group:" and "bigger" (x 120, y 180 and 205). Bottom: "positive ions smaller, negative ions bigger" (y 410).

**Body:**

- <b>Atomic radius</b> is half the distance between two bonded nuclei, measured in pm.
- <b>Across a period</b> atoms get smaller: same shell, bigger core charge.
- <b>Down a group</b> atoms get bigger: one more shell each time.
- <b>Positive ions</b> are smaller than their atoms (an outer shell lost); <b>negative ions</b> are bigger (extra electrons repel).
- In an <b>isoelectronic</b> series, more protons means smaller.

**Callout (next):** Next: electronegativity, how hard an atom pulls on the electrons it shares in a bond. Small atoms with a big core charge pull hardest.

**Changes:** `− carbon and chlorine` · `+ periodic table shaded by radius` · `+ the two trends`

**Metrics:** el = any atom · r = half a bond · core = up across · shells = up down

## Recap

- Atomic radius = half the distance between two bonded nuclei.
- Across a period: smaller (same shell, core charge rises).
- Down a group: bigger (one more shell).
- Positive ions are smaller than their atoms, negative ions bigger.
- Isoelectronic ions: more protons → smaller.

## Practice

1. Which is bigger, a magnesium atom or a sulfur atom? — **Answer:** magnesium (160 against 104 pm) — _Why:_ same period, but sulfur's core charge is +6 against magnesium's +2.
2. Put lithium, sodium and potassium in order of size, smallest first. — **Answer:** Li < Na < K (152, 186, 227 pm) — _Why:_ each has one more shell than the one before.
3. Why is $\ce{Mg^2+}$ (72 pm) so much smaller than a magnesium atom (160 pm)? — **Answer:** it has lost its whole outer shell — _Why:_ both 3s electrons are gone, and 12 protons now hold 10 electrons.
4. Which is bigger, $\ce{F-}$ or $\ce{Na+}$? — **Answer:** $\ce{F-}$ (133 against 102 pm) — _Why:_ both have 10 electrons, but fluoride has only 9 protons to sodium's 11.
5. The Br–Br bond is 228 pm long. What is bromine's covalent radius, and how long would you expect a C–Br bond to be? — **Answer:** 114 pm; 191 pm — _Why:_ $228 / 2 = 114$; $77 + 114 = 191$.

## Visuals needed

- `circle`: atoms and ions to one scale (step 1), a chlorine molecule (step 2), rows of atoms that slide and resize with a toggle (step 3), one ion resizing with a slider (step 6), C and Cl (step 7).
- `atom`: core-and-shell pictures of K, Na and Cl; sodium atom and $\ce{Na+}$.
- `segment` arrows for bond lengths and radii; `table` of isoelectronic ions; `periodicTable` (main layout) shaded by radius with `heat`.

## Next up

`electronegativity`: how strongly an atom pulls a shared pair of electrons, set by the same core charge and distance.
