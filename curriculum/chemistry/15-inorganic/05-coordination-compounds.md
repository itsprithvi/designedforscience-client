---
id: coordination-compounds
module: 15-inorganic
title: Coordination compounds and ligands
summary: Pour ammonia into pale blue copper sulfate and it turns a deep, inky blue. Inside is a copper ion holding four ammonia molecules by their lone pairs: a coordination compound.
level: advanced
minutes: 10
requires: [d-block, dative-and-multiple-bonds]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Coordination compounds and ligands

## Why this matters

Add a little ammonia solution to pale blue copper sulfate and a pale blue solid appears. Add more, and the solid dissolves into a deep, inky blue. The haemoglobin carrying oxygen in your blood, the chlorophyll in a neem leaf and a cancer drug called cisplatin are built the same way: a metal ion holding molecules or ions by their lone pairs. This lesson shows how these coordination compounds are put together, how to find their charge and shape, and how Alfred Werner proved it with silver nitrate.

## Goals

1. Describe a complex as a central metal ion with ligands joined by dative bonds (ticks at step 2)
2. Explain ligand exchange and the colour change with ammonia (ticks at step 3)
3. Work out the charge of a complex and the oxidation state of its metal (ticks at step 4)
4. Link coordination numbers 6, 4 and 2 to octahedral, tetrahedral, square planar and linear shapes (ticks at step 5)
5. Use Werner's silver chloride counts to tell ligands from free ions (ticks at step 6)
6. Explain bidentate and hexadentate ligands and chelates (ticks at step 7)

## Misconceptions this lesson fixes

- **The charge on a complex is the charge on its metal** → $\ce{[CuCl4]^2-}$ contains $\ce{Cu^2+}$; the four chloride ligands bring −4 (step 4).
- **A ligand gives its electrons away for good, like in an ionic bond** → each ligand shares a lone pair with the metal in a dative covalent bond (step 2).
- **Every chloride in a formula is a free chloride ion** → $\ce{CoCl3.5NH3}$ gives only 2 mol of AgCl, because one chloride is bonded to the cobalt (step 6).
- **Coordination number = number of ligands** → it counts dative bonds: three bidentate ligands make 6 bonds (step 7).

## Metrics (HUD)

| key | label           | meaning                              |
| --- | --------------- | ------------------------------------ |
| cn  | Coord. number   | number of dative bonds to the metal  |
| ch  | Charge          | overall charge of the complex ion    |
| ox  | Metal ox. state | oxidation state of the central metal |
| lig | Ligands         | the ligands around the metal         |

Checks (python3). $\ce{Cu^2+ + 2OH- -> Cu(OH)2}$ (charge 0 = 0). $\ce{[Cu(H2O)6]^2+ + 4NH3 -> [Cu(NH3)4(H2O)2]^2+ + 4H2O}$: Cu 1, N 4, H 12 + 12 = 24 = 12 + 4 + 8, O 6 = 2 + 4, charge 2+ both sides. $\ce{[Cu(H2O)6]^2+ + 4Cl- <=> [CuCl4]^2- + 6H2O}$: charge 2 − 4 = −2. Charges: $\ce{[Cu(H2O)6]^2+}$ $+2 + 0$; $\ce{[CuCl4]^2-}$ $+2 - 4 = -2$; $\ce{[Fe(CN)6]^3-}$ $+3 - 6 = -3$; $\ce{[CoCl4]^2-}$ $x - 4 = -2$, $x = +2$; $\ce{[Co(NH3)6]^3+}$ +3; $\ce{[Pt(NH3)2Cl2]}$ $+2 - 2 = 0$; $\ce{[Ag(NH3)2]+}$ +1; $\ce{[Fe(CN)6]^4-}$ $x - 6 = -4$, $x = +2$; $\ce{[PtCl4]^2-}$ +2. Werner: $\ce{[Co(NH3)6]Cl3}$ → 3 AgCl; $\ce{[Co(NH3)5Cl]Cl2}$ → 2; $\ce{[Co(NH3)4Cl2]Cl}$ → 1 (each keeps 6 dative bonds). $\ce{Ag+ + Cl- -> AgCl}$. AgCl = 107.9 + 35.5 = 143.4 g/mol. $\ce{[Co(en)3]^3+}$: 3 × 2 = 6.

## Storyboard

### Step 1 · Deep blue copper · problem

**Title:** What makes the deep blue?

**Scene:** Three test tubes (`glass` tube, w 50, h 200, base y 340, fill 0.6) at x 110, 330 and 550. First: pale blue liquid, label "copper sulfate". Second: pale blue liquid with a pale blue solid at the bottom, label "pale blue solid". Third: deep blue liquid, label "deep blue solution". Arrows (`segment`, y 240) between them, with "+ a little ammonia" and "+ more ammonia" above (y 215). Right: a big "?" (tone `unknown`) at (690, 240).

**Body:**

Copper sulfate solution is pale blue. Add a few drops of ammonia solution and a <b>pale blue solid</b>, copper(II) hydroxide, settles out.

Keep adding ammonia, and something strange happens. The solid dissolves, and the liquid turns a <b>deep, inky blue</b>. Copper is still in there, and still $\ce{Cu^2+}$. <b>What has the ammonia done to it?</b>

**Callout (concept):** Done safely, with dilute solutions, goggles and the ammonia bottle in a fume cupboard (it has a strong smell), this is a favourite school demonstration.

**Changes:** `+ three test tubes` · `+ arrows: a little ammonia, then more`

**Metrics:** cn = ? · ch = ? · ox = +2 · lig = ?

### Step 2 · Ligands lend pairs · explore

**Title:** A metal ion surrounded by ligands

**Scene:** The tubes go. Left: a complex ion centred at (240, 220): the metal "$\ce{Cu^2+}$" (`circle` r 30, tone `blue`, filled, with `text`) and six ligand labels "$\ce{H2O}$" around it (top (0, −120), bottom (0, 120), left (−125, 0), right (125, 0), front-left (−70, 70), back-right (70, −70) from the centre), each with an arrow (`segment`, arrow end) pointing from the ligand to the metal; square brackets (open `polygon`s at x 75 and 405) with "2+" at the top right. Right: a `panel` (x 455, y 90, w 320): "central metal ion: $\ce{Cu^2+}$", "6 water ligands", "each lends a lone pair", "= a dative bond (arrow)", "coordination number: 6". Under it, `text` "$\ce{[Cu(H2O)6]^2+}$" (size 26, at (600, 340)).

**Body:**

In water, a copper ion is never alone. Six water molecules crowd round it, each pointing a <b>lone pair</b> on its oxygen at the ion. Each lone pair makes a <b>dative bond</b>: a covalent bond where both shared electrons come from one atom.

Molecules or ions that bond to a metal this way are <b>ligands</b>. The whole unit, written in square brackets, is a <b>complex ion</b>: $\ce{[Cu(H2O)6]^2+}$. The number of dative bonds is the <b>coordination number</b>, here 6.

**Callout (tip):** A ligand needs at least one lone pair: $\ce{H2O}$, $\ce{NH3}$, $\ce{Cl-}$ and $\ce{CN-}$ all have one. Methane, $\ce{CH4}$, has none, so it can never be a ligand.

**Changes:** `− the tubes` · `+ copper ion with six water ligands` · `+ dative-bond arrows and brackets` · `+ panel and formula`

**Metrics:** cn = 6 · ch = 2+ · ox = +2 · lig = H₂O

### Step 3 · Swap the ligands · explore

**Title:** Ammonia pushes water out

**Scene:** The panel goes; the complex stays. The four ligands around the middle (left, right, front-left, back-right) switch from $\ce{H2O}$ to $\ce{NH3}$ (tone `accent`) as the slider rises. Right: a test tube (`glass` tube, base (640, 380), w 60, h 220, fill 0.7) whose liquid deepens from pale to inky blue; the formula above it (`text`, size 20, at (600, 100)), e.g. "$\ce{[Cu(NH3)4(H2O)2]^2+}$".

**Body:**

Drag the slider to add ammonia. Ammonia's lone pair, on nitrogen, bonds more strongly to copper than water's does, so ammonia molecules <b>replace</b> water ligands one by one. Chemists call this <b>ligand exchange</b>.

After four swaps the ion is $\ce{[Cu(NH3)4(H2O)2]^2+}$, and the colour has turned deep blue. Ammonia has no charge, just like water, so the complex stays 2+ throughout.

**Callout (insight):** The full swap: $\ce{[Cu(H2O)6]^2+ + 4NH3 -> [Cu(NH3)4(H2O)2]^2+ + 4H2O}$. Count it: 1 Cu, 4 N, 24 H and 6 O on each side, and a 2+ charge on each side.

**Changes:** `− the panel` · `~ water ligands swap for ammonia` · `+ a test tube that deepens in colour` · `+ ammonia slider`

**Metrics:** cn = 6 · ch = 2+ · ox = +2 · lig = H₂O (live: "H₂O", "1 NH₃, 5 H₂O", …, "4 NH₃, 2 H₂O")

**Interaction:** `slider`: "Ammonia ligands", 0 to 4 (start 0). The four middle ligands change to $\ce{NH3}$ in turn, the formula updates ($\ce{[Cu(H2O)6]^2+}$, $\ce{[Cu(NH3)(H2O)5]^2+}$, $\ce{[Cu(NH3)2(H2O)4]^2+}$, $\ce{[Cu(NH3)3(H2O)3]^2+}$, $\ce{[Cu(NH3)4(H2O)2]^2+}$) and the liquid deepens.

### Step 4 · Counting the charge · derive

**Title:** The charge of a complex

**Scene:** The tube and formula go; the complex becomes $\ce{[CoCl4]^2-}$: the metal reads "Co", four "$\ce{Cl-}$" ligands (top, bottom, left, right) with arrows, brackets and "2−". Right: a `panel` "charge = metal + ligands" (x 455, y 80, w 320): "$\ce{[Cu(H2O)6]^2+}$: $+2 + 6(0) = +2$", "$\ce{[CuCl4]^2-}$: $+2 + 4(-1) = -2$", "$\ce{[Fe(CN)6]^3-}$: $+3 + 6(-1) = -3$", "$\ce{[CoCl4]^2-}$: $x + 4(-1) = -2$", "$x = ?$". After the reveal the last line becomes "$x = +2$" (highlighted) and the metal label "$\ce{Co^2+}$".

**Body:**

The charge on a complex is the metal ion's charge plus the charges of all its ligands. Water and ammonia are neutral (0). Chloride and cyanide each bring −1.

So you can also work backwards. Cobalt with four chloride ligands forms the blue $\ce{[CoCl4]^2-}$ ion. What is cobalt's oxidation state?

After the reveal:

<b>+2.</b> The four chlorides bring $4 \times (-1) = -4$. For the total to be −2, cobalt must be +2: $x - 4 = -2$, so $x = +2$.

**Callout (warn):** The charge outside the brackets belongs to the whole complex, not to the metal. In $\ce{[CuCl4]^2-}$ the copper is +2 even though the ion is 2−.

**Changes:** `− the tube` · `~ the complex becomes [CoCl₄]²⁻` · `+ charge panel` · `~ (after you answer) cobalt's +2 fills in`

**Metrics:** cn = 4 · ch = 2− · ox = ? · lig = 4 Cl⁻ (after the answer: ox = +2)

**Interaction:** `input`: "Oxidation state of Co in $\ce{[CoCl4]^2-}$: …" Answer 2, tolerance 0. Hint for −2: "−2 is the charge of the whole complex. The four chloride ligands carry −4 of it. What must cobalt carry?" Hint for 4: "4 is the number of chloride ligands. Each brings −1, so they bring −4 in total." Hint for −6: "Subtract the ligands' charge from the total: −2 − (−4)." Other: "Write $x + 4 \times (-1) = -2$ and solve for $x$."

### Step 5 · Shapes and numbers · technique

**Title:** Coordination number decides the shape

**Scene:** The complex and panel go. Left: the chosen complex drawn in 3D style (built like the complex ion, centred at (230, 220), ligands 115 from the metal, labels such as "$\ce{NH3}$" and "$\ce{Cl-}$"; a filled wedge for a ligand in front of the page and a dashed bond for one behind). Right: the formula (`text`, size 26, at (580, 120)), "coordination number: 6" (y 175), the shape (y 210, tone `accent`) and a description (y 250, muted).

**Body:**

The number of ligands that fit round a metal decides the complex's shape, because the bonding pairs push as far apart as they can. <b>Six</b> gives an <b>octahedron</b>. <b>Four</b> gives a <b>tetrahedron</b>, or a flat <b>square planar</b> shape for some metals such as platinum(II) and nickel(II). <b>Two</b> gives a straight line.

Choose a complex to see its shape. The wedges come towards you; the dashed bonds go behind the page.

**Callout (tip):** Tollens' reagent, which coats a test tube with a silver mirror when it meets an aldehyde, is the linear $\ce{[Ag(NH3)2]+}$ ion.

**Changes:** `− the cobalt complex and panel` · `+ a 3D complex` · `+ formula, coordination number and shape` · `+ complex toggle`

**Metrics:** cn = 6 · ch = 3+ · ox = +3 · lig = 6 NH₃ (live: cisplatin 4, 0, +2, 2 NH₃ + 2 Cl⁻; tetrachlorocobaltate 4, 2−, +2, 4 Cl⁻; silver 2, 1+, +1, 2 NH₃)

**Interaction:** `toggle` "Complex": octahedral (start) · square planar · tetrahedral · linear. Octahedral: $\ce{[Co(NH3)6]^3+}$, "cobalt(III) with six ammonia". Square planar: $\ce{[Pt(NH3)2Cl2]}$, "cisplatin, a cancer drug". Tetrahedral: $\ce{[CoCl4]^2-}$, "cobalt(II) with four chlorides: blue". Linear: $\ce{[Ag(NH3)2]+}$, "silver(I) in Tollens' reagent".

### Step 6 · Werner's puzzle · predict

**Title:** How Werner told ligands from free ions

**Scene:** The 3D complex goes. A `table` (x 40, y 90, columns 170, 150, 120, 240; header): "compound | colour | mol AgCl | inside the brackets"; rows "$\ce{CoCl3.6NH3}$ | yellow-orange | 3 | $\ce{[Co(NH3)6]Cl3}$"; "$\ce{CoCl3.5NH3}$ | purple | ? | ?"; "$\ce{CoCl3.4NH3}$ | green | 1 | $\ce{[Co(NH3)4Cl2]Cl}$". Row 2 highlighted. Below: `text` "$\ce{Ag+ + Cl- -> AgCl(s)}$: only free chloride ions react" (at (330, 330)), and a beaker (`glass` beaker, base (690, 410), w 90, h 90, fill 0.5) with a white precipitate. After the reveal row 2 reads "2 | $\ce{[Co(NH3)5Cl]Cl2}$".

**Body:**

In 1893 Alfred Werner studied cobalt chloride compounds that also held ammonia. He added silver nitrate, which turns <b>free</b> chloride ions into white silver chloride, and weighed the precipitate.

With six ammonias, all 3 chlorides precipitated. With four, only 1 did. How many moles of AgCl does 1 mol of the purple $\ce{CoCl3.5NH3}$ give?

After the reveal:

<b>2 mol.</b> Cobalt always holds six ligands. With only five ammonias, one chloride must be the sixth ligand, bonded to the cobalt: $\ce{[Co(NH3)5Cl]Cl2}$. Only the two chlorides outside the brackets are free to meet silver ions.

**Callout (insight):** Werner called the six bonds to cobalt its "secondary valence"; we call it the coordination number. He won the Nobel Prize in 1913, the first in inorganic chemistry.

**Changes:** `− the 3D complex` · `+ Werner's table` · `+ silver chloride test` · `~ (after you answer) the purple compound's row fills in`

**Metrics:** cn = 6 · ch = ? · ox = +3 · lig = 5 NH₃ + ? (after the answer: ch = 2+, lig = 5 NH₃ + 1 Cl⁻)

**Interaction:** `predict`: "1 mol of $\ce{CoCl3.5NH3}$ gives…" Choices: (a) "3 mol AgCl: there are three chlorides" (b) "2 mol AgCl" ✔ (c) "5 mol AgCl: one for each ammonia" (d) "1 mol AgCl". Hint for (a): "If all three chlorides were free, it would act like the six-ammonia compound. One ammonia is missing: something must take its place on the cobalt." Hint for (c): "Ammonia makes no precipitate with silver ions. Only free chloride ions do." Hint for (d): "That is the four-ammonia compound, where two chlorides are ligands. Here only one ammonia is missing."

### Step 7 · Many-handed ligands · insight

**Title:** Ligands with two, or six, lone pairs

**Scene:** The table and beaker go. Left: a nickel ion gripped by one ethane-1,2-diamine ligand, built from `circle`, `text` and `segment`s: "$\ce{Ni^2+}$" at (200, 280) with dative arrows from "$\ce{H2N}$" (110, 200) and "$\ce{NH2}$" (290, 200), which are joined through two "$\ce{CH2}$" (y 115): a five-membered ring; label under it "a chelate ring: Ni, 2 N, 2 C" (y 345). Right: a `panel` "Denticity" (x 400, y 80, w 375): "monodentate: 1 ($\ce{H2O}$, $\ce{NH3}$, $\ce{Cl-}$)", "bidentate: 2 (en, oxalate)", "hexadentate: 6 ($\ce{EDTA^4-}$)", "$\ce{[Ni(en)3]^2+}$: 3 ligands, 6 bonds".

**Body:**

Some ligands have <b>two</b> lone pairs far enough apart to grab the same metal twice. Ethane-1,2-diamine, nicknamed "en", has a nitrogen at each end. It is <b>bidentate</b>, from the Latin for "two teeth". EDTA has six, so it is <b>hexadentate</b>.

A ligand that grips with more than one tooth forms a ring with the metal, called a <b>chelate</b>, from the Greek for "claw". Chelates hold on very tightly. Doctors use EDTA to pull lead out of the body in lead poisoning.

**Callout (concept):** Nature uses chelates too. In haemoglobin, an $\ce{Fe^2+}$ ion is held by four nitrogen atoms of a flat ring called haem, and oxygen binds to it as a ligand. Chlorophyll holds $\ce{Mg^2+}$ in a very similar ring.

**Changes:** `− Werner's table and beaker` · `+ nickel with an "en" chelate` · `+ denticity panel`

**Metrics:** cn = 6 · ch = 2+ · ox = +2 · lig = 3 en

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The chelate goes. Left: the copper–ammonia complex from step 3 (four $\ce{NH3}$, two $\ce{H2O}$, brackets, "2+"), centred at (200, 220), smaller (ligands 100 from the centre). Right: `panel` "Rules" (x 400, y 70, w 375): "ligand: lends a lone pair (dative)", "coord. number = number of bonds", "charge = metal + ligands", "6 octa, 4 tetra/square, 2 linear", "AgCl counts only free $\ce{Cl-}$".

**Body:**

<ul class="takeaways"><li>A <b>complex</b> is a central metal ion with <b>ligands</b> joined by dative bonds; each ligand lends a lone pair.</li><li>The <b>coordination number</b> is the number of dative bonds: 6 (octahedral), 4 (tetrahedral or square planar), 2 (linear).</li><li>Charge of the complex = metal's oxidation state + ligands' charges: $\ce{[CoCl4]^2-}$ holds $\ce{Co^2+}$.</li><li>Ligands can swap: ammonia replaces water to give deep blue $\ce{[Cu(NH3)4(H2O)2]^2+}$.</li><li>Werner's silver chloride counts showed which chlorides are ligands and which are free ions.</li><li>Bidentate and hexadentate ligands form <b>chelates</b>: en, EDTA, haem.</li></ul>

**Callout (next):** Next: how to name complexes, and the isomers they can form when the same ligands are arranged in different ways.

**Changes:** `− the chelate` · `+ the copper–ammonia complex` · `+ rules card`

**Metrics:** cn = 6 · ch = 2+ · ox = +2 · lig = 4 NH₃, 2 H₂O

## Recap

- Complex = metal ion + ligands; each ligand donates a lone pair (dative bond).
- Coordination number = number of dative bonds; 6 → octahedral, 4 → tetrahedral or square planar, 2 → linear.
- Charge on complex = metal oxidation state + sum of ligand charges.
- Ligand exchange: $\ce{[Cu(H2O)6]^2+ + 4NH3 -> [Cu(NH3)4(H2O)2]^2+ + 4H2O}$.
- Werner: only chloride outside the brackets precipitates as AgCl.
- Polydentate ligands (en, EDTA) form chelate rings.

## Practice

1. What are the coordination number of iron and its oxidation state in $\ce{[Fe(CN)6]^3-}$? — **Answer:** 6; +3 — _Why:_ six cyanide ligands make six bonds; $x + 6(-1) = -3$, so $x = +3$.
2. What is platinum's oxidation state in $\ce{[PtCl4]^2-}$? — **Answer:** +2 — _Why:_ $x + 4(-1) = -2$.
3. Which of these can act as a ligand: $\ce{NH3}$, $\ce{CH4}$, $\ce{Cl-}$, $\ce{H2O}$? — **Answer:** $\ce{NH3}$, $\ce{Cl-}$ and $\ce{H2O}$ — _Why:_ each has a lone pair to lend; methane has none.
4. What is the coordination number of cobalt in $\ce{[Co(en)3]^3+}$? — **Answer:** 6 — _Why:_ each "en" is bidentate, so three of them make $3 \times 2 = 6$ dative bonds.
5. Excess silver nitrate is added to a solution of 1 mol of $\ce{CoCl3.4NH3}$. What mass of silver chloride forms, and what is the complex's formula? — **Answer:** 143.4 g; $\ce{[Co(NH3)4Cl2]Cl}$ — _Why:_ cobalt needs six ligands, so two chlorides are ligands and one is free; 1 mol AgCl = 107.9 + 35.5 = 143.4 g.

## Visuals needed

- `glass` tubes: pale blue, pale blue with a solid, inky blue; a tube that deepens with the slider.
- Complex ion (new, built from math-2d): a metal `circle` + `text`, ligand `text` labels at octahedral or square positions, `segment` dative arrows pointing at the metal, open-`polygon` square brackets and a charge label.
- The same complex drawing with a filled-triangle wedge and a dashed bond for 3D shapes; a five-membered Ni–en chelate ring from `text` and `segment`s (the kit `molecule` trims bonds too little for wide labels like NH₃).
- `table`: Werner's compounds; `glass` beaker with a white precipitate; `panel`s for charges, denticity and rules.

## Next up

`naming-complexes`: systematic names like hexaamminecobalt(III) chloride, and the isomers complexes form.
