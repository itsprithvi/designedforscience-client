---
id: groups-and-periods
module: 02-periodic-table
title: 'Groups and periods: reading the table'
summary: Every element has an address, a row and a column. Read it right and it tells you how the atom's electrons are arranged, without counting a single one.
level: beginner
minutes: 8
requires: [building-the-table, electron-shells]
curricula: [CBSE 10, ICSE 9, TN 9, IGCSE]
---

# Groups and periods: reading the table

## Why this matters

A cinema ticket that says "row F, seat 12" tells you exactly where to sit. Every element in the periodic table has an address like that: a row and a column. The surprise is that the address also describes the atom inside: how many electron shells it has and how many electrons sit in the outer one. That is why chemists can predict how an element behaves by looking at where it is.

## Goals

1. Name the rows (periods) and columns (groups) of the periodic table (ticks at step 2)
2. Link the period to the number of electron shells and the group to the outer electrons (ticks at step 3)
3. Explain why each period starts a new shell (ticks at step 5)
4. Explain why elements in the same group behave alike (ticks at step 6)
5. Work out an atom's electron arrangement from its address (ticks at step 7)

## Misconceptions this lesson fixes

- **Elements next to each other in a row are alike** → sodium and magnesium sit side by side but have 1 and 2 outer electrons; it is the column that makes a family (step 6).
- **The period number is the number of outer electrons** → chlorine is in period 3 with 7 outer electrons; the period counts shells (step 4).
- **The group number counts every electron** → group 15 means 5 outer electrons; phosphorus has 15 electrons in total because it is in period 3 (step 7).
- **Helium belongs with beryllium because it has 2 outer electrons** → helium's only shell is full, like neon's and argon's, so it sits in group 18 (step 5).

## Metrics (HUD)

| key    | label           | meaning                               |
| ------ | --------------- | ------------------------------------- |
| el     | Element         | the element being looked at           |
| period | Period          | its row, 1–7                          |
| group  | Group           | its column, 1–18                      |
| shells | Shells          | how many electron shells its atom has |
| outer  | Outer electrons | electrons in the outermost shell      |

Numbers and checks (python3, with the kit's `shellsOf` and `element`): the 2, 8, 8 model for Z = 1–20. Period = number of shells for every Z from 1 to 20. Outer electrons = group for groups 1 and 2, and group − 10 for groups 13–17 and group 18 (8), except helium (group 18, 2 electrons). Magnesium Z 12: 2, 8, 2 → period 3, group 2. Chlorine Z 17: 2, 8, 7 → period 3, group 17 (17 − 10 = 7). Phosphorus period 3, group 15: 2, 8, 5 = 15 electrons. Lithium 2, 1; sodium 2, 8, 1; potassium 2, 8, 8, 1. Neon 2, 8; sodium 2, 8, 1. 7 periods and 18 groups in the full table. Practice: oxygen 2, 6 (period 2, group 16); calcium 2, 8, 8, 2 (period 4, group 2); period 2, group 13 is boron (2 + 3 = 5 electrons); argon 2, 8, 8 (period 3, group 18).

## Storyboard

### Step 1 · An address · problem

**Title:** What does an element's address tell you?

**Scene:** The 18-column `periodicTable` without the f-block rows (x 58, y 60, cell 38, cellH 36, group and period numbers), Mg highlighted. Under it: `text` "magnesium: row 3, column 2" (y 350) and "shells = ? · outer electrons = ?" (tone `unknown`, y 390).

**Body:**

A cinema ticket that says "row F, seat 12" tells you exactly where to sit. Every element in the periodic table has an address too. Magnesium is in <b>row 3, column 2</b>.

Can that address tell you anything about a magnesium atom: how its electrons are arranged, or how it will behave?

**Callout (concept):** In the last lesson you saw how Mendeleev built the table. Now you will learn to read it.

**Changes:** `+ periodic table` · `+ magnesium highlighted`

**Metrics:** el = magnesium · period = ? · group = ? · shells = ? · outer = ?

### Step 2 · Rows and columns · explore

**Title:** Periods are rows, groups are columns

**Scene:** Same table. Every element of row 3 tinted (tone `blue`), every element of column 2 tinted (tone `accent`); Mg stays highlighted. The text under the table becomes "a period is a row: 7 of them" (tone `blue`, y 350) and "a group is a column: 18 of them" (tone `accent`, y 385).

**Body:**

The rows are called <b>periods</b>. There are 7, numbered from the top. The columns are called <b>groups</b>. There are 18, numbered from the left.

So magnesium is in <b>period 3, group 2</b>. The 10 short columns in the middle, groups 3 to 12, are the transition metals; a later lesson is about them.

**Callout (tip):** Some books number only the main groups, 1 to 8 (or I to VIII), skipping the middle. Then groups 13 to 18 are called 3 to 8: chlorine's group 17 is "group 7".

**Changes:** `+ period 3 tinted` · `+ group 2 tinted` · `~ caption names periods and groups`

**Metrics:** el = magnesium · period = 3 · group = 2 · shells = ? · outer = ?

### Step 3 · Build and look · explore

**Title:** Add protons one by one

**Scene:** The big table goes. Left: an `atom` (centre (190, 220), r0 32, gap 22) with the element's symbol in the nucleus and the shells from `shellsOf(Z)`, outer shell outlined (tone `accent`), labelled with the element's name. Right: the 8-column main-group `periodicTable` (x 395, y 80, cell 46, 4 periods, atomic numbers shown, group and period numbers) with the current element highlighted. Under the table: `text` with the arrangement, e.g. "sodium: 2, 8, 1" (y 310), and, on two lines, "period 3 = 3 shells" and "group 1 = 1 outer electron" (size 16, muted, y 345 and 373).

**Body:**

Drag the slider to add protons, from hydrogen (1) to calcium (20). Each new proton brings one more electron. Watch where the electron goes, and where the element sits.

Two patterns appear. The <b>period</b> is the number of shells. In groups 1 and 2 the <b>group</b> is the number of outer electrons; in groups 13 to 18 it is that number plus 10.

**Callout (concept):** Hydrogen has 1 outer electron, so it is drawn at the top of group 1. But it is a gas and does not behave like the metals below it; many tables set it slightly apart.

**Changes:** `− full table` · `+ atom you build` · `+ main-group table` · `+ atomic-number slider`

**Metrics:** el = sodium · period = 3 · group = 1 · shells = 3 · outer = 1 (live: all follow the slider)

**Interaction:** `slider`: atomic number, 1 to 20 (start 11). The atom gains electrons shell by shell; the table highlight moves; the arrangement text and every metric update.

### Step 4 · Find chlorine · predict

**Title:** Where does chlorine sit?

**Scene:** Left: chlorine atom, 2, 8, 7 (same place and size). Right: the main-group table with its cells blank (only the group and period numbers show, so it can't be read off) and a `text` "Cl = ?" (tone `unknown`, x 580, y 310). After the reveal: the cells fill in, Cl is highlighted, and the text "period 3, group 17" (tone `result`).

**Body:**

A chlorine atom has 17 electrons, arranged <b>2, 8, 7</b>. Without looking it up, which period and group is it in?

After the reveal:

<b>Period 3, group 17.</b> Three shells, so period 3. Seven outer electrons, so group 7 + 10 = 17, one place before the full shells of group 18.

**Callout (insight):** The address and the arrangement carry the same information. Give a chemist either one and they can write the other.

**Changes:** `~ atom shows chlorine` · `~ table cells blank` · `~ (after you answer) cells fill in, chlorine highlighted`

**Metrics:** el = chlorine · period = ? · group = ? · shells = 3 · outer = 7 (after the answer: period = 3, group = 17)

**Interaction:** `predict`: "Chlorine, 2, 8, 7, is in…" Choices: (a) "period 3, group 17" ✔ (b) "period 7, group 3" (c) "period 2, group 17" (d) "period 3, group 18". Hint for (b): "That swaps them. The number of shells gives the period, and chlorine has 3 shells." Hint for (c): "Count every shell, the first one too: 2, 8, 7 is three shells." Hint for (d): "Group 18 atoms have a full outer shell of 8. Chlorine has 7, one short."

### Step 5 · A new shell · derive

**Title:** Why each period starts a new shell

**Scene:** The table goes. Two atoms: neon, 2, 8 (centre (200, 150)), and sodium, 2, 8, 1 (centre (520, 150)), both r0 32, gap 22, outer shells outlined; labels "neon: 2, 8 (full)" and "sodium: 2, 8, 1 (new shell)". Below: `panel` "Reading an address" (x 140, y 290, w 520): "period = number of shells", "group 1 or 2: outer electrons = group", "group 13 to 18: outer electrons = group − 10".

**Body:**

Neon, element 10, has electrons 2, 8. Its second shell holds 8, and it is full. Sodium's 11th electron cannot fit, so it starts a <b>third shell</b>. That is why sodium starts a new row.

Every period ends when a shell is full and starts with an electron in a new shell. So the <b>period number is the number of shells</b>, and as you move along a row the outer shell fills up, one electron per step.

**Callout (concept):** Helium (2) has only one shell, and 2 fills it. That is why helium sits in group 18 with the other full-shell atoms, not in group 2.

**Changes:** `− atom and table` · `+ neon and sodium atoms` · `+ address rules`

**Metrics:** el = sodium · period = 3 · group = 1 · shells = 3 · outer = 1

### Step 6 · Families · insight

**Title:** Why a group is a family

**Scene:** The neon atom and the panel go. Three atoms in a row, r0 28, gap 18: lithium 2, 1 (x 140), sodium 2, 8, 1 (x 400), potassium 2, 8, 8, 1 (x 660), all at y 200, outer shells outlined (tone `accent`), labelled "lithium: 2, 1", "sodium: 2, 8, 1", "potassium: 2, 8, 8, 1". Under them: `text` "group 1: one outer electron each" (y 385).

**Body:**

Lithium, sodium and potassium have different numbers of shells, but each has <b>one electron in its outer shell</b>. When atoms react, it is the outer electrons that do the work.

So atoms in the same group react in similar ways. That is why they form a family, and why Mendeleev's columns worked before anyone knew about electrons.

**Callout (warn):** Neighbours in a row are not alike. Sodium and magnesium sit side by side but have 1 and 2 outer electrons, and behave differently. Look down a column, not along a row, to find a family.

**Changes:** `− neon and the panel` · `+ lithium and potassium` · `~ sodium moves into a row of three`

**Metrics:** el = group 1 · period = 2, 3, 4 · group = 1 · shells = 2, 3, 4 · outer = 1

### Step 7 · Address to atom · technique

**Title:** From address to electrons

**Scene:** The atoms go. Left: the main-group table (x 40, y 80, cell 46) with P highlighted. Right: `panel` "Phosphorus: period 3, group 15" (x 440, y 80, w 330): "period 3 → 3 shells: 2, 8, ?", "group 15 → 15 − 10 = 5 outer", "total electrons = ?". After the reveal the last line becomes "$2 + 8 + 5 = 15$ electrons" (highlighted) and a phosphorus atom, 2, 8, 5 (r0 24, gap 18), appears below the panel (centre (605, 330)).

**Body:**

Now go the other way. Phosphorus is in <b>period 3, group 15</b>. How many electrons does a phosphorus atom have?

After the reveal:

<b>15.</b> Period 3 means three shells; the first two are full, with 2 and 8. Group 15 means 15 − 10 = 5 outer electrons. So the arrangement is 2, 8, 5, and $2 + 8 + 5 = 15$, which is phosphorus's atomic number.

**Callout (tip):** Check your answer: the total number of electrons in a neutral atom always equals its atomic number.

**Changes:** `− the three atoms` · `+ table with phosphorus` · `+ working` · `+ (after you answer) phosphorus atom`

**Metrics:** el = phosphorus · period = 3 · group = 15 · shells = 3 · outer = ? (after the answer: 5)

**Interaction:** `input`: "Electrons in a phosphorus atom: …" Answer 15, tolerance 0. Hint for 5: "That is only the outer shell. Add the full inner shells, 2 and 8." Hint for 13: "Group 15 means 15 − 10 = 5 outer electrons, not 3." Hint for 25: "The outer shell holds 5, not 15: in groups 13 to 18, take away 10." Other: "Write the shells: 2, 8, then the outer electrons from the group. Add them up."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The table and working go. Left: magnesium atom, 2, 8, 2 (centre (200, 210), r0 32, gap 22, outer shell outlined), labelled "magnesium: period 3, group 2". Right: `panel` "Rules" (x 420, y 70, w 355): "Period = row = number of shells", "Group = column = family", "Groups 1–2: outer electrons = group", "Groups 13–18: group − 10", "Same group, same outer electrons".

**Body:**

<ul class="takeaways"><li>The rows of the periodic table are <b>periods</b> (7); the columns are <b>groups</b> (18).</li><li>The period number is the <b>number of electron shells</b>: each period starts a new shell.</li><li>In groups 1 and 2, the group number is the <b>number of outer electrons</b>; in groups 13 to 18, take away 10.</li><li>Helium is the exception: 2 electrons, a full shell, group 18.</li><li>Elements in a group have the same number of outer electrons, so they react alike: a family.</li><li>Magnesium, period 3, group 2, is 2, 8, 2.</li></ul>

**Callout (next):** Next: the table splits into metals and non-metals, and the outer electrons explain why.

**Changes:** `− table and working` · `+ magnesium atom` · `+ recap card`

**Metrics:** el = magnesium · period = 3 · group = 2 · shells = 3 · outer = 2

## Recap

- Periods are rows (7), groups are columns (18).
- Period number = number of electron shells.
- Groups 1–2: outer electrons = group number; groups 13–18: group number − 10 (helium: 2).
- Each period starts a new shell, after a full one.
- Same group → same outer electrons → similar reactions.

## Practice

1. Oxygen's electrons are arranged 2, 6. Which period and group is it in? — **Answer:** Period 2, group 16 — _Why:_ 2 shells gives period 2; 6 outer electrons gives group 6 + 10 = 16.
2. Calcium is in period 4, group 2. Write its electron arrangement. — **Answer:** 2, 8, 8, 2 — _Why:_ 4 shells; the inner three hold 2, 8, 8; group 2 means 2 outer electrons.
3. Which element is in period 2, group 13, and how many electrons does it have? — **Answer:** Boron, 5 electrons — _Why:_ 2 shells, 13 − 10 = 3 outer electrons: 2, 3, total 5.
4. Sodium and magnesium are neighbours in period 3. Are they in the same family? — **Answer:** No — _Why:_ they are in different groups, with 1 and 2 outer electrons; families are columns, not rows.
5. Argon is in period 3, group 18. Write its electron arrangement and say why it ends the period. — **Answer:** 2, 8, 8; its third shell is full (in this model) — _Why:_ 3 shells; group 18 means 8 outer electrons; the next element, potassium, has to start a fourth shell.

## Visuals needed

- `periodicTable`: full layout without f-block, with `tones` to tint a period and a group; main-group layout with numbers and a moving highlight.
- `atom`: shells from `shellsOf(Z)`, symbol in the nucleus, outer shell outlined; several side by side.
- `panel`: address rules, phosphorus working, recap.

## Next up

`metals-and-non-metals`: the table splits into metals on the left and non-metals on the right, and the number of outer electrons explains which side an element is on.
