---
id: periodic-trends
module: 02-periodic-table
title: 'Trends: size and reactivity across the table'
summary: The most reactive metals sit in the bottom-left corner of the periodic table and the most reactive non-metal in the top-right. One idea, the size of the atom, explains both.
level: beginner
minutes: 9
requires: [alkali-metals, halogens]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# Trends: size and reactivity across the table

## Why this matters

Caesium, at the bottom left of the periodic table, explodes in water. Fluorine, at the top right, attacks almost anything, even glass. The fiercest elements sit in opposite corners. You have seen that reactivity goes up down group 1 and down group 17; now you will see the single pattern behind both, and use it to compare any two elements from where they sit.

## Goals

1. Predict how atom size changes across a period (ticks at step 2)
2. Describe how atom size changes across period 3 and down group 1, with data (ticks at step 5)
3. Explain why atoms get smaller across a period (ticks at step 4)
4. Explain why metals get more reactive down and to the left, and non-metals up and to the right (ticks at step 6)
5. Use position in the table to compare the reactivity of two elements (ticks at step 7)

## Misconceptions this lesson fixes

- **More protons and electrons make a bigger atom** → across period 3 the atoms gain particles but shrink, from 186 pm (sodium) to 99 pm (chlorine) (steps 2 and 3).
- **Atoms with the same number of shells are the same size** → shells are not fixed in size; a bigger nuclear charge pulls them in (step 4).
- **The bigger the atom, the more reactive** → true for metals, which lose electrons; for non-metals, which gain electrons, the smaller atom is the more reactive (step 6).

## Metrics (HUD)

| key     | label       | meaning                                  |
| ------- | ----------- | ---------------------------------------- |
| el      | Element     | the element being looked at              |
| protons | Protons     | the atomic number: charge on the nucleus |
| shells  | Shells      | how many electron shells                 |
| radius  | Atom radius | in picometres (pm)                       |

Numbers and checks (python3): atomic radii (textbook values, as in NCERT Class 10 for group 1) in pm: period 3 Na 186, Mg 160, Al 143, Si 118, P 110, S 104, Cl 99; group 1 Li 152, Na 186, K 231, Rb 244, Cs 262. Each step across period 3 is smaller (differences 26, 17, 25, 8, 6, 5); each step down group 1 is larger (34, 45, 13, 18). $99 \div 186 = 0.53$, "about half"; $262 \div 152 = 1.72$. 1 pm = $10^{-12}$ m, a millionth of a millionth of a metre. Shells (kit `shellsOf`): Na 2, 8, 1 … Cl 2, 8, 7 (all three shells); Li 2, 1; K 2, 8, 8, 1. Protons = atomic number: Na 11 … Cl 17 (+6). Drawing scale: outer shell drawn at 100 units for 186 pm, so Cl at $100 \times 99 / 186 = 53$ units.

## Storyboard

### Step 1 · Opposite corners · problem

**Title:** Why are the fiercest elements in opposite corners?

**Scene:** The main-group `periodicTable` (x 240, y 80, cell 40, 6 periods, symbols, group and period numbers) with Cs tinted `blue` and F tinted `accent`, both outlined. Left of the table (x 125): `text` "caesium:" (y 290) and "explodes in water" (y 318). Right of the table (x 680): "fluorine:" (y 120) and "attacks even glass" (y 148). Below (y 390): "why opposite corners?" (tone `unknown`).

**Body:**

The most reactive metal you can buy, <b>caesium</b>, sits at the bottom left of the periodic table. The most reactive non-metal, <b>fluorine</b>, sits at the top right.

You saw that group 1 gets more reactive going down, and group 17 more reactive going up. <b>What single idea explains both corners?</b>

**Callout (concept):** A <b>trend</b> is a steady change as you move along a row (a period) or down a column (a group).

**Changes:** `+ periodic table` · `+ caesium and fluorine marked` · `+ the question`

**Metrics:** el = Cs, F · protons = ? · shells = ? · radius = ?

### Step 2 · Bigger or smaller? · predict

**Title:** What happens to atom size across a period?

**Scene:** The table goes. A row of seven element cards (as in lesson 01: `rect` with symbol, atomic number underneath), Na to Cl, at y 150, x 120 to 678 (step 93); above them (y 80) "period 3: 3 shells each". Under the row (y 240) "protons: 11 → 17" and (y 290) "atom size: ?" (tone `unknown`). After the reveal: "atom size: 186 pm → 99 pm" (tone `result`).

**Body:**

From sodium to chlorine, each atom has one more proton and one more electron than the one before. All of them have three shells. What happens to the size of the atoms?

After the reveal:

They get <b>smaller</b>. A chlorine atom is only about half as wide as a sodium atom: 99 pm against 186 pm. A <b>picometre</b> (pm) is a millionth of a millionth of a metre.

**Callout (insight):** Atoms have no hard edge, so their size is measured from how close their centres come when they are joined. That is the atomic radius.

**Changes:** `− periodic table` · `+ period 3 cards` · `~ (after you answer) atom size filled in`

**Metrics:** el = Na to Cl · protons = 11 → 17 · shells = 3 · radius = ? (after the answer: 186 → 99)

**Interaction:** `predict`: "From sodium to chlorine, what happens to atom size?" Choices: (a) "it grows: more particles take more room" (b) "it shrinks" ✔ (c) "it stays the same: they all have three shells". Hint for (a): "More particles doesn't mean bigger here. The new electrons go into the same third shell, and the extra protons pull harder." Hint for (c): "They do all have three shells, but shells are not fixed in size. Think about what 6 extra protons do to the pull."

### Step 3 · Shrinking atoms · explore

**Title:** Slide across period 3

**Scene:** The cards go. Left: a Bohr `atom` of the chosen element (centre (210, 220)) drawn to scale: outer shell radius $100 \times r / 186$ (Na 100 units, Cl 53), symbol in the nucleus, labelled "sodium: 11 protons" under it (y 360). Around it a dashed `circle` of radius 100, with "dashed: sodium’s size" above it (y 100). Right: a bar `chart` (x 440, y 90, w 330, h 230) of radius in pm for Na, Mg, Al, Si, P, S, Cl (max 200, values on the bars, y label "atom radius, pm"), the chosen bar highlighted.

**Body:**

Drag the slider from sodium (11) to chlorine (17). The atom is drawn to scale, with sodium's size as a dashed ring.

Each step to the right adds a proton and an electron, and the atom <b>shrinks</b>: 186, 160, 143, 118, 110, 104, 99 pm.

**Callout (tip):** Argon is left out: its atoms don't join up, so their size is measured a different way and can't be compared fairly.

**Changes:** `− the cards` · `+ atom drawn to scale` · `+ radius chart` · `+ slider for the atomic number`

**Metrics:** el = sodium · protons = 11 · shells = 3 · radius = 186 (live: the chosen element, its protons, 3 shells, its radius)

**Interaction:** `slider`: atomic number Z from 11 to 17, step 1 (start 11). The atom, its label, the highlighted bar and the metrics change.

### Step 4 · Why they shrink · derive

**Title:** More pull, same shells

**Scene:** The slider scene goes. Two atoms to scale (y 200): sodium (x 200, outer 100 units, nucleus "+11") and chlorine (x 540, outer 53, nucleus "+17"), outer shell outlined (tone `accent`), labelled "sodium: 186 pm" and "chlorine: 99 pm". Bottom: `text` "same three shells, more protons: pulled in tighter" (y 385).

**Body:**

The nucleus is positive and pulls on every electron. Sodium's nucleus has a charge of <b>+11</b>; chlorine's has <b>+17</b>.

Across the period, the new electrons go into the <b>same</b> outer shell, so they are no further away. But the nucleus pulls harder each step, so all the shells are drawn in closer. The atom gets smaller.

**Callout (insight):** Inner shells sit between the nucleus and the outer electrons and shield them. Across a period the inner shells stay the same (2, 8), so the extra pull of each new proton is felt in full.

**Changes:** `− slider atom and chart` · `+ sodium and chlorine atoms to scale` · `+ nuclear charge marked`

**Metrics:** el = Na, Cl · protons = 11, 17 · shells = 3 · radius = 186, 99

### Step 5 · Down a group · insight

**Title:** Down a group, atoms grow

**Scene:** The atoms go. Left: a bar `chart` (x 90, y 90, w 360, h 240) of radius in pm down group 1: Li 152, Na 186, K 231, Rb 244, Cs 262 (max 300, values on the bars, y label "atom radius, pm", tone `blue`). Right: `panel` "Two size trends" (x 490, y 90, w 285): "down a group: one more shell", "→ atoms get bigger", "across a period: more protons", "→ atoms get smaller".

**Body:**

Going <b>down</b> a group, each atom has one more shell than the one above. The outer electrons are further out, so the atom is <b>bigger</b>: lithium 152 pm, sodium 186 pm, up to caesium at 262 pm.

So atoms are smallest at the top right of the table and biggest at the bottom left.

**Callout (tip):** Two trends, two reasons: down a group the number of shells grows; across a period the number of shells stays the same while the pull of the nucleus grows.

**Changes:** `− the two atoms` · `+ group 1 radius chart` · `+ summary of both trends`

**Metrics:** el = Li to Cs · protons = 3 → 55 · shells = 2 → 6 · radius = 152 → 262

### Step 6 · Size and reactivity · derive

**Title:** Why the corners are fiercest

**Scene:** The chart and panel go. The main-group `periodicTable` (x 240, y 80, cell 40, 6 periods, symbols) with K, Rb, Cs tinted `blue` and O, F, Cl tinted `accent`, Cs and F outlined. Left, beside Cs (x 120): `text` "metals lose:" (y 230), "biggest atoms" (y 258), "most reactive" (tone `blue`, y 286). Right, beside F (x 685): "non-metals gain:" (y 120), "smallest atoms" (y 148), "most reactive" (tone `accent`, y 176).

**Body:**

Metals react by <b>losing</b> outer electrons. In a big atom the outer electron is far from the nucleus and held weakly, so it is lost easily. Metals are most reactive at the <b>bottom left</b>, where atoms are biggest.

Non-metals react by <b>gaining</b> electrons. A small atom pulls a new electron in strongly. Non-metals are most reactive at the <b>top right</b>, where atoms are smallest (leaving out the noble gases, which do not react).

**Callout (warn):** "Bigger means more reactive" is only half the story. It is true for metals, which lose electrons. For non-metals, which gain them, the smaller atom is the more reactive: fluorine beats iodine.

**Changes:** `− chart and panel` · `+ periodic table` · `+ the two corners explained`

**Metrics:** el = Cs, F · protons = 55, 9 · shells = 6, 2 · radius = biggest, smallest

### Step 7 · Compare two · technique

**Title:** Compare any two elements

**Scene:** The labels go; the table slides left (x 40, group and period numbers) with Na, Mg, K, Cl, Br, O and F outlined. Right: `panel` "Which is more reactive?" (x 440, y 80, w 335): "Na or Mg? → Na (further left)", "Na or K? → K (further down)", "Cl or Br? → Cl (further up)", "O or F? → F (further right)".

**Body:**

To compare two metals, pick the one further <b>left</b> or further <b>down</b>: its outer electrons are held more weakly. To compare two non-metals, pick the one further <b>right</b> or further <b>up</b>: it pulls new electrons in more strongly.

This works best for neighbours in the same row or column.

**Callout (tip):** You can now explain lessons 4 and 5 with one idea: potassium beats sodium because it is bigger; chlorine beats bromine because it is smaller.

**Changes:** `~ table moves left` · `+ four worked comparisons`

**Metrics:** el = pairs · protons = ? · shells = ? · radius = compare positions

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The panel goes. Left: the main-group `periodicTable` (x 60, y 90, cell 30, 7 periods, symbols) with Cs and F outlined; under it `text` "biggest: bottom left · smallest: top right" (y 330). Right: `panel` "Rules" (x 380, y 70, w 395): "Across a period: atoms get smaller", "Down a group: atoms get bigger", "Metals: more reactive down and left", "Non-metals: more reactive up and right", "Reason: pull of the nucleus".

**Body:**

<ul class="takeaways"><li>Across a period, atoms get <b>smaller</b>: more protons pull the same shells in tighter (Na 186 pm → Cl 99 pm).</li><li>Down a group, atoms get <b>bigger</b>: each element has one more shell (Li 152 pm → Cs 262 pm).</li><li>Metals lose electrons, so the biggest atoms are the most reactive: <b>down and to the left</b>.</li><li>Non-metals gain electrons, so the smallest atoms are the most reactive: <b>up and to the right</b>.</li><li>That is why caesium and fluorine, in opposite corners, are the fiercest elements.</li></ul>

**Callout (next):** Next module: chemical bonding, where atoms give, take and share electrons to join together.

**Changes:** `~ table shrinks` · `+ recap card`

**Metrics:** el = whole table · protons = 1 → 118 · shells = 1 → 7 · radius = smaller across, bigger down

## Recap

- Across a period, atomic radius decreases (more protons, same number of shells).
- Down a group, atomic radius increases (one more shell each step).
- Metals react by losing electrons: reactivity increases down a group and to the left.
- Non-metals react by gaining electrons: reactivity increases up a group and to the right (noble gases excepted).
- The fiercest metal (caesium) and non-metal (fluorine) sit in opposite corners.

## Practice

1. Which atom is bigger, magnesium or sulfur? — **Answer:** Magnesium — _Why:_ both are in period 3; magnesium is further left, with fewer protons pulling on the same three shells (160 pm against 104 pm).
2. Which atom is bigger, lithium or potassium? — **Answer:** Potassium — _Why:_ it is further down group 1, with four shells against lithium's two (231 pm against 152 pm).
3. A chlorine atom has more electrons than a sodium atom but is smaller. Explain why. — **Answer:** Its nucleus pulls harder on the same shells — _Why:_ chlorine has 17 protons against sodium's 11, and its extra electrons are in the same third shell, so the shells are pulled in closer.
4. Which is more reactive, potassium or calcium (both in period 4)? — **Answer:** Potassium — _Why:_ it is further left; metals lose electrons, and potassium's outer electron is held more weakly in its larger atom.
5. Put fluorine, chlorine and bromine in order of reactivity and explain using atom size. — **Answer:** Fluorine > chlorine > bromine — _Why:_ non-metals gain electrons; the smaller the atom, the closer a new electron comes to the nucleus and the more strongly it is pulled in, and size grows down the group.

## Visuals needed

- `periodicTable`: main-group layout with corners tinted (`blue` for metals, `accent` for halogens, as in lessons 4 and 5) and cells outlined.
- `atom`: drawn to scale by setting `r0` and `gap` from the radius (outer shell $100 \times r / 186$ units), with a dashed `circle` ghost of sodium's size; nucleus text "+11", "+17".
- Element cards built from math-2d (`rect` + `text`), as in lesson 01.
- `chart`: radius across period 3 (highlighted bar follows the slider) and down group 1. `panel`: trend summary, worked comparisons, recap.

## Next up

`why-atoms-bond`: the start of the bonding module, where the full outer shells of the noble gases explain why other atoms give, take and share electrons.
