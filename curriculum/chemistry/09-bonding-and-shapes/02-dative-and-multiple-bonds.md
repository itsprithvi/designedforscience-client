---
id: dative-and-multiple-bonds
module: 09-bonding-and-shapes
title: Double, triple and dative bonds
summary: Why carbon dioxide needs double bonds, why the nitrogen in air hardly reacts, and how one atom can give both electrons of a bond.
level: intermediate
minutes: 9
requires: [lewis-structures]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Double, triple and dative bonds

## Why this matters

Follow the Lewis recipe for carbon dioxide and carbon ends up short of electrons. The fix, sharing two or three pairs at once, explains why the nitrogen in the air we breathe almost never reacts, and why carbon–carbon double bonds are shorter and stronger. The same idea of sharing a lone pair explains what ammonia does when it meets an acid.

## Goals

1. Turn lone pairs into extra bonds to give every atom a full shell (ticks at step 3)
2. Draw the triple bond in nitrogen and explain why it is so hard to break (ticks at step 4)
3. Compare the length and strength of single, double and triple bonds (ticks at step 5)
4. Explain a dative (coordinate) bond, where one atom gives both electrons (ticks at step 7)

## Misconceptions this lesson fixes

- **You can add electrons to fill a shell** → the 16 electrons of CO₂ are all there are; they can only move into bonds (steps 1–2).
- **Nitrogen doesn't bond / is like a noble gas** → N has 5 outer electrons and forms N≡N, which is why it is unreactive (step 4).
- **A double bond is twice as long / the same length** → C=C (134 pm) is shorter than C–C (154 pm) (step 5).
- **A dative bond is weaker or a different kind of bond** → the four N–H bonds in ammonium are identical (step 7).

## Metrics (HUD)

| key  | label           | meaning                                       |
| ---- | --------------- | --------------------------------------------- |
| ve   | Outer electrons | total outer electrons in the molecule or ion  |
| sp   | Shared pairs    | shared pairs in the bond(s) we are looking at |
| full | Atoms full      | how many atoms have a full shell              |

Checks (python3): CO₂ $4 + 2 \times 6 = 16$. Single bonds: 4 used, 12 left = 6 lone pairs, C has 4. One pair moved: C 6, bonds 6 + lone pairs 10 = 16. Both: C 8, $2 \times 4 + 4 \times 2 = 16$; each O $4 + 2 + 2 = 8$. N₂ $2 \times 5 = 10$; single: 8 left, each N $2 + 4 = 6$; double: 6 left (3 pairs), one N gets 6; triple: $3 \times 2 + 2 \times 2 = 10$, each N $6 + 2 = 8$. Ethane $2 \times 4 + 6 = 14$, ethene 12, ethyne 10. Bond data (mean, textbook): C–C 154 pm 348 kJ/mol; C=C 134 pm 612 kJ/mol; C≡C 120 pm 838 kJ/mol; N≡N 945 kJ/mol. Drawn at 0.6 units per pm: 92, 80, 72. $\ce{NH3 + H+ -> NH4+}$: N 1 = 1, H 4 = 4, charge +1 = +1. $\ce{H2O + H+ -> H3O+}$: H 3 = 3, O 1 = 1, charge +1 = +1. NH₄⁺ outer electrons $5 + 4 \times 1 - 1 = 8$. Air is 78% nitrogen.

## Storyboard

### Step 1 · Fizz in a soda · problem

**Title:** Carbon dioxide doesn’t fit the recipe

**Scene:** Left: a beaker of fizzy drink (`glass` beaker, base (90, 400), teal, bubbles), "fizzy drink" under it. Middle: CO₂ as a Lewis structure with single bonds (`molecule` letters, C at (330, 180), O at ±100), three lone pairs on each O; carbon ringed in `error`. Under it "carbon dioxide, $\ce{CO2}$" and "How does carbon get 8?" (tone `unknown`). Right: `panel` "Single bonds only" (x 500, y 110, w 280): "16 outer electrons", "2 bonds use 4, 12 left", "each O: 8 ✓", "C: only 4 ✗" (highlighted).

**Body:**

The bubbles in a fizzy drink are carbon dioxide, $\ce{CO2}$. Count its outer electrons: $4 + 2 \times 6 = 16$. Join O–C–O with single bonds and share the other 12 out as lone pairs, outer atoms first.

Each oxygen now has 8. But carbon has only the 4 electrons of its two bonds, and there are <b>no electrons left</b>. How can carbon get a full shell?

**Callout (concept):** The recipe never lets you add electrons: the 16 you counted are all there are. They can only move.

**Changes:** `+ a glass of fizzy drink` · `+ O–C–O with single bonds` · `+ electron count for each atom`

**Metrics:** ve = 16 · sp = 1 and 1 · full = 2 of 3

### Step 2 · Share another pair · explore

**Title:** Move a lone pair into the bond

**Scene:** The drink goes; CO₂ slides to (230, 210). Right: `panel` "Electrons round each atom" (x 450, y 110, w 320): "left O: 8 ✓", "C: 4 ✗" (highlighted), "right O: 8 ✓", "electrons used: 4 + 12 = 16". With the slider at 1 the left bond becomes double (bond order tweens 1 → 2) and the left O keeps two lone pairs; C: 6 ✗, "6 + 10 = 16". At 2 both bonds are double; C: 8 ✓ and its ring turns `result`; "8 + 8 = 16".

**Body:**

An oxygen can share one of its lone pairs with carbon too. Then two pairs sit between the same two atoms: a <b>double bond</b>, drawn as two lines.

Drag the slider to move lone pairs into bonds, one at a time. Watch carbon’s count. Oxygen’s count doesn’t change: the pair still counts for oxygen, and now counts for carbon as well.

**Callout (tip):** With both pairs moved, every atom has 8: O=C=O. All 16 electrons are still there: 8 in bonds and 8 in lone pairs.

**Changes:** `− the fizzy drink` · `~ lone pairs become shared pairs` · `~ carbon’s count rises`

**Metrics:** ve = 16 · sp = 1 and 1 · full = 2 of 3 (live: k = 1: sp = 2 and 1; k = 2: sp = 2 and 2, full = 3 of 3)

**Interaction:** `slider` "Pairs moved into bonds", 0 to 2, step 1 (start 0). Bonds, lone pairs, carbon's ring and the panel update.

### Step 3 · Why it works · derive

**Title:** Why a double bond fills both shells

**Scene:** O=C=O stays (carbon ringed `result`). The panel becomes "Check": "each O: $4 + 2 + 2 = 8$", "C: $4 + 4 = 8$", "bonds: $2 \times 4 = 8$ electrons", "lone pairs: $4 \times 2 = 8$", "total: $8 + 8 = 16$ ✓" (highlighted).

**Body:**

A shared pair counts for <b>both</b> atoms it joins. A double bond is two shared pairs, so it gives each of its two atoms 4 electrons at once.

Check $\ce{CO2}$: each oxygen has a double bond (4) and two lone pairs (4), 8 in all. Carbon has two double bonds, $4 + 4 = 8$. The electrons add up: $2 \times 4 + 4 \times 2 = 16$.

**Callout (insight):** Rule of thumb: if the middle atom is short of 8 when the electrons run out, turn lone pairs on its neighbours into extra bonds until it is full.

**Changes:** `− the slider` · `~ O=C=O, every atom full` · `+ the check`

**Metrics:** ve = 16 · sp = 2 and 2 · full = 3 of 3

### Step 4 · The air we breathe · predict

**Title:** How are the two atoms in nitrogen joined?

**Scene:** CO₂ goes. Left: two N letters at (175, 200) and (285, 200) with a big "?" (tone `unknown`) above, "nitrogen, $\ce{N2}$: 78% of air" under. Right: `panel` "Nitrogen" (x 430, y 110, w 345): "$2 \times 5 = 10$ outer electrons", "shared pairs: ?", "lone pairs: ?", "each N must end with 8". After the reveal: a triple bond fades in, one lone pair on the outside of each N, "N≡N" (tone `result`) above, panel lines "3 shared pairs use 6", "4 left: 1 lone pair on each N", "each N: $6 + 2 = 8$ ✓" (highlighted).

**Body:**

Nitrogen, $\ce{N2}$, makes up 78% of the air, and it hardly reacts with anything. Nitrogen is in group 15, so the molecule has $2 \times 5 = 10$ outer electrons. Both atoms must end with 8.

How are the two nitrogen atoms joined?

After the reveal:

<b>A triple bond, N≡N.</b> Three shared pairs use 6 electrons; the other 4 make one lone pair on each atom. Each nitrogen has $6 + 2 = 8$.

Three shared pairs pull the atoms very close and hold them very hard: it takes 945 kJ to break a mole of N≡N bonds. That is why the nitrogen in air is so unreactive.

**Callout (insight):** Plants need nitrogen but can’t break N≡N. Bacteria in the roots of peas, beans and dal plants can, and so can lightning.

**Changes:** `− carbon dioxide` · `+ two nitrogen atoms` · `~ (after you answer) the triple bond appears`

**Metrics:** ve = 10 · sp = ? · full = ? (after the answer: sp = 3, full = 2 of 2)

**Interaction:** `predict`: "The two atoms in $\ce{N2}$ are joined by…" Choices: (a) "a single bond" (b) "a double bond" (c) "a triple bond" ✔ (d) "no bond: nitrogen is a noble gas". Hint for (a): "One bond leaves 8 electrons: 4 lone pairs. Shared out, each N gets only 2 + 4 = 6." Hint for (b): "Two bonds leave 6 electrons: 3 lone pairs. One N gets two of them, the other only one, so one N has 6." Hint for (d): "Nitrogen is in group 15, with 5 outer electrons. It needs 3 more to be full, so it does bond."

### Step 5 · Shorter and stronger · explore

**Title:** More shared pairs, shorter and stronger bonds

**Scene:** Nitrogen goes. Left: ethane, ethene or ethyne (`molecule` letters at (190, 200)), the C–C distance drawn to scale (0.6 units per pm: 92, 80, 72), name under it. Right: `table` (x 380, y 120): "Bond | Length | Strength"; "C–C | 154 pm | 348 kJ/mol"; "C=C | 134 pm | 612 kJ/mol"; "C≡C | 120 pm | 838 kJ/mol"; the chosen row highlighted.

**Body:**

Carbon makes single, double and triple bonds to other carbons. Switch between the three molecules and compare the carbon–carbon bond.

Each extra shared pair adds more negative charge between the two nuclei, which pulls them closer and holds them harder. So <b>more shared pairs means a shorter, stronger bond</b>.

**Callout (tip):** A picometre (pm) is $10^{-12}$ m. The strength is the energy needed to break a mole of these bonds, an average over many molecules.

**Changes:** `− nitrogen` · `+ ethane, ethene or ethyne` · `+ a table of bond lengths and strengths`

**Metrics:** ve = 14 · sp = 1 · full = all (live: C=C ve 12, sp 2; C≡C ve 10, sp 3)

**Interaction:** `toggle` "Carbon–carbon bond": C–C (start) · C=C · C≡C. The molecule, its name, the highlighted row and the metrics change.

### Step 6 · One atom gives both · explore

**Title:** Ammonia meets a hydrogen ion

**Scene:** The carbon molecules go. Top: "$\ce{NH3 + H+ -> NH4+}$" (size 24). Left: ammonia (`molecule` letters, N at (200, 220), H left, above and below at 80) with its lone pair pointing right; a lone "H⁺" 140 to the right with no bond. An `accent` arrow (`segment`) from the lone pair to H⁺, "the lone pair moves in" under it. Right: `panel` "A dative bond" (x 450, y 130, w 320): "N gives both electrons", "$\ce{H+}$ gives none", "the new bond is dative: N→H" (highlighted).

**Body:**

Ammonia, $\ce{NH3}$, is a gas with a sharp smell. When it meets an acid, it picks up a hydrogen ion, $\ce{H+}$: a hydrogen atom that has lost its only electron. The hydrogen ion brings <b>no electrons</b> at all.

Nitrogen’s lone pair becomes the shared pair. A bond where <b>one atom gives both electrons</b> is called a <b>dative bond</b> (or coordinate bond). It is drawn as an arrow from the atom that gives the pair: N→H.

**Callout (concept):** $\ce{NH3 + H+ -> NH4+}$: 1 N and 4 H on each side, and a charge of +1 on each side. The product is the ammonium ion.

**Changes:** `− the carbon molecules` · `+ ammonia and a hydrogen ion` · `+ an arrow for the lone pair`

**Metrics:** ve = 8 · sp = 1 (both from N) · full = all

### Step 7 · Same as any bond · insight

**Title:** Once made, a dative bond is like any other

**Scene:** The H⁺ slides in to 80 from N and its bond fades in (ringed `accent`); the lone pair and arrow go. Square brackets (open `polygon`s at x 102 and 298) and a "+" (tone `error`) top right. Right: `panel` "Ammonium, $\ce{NH4+}$" (x 430, y 120, w 340): "4 N–H bonds, all alike", "no lone pair left on N", "the + belongs to the whole ion". Below it: "$\ce{H2O + H+ -> H3O+}$".

**Body:**

In the ammonium ion, $\ce{NH4+}$, nitrogen has four bonds and no lone pair. Measure the four N–H bonds and they are <b>exactly alike</b>: same length, same strength. Nothing tells you which one was dative.

The same thing happens in every acid in water: a water molecule gives a lone pair to a hydrogen ion, making the hydronium ion. $\ce{H2O + H+ -> H3O+}$.

**Callout (warn):** A dative bond is not a weaker or different kind of bond. It is an ordinary shared pair; the arrow only records where the two electrons came from.

**Changes:** `~ the hydrogen ion joins: four N–H bonds` · `+ brackets and the + charge` · `+ the hydronium equation`

**Metrics:** ve = 8 · sp = 4 N–H · full = all

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left column, small: O=C=O ("double bonds"), N≡N ("triple bond"), ammonium ("one dative"). Right: `panel` "Rules" (x 430, y 80, w 345): "shared pair counts for both atoms", "double = 2 pairs, triple = 3", "more pairs: shorter, stronger", "dative: both electrons from one", "once made, all bonds alike".

**Body:**

<ul class="takeaways"><li>If an atom is short of 8 when the electrons run out, turn neighbouring lone pairs into extra shared pairs.</li><li>A <b>double bond</b> is 2 shared pairs, a <b>triple bond</b> 3. Each pair counts for both atoms: O=C=O, N≡N.</li><li>More shared pairs make a <b>shorter, stronger</b> bond: C–C 154 pm, C=C 134 pm, C≡C 120 pm.</li><li>N≡N is so strong (945 kJ/mol) that the nitrogen in air hardly reacts.</li><li>In a <b>dative (coordinate) bond</b> one atom gives both electrons, drawn N→H. Once made, it is the same as any other bond.</li></ul>

**Callout (next):** Next: ozone can be drawn with its double bond on either side. Which drawing is right? Neither, on its own.

**Changes:** `− ammonium` · `+ the three kinds of bond` · `+ recap card`

**Metrics:** ve = – · sp = 1, 2, 3 · full = all

## Recap

- Short of 8 when electrons run out: turn neighbouring lone pairs into extra shared pairs.
- Double bond = 2 shared pairs, triple = 3; each pair counts for both atoms.
- More shared pairs: shorter, stronger (C–C 154, C=C 134, C≡C 120 pm).
- N≡N (945 kJ/mol) makes the nitrogen in air unreactive.
- Dative (coordinate) bond: one atom gives both electrons; once made it is like any other bond.

## Practice

1. Draw oxygen, $\ce{O2}$. How many shared pairs and lone pairs? — **Answer:** O=O, 2 shared pairs, 2 lone pairs on each O — _Why:_ 12 electrons; a single bond leaves one O with 6, so a lone pair moves in: $2 \times 2 + 4 \times 2 = 12$.
2. Hydrogen cyanide, HCN, is joined H–C–N. What bond joins C and N? — **Answer:** a triple bond, with one lone pair on N — _Why:_ $1 + 4 + 5 = 10$; H–C≡N uses 8, the last pair goes on N; C has $2 + 6 = 8$, N $6 + 2 = 8$.
3. Which is shorter, the C–O bond in methanol or the C=O bond in methanal? — **Answer:** C=O in methanal — _Why:_ two shared pairs pull the atoms closer than one.
4. In $\ce{H3O+}$, which atom gives both electrons of the dative bond, and how many lone pairs are left on it? — **Answer:** oxygen; 1 lone pair — _Why:_ water's O had 2 lone pairs and gives one to $\ce{H+}$.
5. Boron trifluoride, $\ce{BF3}$, leaves boron with only 6 electrons. It reacts with ammonia to make $\ce{H3NBF3}$. Which way does the dative arrow point, and why? — **Answer:** N→B — _Why:_ nitrogen has a lone pair and boron has room for one more pair; nitrogen gives both electrons, so boron ends with 8. ($\ce{NH3 + BF3 -> H3NBF3}$: N 1, H 3, B 1, F 3 on both sides.)

## Visuals needed

- `molecule` (letters): CO₂ with tweened bond orders 1 → 2, N₂ with a fading-in triple bond, ethane/ethene/ethyne to scale, ammonia + H⁺ joining (same id, H⁺ slides in).
- `segment` with arrow: the dative lone-pair arrow. `polygon` (open): ion brackets.
- `glass` beaker with bubbles: the fizzy drink. `table`: bond lengths and strengths. `panel`: counts and rules.

## Next up

`resonance`: some molecules, like ozone, can be drawn with a double bond in two equally good places; the real molecule is a blend of both.
