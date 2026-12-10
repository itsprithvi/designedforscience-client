---
id: p-block
module: 15-inorganic
title: 'The p-block: boron to the noble gases'
summary: One column of the table runs from diamond to the soft lead in solder. The p-block shows how filling p orbitals turns non-metals into metals, and why lead prefers 2+ to 4+.
level: advanced
minutes: 9
requires: [period-3-trends]
curricula: [CBSE 11, CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# The p-block: boron to the noble gases

## Why this matters

Carbon, silicon, germanium, tin and lead sit in one column of the periodic table. Yet diamond is a hard insulator, silicon is the heart of every phone chip, and tin and lead are soft metals used in solder. The p-block, groups 13 to 18, holds metals, metalloids and non-metals side by side. This lesson explains how its outer electrons decide which is which, why lead behaves as 2+ rather than 4+, and why carbon dioxide is a gas while silicon dioxide is sand.

## Goals

1. Place the p-block and write outer configurations $ns^2\,np^1$ to $ns^2\,np^6$ (ticks at step 2)
2. Explain why metallic character rises down a p-block group (ticks at step 3)
3. Explain the inert pair effect: why lead and thallium favour the lower oxidation state (ticks at step 5)
4. Explain why the first element of a group is different, using $\ce{CO2}$ and $\ce{SiO2}$ (ticks at step 6)
5. Find a p-block element's highest oxidation state from its group number (ticks at step 7)

## Misconceptions this lesson fixes

- **Every element in a group has the same charge in its compounds** → lead is in carbon's group but is mostly +2, and thallium is mostly +1 (steps 4 and 5).
- **A group is either all metals or all non-metals** → group 14 runs from non-metal carbon to metallic lead (steps 1 and 3).
- **$\ce{SiO2}$ should be a gas like $\ce{CO2}$, since the formulas match** → silicon makes four single bonds into a giant network; carbon makes two double bonds into small molecules (step 6).
- **Noble gases never form compounds** → xenon forms $\ce{XeF2}$, $\ce{XeF4}$ and even $\ce{XeO4}$ (step 7).

## Metrics (HUD)

| key   | label     | meaning                                 |
| ----- | --------- | --------------------------------------- |
| el    | Element   | the p-block element on the stage        |
| grp   | Group     | its group number, 13–18                 |
| outer | Outer e⁻  | electrons in the outer s and p orbitals |
| ox    | Ox. state | the oxidation state being discussed     |

Checks (python3; first ionisation energies from NIST, rounded, kJ/mol): C 1086, Si 787, Ge 762, Sn 709, Pb 716. Outer electrons = group − 10: 13 → 3, …, 17 → 7, 18 → 8. Oxidation numbers: $\ce{HClO4}$: $+1 + x + 4(-2) = 0$, $x = +7$; $\ce{HNO3}$: $+1 + x - 6 = 0$, $x = +5$; $\ce{H3PO4}$: $+3 + x - 8 = 0$, $x = +5$; $\ce{H2SO4}$: $+2 + x - 8 = 0$, $x = +6$; $\ce{XeO4}$: $x = +8$. $\ce{PbO2 + 4HCl -> PbCl2 + Cl2 + 2H2O}$: Pb 1/1, O 2/2, H 4/4, Cl 4/4. $\ce{CO2}$ sublimes at −78 °C; quartz melts at about 1700 °C (1713 °C).

## Storyboard

### Step 1 · Diamond to solder · problem

**Title:** One family, from diamond to solder

**Scene:** A column of five element boxes (`rect` 70 × 60 at x 60, y 50 + 72k, symbol `text` size 28 inside): C, Si, Ge, Sn, Pb. Beside each (x 150, anchor start, size 17): "diamond: hard, does not conduct", "silicon: chips, semiconductor", "germanium: semiconductor", "tin: soft metal, solder", "lead: soft, heavy metal". Right: a downward arrow (`segment`, x 560, y 70 to 380) with "non-metal" at the top and "metal" at the bottom; a big "?" (tone `unknown`) at (690, 225).

**Body:**

Carbon, silicon, germanium, tin and lead sit in <b>one column</b> of the periodic table, group 14. Each has four outer electrons.

Yet carbon as diamond is a hard insulator, silicon runs every phone chip, and tin and lead are soft metals that melt into solder. <b>How can one family change from non-metal to metal?</b>

**Callout (concept):** Group 14 is in the <b>p-block</b>, groups 13 to 18. It is the only part of the table that holds metals, metalloids and non-metals all at once.

**Changes:** `+ group 14 column` · `+ what each element is like` · `+ non-metal to metal arrow`

**Metrics:** el = ? · grp = 14 · outer = 4 · ox = ?

### Step 2 · Fill the p orbitals · explore

**Title:** Across the p-block: one more p electron each time

**Scene:** The column goes. Left: arrows-in-boxes for the outer shell (`orbitalBoxes`, at (60, 120), "3s" 1 box and "3p" 3 boxes, size 50), the element's symbol big (`text`, size 56, at (170, 245)), its name (y 300) and configuration "$[\ce{Ne}]\,3s^2\,3p^3$" (y 345). Right: a small main-group table (`periodicTable` main, 4 periods, cell 36, at (470, 60), coloured metal/non-metal, group labels) with the element highlighted; under it a `panel` (x 470, y 250, w 300): "group 15", "outer electrons: 5", "highest oxidation state: +5", "non-metal".

**Body:**

Drag the slider across period 3, from aluminium to argon. In the p-block the last electron goes into a <b>p orbital</b>. The three p boxes fill one electron at a time, then pair up, until $ns^2\,np^6$ completes the shell at the noble gas.

The number of outer electrons is the group number minus 10. Watch the type change too: aluminium is a metal, silicon a metalloid, and phosphorus to chlorine are non-metals.

**Callout (tip):** The metal / non-metal border runs as a staircase from boron down to polonium. Elements on the stairs, like silicon and germanium, are <b>metalloids</b>: they conduct a little, which is what makes chips possible.

**Changes:** `− the column` · `+ outer orbital boxes` · `+ main-group table` · `+ element panel` · `+ group slider`

**Metrics:** el = phosphorus · grp = 15 · outer = 5 · ox = +5 (live: follow the slider; Al 3, +3; Si 4, +4; S 6, +6; Cl 7, +7; Ar 8, none)

**Interaction:** `slider`: "Group", 13 to 18 (start 15). Updates the boxes ($3p^1$ to $3p^6$), the symbol, name and configuration, the highlighted cell, the panel and the metrics. Al metal +3; Si metalloid +4; P non-metal +5; S non-metal +6; Cl non-metal +7; Ar noble gas, no compounds.

### Step 3 · Down group 14 · derive

**Title:** Why the bottom of a group is metallic

**Scene:** The boxes and table go. Left: a bar `chart` (x 90, y 110, w 330, h 240) of first ionisation energies for C, Si, Ge, Sn, Pb (1086, 787, 762, 709, 716 kJ/mol; max 1200, ticks 200, values shown), with a title `text` "First ionisation energy (kJ/mol)" above. Right: a `panel` "Group 14" (x 470, y 90, w 300): "C: non-metal", "Si, Ge: metalloids", "Sn, Pb: metals", "lower IE → electrons lost", "more easily → more metallic".

**Body:**

Going down group 14, each atom has one more shell. As in the s-block, the outer electrons are further from the nucleus and better shielded, so the <b>ionisation energy falls</b>: 1086 kJ/mol for carbon, 709 for tin.

A metal is an element whose atoms give up electrons readily, to make positive ions and a sea of shared electrons. So the further down the group, the more <b>metallic</b> the element.

**Callout (insight):** Look at the last bar. Lead's ionisation energy (716) is a little higher than tin's (709), not lower. Lead's two 6s electrons are held unusually tightly. That clue explains the next step.

**Changes:** `− orbital boxes and table` · `+ ionisation-energy chart for group 14` · `+ "Group 14" panel`

**Metrics:** el = C to Pb · grp = 14 · outer = 4 · ox = ?

### Step 4 · Lead's charge · predict

**Title:** What charge does lead usually take?

**Scene:** The chart goes. Left: lead's outer boxes (`orbitalBoxes`, at (60, 150), "6s" 1 box and "6p" 3 boxes, size 50, electrons 2 and 2), "lead $[\ce{Xe}]\,4f^{14}\,5d^{10}\,6s^2\,6p^2$" under it (y 230, size 16). Right: a `panel` (x 390, y 90, w 385): "carbon: +4 in $\ce{CO2}$ and $\ce{CCl4}$", "lead, in most compounds: ?". After the reveal the second line reads "lead, in most compounds: +2", and two more lines appear: "$\ce{PbO}$, $\ce{PbCl2}$, $\ce{Pb(NO3)2}$", "+4 ($\ce{PbO2}$): rare, grabs electrons"; the 6p boxes empty (electrons 2 and 0) and the label becomes "$\ce{Pb^2+}$: the 6s pair stays".

**Body:**

Carbon uses all four outer electrons in its compounds: it is +4 in carbon dioxide. Lead also has four outer electrons, $6s^2\,6p^2$.

Lead is found in old paints, pipes and car batteries. What charge does lead have in most of its compounds?

After the reveal:

<b>+2.</b> Lead's common compounds are $\ce{PbO}$, $\ce{PbCl2}$ and $\ce{Pb(NO3)2}$. Lead gives up its two 6p electrons but usually keeps its two 6s electrons. Lead(IV) compounds such as $\ce{PbO2}$ do exist, but they pull electrons off other substances to fall back to +2.

**Callout (concept):** An oxidation state is the charge an atom would have if all its bonds were ionic. Lead in $\ce{PbCl2}$ is +2 because each chlorine counts as −1.

**Changes:** `− the chart` · `+ lead's outer boxes` · `+ carbon and lead panel` · `~ (after you answer) the 6p boxes empty and lead's common compounds appear`

**Metrics:** el = lead · grp = 14 · outer = 4 · ox = ? (after the answer: ox = +2)

**Interaction:** `predict`: "In most of its compounds, lead is…" Choices: (a) "+4, like carbon: same group, same charge" (b) "−4: it gains four electrons to fill its shell" (c) "+2" ✔. Hint for (a): "Carbon is +4, but going down a group can change things. Lead's 6s electrons are held unusually tightly, as the last bar of the chart showed." Hint for (b): "Lead is a metal: its atoms give electrons away, so its charge is positive."

### Step 5 · The inert pair · derive

**Title:** The inert pair effect

**Scene:** The lead boxes shrink to the top left (`orbitalBoxes` at (60, 90), size 40, electrons 2 and 0, 6s highlighted), labelled "$\ce{Pb^2+}$: 6s pair kept" to its right. Below: a `table` (x 60, y 190, columns 90, 170, 170; header): "group | top of group | bottom of group"; "13 | B, Al: +3 | Tl: +1"; "14 | C, Si: +4 | Pb: +2"; "15 | N, P: +5 | Bi: +3". Right: a `panel` "Why" (x 510, y 90, w 265): "6s pair sits deep", "poorly shielded by 4f, 5d", "so it is costly to remove", "bonds formed don't repay it".

**Body:**

The same pattern runs through groups 13 to 15. At the top, an element uses all its outer electrons. At the bottom, it often keeps its outer s pair and uses only its p electrons: thallium is +1, lead +2, bismuth +3. Chemists call that reluctant s pair the <b>inert pair</b>.

Why? In these heavy atoms the full 4f and 5d shells shield the nucleus poorly, so the 6s electrons are held tightly. Removing them costs more energy than the extra bonds would give back.

**Callout (warn):** Being in the same group does not guarantee the same charge. The group number gives the most electrons an element can use, but heavy p-block elements often use two fewer.

**Changes:** `~ lead's boxes shrink to the corner` · `− carbon and lead panel` · `+ inert-pair table` · `+ "Why" panel`

**Metrics:** el = Tl, Pb, Bi · grp = 13–15 · outer = 3–5 · ox = +1, +2, +3

### Step 6 · Gas or sand? · insight

**Title:** Why $\ce{CO2}$ is a gas but $\ce{SiO2}$ is sand

**Scene:** The table and panels go. Left: a carbon dioxide molecule (`molecule` preset carbon-dioxide, ball, at (170, 170)), labels under it (y 280, 306): "$\ce{CO2}$: separate small molecules" and "a gas; solid sublimes at −78 °C". Right: a flat silicon dioxide network (`molecule`, letters, at (440, 110), 40 units between atoms): six Si atoms in a 3 × 2 grid, each bonded to four O atoms, neighbouring Si sharing an O; labels under it (y 300, 326): "$\ce{SiO2}$: one giant network" and "sand and quartz; melts at about 1700 °C".

**Body:**

Carbon is small. Its p orbitals overlap side by side with oxygen's to make strong <b>double bonds</b>, $\ce{O=C=O}$, so each carbon is satisfied with two oxygens. The molecules are separate, and weak forces between them make $\ce{CO2}$ a gas.

Silicon is bigger, and side-by-side overlap is weak. Instead it makes four <b>single bonds</b> to four oxygens, each shared with another silicon. The bonds run on through the whole crystal: a <b>giant network</b>, hard and high-melting.

**Callout (concept):** The first element of each p-block group is the odd one out: small and able to form multiple bonds. Nitrogen is $\ce{N#N}$, a gas, while phosphorus forms $\ce{P4}$ solids; oxygen is $\ce{O=O}$, while sulfur forms rings of $\ce{S8}$.

**Changes:** `− table and panels` · `+ carbon dioxide molecule` · `+ silicon dioxide network`

**Metrics:** el = C and Si · grp = 14 · outer = 4 · ox = +4

### Step 7 · Highest oxidation state · technique

**Title:** The highest oxidation state from the group number

**Scene:** The molecules go. A `table` (x 60, y 70, columns 90, 130, 150, 150; header): "group | outer e⁻ | highest state | example"; rows 13 | 3 | +3 | $\ce{Al2O3}$; 14 | 4 | +4 | $\ce{SiO2}$; 15 | 5 | +5 | $\ce{H3PO4}$; 16 | 6 | +6 | $\ce{H2SO4}$; 17 | 7 | ? | $\ce{HClO4}$; 18 | 8 | +8 | $\ce{XeO4}$. Row 17 highlighted. Right: a `panel` "Check $\ce{HClO4}$" (x 610, y 90, w 160): "H: +1", "O: −2 each", "Cl: ?". After the reveal the table's ? and the panel's ? become +7, and a panel line "$+1 + x - 8 = 0$" appears.

**Body:**

An element can use, at most, all of its outer s and p electrons in bonds to oxygen or fluorine. So its <b>highest oxidation state equals its number of outer electrons</b>: the group number minus 10.

What is chlorine's oxidation state in perchloric acid, $\ce{HClO4}$?

After the reveal:

<b>+7.</b> Group 17 means 7 outer electrons, all used. Check with the rule that the oxidation states add up to zero: hydrogen +1, four oxygens $4 \times (-2) = -8$, so $+1 + x - 8 = 0$ and $x = +7$.

**Callout (insight):** Even group 18 is not completely unreactive. Xenon, whose outer electrons are far from the nucleus, forms $\ce{XeF2}$, $\ce{XeF4}$ and $\ce{XeO4}$, where it is +8.

**Changes:** `− the molecules` · `+ table of highest oxidation states` · `+ check panel` · `~ (after you answer) chlorine's +7 fills in`

**Metrics:** el = chlorine · grp = 17 · outer = 7 · ox = ? (after the answer: ox = +7)

**Interaction:** `input`: "Oxidation state of Cl in $\ce{HClO4}$: …" Answer 7, tolerance 0. Hint for −1: "−1 is chlorine's lowest state, as in NaCl. Here it is bonded to four oxygens, which pull electrons away from it." Hint for 1: "That is hydrogen's oxidation state. Find chlorine's: the total must be zero." Other: "Count chlorine's outer electrons (group 17 minus 10), or make +1, x and four −2s add to zero."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The table goes. Left: the group 14 column of step 1, smaller (boxes 56 × 48 at x 60, y 60 + 62k), with "non-metal" beside C and "metal" beside Pb (x 130). Right: `panel` "Rules" (x 330, y 70, w 445): "p-block: groups 13–18, outer $ns^2\,np^{1-6}$", "Down a group: lower IE, more metallic", "Inert pair: Tl +1, Pb +2, Bi +3", "First element: small, makes multiple bonds", "Highest state = group − 10".

**Body:**

<ul class="takeaways"><li>The <b>p-block</b> is groups 13 to 18: outer configurations $ns^2\,np^1$ to $ns^2\,np^6$.</li><li>It holds metals, metalloids and non-metals; down a group the ionisation energy falls and the elements become more <b>metallic</b>.</li><li>Heavy p-block elements often keep their outer s pair: the <b>inert pair effect</b> makes thallium +1, lead +2 and bismuth +3.</li><li>The first element of each group is small and forms multiple bonds: $\ce{CO2}$ is a gas, $\ce{SiO2}$ a giant network.</li><li>Highest oxidation state = number of outer electrons = group − 10.</li></ul>

**Callout (next):** Next: two p-block elements up close, nitrogen and sulfur, and the industrial acids made from them.

**Changes:** `− the table` · `+ group 14 column` · `+ rules card`

**Metrics:** el = C to Pb · grp = 13–18 · outer = 3–8 · ox = group − 10 at most

## Recap

- p-block = groups 13–18; outer $ns^2\,np^1$ to $ns^2\,np^6$.
- Metallic character rises down a group (ionisation energy falls) and falls across a period.
- Inert pair effect: heavy elements keep the $ns^2$ pair (Tl⁺, Pb²⁺, Bi³⁺).
- First element of a group: small, forms π (multiple) bonds: $\ce{CO2}$ molecules against $\ce{SiO2}$ network.
- Highest oxidation state = group number − 10.

## Practice

1. Write the outer configuration of phosphorus and its highest oxidation state. — **Answer:** $3s^2\,3p^3$; +5 — _Why:_ group 15 has 5 outer electrons, and all 5 can be used.
2. Which is more metallic, silicon or tin? — **Answer:** tin — _Why:_ tin is lower in group 14; its outer electrons are further out and easier to remove (709 against 787 kJ/mol).
3. Thallium is in group 13 with aluminium, but it usually forms $\ce{TlCl}$, not $\ce{TlCl3}$. Why? — **Answer:** the inert pair effect — _Why:_ thallium keeps its $6s^2$ pair and loses only its one 6p electron, so it is +1.
4. What is nitrogen's oxidation state in nitric acid, $\ce{HNO3}$? Is that its highest possible? — **Answer:** +5; yes — _Why:_ $+1 + x + 3(-2) = 0$ gives $x = +5$, and group 15 has 5 outer electrons.
5. Lead(IV) oxide reacts with hydrochloric acid: $\ce{PbO2 + 4HCl -> PbCl2 + Cl2 + 2H2O}$. Which element is reduced and which is oxidised? — **Answer:** lead is reduced (+4 → +2); chlorine is oxidised (−1 → 0) — _Why:_ lead(IV) falls back to the more stable +2, taking electrons from chloride ions; the equation balances with 1 Pb, 2 O, 4 H and 4 Cl on each side.

## Visuals needed

- `rect` + `text` element boxes for the group 14 column; a `segment` arrow.
- `orbitalBoxes`: 3s/3p for period 3 (slider), 6s/6p for lead (emptying on reveal, 6s highlighted).
- `periodicTable` main layout coloured by kind, with one cell highlighted.
- `chart`: group 14 first ionisation energies.
- `molecule`: carbon dioxide preset (ball); a hand-built flat $\ce{SiO2}$ network in letters mode (6 Si, 17 O).
- `table`s for the inert pair and the highest oxidation states; `panel`s for working.

## Next up

`nitrogen-and-sulfur`: two p-block non-metals whose oxides become nitric and sulfuric acid, and the oxidation numbers that track each step.
