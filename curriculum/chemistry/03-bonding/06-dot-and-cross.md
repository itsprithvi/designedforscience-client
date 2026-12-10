---
id: dot-and-cross
module: 03-bonding
title: Dot-and-cross diagrams
summary: A chlorine molecule has 34 electrons, but only 2 hold it together. Learn the quick drawing chemists use to show only the electrons that matter.
level: beginner
minutes: 8
requires: [covalent-bonding, ionic-bonding]
curricula: [CBSE 10, ICSE 10, TN 9, IGCSE]
---

# Dot-and-cross diagrams

## Why this matters

Chlorine keeps swimming pools and tap water safe, and a chlorine molecule has 34 electrons. Drawing every one of them is slow and hides the 2 that do the bonding. Chemists use a quicker picture, the dot-and-cross diagram, which shows only the outer electrons. With it you can draw water, ammonia, carbon dioxide or salt in a minute and check that every atom has a full shell.

## Goals

1. Explain why a dot-and-cross diagram shows only the outer shells (ticks at step 2)
2. Draw a covalent molecule step by step, with bonding pairs and lone pairs (ticks at step 3)
3. Work out the lone pairs on an atom from its outer electrons (ticks at step 4)
4. Check a diagram: every atom counts 8 (hydrogen 2), and no electron is lost (ticks at step 6)
5. Draw ionic compounds as separate ions in brackets with their charges (ticks at step 7)

## Misconceptions this lesson fixes

- **Dots and crosses are different kinds of electron** → all electrons are identical; the marks only show which atom each came from (step 2).
- **Every leftover electron is a lone pair** → a lone pair is two electrons: nitrogen's 2 leftover electrons make 1 lone pair (step 4).
- **The electrons next to a hydrogen are lone pairs** → they are shared pairs in an overlap; lone pairs are the unshared ones (step 4).
- **Ionic compounds are drawn with overlapping shells or a line** → nothing is shared, so the ions are drawn apart in brackets (step 7).

## Metrics (HUD)

| key   | label            | meaning                                                 |
| ----- | ---------------- | ------------------------------------------------------- |
| drawn | Electrons drawn  | electrons shown in the picture                          |
| pairs | Bonding pairs    | shared pairs, one in each overlap (a double bond has 2) |
| lone  | Lone pairs       | pairs of outer electrons that are not shared            |
| count | Each atom counts | outer electrons around each atom, shared ones included  |

Checked values (python3): Cl₂ 2 × 17 = 34 electrons; outer 7 + 7 = 14; each Cl 6 + 2 = 8; lone pairs 3 + 3 = 6. H₂O: 6 + 1 + 1 = 8 drawn; O 6 own + 2 crosses = 8; 2 bonding, (6 − 2) ÷ 2 = 2 lone pairs. NH₃: 5 + 3 = 8 drawn; 5 − 3 = 2 left = 1 lone pair; N 6 + 2 = 8 (3 shared pairs + 1 lone pair). CH₄: 4 + 4 = 8, 4 bonding pairs, 0 lone. HCl: 7 + 1 = 8, 1 bonding pair, (7 − 1) ÷ 2 = 3 lone pairs. CO₂: 4 + 6 + 6 = 16 drawn; C 4 crosses + 4 dots = 8; each O 6 dots + 2 crosses = 8; 4 shared pairs (8 electrons) + 4 lone pairs (8 electrons) = 16. Ions: Na⁺ 2, 8 and Cl⁻ 2, 8, 8 (8 + 8 = 16 outer electrons drawn); Mg²⁺ 2, 8 and O²⁻ 2, 8 (16); Mg²⁺ and two Cl⁻ (8 + 8 + 8 = 24). Charges: +1 − 1 = 0; +2 − 2 = 0; +2 − 1 − 1 = 0. Practice: F₂ 7 + 7 = 14, 6 lone pairs; H₂S like water, S 2 bonds, 2 lone pairs; N₂ 3 shared pairs, 1 lone pair each; CaO Ca²⁺ 2, 8, 8 and O²⁻ 2, 8; PH₃ like NH₃.

## Storyboard

### Step 1 · 34 electrons · problem

**Title:** Do you need to draw all 34 electrons?

**Scene:** A chlorine molecule drawn with every shell: two chlorine `atom`s [2, 8, 7] (r0 30, gap 22, nucleus "Cl", tone `teal`) centred at (340, 190) and (460, 190); the outer shells overlap with the shared pair on the axis inside the overlap. Left atom's electrons are blue dots, right atom's teal crosses. `text` (400, 310) "chlorine, $\ce{Cl2}$: 17 + 17 = 34 electrons". `text` (400, 385) "Which electrons do you really need to draw?" (tone `unknown`).

**Body:**

Chlorine keeps the water in swimming pools and city taps safe to use. Each chlorine molecule, $\ce{Cl2}$, is two chlorine atoms with 17 electrons each: <b>34 electrons</b> to draw.

Drawing them all takes a long time, and the picture gets crowded. Only 2 of the 34 make the bond. Which electrons do you really need to show?

**Callout (concept):** The left atom's electrons are dots and the right atom's are crosses, as in the covalent bonding lesson.

**Changes:** `+ a chlorine molecule with every shell drawn` · `+ the question`

**Metrics:** drawn = 34 · pairs = ? · lone = ? · count = ?

### Step 2 · Outer shells only · explore

**Title:** Only the outer shell takes part

**Scene:** The same two chlorine atoms, now with `outerOnly` (the inner shells fade out). `text` (400, 310) "outer shells only: 7 + 7 = 14 electrons" (tone `result`), `text` (400, 385) "each Cl counts 6 + 2 = 8". A `toggle` switches back to every shell ("every shell: 17 + 17 = 34 electrons").

**Body:**

Switch between the two pictures. The inner shells are full, and they stay exactly the same when the atoms bond. Only the <b>outer shells</b> change.

So a dot-and-cross diagram draws only the outer shells: 7 + 7 = 14 electrons instead of 34. The shared pair sits where the two shells overlap, one dot and one cross.

**Callout (concept):** Dots and crosses are not different kinds of electron. All electrons are identical; the two marks only show which atom each one came from.

**Changes:** `~ inner shells hidden` · `+ switch: every shell or outer shells only`

**Metrics:** drawn = 14 · pairs = 1 · lone = 6 · count = 8 (live: every shell → drawn = 34)

**Interaction:** `toggle`: "Outer shells" (start) / "Every shell". The inner shells appear or hide; the caption and `drawn` change.

### Step 3 · Draw water · technique

**Title:** Drawing water in four moves

**Scene:** The chlorine molecule goes. Left: water as a dot-and-cross diagram centred on oxygen at (200, 200): oxygen's outer shell (radius 52, 6 blue dots), two hydrogen shells (radius 40, one teal cross each) at 210° and 330°, 68 from the oxygen; each overlap holds one dot and one cross; oxygen's 2 lone pairs at the top. `text` (200, 330) "water, $\ce{H2O}$". Right: `panel` (x 350, y 80, w 410): "1. Draw each outer shell only", "2. Overlap two shells for each bond", "3. One dot and one cross in each overlap", "4. Other electrons in pairs outside", "Check: O counts 6 + 2 = 8, each H 2" (highlighted).

**Body:**

Follow the card. Oxygen has 6 outer electrons (dots) and each hydrogen has 1 (a cross). Oxygen needs 2 more, so it makes <b>2 bonds</b>: one overlap with each hydrogen, one dot and one cross in each.

Oxygen's other 4 electrons go in <b>2 pairs</b> on the outside. Pairs that are not shared are called <b>lone pairs</b>. Last, count: oxygen has 8, each hydrogen 2.

**Callout (tip):** Put the atom that makes the most bonds in the middle. Hydrogen makes only 1 bond, so it is never in the middle.

**Changes:** `− the chlorine molecule` · `+ water as a dot-and-cross diagram` · `+ card: four moves and a check`

**Metrics:** drawn = 8 · pairs = 2 · lone = 2 · count = 8 (H: 2)

### Step 4 · Ammonia · predict

**Title:** How many lone pairs does nitrogen keep?

**Scene:** Water and the card go. Left: nitrogen's outer shell at (230, 215) overlapping three hydrogens (at 150°, 30° and 270°), each overlap with one dot and one cross; only nitrogen's 3 bonding electrons are drawn. `text` (230, 345) "ammonia, $\ce{NH3}$". Right (x 580): "nitrogen: 5 outer electrons", "3 used in bonds", "lone pairs left: ?" (tone `unknown`). After the reveal: nitrogen's lone pair appears at the top, the third line becomes "5 − 3 = 2 left: 1 lone pair" (tone `result`) and a fourth line "N counts 6 + 2 = 8" appears.

**Body:**

Ammonia, $\ce{NH3}$, is the sharp smell of some cleaning liquids. Nitrogen has 5 outer electrons. It shares one with each of the 3 hydrogens. How many lone pairs does it have left?

After the reveal:

Nitrogen uses 3 of its 5 electrons in bonds. The other <b>2 electrons</b> make <b>1 lone pair</b>. Count: 3 shared pairs + 1 lone pair = 8 electrons around nitrogen.

**Callout (insight):** A lone pair is two electrons, not one. Leftover electrons ÷ 2 = lone pairs.

**Changes:** `− water and the card` · `+ nitrogen bonded to three hydrogens` · `~ (after you answer) nitrogen's lone pair`

**Metrics:** drawn = 8 · pairs = 3 · lone = ? · count = ? (after the reveal: lone = 1 · count = 8 (H: 2))

**Interaction:** `predict`: "In ammonia, nitrogen has…" Choices: (a) "3 lone pairs, one for each hydrogen" — hint: "The electrons next to each hydrogen are shared pairs, not lone pairs. Count what is left after the 3 bonds." (b) "no lone pairs: all its electrons are in bonds" — hint: "Only 3 of nitrogen's 5 electrons are needed for the 3 bonds. 2 are left over." (c) "1 lone pair" ✔ (d) "2 lone pairs, from the 2 electrons left" — hint: "A lone pair is a pair: 2 electrons. Two leftover electrons make only one pair."

### Step 5 · Three molecules · explore

**Title:** From diagram to line formula

**Scene:** Ammonia goes. Left: a dot-and-cross diagram centred near (230, 210). Right: `text` (570, 110) the name and formula, (570, 150) the pairs, (570, 182) the count (tone `result`), and the line formula (`molecule`, letters mode, with lone pairs) at (570, 300). A `toggle` picks:

- **HCl:** chlorine (radius 74, 7 dots) with one hydrogen; "hydrogen chloride, $\ce{HCl}$", "1 bonding pair, 3 lone pairs", "Cl counts 8, H counts 2".
- **H₂O:** "water, $\ce{H2O}$", "2 bonding pairs, 2 lone pairs", "O counts 8, each H counts 2".
- **CH₄:** carbon with four hydrogens at 0°, 90°, 180°, 270°; "methane, $\ce{CH4}$", "4 bonding pairs, no lone pairs", "C counts 8, each H counts 2".

**Body:**

Switch between the molecules. Each overlap holds one <b>bonding pair</b>, and each bonding pair becomes <b>one line</b> in the formula on the right. The lone pairs stay as pairs of dots.

Look at the centre atom each time: chlorine, oxygen or carbon. Shared and lone electrons together always come to 8 around it.

**Callout (tip):** Methane, $\ce{CH4}$, is the main gas in biogas (gobar gas). Its carbon uses all 4 outer electrons in bonds, so it has no lone pairs.

**Changes:** `− ammonia` · `+ a dot-and-cross diagram and its line formula` · `+ switch: three molecules`

**Metrics:** drawn = 8 · pairs = 1 · lone = 3 · count = 8 (H: 2) (H₂O: 8 · 2 · 2; CH₄: 8 · 4 · 0)

**Interaction:** `toggle`: "HCl", "H₂O", "CH₄". The diagram, the text and the line formula change.

### Step 6 · Two checks · prove

**Title:** Carbon dioxide: check every atom

**Scene:** The toggle picture goes. Left: carbon dioxide centred at (230, 200): carbon (4 teal crosses) between two oxygens (6 blue dots each) 80 to each side; each overlap holds 2 dots and 2 crosses; each oxygen has 2 lone pairs on its outer side. `text` (230, 305) "$\ce{O=C=O}$" and (230, 345) "two double bonds". Right: `panel` (x 420, y 100, w 350): "C: 4 × + 4 • = 8", "each O: 6 • + 2 × = 8", "start: 4 + 6 + 6 = 16", "drawn: 8 shared + 8 lone = 16" (highlighted).

**Body:**

Carbon needs 4 electrons and each oxygen needs 2, so carbon shares <b>two pairs</b> with each oxygen: two double bonds. Here carbon's electrons are crosses.

Two checks catch every mistake. First, every atom counts 8 (hydrogen 2). Second, the dots and crosses add up to the outer electrons you started with, 4 + 6 + 6 = 16: <b>no electron is made or lost</b>.

**Callout (insight):** A double bond is two overlaps' worth of electrons in one overlap: 4 electrons, 2 dots and 2 crosses.

**Changes:** `− the three molecules` · `+ carbon dioxide with two double bonds` · `+ card: the two checks`

**Metrics:** drawn = 16 · pairs = 4 · lone = 4 · count = 8

### Step 7 · Ionic diagrams · explore

**Title:** Ions sit apart, in brackets

**Scene:** Carbon dioxide and the card go. Ions at y 190, outer shells only, each in square brackets with its charge: the metal ion (`accent`, crosses) and the non-metal ion (`teal`, dots, with the received electrons as accent crosses). Labels under each ion at y 315; `text` (400, 390) a summary line (tone `result`). A `toggle` picks:

- **NaCl:** $\ce{Na+}$ at x 260 (8 crosses, "+"), $\ce{Cl-}$ at x 530 (7 dots + 1 cross, "−"); "$\ce{Na+}$: 2, 8", "$\ce{Cl-}$: 2, 8, 8"; "$\ce{NaCl}$: 1 electron moved, none shared".
- **MgO:** $\ce{Mg^2+}$ at x 260 ("2+"), $\ce{O^2-}$ at x 530 (6 dots + 2 crosses, "2−"); "$\ce{MgO}$: 2 electrons moved, none shared".
- **MgCl₂:** $\ce{Cl-}$ at x 140, $\ce{Mg^2+}$ at x 400, $\ce{Cl-}$ at x 660; "$\ce{MgCl2}$: 2 electrons moved, one to each Cl".

**Body:**

For an ionic compound nothing is shared, so the circles <b>do not overlap</b>. Draw each ion on its own, in square brackets with its charge. The electrons that moved are crosses on the non-metal ion.

Switch between the compounds. In magnesium chloride, magnesium gives one electron to each of two chlorine atoms, so you draw two $\ce{Cl-}$ ions.

**Callout (warn):** Never overlap the circles for an ionic compound, and never draw a line between the ions. Overlap means shared electrons: that is covalent. Brackets and charges mean ions.

**Changes:** `− carbon dioxide and the card` · `+ ions in brackets with their charges` · `+ switch: three ionic compounds`

**Metrics:** drawn = 16 · pairs = 0 · lone = — · count = 8 (MgO: 16 · 0 · — · 8; MgCl₂: 24 · 0 · — · 8)

**Interaction:** `toggle`: "NaCl", "MgO", "MgCl₂". The ions slide, a second chloride ion appears for MgCl₂, and the labels change.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The ions go. Left: water's dot-and-cross diagram from step 3 with "water, $\ce{H2O}$". Right (x 560): `text` lines "overlap = shared pair (covalent)", "pairs outside = lone pairs", "brackets + charge = ions (ionic)", "check: 8 each (H: 2)" (tone `result`).

**Body:**

- A dot-and-cross diagram shows only the <b>outer shells</b>: one atom's electrons as dots, the other's as crosses.
- Covalent: shells <b>overlap</b>, and each overlap holds a shared pair, one dot and one cross.
- Electrons that are not shared sit in <b>lone pairs</b>; leftover electrons ÷ 2 = lone pairs.
- Check: every atom counts 8 (hydrogen 2), and the total matches the outer electrons you started with.
- Ionic: separate ions in <b>brackets</b> with their charges, nothing shared.

**Callout (next):** Next: if water's bonds are so strong, why does it boil at only 100 °C?

**Changes:** `− the ions` · `+ water's diagram` · `+ the rules`

**Metrics:** drawn = outer only · pairs = in overlaps · lone = outside · count = 8 (H: 2)

## Recap

- Dot-and-cross diagrams show only outer electrons; dots and crosses mark which atom each came from.
- Each shared pair sits in the overlap of two shells; unshared pairs are lone pairs.
- Every atom ends with 8 outer electrons (hydrogen 2), and the total drawn equals the outer electrons you started with.
- Ionic compounds are drawn as separate ions in brackets with charges, never overlapping.

## Practice

1. How many electrons does a dot-and-cross diagram of $\ce{F2}$ show, and how many lone pairs? — **Answer:** 14 electrons, 6 lone pairs — _Why:_ each fluorine has 7 outer electrons; 1 from each makes the shared pair, the other 6 on each atom make 3 lone pairs, 3 + 3 = 6.
2. Draw hydrogen sulfide, $\ce{H2S}$ (sulfur 2, 8, 6). How many bonding pairs and lone pairs does sulfur have? — **Answer:** 2 bonding pairs, 2 lone pairs — _Why:_ sulfur needs 2, so 2 bonds; 6 − 2 = 4 leftover electrons = 2 lone pairs, like water.
3. In $\ce{N2}$, how many shared pairs and lone pairs are there? — **Answer:** 3 shared pairs, 1 lone pair on each nitrogen — _Why:_ nitrogen needs 3 so it shares 3; 5 − 3 = 2 leftover electrons = 1 pair; check 2 + 6 = 8.
4. Draw calcium oxide, $\ce{CaO}$, as a dot-and-cross diagram. What goes in each bracket? — **Answer:** $\ce{[Ca]^2+}$ with outer shell 8 (2, 8, 8) and $\ce{[O]^2-}$ with 6 dots and 2 crosses (2, 8) — _Why:_ calcium (2, 8, 8, 2) gives 2 electrons to oxygen (2, 6); +2 − 2 = 0.
5. A student draws phosphine, $\ce{PH3}$ (phosphorus 2, 8, 5), with no lone pairs on phosphorus. What is wrong, and how many electrons should the diagram show in all? — **Answer:** phosphorus keeps 1 lone pair; 8 electrons in all — _Why:_ 3 of its 5 electrons are in bonds, so 2 are left = 1 pair; 5 + 3 × 1 = 8 drawn, so a diagram with only 6 has lost 2 electrons.

## Visuals needed

- `atom`: chlorine full and `outerOnly` (toggle hides inner shells); O, N, C, Cl with `outerOnly` and `angles` putting shared electrons on each bond axis inside the overlap and lone pairs outside; hydrogen as one shell of radius 40 with a cross; ions with `outerOnly`, `charge` brackets and `crosses` for received electrons.
- `molecule`: hydrogen-chloride, water and methane presets in letters mode with lone pairs.
- `panel`: the four moves and the two checks. `text`: captions.

## Next up

`simple-molecules`: why substances made of small molecules like water melt and boil at low temperatures even though their covalent bonds are strong.
