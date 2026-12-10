---
id: ionic-formulas
module: 03-bonding
title: 'Writing ionic formulas: balancing charges'
summary: Salt is NaCl, but magnesium chloride is MgCl₂ and the coat on an aluminium pan is Al₂O₃. Balance the charges and every formula writes itself.
level: beginner
minutes: 8
requires: [ionic-bonding]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE]
---

# Writing ionic formulas: balancing charges

## Why this matters

Table salt is NaCl: one sodium for each chlorine. But magnesium chloride, found in sea water and used to set tofu, is MgCl₂. The thin layer that protects an aluminium pressure cooker is Al₂O₃. Where do those little numbers come from? Once you know each ion's charge, one rule gives every formula: the charges must cancel.

## Goals

1. Read an ion's charge from its group in the periodic table (ticks at step 2)
2. Explain why magnesium chloride is $\ce{MgCl2}$: the charges add to zero (ticks at step 3)
3. Find the ratio of ions by balancing positive and negative charge (ticks at step 4)
4. Use the lowest common multiple to write any two-ion formula, and simplify it (ticks at step 5)
5. Write formulas with polyatomic ions, using brackets (ticks at step 6)

## Misconceptions this lesson fixes

- **Every ionic formula is one of each, like NaCl** → $\ce{Mg^2+}$ with one $\ce{Cl-}$ leaves a charge of +1; it needs two (step 3).
- **$\ce{Mg2Cl4}$ is fine because the charges cancel** → a formula gives the smallest whole-number ratio, so 2 : 4 becomes 1 : 2, and $\ce{Mg2O2}$ becomes $\ce{MgO}$ (steps 3 and 5).
- **The small numbers in a formula are charges** → in $\ce{Al2O3}$ the 2 and 3 count ions; the charges are +3 and −2 (step 5).
- **$\ce{CaOH2}$ means the same as $\ce{Ca(OH)2}$** → without brackets the 2 applies only to H; the bracket keeps each OH ion together (step 6).

## Metrics (HUD)

| key     | label           | meaning                               |
| ------- | --------------- | ------------------------------------- |
| pos     | Positive charge | total charge of all the positive ions |
| neg     | Negative charge | total charge of all the negative ions |
| formula | Formula         | the formula once the charges cancel   |

Checked values (python3): NaCl +1 − 1 = 0; MgCl₂ +2 − 2 × 1 = 0; Al₂O₃ 2 × 3 = 6 = 3 × 2, lcm(3, 2) = 6; MgO lcm(2, 2) = 2 → 1 : 1; Ca(OH)₂ +2 − 2 × 1 = 0. Slider: Al 1–4 (+3 each, up to +12), O 1–4 (−2 each, up to −8); the only balanced setting is 2 Al and 3 O. Practice: K₂O (2 × 1 = 2), CaCl₂, AlCl₃ (3 = 3 × 1), Mg₃N₂ (lcm(2, 3) = 6: 3 × 2 = 2 × 3), (NH₄)₂SO₄ (2 × 1 = 2).

## Storyboard

### Step 1 · Little numbers · problem

**Title:** Why is salt NaCl, but magnesium chloride MgCl₂?

**Scene:** Three columns at x 150, 400, 650. Names (`text`, y 110): "sodium chloride", "magnesium chloride", "aluminium oxide". Formulas (`text`, size 30, y 170): "$\ce{NaCl}$", "Mg?Cl?", "Al?O?" (the ? in tone unknown). Uses (`text`, muted, y 230): "table salt", "in sea water; sets tofu", "protects aluminium pans". At the bottom: `text` "Where do the little numbers come from?"

**Body:**

Table salt is $\ce{NaCl}$: one sodium ion for every chloride ion. Magnesium chloride and aluminium oxide are ionic too, made of metal ions and non-metal ions.

But their formulas have little numbers in them. Magnesium chloride is not MgCl. Aluminium oxide is not AlO. <b>How many of each ion</b> does each one need, and why?

**Callout (concept):** Aluminium pans and pressure cookers don't rust away because a thin, tough layer of aluminium oxide forms on them in air.

**Changes:** `+ three ionic compounds` · `+ their formulas, two with ?` · `+ the question`

**Metrics:** pos = ? · neg = ? · formula = ?

### Step 2 · Charges from groups · explore

**Title:** The group tells you the charge

**Scene:** The columns go. A `periodicTable` (main groups, periods 1–4, cell 50, group numbers on) at (200, 70), with the common ions highlighted and their charges written in the cells (`values`): Li, Na, K +1; Mg, Ca +2; Al +3; N −3; O, S −2; F, Cl −1. Under it two `text` lines: "Group 1: +1 · Group 2: +2 · Group 13: +3" (accent) and "Group 15: −3 · Group 16: −2 · Group 17: −1" (teal).

**Body:**

From the last two lessons: metals lose their outer electrons and non-metals gain enough to make 8. So the group number tells you the charge.

Groups 1, 2 and 13 lose 1, 2 and 3 electrons: they make <b>+1, +2 and +3</b> ions. Groups 15, 16 and 17 gain 3, 2 and 1: they make <b>−3, −2 and −1</b> ions.

**Callout (tip):** Metals in the middle block, like iron, can make more than one ion: $\ce{Fe^2+}$ and $\ce{Fe^3+}$. Their names say which: iron(II) and iron(III).

**Changes:** `− the three compounds` · `+ periodic table with ion charges` · `+ the charge rule for each group`

**Metrics:** pos = +1, +2, +3 · neg = −1, −2, −3 · formula = ?

### Step 3 · Magnesium chloride · predict

**Title:** How many chloride ions for each magnesium ion?

**Scene:** The table goes. Left: a magnesium ion (`counter`, accent, r 26, "2+") at (250, 200) beside one chloride ion (`counter`, teal, r 30, "−") at (370, 200), and a third place with "?" (tone unknown) at (370, 290). Right: a `panel` (x 480, y 120, w 280): "$\ce{Mg^2+}$: +2", "$\ce{Cl-}$: −1 each", "Total must be 0". After the reveal: the "?" becomes a second chloride ion, and the panel adds "$+2 - 1 - 1 = 0$" (highlighted).

**Body:**

A magnesium ion is $\ce{Mg^2+}$ and a chloride ion is $\ce{Cl-}$. The whole compound has no overall charge. What is its formula?

After the reveal:

<b>$\ce{MgCl2}$</b>: one magnesium ion and two chloride ions. One $\ce{Mg^2+}$ has +2. Each $\ce{Cl-}$ brings −1, so it takes two to cancel it: $+2 - 1 - 1 = 0$.

The small 2 after Cl means "two chloride ions". It makes sense too: magnesium gives away 2 electrons, and each chlorine atom takes only 1.

**Changes:** `+ a magnesium ion and a chloride ion` · `+ charge panel` · `~ (after you answer) a second chloride ion joins`

**Metrics:** pos = +2 · neg = ? · formula = ? (after the reveal: neg = −2 · formula = MgCl₂)

**Interaction:** `predict`: "$\ce{Mg^2+}$ and $\ce{Cl-}$ make…" Choices: (a) "$\ce{MgCl}$, one of each like salt" — hint: "Add the charges: +2 − 1 = +1. The compound would still be charged." (b) "$\ce{MgCl2}$" ✔ (c) "$\ce{Mg2Cl}$" — hint: "Two magnesium ions bring +4 and one chloride only −1: the total is +3." (d) "$\ce{Mg2Cl4}$" — hint: "Its charges do cancel, but 2 : 4 is the same ratio as 1 : 2. A formula uses the smallest whole numbers."

### Step 4 · Balance the charges · explore

**Title:** Find the mix where plus equals minus

**Scene:** The magnesium chloride picture goes. Top left: a row of aluminium ions (`counter`, accent, r 22, "3+") at y 110, x 70 + 60 each; below, a row of oxide ions (`counter`, teal, r 26, "2−") at y 200, x 70 + 70 each. Lower left: two rows of charge blocks (`counter`, r 14) from x 160, 32 apart: "+" blocks (accent) at y 300 and "−" blocks (teal) at y 350, with `text` "plus" and "minus" at x 90. Right: a `panel` (x 520, y 90, w 250): "Al: 1 × (+3) = +3", "O: 1 × (−2) = −2", "Total: +1". Under it a `text` verdict: "not balanced yet" (or "balanced: $\ce{Al2O3}$" in tone result).

**Body:**

Now aluminium oxide. Aluminium is in group 13, so its ion is $\ce{Al^3+}$. Oxygen is in group 16: $\ce{O^2-}$. Add ions with the sliders until the plus row and the minus row are the <b>same length</b>.

Only one mix works with the fewest ions: <b>2 aluminium ions and 3 oxide ions</b>. Then there are 6 pluses and 6 minuses, so the formula is $\ce{Al2O3}$.

**Changes:** `− magnesium chloride` · `+ aluminium and oxide ions` · `+ rows of plus and minus charges` · `+ two sliders`

**Metrics:** pos = +3 · neg = −2 · formula = not balanced (live: pos = +3 × Al · neg = −2 × O; at 2 Al and 3 O: +6 · −6 · Al₂O₃)

**Interaction:** `slider` ×2: aluminium ions 1–4 and oxide ions 1–4 (both start at 1). The ions, the charge rows, the panel, the verdict and the metrics update live.

### Step 5 · The quick way · derive

**Title:** Use the lowest common multiple

**Scene:** The sliders go. Left: a `panel` (x 50, y 70, w 400): "Charges: +3 and −2", "Lowest common multiple of 3 and 2: 6", "$6 \div 3 = 2$ aluminium ions", "$6 \div 2 = 3$ oxide ions", "Formula: $\ce{Al2O3}$" (highlighted). Right: the shortcut: `text` "$\ce{Al^3+}$" at (560, 100) and "$\ce{O^2-}$" at (700, 100); two crossing arrows `segment` from each charge down to the other ion's place; `text` "$\ce{Al2O3}$" (size 30) at (630, 210). Under it: "$\ce{Mg^2+}$ and $\ce{O^2-}$" and "$\ce{Mg2O2}$ → $\ce{MgO}$".

**Body:**

Why does 2 and 3 work? The total plus charge must equal the total minus charge. The smallest number that both 3 and 2 divide into is <b>6</b>, their lowest common multiple. Six pluses take two $\ce{Al^3+}$ ions. Six minuses take three $\ce{O^2-}$ ions.

A shortcut gives the same answer: swap the charge numbers over and write them as the small numbers. Then cancel down if you can: for $\ce{Mg^2+}$ and $\ce{O^2-}$ the swap gives $\ce{Mg2O2}$, which simplifies to <b>$\ce{MgO}$</b>.

**Callout (warn):** The small numbers count ions; they are not charges. In $\ce{Al2O3}$ there are 2 aluminium ions, each +3, and 3 oxide ions, each −2. Always simplify: a formula is the smallest whole-number ratio.

**Changes:** `− sliders, ions and charge rows` · `+ the lowest-common-multiple working` · `+ the swap shortcut` · `+ the MgO example`

**Metrics:** pos = +6 · neg = −6 · formula = Al₂O₃

### Step 6 · Ions in groups · technique

**Title:** Some ions are groups of atoms

**Scene:** The working goes. Left: a `table` (x 40, y 70; columns 150, 130, 90; row height 42): "Ion | Formula | Charge"; "hydroxide | $\ce{OH-}$ | −1"; "nitrate | $\ce{NO3-}$ | −1"; "carbonate | $\ce{CO3^2-}$ | −2"; "sulfate | $\ce{SO4^2-}$ | −2"; "ammonium | $\ce{NH4+}$ | +1". Right: a calcium ion (`counter`, accent, r 26, "2+") at (520, 150) and two hydroxide ions (`counter`, teal, r 24, "OH") at (650, 110) and (650, 190); the formula `text` "$\ce{Ca(OH)2}$" (size 28) at (590, 270); `text` "chuna: calcium hydroxide" under it.

**Body:**

Some ions are small groups of atoms that stay together and carry one charge between them. The hydroxide ion, $\ce{OH-}$, is one oxygen and one hydrogen with a charge of −1.

Balance them the same way. Chuna, used in whitewash and paan, is calcium hydroxide: one $\ce{Ca^2+}$ needs <b>two</b> $\ce{OH-}$. Put the group in <b>brackets</b> and the 2 outside: $\ce{Ca(OH)2}$.

**Callout (tip):** Without brackets, $\ce{CaOH2}$ would mean one oxygen and two hydrogens. The brackets say "two whole OH groups". When only one group is needed, leave the brackets off: sodium hydroxide is $\ce{NaOH}$.

**Changes:** `− the working` · `+ table of group ions` · `+ calcium hydroxide: one $\ce{Ca^2+}$, two $\ce{OH-}$`

**Metrics:** pos = +2 · neg = −2 · formula = Ca(OH)₂

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The table goes. Three columns at x 150, 400, 650: formulas (`text`, size 30, y 150) "$\ce{NaCl}$", "$\ce{MgCl2}$", "$\ce{Al2O3}$"; ion counts (y 210) "1 $\ce{Na+}$ : 1 $\ce{Cl-}$", "1 $\ce{Mg^2+}$ : 2 $\ce{Cl-}$", "2 $\ce{Al^3+}$ : 3 $\ce{O^2-}$"; charge sums (y 260, muted) "+1 − 1 = 0", "+2 − 2 = 0", "+6 − 6 = 0". At the bottom: `text` "Total charge = 0, smallest whole numbers".

**Body:**

- An ion's charge comes from its group: +1, +2, +3 for groups 1, 2, 13; −3, −2, −1 for groups 15, 16, 17.
- An ionic compound has <b>no overall charge</b>: the pluses and minuses cancel.
- Use the lowest common multiple of the charges (or swap the numbers), then <b>simplify</b>.
- The small numbers count ions; they are not charges.
- Group ions go in <b>brackets</b> when you need more than one: $\ce{Ca(OH)2}$.

**Callout (next):** Next: salt is not made of NaCl pairs. How do billions of ions stack up into a cube?

**Changes:** `− the table` · `+ the three formulas, solved`

**Metrics:** pos = +1, +2, +6 · neg = −1, −2, −6 · formula = NaCl, MgCl₂, Al₂O₃

## Recap

- The group number gives the ion's charge: groups 1, 2, 13 → +1, +2, +3; groups 15, 16, 17 → −3, −2, −1.
- In an ionic formula the total positive charge equals the total negative charge.
- Find the ratio with the lowest common multiple of the charges (or swap the charge numbers), then simplify.
- The small numbers in a formula count ions, not charges.
- Polyatomic ions such as $\ce{OH-}$, $\ce{NO3-}$, $\ce{SO4^2-}$, $\ce{CO3^2-}$ and $\ce{NH4+}$ go in brackets when there are two or more.

## Practice

1. Write the formula of potassium oxide ($\ce{K+}$ and $\ce{O^2-}$). — **Answer:** $\ce{K2O}$ — _Why:_ one $\ce{O^2-}$ has −2, so it needs two $\ce{K+}$: $2 \times (+1) - 2 = 0$.
2. Write the formula of calcium chloride. — **Answer:** $\ce{CaCl2}$ — _Why:_ calcium is in group 2, so $\ce{Ca^2+}$; it needs two $\ce{Cl-}$.
3. Write the formula of aluminium chloride. — **Answer:** $\ce{AlCl3}$ — _Why:_ $\ce{Al^3+}$ needs three $\ce{Cl-}$: $+3 - 3 = 0$.
4. Magnesium burns in nitrogen to make magnesium nitride. Nitrogen is in group 15. Write the formula. — **Answer:** $\ce{Mg3N2}$ — _Why:_ $\ce{Mg^2+}$ and $\ce{N^3-}$; the lowest common multiple of 2 and 3 is 6: three $\ce{Mg^2+}$ (+6) and two $\ce{N^3-}$ (−6).
5. A farmer spreads ammonium sulfate fertiliser. Write its formula. — **Answer:** $\ce{(NH4)2SO4}$ — _Why:_ $\ce{SO4^2-}$ has −2, so it needs two $\ce{NH4+}$ ions; the bracket shows two whole ammonium groups.

## Visuals needed

- `counter`: ions with their charge inside ("2+", "−", "3+", "2−", "OH"), and small "+" and "−" charge blocks that line up in rows.
- `periodicTable`: main groups, periods 1–4, `values` showing ion charges, `highlight` on the ion-forming elements, `groupLabels`.
- `panel`: charge totals; lowest-common-multiple working.
- `segment`: crossing arrows for the swap shortcut.
- `table`: polyatomic ions.

## Next up

`ionic-lattices`: the ions in an ionic compound don't pair off; they stack in a giant lattice, which is why salt grains are tiny cubes.
