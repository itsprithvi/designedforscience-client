---
id: naming-complexes
module: 15-inorganic
title: Naming complexes and their isomers
summary: Two cobalt compounds share one formula, yet one is green and the other violet. Learn to name complexes so nobody mixes them up, and find every way the same ligands can be arranged.
level: advanced
minutes: 10
requires: [coordination-compounds]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Naming complexes and their isomers

## Why this matters

Werner made two cobalt compounds with the same formula, $\ce{CoCl3.4NH3}$: one green, one violet. A bottle label that says only the formula can't tell them apart, and in medicine that matters: cisplatin fights cancer, but its twin, transplatin, does not. This lesson gives you the rules chemists use to name any complex, and shows the different ways the same ligands can be arranged.

## Goals

1. Name common ligands: aqua, ammine, carbonyl, chlorido, cyanido (ticks at step 2)
2. Name a complex, listing ligands alphabetically and giving the metal's oxidation state (ticks at step 3)
3. Use the -ate ending when the complex is a negative ion (ticks at step 4)
4. Recognise ionisation and linkage isomers (ticks at step 5)
5. Show why an octahedral $\ce{MA4B2}$ complex has exactly two geometric isomers (ticks at step 6)
6. Recognise optical isomers as mirror images that don't stack (ticks at step 7)

## Misconceptions this lesson fixes

- **Ligands are named in the order they appear in the formula, or by their prefixes** → they go in alphabetical order of the ligand name, ignoring di, tri, tetra: pentaamminechlorido (step 3).
- **A negative complex keeps the metal's ordinary name** → the metal ends in -ate: hexacyanidoferrate (step 4).
- **The Roman numeral is the charge on the complex** → it is the metal's oxidation state: $\ce{[Fe(CN)6]^4-}$ holds iron(II) (step 4).
- **Any complex with two kinds of ligand has cis and trans forms** → in a tetrahedron every corner is next to every other, so there is only one form (step 6).

## Metrics (HUD)

| key | label           | meaning                              |
| --- | --------------- | ------------------------------------ |
| cn  | Coord. number   | number of dative bonds to the metal  |
| ox  | Metal ox. state | oxidation state of the central metal |
| ch  | Charge          | overall charge of the complex ion    |
| iso | Isomers         | how many isomers the step shows      |

Checks (python3). Charges: $\ce{[Co(NH3)6]^3+}$ $+3 + 0 = 3+$; $\ce{[Co(NH3)5Cl]^2+}$ $+3 - 1 = 2+$; $\ce{[Cu(NH3)4(H2O)2]^2+}$ $+2$; $\ce{[Pt(NH3)2Cl2]}$ $+2 - 2 = 0$; $\ce{[Fe(CN)6]^3-}$ $x - 6 = -3$, $x = +3$; $\ce{[Fe(CN)6]^4-}$ $x - 6 = -4$, $x = +2$; $\ce{[Co(NH3)5Br]^2+}$ $+3 - 1 = 2+$ (with $\ce{SO4^2-}$ outside); $\ce{[Co(NH3)5(SO4)]+}$ $+3 - 2 = 1+$ (with $\ce{Br-}$ outside); $\ce{[Co(NH3)5(NO2)]^2+}$ $+3 - 1 = 2+$; $\ce{[Co(NH3)4Cl2]+}$ $+3 - 2 = 1+$; $\ce{[Co(en)3]^3+}$ +3, $3 \times 2 = 6$ bonds. Formula counts: $\ce{K3[Fe(CN)6]}$: 3 K⁺ (+3) balance 3−. Precipitates: $\ce{Ba^2+ + SO4^2- -> BaSO4}$, $\ce{Ag+ + Br- -> AgBr}$ (charges 0 = 0). Geometric isomers of octahedral $\ce{MA4B2}$: second B on 4 adjacent corners (cis) or 1 opposite (trans): 4 + 1 = 5 remaining corners, 2 kinds. Alphabetical: ammine (a-m) < aqua (a-q) < chlorido (c).

## Storyboard

### Step 1 · Two colours, one formula · problem

**Title:** Same formula, two colours?

**Scene:** Two test tubes (`glass` tube, w 50, h 200, base y 340, fill 0.6) at x 200 (green liquid) and x 440 (violet liquid). Under each: "$\ce{CoCl3.4NH3}$" (y 368) and its colour name (y 398, muted). Above them: "both give 1 mol AgCl" (320, 100). Right: a big "?" (tone `unknown`) at (650, 240).

**Body:**

Werner made two cobalt compounds with exactly the same formula, $\ce{CoCl3.4NH3}$. One is <b>green</b>; the other is <b>violet</b>.

Both give 1 mol of silver chloride per mole, so both are $\ce{[Co(NH3)4Cl2]Cl}$: the same ligands, the same bonds. <b>How can one complex come in two colours, and how would you name them so nobody mixes them up?</b>

**Callout (concept):** Compounds with the same formula but different arrangements of atoms are called <b>isomers</b>. Complexes have several kinds.

**Changes:** `+ green and violet tubes` · `+ one formula for both`

**Metrics:** cn = 6 · ox = +3 · ch = 1+ · iso = ?

### Step 2 · Names for ligands · technique

**Title:** Every ligand has a name

**Scene:** The tubes go. Left: a `table` (x 40, y 60, columns 200, 120, 170, row height 40): "ligand | formula | in a complex"; water | $\ce{H2O}$ | aqua; ammonia | $\ce{NH3}$ | ammine; carbon monoxide | $\ce{CO}$ | carbonyl; chloride | $\ce{Cl-}$ | chlorido; cyanide | $\ce{CN-}$ | cyanido; hydroxide | $\ce{OH-}$ | hydroxido; oxalate | $\ce{C2O4^2-}$ | oxalato. Right: `panel` "How many?" (x 560, y 60, w 215): "di = 2", "tri = 3", "tetra = 4", "penta = 5", "hexa = 6". Under it: "negative ligands" / "end in -o" (tone `accent`, y 320 and 350).

**Body:**

Before naming a complex, you need a name for each ligand. <b>Neutral</b> ligands mostly keep their own names, with three special ones: water is <b>aqua</b>, ammonia is <b>ammine</b> (two m's) and carbon monoxide is <b>carbonyl</b>.

<b>Negative</b> ligands end in <b>-o</b>: chloride becomes chlorido, cyanide cyanido, oxalate oxalato. A Greek prefix counts each kind: di, tri, tetra, penta, hexa.

**Callout (tip):** Older books write chloro and cyano instead of chlorido and cyanido. Both are understood; this course uses the current IUPAC names.

**Changes:** `− the tubes` · `+ table of ligand names` · `+ counting prefixes`

**Metrics:** cn = 6 · ox = +3 · ch = 1+ · iso = ?

### Step 3 · Build a name · explore

**Title:** Five slots build any name

**Scene:** The ligand table and panel go. Top: the formula (`text`, size 30, at (400, 70)). Middle: a `table` (x 110, y 110, columns 260, 320, row height 42): "slot | here"; "positive ion" | "the complex"; "ligands, A to Z" | "pentaammine, chlorido"; "metal" | "cobalt"; "oxidation state" | "(III)"; "negative ion" | "chloride". Bottom: the full name (`text`, size 24, tone `accent`, at (400, 395)): "pentaamminechloridocobalt(III) chloride".

**Body:**

Name the <b>positive ion first</b>, then the negative one, as in sodium chloride. Inside the complex, list the ligands in <b>alphabetical order</b>, ignoring the prefixes: ammine comes before chlorido, because a comes before c.

Then name the metal, with its <b>oxidation state</b> in Roman numerals in brackets. Choose a complex to see the rules at work.

**Callout (insight):** Alphabetical order ignores the counting prefix: tetraammine is filed under a, and so is diaqua, with ammine before aqua because m comes before q.

**Changes:** `− the ligand table` · `+ formula and name slots` · `+ the full name` · `+ complex toggle`

**Metrics:** cn = 6 · ox = +3 · ch = 2+ · iso = ? (live: hexaammine 6, +3, 3+; copper 6, +2, 2+; platinum 4, +2, 0)

**Interaction:** `toggle` "Complex": [Co(NH₃)₆]Cl₃ · [Co(NH₃)₅Cl]Cl₂ (start) · [Cu(NH₃)₄(H₂O)₂]SO₄ · [Pt(NH₃)₂Cl₂]. Slots and names: hexaammine | cobalt | (III) | chloride → "hexaamminecobalt(III) chloride"; pentaammine, chlorido | cobalt | (III) | chloride → "pentaamminechloridocobalt(III) chloride"; tetraammine, diaqua | copper | (II) | sulfate → "tetraamminediaquacopper(II) sulfate"; positive and negative ion "none: it is neutral", diammine, dichlorido | platinum | (II) → "diamminedichloridoplatinum(II)".

### Step 4 · Negative complexes · predict

**Title:** When the complex is the negative ion

**Scene:** The formula becomes "$\ce{K3[Fe(CN)6]}$"; the slots read "potassium" | "hexacyanido" | "?" | "?" | "the complex"; the name line reads "?" (tone `unknown`). After the reveal: "ferrate" | "(III)" and the name "potassium hexacyanidoferrate(III)".

**Body:**

In $\ce{K3[Fe(CN)6]}$ the potassium ions are positive, so potassium is named first. The complex is the <b>negative</b> ion. Its six cyanide ligands give hexacyanido, and the charge sum $x + 6(-1) = -3$ gives iron +3.

Which is the correct name?

After the reveal:

<b>Potassium hexacyanidoferrate(III).</b> When the complex is a negative ion, the metal's name ends in <b>-ate</b>, like sulfate and nitrate. Some metals use their Latin names: iron becomes ferrate (ferrum), copper cuprate, silver argentate.

**Callout (warn):** The Roman numeral is the metal's oxidation state, not the charge on the complex. $\ce{K4[Fe(CN)6]}$ is potassium hexacyanidoferrate(II): the complex is 4−, but the iron is +2.

**Changes:** `~ the formula becomes K₃[Fe(CN)₆]` · `~ the slots fill in for a negative complex` · `~ (after you answer) the metal and the name fill in`

**Metrics:** cn = 6 · ox = +3 · ch = 3− · iso = ?

**Interaction:** `predict`: "$\ce{K3[Fe(CN)6]}$ is…" Choices: (a) "potassium hexacyanidoiron(III)" (b) "potassium hexacyanidoferrate(III)" ✔ (c) "potassium hexacyanidoferrate(−3)" (d) "hexacyanidoferrate(III) potassium". Hint for (a): "Close, but this complex is a negative ion, like sulfate. A negative complex changes the metal's ending, the way sulfur becomes sulfate." Hint for (c): "The number in brackets is the iron's oxidation state, in Roman numerals, not the charge on the whole complex." Hint for (d): "Name the positive ion first, as in sodium chloride. Here the positive ions are potassium."

### Step 5 · Swapping places · insight

**Title:** Isomers that swap what is bonded

**Scene:** The formula, slots and name go. Two `panel`s. Left (x 30, y 60, w 360) "Ionisation isomers": "$\ce{[Co(NH3)5Br]SO4}$: violet", "free $\ce{SO4^2-}$: white $\ce{BaSO4}$", "$\ce{[Co(NH3)5(SO4)]Br}$: red", "free $\ce{Br-}$: cream $\ce{AgBr}$". Right (x 410, y 60, w 365) "Linkage isomers": "$\ce{[Co(NH3)5(NO2)]^2+}$", "bonded through N: yellow-brown", "$\ce{[Co(NH3)5(ONO)]^2+}$", "bonded through O: red". Under them (y 330, muted): "a different ion inside the brackets" and "the same ligand, a different donor atom".

**Body:**

Some isomers differ in <b>what is bonded</b> to the metal. $\ce{[Co(NH3)5Br]SO4}$ and $\ce{[Co(NH3)5(SO4)]Br}$ have the same atoms but swap which ion sits inside the brackets. A test for the free ion tells them apart: they are <b>ionisation isomers</b>.

A nitrite ion, $\ce{NO2-}$, can grip the metal by its nitrogen or by one of its oxygens. The two complexes are <b>linkage isomers</b>, and they have different colours.

**Callout (tip):** Barium ions precipitate only free sulfate: $\ce{Ba^2+ + SO4^2- -> BaSO4(s)}$. Silver ions precipitate only free bromide: $\ce{Ag+ + Br- -> AgBr(s)}$.

**Changes:** `− formula, slots and name` · `+ ionisation isomers` · `+ linkage isomers`

**Metrics:** cn = 6 · ox = +3 · ch = 2+ or 1+ · iso = 2 + 2

### Step 6 · Next door or opposite · prove

**Title:** Why there are exactly two

**Scene:** The panels go. Left: $\ce{[Co(NH3)4Cl2]+}$ drawn like the complex ions of the last lesson (centred at (220, 225), ligands 115 from the metal, a wedge for the front ligand and a dashed bond for the back one, brackets and "+"); the two $\ce{Cl-}$ ligands in tone `accent`. Cis: chlorides top and right. Trans: top and bottom. Right: `panel` "Counting places" (x 440, y 50, w 335): "1st Cl: all 6 corners are alike", "2nd Cl next door: 4 corners → cis", "2nd Cl opposite: 1 corner → trans", "so exactly 2 isomers". Under it a test tube (`glass` tube, base (500, 420), w 44, h 130) of violet (cis) or green (trans) liquid, with "cis: 90° apart" / "trans: 180° apart" (640, 330) and the colour (640, 365, muted).

**Body:**

Put the first chloride on any corner of the octahedron: all six corners are alike. The second chloride either sits <b>next door</b>, 90° away, on any of four equal corners, or <b>opposite</b>, 180° away, on the one corner left.

So $\ce{[Co(NH3)4Cl2]+}$ has exactly two forms: <b>cis</b> (Latin for "this side"), which is violet, and <b>trans</b> ("across"), which is green. They are <b>geometric isomers</b>. Switch between them.

**Callout (warn):** Not every complex has geometric isomers. In a tetrahedron every corner is next to every other, so tetrahedral $\ce{[Zn(NH3)2Cl2]}$ has only one form. Square planar cisplatin does have a trans twin, and only the cis form fights cancer.

**Changes:** `− the two panels` · `+ octahedral [Co(NH₃)₄Cl₂]⁺` · `+ counting card and colour` · `+ cis/trans toggle`

**Metrics:** cn = 6 · ox = +3 · ch = 1+ · iso = 2

**Interaction:** `toggle` "Isomer": cis (start) · trans. The second chloride moves from the right corner to the bottom corner, the liquid turns from violet to green, and the angle and colour labels change.

### Step 7 · Mirror-image twins · insight

**Title:** Complexes that are mirror images

**Scene:** The complex and card go. Two $\ce{[Co(en)3]^3+}$ ions, centred at (160, 230) and (430, 230): a cobalt circle, six "N" donor atoms at octahedral corners (90 from the metal, wedge in front, dashed behind) with dative arrows, and three curved "en" bridges joining pairs of neighbouring N atoms. The right one is the exact mirror image of the left. A dashed vertical mirror line at x 295 (y 95 to 365) with "mirror" above it. Right column (x 665): "not superimposable" (y 160), "like your left" / "and right hands" (y 205, 235), "optical isomers" (tone `accent`, y 295).

**Body:**

Three "en" ligands wrap round a cobalt ion like the blades of a propeller. The result, $\ce{[Co(en)3]^3+}$, can twist one way or the other. The two forms are <b>mirror images</b>, and no turning makes one fit exactly on top of the other.

Your hands are the same: mirror images that don't stack. Such pairs are <b>optical isomers</b>. They turn polarised light in opposite directions, which is how chemists tell them apart.

**Callout (concept):** With complicated ligand names, chemists count with bis (2) and tris (3) and use brackets: $\ce{[Co(en)3]^3+}$ is tris(ethane-1,2-diamine)cobalt(III).

**Changes:** `− the cis/trans complex and card` · `+ two [Co(en)₃]³⁺ mirror images` · `+ mirror line`

**Metrics:** cn = 6 · ox = +3 · ch = 3+ · iso = 2

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The mirror pair goes. Left: the cis $\ce{[Co(NH3)4Cl2]+}$ complex, smaller (centred at (200, 225), ligands 100 from the metal). Right: `panel` "Rules" (x 400, y 70, w 375): "positive ion first, then negative", "ligands A to Z, then metal (ox. state)", "negative complex: metal ends in -ate", "ionisation, linkage: what is bonded", "cis/trans, mirror: how it is arranged".

**Body:**

<ul class="takeaways"><li>Ligand names: <b>aqua</b>, <b>ammine</b>, <b>carbonyl</b>; negative ligands end in -o (chlorido, cyanido).</li><li>Name the positive ion first; inside a complex, ligands go in <b>alphabetical order</b>, then the metal and its <b>oxidation state</b> in Roman numerals.</li><li>A negative complex ends in <b>-ate</b>: potassium hexacyanidoferrate(III).</li><li><b>Ionisation</b> and <b>linkage</b> isomers differ in what is bonded to the metal.</li><li><b>Geometric</b> (cis/trans) and <b>optical</b> (mirror-image) isomers differ only in arrangement.</li></ul>

**Callout (next):** Next: why complexes are coloured at all. The ligands split the metal's five d orbitals into two energy levels.

**Changes:** `− the mirror pair` · `+ the cis complex` · `+ rules card`

**Metrics:** cn = 6 · ox = +3 · ch = 1+ · iso = 2

## Recap

- Ligands: aqua, ammine, carbonyl; anions end in -o.
- Positive ion first; ligands alphabetical (prefixes ignored); metal + oxidation state in Roman numerals.
- Negative complex: metal ends in -ate (ferrate, cuprate, argentate).
- Structural isomers: ionisation, linkage. Stereoisomers: geometric (cis/trans), optical.
- Octahedral $\ce{MA4B2}$: exactly two geometric isomers; tetrahedral $\ce{MA2B2}$: none.

## Practice

1. Name $\ce{[Co(NH3)6]Cl3}$. — **Answer:** hexaamminecobalt(III) chloride — _Why:_ six ammine ligands; $x + 0 = +3$; the complex is the positive ion, chloride the negative.
2. Name $\ce{K4[Fe(CN)6]}$. — **Answer:** potassium hexacyanidoferrate(II) — _Why:_ $x + 6(-1) = -4$, so $x = +2$; the complex is negative, so iron becomes ferrate.
3. Write the formula of tetraamminedichloridocobalt(III) chloride. — **Answer:** $\ce{[Co(NH3)4Cl2]Cl}$ — _Why:_ four $\ce{NH3}$ and two $\ce{Cl-}$ on Co(III) give $+3 - 2 = 1+$, balanced by one chloride.
4. How many geometric isomers does tetrahedral $\ce{[Zn(NH3)2Cl2]}$ have? — **Answer:** none: only one form — _Why:_ every corner of a tetrahedron is next to the other three, so the two chlorides are always "next door".
5. Two red-violet solids both have the formula $\ce{CoBrSO4.5NH3}$. Solution A gives a white precipitate with barium chloride; solution B gives a cream precipitate with silver nitrate. Write each complex. — **Answer:** A: $\ce{[Co(NH3)5Br]SO4}$; B: $\ce{[Co(NH3)5(SO4)]Br}$ — _Why:_ only ions outside the brackets are free: free sulfate makes $\ce{BaSO4}$, free bromide makes $\ce{AgBr}$.

## Visuals needed

- `glass` tubes: green and violet liquids; a tube whose colour switches with the cis/trans toggle.
- `table`: ligand names; name slots that change with the toggle and fill in after the predict.
- Complex ion (built from math-2d, as in `coordination-compounds`): metal `circle` + `text`, ligand labels, `segment` dative arrows, wedge `polygon` and dashed bond for 3D, open-`polygon` brackets and a charge.
- $\ce{[Co(en)3]^3+}$ mirror pair: the same complex drawing with curved open `polygon` "en" bridges; the right copy has every x offset negated; a dashed `segment` mirror line.
- `panel`s: prefixes, isomer types, counting places, rules.

## Next up

`crystal-field-theory`: why complexes are coloured: ligands split the five d orbitals, and light lifts an electron across the gap.
