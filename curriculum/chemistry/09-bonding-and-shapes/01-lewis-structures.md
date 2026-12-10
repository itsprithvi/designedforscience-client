---
id: lewis-structures
module: 09-bonding-and-shapes
title: Lewis structures and lone pairs
summary: A quick drawing that shows every outer electron in a molecule: which ones hold atoms together, and which sit alone as lone pairs.
level: intermediate
minutes: 9
requires: [dot-and-cross, electron-configuration]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Lewis structures and lone pairs

## Why this matters

The antiseptic in a first-aid kit, hydrogen peroxide, is only four atoms. To understand why it behaves as it does, you need to know which atom holds which, and where every outer electron sits. Dot-and-cross diagrams get crowded fast; Lewis structures are the quick, exact drawing chemists use instead, and every later lesson on shape and polarity starts from one.

## Goals

1. Turn a dot-and-cross diagram into a Lewis structure (ticks at step 2)
2. Count the outer electrons in a molecule from the group numbers (ticks at step 3)
3. Explain why most atoms end with 8 outer electrons and hydrogen with 2 (ticks at step 4)
4. Draw a Lewis structure with a four-step recipe and find its lone pairs (ticks at step 6)

## Misconceptions this lesson fixes

- **Every electron in a molecule is in a bond** → H₂O₂'s three bonds use only 6 of its 14 outer electrons; the other 8 are lone pairs (step 6).
- **Hydrogen needs 8 electrons too / can carry a lone pair** → hydrogen only has the 1s box, full with 2, so it makes exactly one bond (steps 4 and 6).
- **All the electron pairs are lone pairs** → 14 electrons make 7 pairs, but 3 of them are bonds (step 6).
- **A Lewis structure shows the molecule's shape** → water is drawn straight but is really bent; shape comes in a later lesson (step 2).

## Metrics (HUD)

| key | label           | meaning                                 |
| --- | --------------- | --------------------------------------- |
| ve  | Outer electrons | total outer (valence) electrons counted |
| bp  | Bond pairs      | shared pairs: one line each             |
| lp  | Lone pairs      | pairs not shared, drawn as two dots     |

Checks (python3): outer electrons = group number for groups 1–2 and group − 10 for groups 13–18. HF $7 + 1 = 8$; H₂O $6 + 2 = 8$; NH₃ $5 + 3 = 8$; CH₄ $4 + 4 = 8$: always 4 pairs round the middle atom (HF 1 + 3, H₂O 2 + 2, NH₃ 3 + 1, CH₄ 4 + 0). H₂O₂ $2 \times 1 + 2 \times 6 = 14$; 3 bonds use 6; $14 - 6 = 8$ = 4 lone pairs; check $3 \times 2 + 4 \times 2 = 14$; each O $2 \times 2 + 2 \times 2 = 8$. PCl₃ $5 + 3 \times 7 = 26$; $26 - 6 = 20$ = 10 lone pairs = $3 \times 3 + 1$. Practice: HCl 8 electrons, 3 lone pairs; NCl₃ $5 + 21 = 26$, 10 lone pairs; CCl₄ $4 + 28 = 32$, 4 bonds, 12 lone pairs; F₂ 14, 6 lone pairs; CH₃OH $4 + 4 + 6 = 14$, 5 bonds use 10, 2 lone pairs on O.

## Storyboard

### Step 1 · A first-aid puzzle · problem

**Title:** How is hydrogen peroxide put together?

**Scene:** Left: a round flask (`glass` round, base (120, 380)) of pale blue liquid, "$\ce{H2O2}$" written on it, labelled "antiseptic". Middle: four loose atoms as big letters (`text`, size 32): H (320, 170), O (420, 110), O (500, 220), H (620, 150). Below them a big "?" (tone `unknown`, (470, 300)) and two lines: "Which atom joins which?", "Where do the outer electrons go?".

**Body:**

The antiseptic liquid in many first-aid kits is a weak solution of <b>hydrogen peroxide</b>, $\ce{H2O2}$. Each molecule has two hydrogen atoms and two oxygen atoms.

Which atom is joined to which? And where do all their outer electrons go? A dot-and-cross diagram gets crowded quickly. Chemists use a <b>faster drawing</b> that still shows every outer electron.

**Callout (concept):** Outer electrons (also called valence electrons) are the ones in an atom’s outermost shell. They are the only ones used in bonding.

**Changes:** `+ a flask of hydrogen peroxide` · `+ its four atoms, not yet joined`

**Metrics:** ve = ? · bp = ? · lp = ?

### Step 2 · Dots become lines · explore

**Title:** From dot-and-cross to a Lewis structure

**Scene:** The flask and loose atoms go. Left: water as dot-and-cross: letters H (100, 220), O (200, 220), H (300, 220); electrons as small `counter`s (r 5): oxygen's in `blue`, hydrogen's in `accent`. A shared pair between O and each H (one of each colour), two blue pairs above and below O. Label "dot-and-cross" and a key "from O" / "from H". An arrow (`segment`) points right to the Lewis structure (`molecule`, letters mode, O at (600, 220), H at ±80, lone pairs above and below O), labelled "Lewis structure", "line = shared pair (a bond)", "two dots = a lone pair".

**Body:**

Here is water as a dot-and-cross diagram. Oxygen shares one pair of electrons with each hydrogen, and keeps two pairs to itself.

A <b>Lewis structure</b> draws each shared pair as a line: <b>one line is one bond</b>, two shared electrons. Each pair that is not shared stays as two dots: a <b>lone pair</b>. Electrons are all identical, so we stop marking where each one came from.

**Callout (insight):** A Lewis structure shows which atoms are joined and where the pairs are. It does not show the shape: water is drawn straight here, but a later lesson shows it is really bent.

**Changes:** `− the flask` · `+ water as dot-and-cross` · `+ water as a Lewis structure`

**Metrics:** ve = 8 · bp = 2 · lp = 2

### Step 3 · Count the electrons · explore

**Title:** Count the outer electrons

**Scene:** The dot-and-cross diagram goes. Left: one Lewis structure at (220, 210) (letters, bonds 100 long, drawn flat), its name and formula under it. Right: `panel` "Outer electrons" (x 440, y 120, w 330), e.g. for ammonia: "N (group 15): 5", "3 H: 3 × 1 = 3", "Total: 8 electrons = 4 pairs", "3 bond pairs + 1 lone pair" (highlighted).

**Body:**

The group number tells you how many outer electrons an atom has: for groups 13 to 18, take away 10. Carbon is in group 14, so it has 4. Hydrogen has 1.

Switch between the four molecules. Add up the outer electrons each time. Then count the bond pairs and lone pairs round the middle atom. What stays the same?

**Callout (tip):** Every time, the middle atom ends up with <b>4 pairs, 8 electrons</b> round it. Only the split between bond pairs and lone pairs changes.

**Changes:** `− the dot-and-cross diagram` · `+ one molecule at a time` · `+ the electron count`

**Metrics:** ve = 8 · bp = 2 · lp = 2 (live: HF 8, 1, 3; H₂O 8, 2, 2; NH₃ 8, 3, 1; CH₄ 8, 4, 0)

**Interaction:** `toggle` Molecule: HF · H₂O (start) · NH₃ · CH₄. The Lewis structure, its name, the panel and the metrics change.

### Step 4 · Why eight? · derive

**Title:** Why eight electrons, and two for hydrogen?

**Scene:** The switch goes. Left: water's Lewis structure at (200, 200), "water, $\ce{H2O}$" under it. Right top: `orbitalBoxes` 2s and 2p (x 440, y 110), all full (2 and 6), outlined; "oxygen’s outer boxes: all full". Right below: `panel` (x 410, y 215, w 360): "O’s own outer electrons: 6", "+ 1 shared from each H: 2", "= 8: the 2s and 2p boxes are full" (highlighted), "H: its 1s box is full with 2".

**Body:**

In a bond, the shared pair counts for <b>both</b> atoms. So oxygen in water has its own 6 outer electrons plus one from each hydrogen: 8.

Oxygen’s outer shell has one s box and three p boxes. Each box holds 2 electrons, so <b>4 boxes hold 8</b>. With 8, the shell is full, like neon’s. Hydrogen only has the 1s box, which is full with 2, like helium.

**Callout (warn):** Hydrogen never needs 8. Its shell is full with one shared pair, so hydrogen always makes exactly one bond and never has a lone pair.

**Changes:** `− the molecule switch` · `~ water stays, drawn flat` · `+ oxygen’s 2s and 2p boxes, full`

**Metrics:** ve = 8 · bp = 2 · lp = 2

### Step 5 · A four-step recipe · technique

**Title:** A recipe for any Lewis structure

**Scene:** Water and the boxes go. Left: the skeleton H–O–O–H (`molecule`, letters, atoms at x 80, 180, 280, 380, y 210), no lone pairs yet. Above it: "$2 \times 1 + 2 \times 6 = 14$ outer electrons". Below: "3 bonds use 6, so $14 - 6 = 8$ left", and "hydrogen peroxide, $\ce{H2O2}$". Right: `panel` "Recipe" (x 470, y 90, w 310): "1. Count all the outer electrons", "2. Join the atoms with single bonds", "3. Share the rest out as lone pairs" (highlighted), "4. Check: 8 round each atom, 2 for H".

**Body:**

Back to hydrogen peroxide. <b>Step 1:</b> count the outer electrons: $2 \times 1 + 2 \times 6 = 14$.

<b>Step 2:</b> join the atoms with single bonds. Hydrogen can make only one bond, so the hydrogens go on the outside and the two oxygens join in the middle: H–O–O–H. Three bonds use 6 electrons, leaving 8.

**Callout (tip):** Every electron goes somewhere: 2 × (bond pairs) + 2 × (lone pairs) always equals the total you counted in step 1.

**Changes:** `− water and its boxes` · `+ the H–O–O–H skeleton` · `+ the recipe card`

**Metrics:** ve = 14 · bp = 3 · lp = ?

### Step 6 · Find the lone pairs · predict

**Title:** Where do the last 8 electrons go?

**Scene:** Same as step 5. After the reveal: two lone pairs appear on each oxygen (above and below), the lower line becomes "$14 - 6 = 8$ left: 4 lone pairs" (tone `result`), and the recipe's line 4 is highlighted.

**Body:**

Steps 3 and 4: share the 8 leftover electrons out as lone pairs, then check that every atom has a full shell. How many lone pairs does $\ce{H2O2}$ have, and where are they?

After the reveal:

<b>4 lone pairs, two on each oxygen.</b> 8 electrons make 4 pairs. The hydrogens are already full with 2, so the pairs go on the oxygens.

Check: each oxygen has 2 bonds (4 electrons) and 2 lone pairs (4 electrons), 8 in all. Each hydrogen has 2. All 14 electrons are used: $3 \times 2 + 4 \times 2 = 14$.

**Callout (insight):** Lone pairs are not spare parts. They take up room round an atom, which decides a molecule’s shape, and they can be shared with other atoms later.

**Changes:** `~ (after you answer) 4 lone pairs appear on the oxygens`

**Metrics:** ve = 14 · bp = 3 · lp = ? (after the answer: lp = 4)

**Interaction:** `predict`: "Hydrogen peroxide, H–O–O–H, has…" Choices: (a) "0 lone pairs: every electron is in a bond" (b) "4 lone pairs, two on each oxygen" ✔ (c) "4 lone pairs, one on each atom" (d) "7 lone pairs". Hint for (a): "The 3 bonds use only 6 of the 14 electrons. The other 8 must go somewhere." Hint for (c): "Each hydrogen is already full with the 2 electrons of its bond. It has no room for a lone pair." Hint for (d): "14 electrons make 7 pairs, but 3 of those pairs are the bonds. Only the pairs not in bonds are lone pairs."

### Step 7 · Try a bigger one · technique

**Title:** Lone pairs in phosphorus trichloride

**Scene:** Hydrogen peroxide and the recipe go. Left: the PCl₃ skeleton (`molecule`, letters): P at (220, 180), Cl left, right and below at 90. "phosphorus trichloride, $\ce{PCl3}$" under it. Right: `panel` "Count" (x 440, y 90, w 330): "P (group 15): 5", "3 Cl (group 17): $3 \times 7 = 21$", "Total: 26 electrons", "3 bonds use 6, so 20 are left", "= ? lone pairs" (highlighted). After the answer: 3 lone pairs on each Cl and 1 on P appear; the last line becomes "= 10 lone pairs: 9 on Cl, 1 on P".

**Body:**

Phosphorus trichloride, $\ce{PCl3}$, is used to make weedkillers and flame retardants. Phosphorus is in group 15, chlorine in group 17. The skeleton has phosphorus in the middle with three single bonds.

Follow the recipe. How many lone pairs does the whole molecule have?

After the reveal:

<b>10 lone pairs.</b> $5 + 3 \times 7 = 26$ electrons; the 3 bonds use 6, leaving 20, which is 10 pairs. Each chlorine takes 3 lone pairs to fill its shell (9 pairs), and the last pair sits on phosphorus.

**Callout (tip):** Fill the outer atoms first, then put any pairs left over on the middle atom.

**Changes:** `− hydrogen peroxide and the recipe` · `+ the $\ce{PCl3}$ skeleton` · `+ the count` · `~ (after you answer) 10 lone pairs appear`

**Metrics:** ve = 26 · bp = 3 · lp = ? (after the answer: lp = 10)

**Interaction:** `input`: "Lone pairs in $\ce{PCl3}$: …" Answer 10, tolerance 0. Hint for 13: "26 electrons make 13 pairs, but 3 of them are the bonds. Take those away." Hint for 9: "That fills the three chlorines. One pair is still left over: it goes on phosphorus." Hint for 20: "20 is the number of leftover electrons. Each lone pair holds 2 of them." Other: "Count the outer electrons (5 + 3 × 7), take away 2 for each bond, then halve."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** PCl₃ goes. Left: hydrogen peroxide, complete with its 4 lone pairs (at (210, 200), a little smaller), labelled. Right: `panel` "Rules" (x 420, y 80, w 355): "line = shared pair = 1 bond", "two dots = 1 lone pair", "outer electrons: group (− 10)", "8 round each atom, 2 round H", "2 × bonds + 2 × lone pairs = total".

**Body:**

<ul class="takeaways"><li>A <b>Lewis structure</b> shows every outer electron: each line is a shared pair (a bond), each pair of dots is a <b>lone pair</b>.</li><li>Outer electrons come from the group number: groups 13 to 18, take away 10.</li><li>A shared pair counts for both atoms. Most atoms end with <b>8</b> (full s and p boxes); hydrogen ends with <b>2</b> and makes one bond.</li><li>Recipe: count the electrons, join with single bonds, share the rest as lone pairs (outer atoms first), check.</li><li>2 × bond pairs + 2 × lone pairs = all the outer electrons.</li></ul>

**Callout (next):** Next: carbon dioxide and nitrogen can’t fill every shell with single bonds. They share two or three pairs at once.

**Changes:** `− phosphorus trichloride` · `+ hydrogen peroxide, complete` · `+ recap card`

**Metrics:** ve = 14 · bp = 3 · lp = 4

## Recap

- Lewis structure: a line is a shared pair (bond); two dots are a lone pair.
- Outer electrons from the group number (groups 13–18: group − 10).
- A shared pair counts for both atoms; atoms end with 8 (full s and p), hydrogen with 2.
- Recipe: count, join with single bonds, share the rest as lone pairs (outer atoms first), check.
- 2 × bond pairs + 2 × lone pairs = total outer electrons.

## Practice

1. How many lone pairs are on the chlorine in hydrogen chloride, HCl? — **Answer:** 3 — _Why:_ $1 + 7 = 8$ electrons = 4 pairs; 1 is the bond, so 3 are lone pairs on Cl.
2. How many outer electrons does $\ce{CCl4}$ have, and how many lone pairs? — **Answer:** 32 electrons, 12 lone pairs — _Why:_ $4 + 4 \times 7 = 32$; 4 bonds use 8; $24 \div 2 = 12$, three on each Cl.
3. Draw the Lewis structure of fluorine, $\ce{F2}$. How many lone pairs? — **Answer:** F–F with 3 lone pairs on each F, 6 in all — _Why:_ $2 \times 7 = 14$; 1 bond uses 2; $12 \div 2 = 6$.
4. A student draws water with a lone pair on each hydrogen. What is wrong? — **Answer:** hydrogen can hold only 2 electrons — _Why:_ its 1s box is full with the shared pair, so it has no room for a lone pair; both lone pairs belong on oxygen.
5. Methanol, $\ce{CH3OH}$, is joined H₃C–O–H. How many lone pairs does it have, and where? — **Answer:** 2, both on the oxygen — _Why:_ $4 + 4 \times 1 + 6 = 14$; 5 bonds use 10; 4 left = 2 pairs; carbon already has 8 and H has 2, so they go on O.

## Visuals needed

- `molecule` (letters mode, `lonePairs`): flat Lewis structures of H₂O, HF, NH₃, CH₄, H₂O₂ and PCl₃.
- `counter`: small electrons (blue from O, accent from H) for the dot-and-cross water. Chlorine's lone pairs in PCl₃ are also pairs of small `counter`s, set 27 units out, because the kit's lone pairs (19 units out) touch the wide "Cl" letters.
- `orbitalBoxes`: oxygen's full 2s and 2p boxes.
- `glass` (round): the antiseptic flask. `panel`: counts, recipe, rules.

## Next up

`dative-and-multiple-bonds`: when single bonds can't fill every shell, atoms share two or three pairs, and sometimes one atom gives both electrons of a bond.
