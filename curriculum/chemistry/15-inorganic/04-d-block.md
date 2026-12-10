---
id: d-block
module: 15-inorganic
title: 'The d-block: why transition metals are special'
summary: Iron makes two different chlorides, vanadium shows four colours in one test tube, and zinc stays stubbornly colourless. The 3d and 4s electrons explain all three.
level: advanced
minutes: 10
requires: [transition-metals, electron-configuration]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# The d-block: why transition metals are special

## Why this matters

Sodium only ever makes one chloride, NaCl. Iron makes two: pale green iron(II) chloride and yellow-brown iron(III) chloride. Transition metals switch between oxidation states, make coloured compounds, act as catalysts in the Haber and Contact processes, and are pulled by magnets. This lesson traces all of that to how the 3d and 4s orbitals fill and empty.

## Goals

1. Write configurations for scandium to zinc, including chromium and copper (ticks at step 2)
2. Write configurations of transition-metal ions, removing 4s electrons first (ticks at step 3)
3. Explain variable oxidation states using successive ionisation energies (ticks at step 4)
4. Count unpaired d electrons and link them to magnetism (ticks at step 6)
5. Use the definition of a transition element to explain why zinc is left out (ticks at step 7)

## Misconceptions this lesson fixes

- **The last electron in is the first one out** → 4s fills before 3d, but iron loses its 4s electrons first: $\ce{Fe^2+}$ is $[\ce{Ar}]\,3d^6$ (steps 3 and 4).
- **A metal has one fixed charge** → iron's successive ionisation energies rise steadily, so $\ce{Fe^2+}$ and $\ce{Fe^3+}$ both form; calcium's jump after two keeps it at $\ce{Ca^2+}$ (step 4).
- **Every d-block element is a transition element** → zinc's only ion, $\ce{Zn^2+}$, has a full $3d^{10}$, so zinc is in the d-block but is not a transition element (step 7).
- **Configurations always fill in order** → chromium is $3d^5\,4s^1$ and copper $3d^{10}\,4s^1$, because half-full and full d subshells are extra stable (step 2).

## Metrics (HUD)

| key | label         | meaning                                |
| --- | ------------- | -------------------------------------- |
| el  | Element       | the atom or ion on the stage           |
| cfg | Configuration | its electron configuration after argon |
| unp | Unpaired e⁻   | number of unpaired electrons           |
| ox  | Ox. state     | oxidation state of the metal           |

Checks (python3; ionisation energies from NIST, rounded, kJ/mol). Configurations (after $[\ce{Ar}]$): Sc $3d^1 4s^2$, Ti $3d^2 4s^2$, V $3d^3 4s^2$, Cr $3d^5 4s^1$, Mn $3d^5 4s^2$, Fe $3d^6 4s^2$, Co $3d^7 4s^2$, Ni $3d^8 4s^2$, Cu $3d^{10} 4s^1$, Zn $3d^{10} 4s^2$; unpaired (Hund): 1, 2, 3, 6, 5, 4, 3, 2, 1, 0. Successive ionisation energies: Ca 590, 1145, 4912, 6491; Fe 763, 1562, 2957, 5290. Ions: $\ce{Fe^2+}$ $3d^6$ (4 unpaired), $\ce{Fe^3+}$ $3d^5$ (5), $\ce{V^2+}$ $3d^3$, $\ce{V^3+}$ $3d^2$, $\ce{VO^2+}$ (V +4) $3d^1$, $\ce{VO2+}$ (V +5) $3d^0$; $\ce{VO^2+}$: $x - 2 = +2$, $x = +4$; $\ce{VO2+}$: $x - 4 = +1$, $x = +5$. Spin-only moment $\sqrt{n(n+2)}$: n = 1 → 1.73, 3 → 3.87, 5 → $\sqrt{35}$ = 5.92 BM. $\ce{KMnO4}$: $+1 + x - 8 = 0$, $x = +7$; $\ce{K2Cr2O7}$: $2 + 2x - 14 = 0$, $x = +6$. $\ce{Co^2+}$: $3d^7$, 3 unpaired.

## Storyboard

### Step 1 · Two iron chlorides · problem

**Title:** Why can iron make two chlorides?

**Scene:** Three test tubes (`glass` tube, w 50, h 200, base y 360, fill 0.6) at x 100, 280 and 460: pale green ("$\ce{FeCl2}$", "iron(II) chloride"), yellow-brown ("$\ce{FeCl3}$", "iron(III) chloride") and colourless ("$\ce{NaCl}$", "sodium chloride"); formula labels under each (y 385) and names (y 410, muted). Right: `text` "$\ce{Fe^2+}$ or $\ce{Fe^3+}$?" (640, 160) and a big "?" (tone `unknown`, (640, 260)).

**Body:**

Sodium makes exactly one chloride, NaCl, and sodium is always $\ce{Na+}$. Iron makes <b>two</b>: pale green iron(II) chloride, $\ce{FeCl2}$, and yellow-brown iron(III) chloride, $\ce{FeCl3}$.

In one, iron is $\ce{Fe^2+}$; in the other, $\ce{Fe^3+}$. <b>Why can iron choose its charge when sodium cannot?</b>

**Callout (concept):** Iron sits in the <b>d-block</b>, the ten columns between groups 2 and 13. Its neighbours share the same habits: several oxidation states, coloured compounds, and a talent for catalysis.

**Changes:** `+ three test tubes` · `+ formulas and names`

**Metrics:** el = iron · cfg = ? · unp = ? · ox = +2 or +3

### Step 2 · Filling the 3d · explore

**Title:** Scandium to zinc: filling the 3d orbitals

**Scene:** The tubes go. Left: arrows-in-boxes (`orbitalBoxes` at (60, 130), "3d" 5 boxes and "4s" 1 box, size 46). Under them the symbol, big (`text`, size 52, at (200, 250)), the name with its atomic number (y 300) and the configuration (y 345, e.g. "$[\ce{Ar}]\,3d^6\,4s^2$"). Right: a strip of ten cells Sc…Zn (`rect` 36 × 36 from x 405, y 70, symbols size 15) with the chosen one highlighted; under it a `panel` (x 400, y 150, w 375): "unpaired electrons: 4", "after argon, 4s fills, then 3d", and a note line.

**Body:**

Drag the slider from scandium (Z = 21) to zinc (Z = 30). After argon, the 4s orbital fills first; then each new electron goes into the five <b>3d</b> orbitals, one per box before any pair up.

Watch chromium and copper. Chromium is $3d^5\,4s^1$, not $3d^4\,4s^2$, and copper is $3d^{10}\,4s^1$: a <b>half-full or full 3d</b> set is so stable that one 4s electron moves in.

**Callout (tip):** The arrows show spin. One arrow alone in a box is an <b>unpaired electron</b>. Chromium, with six, has the most of the row.

**Changes:** `− the test tubes` · `+ 3d and 4s boxes` · `+ strip of the 3d row` · `+ element panel` · `+ atomic number slider`

**Metrics:** el = iron · cfg = 3d⁶ 4s² · unp = 4 · ox = 0 (live: follow the slider)

**Interaction:** `slider`: "Atomic number", 21 to 30 (start 26). Updates the boxes, symbol, name, configuration, highlighted cell, panel and metrics. Notes: Cr "exception: half-full 3d is extra stable"; Cu "exception: full 3d is extra stable"; Zn "3d and 4s both full"; others "4s full, 3d filling".

### Step 3 · Which leave first? · predict

**Title:** Which electrons does iron lose first?

**Scene:** The strip and slider go. Left: iron's boxes (`orbitalBoxes` at (60, 150), 3d 5 boxes, 4s 1 box, size 46, electrons 6 and 2), labelled "Fe" (y 235). Right: a `panel` (x 420, y 110, w 350): "Fe: $[\ce{Ar}]\,3d^6\,4s^2$", "$\ce{Fe^2+}$: ?". After the reveal the 4s box empties (electrons 6 and 0), the label becomes "$\ce{Fe^2+}$", the second line reads "$\ce{Fe^2+}$: $[\ce{Ar}]\,3d^6$" (highlighted) and a third appears: "$\ce{Fe^3+}$: $[\ce{Ar}]\,3d^5$".

**Body:**

Iron's 4s orbital filled before its 3d orbitals. To make $\ce{Fe^2+}$, iron must lose two electrons.

Which two go?

After the reveal:

<b>The two 4s electrons.</b> Once the 3d orbitals hold electrons, the 4s electrons are the outermost and the easiest to remove. So $\ce{Fe^2+}$ is $[\ce{Ar}]\,3d^6$, and losing one more, from 3d, gives $\ce{Fe^3+}$, $[\ce{Ar}]\,3d^5$.

**Callout (concept):** The rule for every transition metal: <b>4s fills first, and 4s empties first</b>. Copper(II), $\ce{Cu^2+}$, is $[\ce{Ar}]\,3d^9$.

**Changes:** `− the strip and the slider` · `+ iron's boxes` · `+ ion panel` · `~ (after you answer) the 4s box empties`

**Metrics:** el = Fe · cfg = 3d⁶ 4s² · unp = 4 · ox = 0 (after the answer: el = Fe²⁺, cfg = 3d⁶, ox = +2)

**Interaction:** `predict`: "To make $\ce{Fe^2+}$, iron loses…" Choices: (a) "two 3d electrons: the last in is the first out" (b) "the two 4s electrons" ✔ (c) "one 4s and one 3d electron". Hint for (a): "3d filled last, but once it holds electrons it sits closer in than 4s. The outermost electrons go first." Hint for (c): "Both 4s electrons are further out than any 3d electron, so both go before any 3d one."

### Step 4 · Many charges · derive

**Title:** Why transition metals have several oxidation states

**Scene:** The boxes and panel go. Left: a bar `chart` (x 90, y 110, w 330, h 250) of successive ionisation energies, categories "1st", "2nd", "3rd", "4th", series calcium (590, 1145, 4912, 6491) and iron (763, 1562, 2957, 5290), max 7000, ticks 1000, legend "calcium", "iron"; title `text` above "Ionisation energies (kJ/mol)". Right: a `panel` "Compare" (x 460, y 90, w 315): "Ca: big jump at the 3rd", "→ only $\ce{Ca^2+}$", "Fe: steady climb", "→ $\ce{Fe^2+}$ and $\ce{Fe^3+}$", "3d and 4s: close in energy" (highlighted).

**Body:**

Calcium's third electron would come from a full inner shell, so its third ionisation energy leaps to 4912 kJ/mol. Calcium stops at $\ce{Ca^2+}$.

Iron's 3d and 4s electrons are <b>close in energy</b>. Each one costs a bit more than the last, with no huge jump. The energy given back when ions bond or meet water can pay for two electrons or for three, so iron forms both $\ce{Fe^2+}$ and $\ce{Fe^3+}$. Manganese goes all the way from +2 to +7.

**Callout (warn):** "Last in, first out" is wrong for transition metals. 4s fills before 3d, but it also empties before 3d. Write the atom first, then take electrons from 4s.

**Changes:** `− iron's boxes and panel` · `+ ionisation-energy chart` · `+ "Compare" panel`

**Metrics:** el = Ca and Fe · cfg = ? · unp = ? · ox = +2; +2 and +3

### Step 5 · Vanadium's colours · explore

**Title:** One metal, four oxidation states, four colours

**Scene:** The chart and panel go. Left: a test tube (`glass` tube, base (150, 380), w 60, h 240, fill 0.7) whose liquid takes the colour of the chosen ion. Middle: vanadium's 3d boxes for the ion (`orbitalBoxes` at (270, 160), 3d 5 boxes, size 44), with "2 d electrons" style text under them (y 230). Right: the ion's formula big (`text`, size 34, at (560, 250)), its name (y 295) and "V is +5" style text (y 330, tone `accent`).

**Body:**

A classic demonstration: zinc in acid slowly takes electrons from a yellow vanadium(V) solution. The tube turns <b>blue</b>, then <b>green</b>, then <b>violet</b>, as vanadium drops from +5 to +4, +3 and +2.

Choose an oxidation state. Each one has its own number of 3d electrons, and each has its own colour. Why the d electrons make colour is the subject of crystal field theory, a few lessons on.

**Callout (insight):** The oxidation number of V in $\ce{VO^2+}$: oxygen is −2, the ion is 2+, so $x - 2 = +2$ and $x = +4$. Vanadium(V) in $\ce{VO2+}$ has given away all five outer electrons: $3d^0$.

**Changes:** `− the chart and panel` · `+ a coloured test tube` · `+ vanadium's 3d boxes` · `+ ion name` · `+ oxidation-state toggle`

**Metrics:** el = vanadium · cfg = 3d⁰ · unp = 0 · ox = +5 (live: +4: 3d¹, 1; +3: 3d², 2; +2: 3d³, 3)

**Interaction:** `toggle` "Oxidation state": +5 (start) · +4 · +3 · +2. Liquid yellow, blue, green, violet; ions $\ce{VO2+}$ "dioxovanadium(V) ion", $\ce{VO^2+}$ "oxovanadium(IV) ion", $\ce{V^3+}$ "vanadium(III) ion", $\ce{V^2+}$ "vanadium(II) ion"; 3d electrons 0, 1, 2, 3.

### Step 6 · Unpaired electrons · technique

**Title:** Counting unpaired electrons

**Scene:** The tube and ion go. Left: five empty 3d boxes (`orbitalBoxes` at (60, 150), 3d, size 50), labelled "$\ce{Fe^3+}$" (y 235). After the reveal they fill with 5 up-arrows. Below: a bar magnet (two `rect`s, red "N" and blue "S", x 60–300, y 290–330) with "paramagnetic: pulled by a magnet" (y 360). Right: a `panel` "$\ce{Fe^3+}$" (x 400, y 90, w 375): "Fe: $[\ce{Ar}]\,3d^6\,4s^2$", "lose 2 from 4s, then 1 from 3d", "$\ce{Fe^3+}$: $[\ce{Ar}]\,3d^5$", "unpaired electrons: ?" (after the reveal: 5, highlighted).

**Body:**

Each unpaired electron behaves like a tiny magnet. A substance with unpaired electrons is <b>paramagnetic</b>: it is pulled into a magnetic field, and the more unpaired electrons, the stronger the pull.

How many unpaired electrons does $\ce{Fe^3+}$ have?

After the reveal:

<b>5.</b> $\ce{Fe^3+}$ is $3d^5$: five electrons, one in each of the five boxes, none paired. Iron(III) compounds are strongly paramagnetic. Zinc compounds, $3d^{10}$ with every electron paired, are not pulled at all.

**Callout (tip):** Syllabuses measure this pull as the spin-only magnetic moment, $\mu = \sqrt{n(n+2)}$ BM, where $n$ is the number of unpaired electrons. For $\ce{Fe^3+}$: $\sqrt{5 \times 7} = \sqrt{35} = 5.92$ BM.

**Changes:** `− tube and ion` · `+ Fe³⁺ 3d boxes` · `+ a bar magnet` · `+ working panel` · `~ (after you answer) the boxes fill`

**Metrics:** el = Fe³⁺ · cfg = 3d⁵ · unp = ? · ox = +3 (after the answer: unp = 5)

**Interaction:** `input`: "Unpaired electrons in $\ce{Fe^3+}$: …" Answer 5, tolerance 0. Hint for 4: "That is $\ce{Fe^2+}$, $3d^6$. $\ce{Fe^3+}$ has lost one more electron." Hint for 3: "3 is the charge, not the electron count. Write $\ce{Fe^3+}$ as $3d^5$ and fill the boxes." Hint for 1: "Fill the boxes one electron each before pairing (Hund's rule): 5 electrons in 5 boxes." Other: "Write $\ce{Fe^3+}$: take 2 electrons from 4s and 1 from 3d, then put the 3d electrons one per box."

### Step 7 · Zinc, the odd one out · insight

**Title:** Why zinc is not a transition element

**Scene:** The boxes and magnet go. Three test tubes (`glass` tube, w 50, h 180, base y 330, fill 0.6) at x 140, 360 and 580: blue ("$\ce{Cu^2+}$", "$3d^9$: partly filled"), colourless ("$\ce{Zn^2+}$", "$3d^{10}$: full"), colourless ("$\ce{Sc^3+}$", "$3d^0$: empty"); labels under each (y 355 and 380). Above the tubes (y 120): `text` "coloured" over the copper tube in tone `blue`, and "colourless" over the other two (muted).

**Body:**

A <b>transition element</b> is one that forms at least one stable ion with a <b>partly filled d subshell</b>. Copper qualifies: $\ce{Cu^2+}$ is $3d^9$, and its compounds are blue and paramagnetic.

Zinc is in the d-block, but its only ion, $\ce{Zn^2+}$, is $3d^{10}$: full. So zinc compounds are white or colourless, not magnetic, and zinc has only one oxidation state. Scandium's only ion, $\ce{Sc^3+}$, is $3d^0$, so some syllabuses leave scandium out too.

**Callout (insight):** Variable oxidation states make transition metals good <b>catalysts</b>: they can take electrons and give them back. Iron catalyses the Haber process, and vanadium(V) oxide the Contact process.

**Changes:** `− boxes and magnet` · `+ copper, zinc and scandium ions` · `+ d-electron labels`

**Metrics:** el = Cu²⁺, Zn²⁺, Sc³⁺ · cfg = 3d⁹, 3d¹⁰, 3d⁰ · unp = 1, 0, 0 · ox = +2, +2, +3

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The tubes go. Left: iron's boxes (`orbitalBoxes` at (40, 120), size 40) with "Fe $3d^6\,4s^2$" (y 195), and below them $\ce{Fe^3+}$'s boxes (y 260) with "$\ce{Fe^3+}$ $3d^5$" (y 335). Right: `panel` "Rules" (x 380, y 70, w 395): "4s fills first, and empties first", "Cr $3d^5 4s^1$, Cu $3d^{10} 4s^1$", "3d ≈ 4s energy: many ox. states", "unpaired e⁻ → paramagnetic", "transition: ion with partly filled d".

**Body:**

<ul class="takeaways"><li>After argon, 4s fills, then 3d: iron is $[\ce{Ar}]\,3d^6\,4s^2$. Chromium ($3d^5\,4s^1$) and copper ($3d^{10}\,4s^1$) are the exceptions.</li><li>Ions lose their <b>4s electrons first</b>: $\ce{Fe^2+}$ is $3d^6$, $\ce{Fe^3+}$ is $3d^5$.</li><li>3d and 4s electrons are close in energy, so transition metals have <b>several oxidation states</b>, often with different colours (vanadium +5, +4, +3, +2).</li><li>Unpaired d electrons make a substance <b>paramagnetic</b>; $\mu = \sqrt{n(n+2)}$ BM.</li><li>A <b>transition element</b> forms a stable ion with a partly filled d subshell, so zinc ($\ce{Zn^2+}$, $3d^{10}$) is not one.</li></ul>

**Callout (next):** Next: transition-metal ions surrounded by molecules that each lend a pair of electrons: coordination compounds.

**Changes:** `− the tubes` · `+ Fe and Fe³⁺ boxes` · `+ rules card`

**Metrics:** el = Fe and Fe³⁺ · cfg = 3d⁶ 4s², 3d⁵ · unp = 4, 5 · ox = 0, +3

## Recap

- Configurations: $[\ce{Ar}]\,3d^n\,4s^2$, except Cr $3d^5\,4s^1$ and Cu $3d^{10}\,4s^1$.
- Ions: remove 4s electrons before 3d.
- Close 3d/4s energies → variable oxidation states (Fe +2/+3; V +2 to +5; Mn +2 to +7).
- Unpaired electrons → paramagnetism; $\mu = \sqrt{n(n+2)}$ BM.
- Transition element: forms a stable ion with a partly filled d subshell (not Zn).

## Practice

1. Write the configuration of $\ce{Co^2+}$ and count its unpaired electrons. — **Answer:** $[\ce{Ar}]\,3d^7$; 3 unpaired — _Why:_ Co is $3d^7\,4s^2$; remove both 4s electrons; 7 electrons in 5 boxes leave 3 unpaired.
2. Which is a transition element, copper or zinc? — **Answer:** copper — _Why:_ $\ce{Cu^2+}$ is $3d^9$, partly filled; zinc's only ion, $\ce{Zn^2+}$, is $3d^{10}$.
3. What is the oxidation state of manganese in potassium permanganate, $\ce{KMnO4}$? — **Answer:** +7 — _Why:_ $+1 + x + 4(-2) = 0$, so $x = +7$: manganese has used all seven of its 3d and 4s electrons.
4. What is the oxidation state of chromium in $\ce{K2Cr2O7}$? — **Answer:** +6 — _Why:_ $2(+1) + 2x + 7(-2) = 0$, so $2x = 12$ and $x = +6$.
5. Copper(I) compounds are usually white and not magnetic; copper(II) compounds are blue and paramagnetic. Explain, and find the spin-only moment of $\ce{Cu^2+}$. — **Answer:** $\ce{Cu+}$ is $3d^{10}$ (no unpaired electrons); $\ce{Cu^2+}$ is $3d^9$ (one unpaired); $\mu = 1.73$ BM — _Why:_ $\sqrt{1 \times 3} = \sqrt{3} = 1.73$.

## Visuals needed

- `glass` tubes with coloured liquids (iron(II) green, iron(III) yellow-brown, vanadium's four colours, copper(II) blue).
- `orbitalBoxes`: 3d (5 boxes) + 4s, Hund filling, tweening electron counts.
- A strip of the ten 3d-row cells (`rect` + `text`) with one highlighted (the kit's table can't show one row alone).
- `chart`: successive ionisation energies of calcium and iron.
- A bar magnet from two `rect`s; `panel`s for working and rules.

## Next up

`coordination-compounds`: d-block ions that hold molecules and ions by dative bonds, and how to count their charge and shape.
