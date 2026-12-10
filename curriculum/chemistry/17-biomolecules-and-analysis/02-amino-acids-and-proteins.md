---
id: amino-acids-and-proteins
module: 17-biomolecules-and-analysis
title: Amino acids and proteins
summary: Boil an egg and the runny white sets solid for ever. Twenty small molecules, chained and folded, explain why.
level: advanced
minutes: 9
requires: [amines-and-amides, hydrogen-bonding]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Amino acids and proteins

## Why this matters

Drop an egg into boiling water. The clear, runny white turns solid and white, and cooling it never turns it back. Squeeze lemon juice into hot milk and it splits into paneer and whey. Both are proteins changing shape. Proteins are chains of small molecules called amino acids; this lesson builds one link by link and shows what heat and acid really break.

## Goals

1. Recognise an amino acid: an amine group, an acid group and a side chain on one carbon (ticks at step 2)
2. Explain the zwitterion and how an amino acid's charge changes with pH (ticks at step 3)
3. Show that amino acids join by condensation into peptide bonds, one water per bond (ticks at step 5)
4. Count peptide bonds and possible sequences in a chain (ticks at step 6)
5. Describe primary, secondary and tertiary structure, and explain denaturation (ticks at step 8)

## Misconceptions this lesson fixes

- **Amino acids stick together with nothing lost** → each peptide bond releases one water molecule (steps 4 and 5).
- **Gly–Ala and Ala–Gly are the same molecule** → the order matters; they have different free ends (step 5).
- **Cooking breaks a protein into amino acids** → heat breaks only the weak links that hold the fold; the peptide bonds survive (step 8).
- **An amino acid in water is a neutral molecule with –NH₂ and –COOH** → at body pH it is a zwitterion, $\ce{H3N+}$ at one end and $\ce{COO-}$ at the other (step 3).

## Metrics (HUD)

| key   | label           | meaning                                         |
| ----- | --------------- | ----------------------------------------------- |
| aa    | Amino acids     | number of amino acids in the chain              |
| bonds | Peptide bonds   | links between them (= water molecules released) |
| mr    | Relative mass   | relative formula mass $M_r$                     |
| seq   | Possible chains | how many different sequences that length allows |

Checks (python3, C 12.0, H 1.0, N 14.0, O 16.0): glycine $\ce{C2H5NO2}$ = 24 + 5 + 14 + 32 = 75; alanine $\ce{C3H7NO2}$ = 36 + 7 + 14 + 32 = 89; serine $\ce{C3H7NO3}$ = 105. Gly–Ala $\ce{C5H10N2O3}$ = 60 + 10 + 28 + 48 = 146; $75 + 89 = 164 = 146 + 18$; atoms C 5 = 5, H 12 = 10 + 2, N 2 = 2, O 4 = 3 + 1. Sequences $20^n$: n = 2 400, 3 8000, 4 160,000, 5 3,200,000, 6 64,000,000, 7 $1.28 \times 10^9$, 8 $2.56 \times 10^{10}$, 9 $5.12 \times 10^{11}$, 10 $1.02 \times 10^{13}$ ("about 10 million million"). Insulin: chains of 21 and 30, 51 amino acids. Practice: 120 amino acids → 119 bonds; 3 different, each once → $3 \times 2 \times 1 = 6$; Gly–Gly–Ala $\ce{C7H13N3O4}$ = 84 + 13 + 42 + 64 = 203 = 75 + 75 + 89 − 36.

## Storyboard

### Step 1 · An egg sets · problem

**Title:** Why can't you unboil an egg?

**Scene:** Two beakers (`glass` beaker, bases at (230, 330) and (570, 330)). Left: a raw egg, clear runny white (pale liquid) with a yolk (`circle`, tone `accent`, filled), labelled "raw: clear and runny". Right: the boiled egg, a white solid (`solid`) with the yolk, labelled "boiled: white and solid". Between them a `segment` arrow "10 minutes at 100 °C". Below: `text` "Cool it: it never turns runny again." and a big "?" (tone `unknown`).

**Body:**

Crack an egg into a bowl. The white is clear and runny. Boil an egg for ten minutes and the same white turns <b>solid and white</b>. Cool it in the fridge for a week: it never turns runny again.

Egg white is mostly water and <b>protein</b>. Something happened to the protein that cannot be undone. <b>What is a protein, and what did the heat break?</b>

**Callout (concept):** Proteins do most jobs in your body: muscle, hair, the enzymes that digest food, the haemoglobin that carries oxygen. Dal, paneer, eggs and meat are rich in them.

**Changes:** `+ raw egg` · `+ boiled egg` · `+ question`

**Metrics:** aa = ? · bonds = ? · mr = ? · seq = ?

### Step 2 · An amino acid · explore

**Title:** The building block: an amino acid

**Scene:** The beakers go. Left: a general amino acid (`molecule`, letters, centre (200, 200)): $\ce{H2N}$–C–C(=O)–OH with R above the central carbon and H below it. Labels: "amine group" (blue) under the $\ce{H2N}$, "acid group" (accent) under the COOH, "side chain R" above R. Right: `table` (x 420, y 110, columns 120, 110, 80): "Amino acid | R | $M_r$"; "glycine | H | 75"; "alanine | $\ce{CH3}$ | 89"; "serine | $\ce{CH2OH}$ | 105".

**Body:**

Proteins are chains of <b>amino acids</b>. Each one has an <b>amine group</b>, $\ce{-NH2}$, and a <b>carboxylic acid group</b>, $\ce{-COOH}$, on the same carbon atom. That carbon also holds an H and a <b>side chain</b>, R.

Your proteins use 20 amino acids, which differ only in R. In glycine, R is a hydrogen atom; in alanine, a methyl group, $\ce{CH3}$.

**Callout (insight):** Except in glycine, the central carbon carries four different groups, so every amino acid is chiral. Living things build proteins from only one mirror form, the L form.

**Changes:** `− beakers` · `+ a general amino acid, groups labelled` · `+ table of three amino acids`

**Metrics:** aa = 1 · bonds = 0 · mr = 75 to 105 · seq = 20

### Step 3 · Charged both ends · explore

**Title:** A salt inside one molecule

**Scene:** The table and labels go. The molecule becomes glycine (R = H), centre (200, 190). A toggle sets the pH: at pH 1 the ends are $\ce{H3N+}$ and COOH; at pH 7, $\ce{H3N+}$ and $\ce{COO-}$; at pH 13, $\ce{H2N}$ and $\ce{COO-}$ (charges in red and blue). Right: `panel` (x 430, y 80, w 340) naming the form and its overall charge (+1, 0, −1). Bottom: `phScale` (x 120, y 330, w 560) with a pointer at the pH.

**Body:**

An amine is a base and a carboxylic acid is an acid, and here both sit in one molecule. In water near pH 7, the acid group passes an $\ce{H+}$ to the amine group. The molecule carries a + charge at one end and a − charge at the other: a <b>zwitterion</b> (German for "hybrid ion").

Switch the pH. In strong acid the $\ce{COO-}$ takes back an $\ce{H+}$ and the molecule is positive; in strong alkali the $\ce{H3N+}$ loses one and it is negative.

**Callout (tip):** Zwitterions attract each other like the ions in salt. That is why glycine is a solid that does not melt but breaks down at over 200 °C, and dissolves well in water, while ethanoic acid of similar size is a liquid.

**Changes:** `~ the amino acid becomes glycine` · `+ pH switch and pH scale` · `+ panel with the charge`

**Metrics:** aa = 1 · bonds = 0 · mr = 75 · seq = 20

**Interaction:** `toggle` "pH": 1 / 7 (start) / 13. The end groups, their charges, the panel ("cation, overall +1" / "zwitterion, overall 0" / "anion, overall −1") and the pH pointer change.

### Step 4 · Two join · predict

**Title:** Glycine meets alanine

**Scene:** The pH scale and panel go. Glycine (left, centre (200, 220)) and alanine (right, centre (590, 220)) drawn uncharged, with a "+" between. The OH of glycine's acid group and the $\ce{H2N}$ of alanine are ringed (tone `accent`). Labels "glycine" and "alanine" under. After the reveal: the two slide together; glycine's OH leaves, alanine's N keeps one H (drawn below it), and a C–N bond joins them. A water molecule (`molecule` water, ball) appears above, labelled $\ce{H2O}$. A dashed `rect` around C(=O)–N(H) is labelled "peptide bond"; under it "Gly–Ala, a dipeptide".

**Body:**

The amine group of one amino acid can react with the acid group of another. Amines and carboxylic acids join this way to make amides.

Glycine and alanine join. What small molecule leaves?

After the reveal:

<b>Water.</b> The –OH from glycine's acid group and an H from alanine's amine group leave as $\ce{H2O}$. The new –CO–NH– link is an amide link; between amino acids it is called a <b>peptide bond</b>.

Two amino acids make a <b>dipeptide</b>. Many make a <b>polypeptide</b>; a protein is one or more long polypeptide chains.

**Callout (concept):** This is the same trick that joined glucose units into starch: a <b>condensation</b> reaction, one water out for every link.

**Changes:** `− pH scale and panel` · `+ glycine and alanine, reacting groups ringed` · `~ (after you answer) they join; water leaves; the peptide bond is marked`

**Metrics:** aa = 2 · bonds = ? · mr = ? · seq = 400 (after the answer: bonds = 1, mr = 146)

**Interaction:** `predict`: "When glycine and alanine join, what leaves?" Choices: (a) water, $\ce{H2O}$ ✔ (b) carbon dioxide, $\ce{CO2}$ (c) ammonia, $\ce{NH3}$ (d) nothing: they stick together. Hint for (b): "The acid group keeps its carbon: it becomes the C=O of the link." Hint for (c): "The nitrogen stays. It is part of the new –CO–NH– link." Hint for (d): "Count the atoms: the dipeptide has 2 H and 1 O fewer than the two amino acids."

### Step 5 · Order matters · derive

**Title:** One bond, one water, and order matters

**Scene:** The molecules go. Top: `text` $\ce{C2H5NO2 + C3H7NO2 -> C5H10N2O3 + H2O}$ (y 60). Left: two bead chains (`counter`s r 30 with `text` names, glycine blue "Gly", alanine accent "Ala") joined by `segment`s, with "$\ce{H2N}$" at the left end and "COOH" at the right: row 1 (y 170) Gly–Ala, row 2 (y 270) Ala–Gly, each labelled. Right: `panel` (x 420, y 120, w 350): "mass: $75 + 89 = 164$", "$146 + 18 = 164$", "Gly–Ala ≠ Ala–Gly", "20 per place: $20 \times 20 = 400$".

**Body:**

Count atoms: glycine and alanine hold 5 C, 12 H, 2 N and 4 O. The dipeptide holds 5 C, 10 H, 2 N and 3 O. The missing 2 H and 1 O are <b>one water molecule</b>, and the masses agree: $75 + 89 = 164 = 146 + 18$.

<b>Order matters.</b> In Gly–Ala, glycine keeps the free $\ce{-NH2}$ end; in Ala–Gly, alanine does. They are different compounds. With 20 amino acids to choose from at each place, there are $20 \times 20 = 400$ different dipeptides.

**Callout (insight):** Chains are written from the free $\ce{-NH2}$ end (the N-terminus) to the free $\ce{-COOH}$ end (the C-terminus), so Gly–Ala always means glycine carries the free amine group.

**Changes:** `− the molecules` · `+ balanced equation` · `+ Gly–Ala and Ala–Gly bead chains` · `+ working panel`

**Metrics:** aa = 2 · bonds = 1 · mr = 146 · seq = 400

### Step 6 · Grow a chain · explore

**Title:** Twenty letters, endless words

**Scene:** The equation and the second chain go. A chain of $n$ beads (`counter`s r 26, toned by kind, three-letter names Gly, Ala, Ser, Cys, Lys, Glu, Leu, Phe, Asp, Val) across y 170, centred, with "$\ce{H2N}$" and "COOH" at the ends. Below: `panel` (x 170, y 260, w 460): "$n$ = 4 amino acids", "peptide bonds: $n - 1$ = 3", "possible chains: $20^{4}$ = 160,000".

**Body:**

Drag the slider to lengthen the chain. A chain of $n$ amino acids has <b>$n - 1$ peptide bonds</b>, and $n - 1$ waters were released making it.

Each place can hold any of 20 amino acids, so there are $20^n$ possible chains. Ten amino acids already allow about 10 million million. Real proteins have hundreds. That is how 20 building blocks make every protein in your body.

**Callout (tip):** Insulin, which controls your blood sugar, is two chains of 21 and 30 amino acids: 51 in all. Change even one of them and it may stop working.

**Changes:** `− equation and second chain` · `+ a chain you can lengthen` · `+ counting panel`

**Metrics:** aa = 4 · bonds = 3 · mr = depends · seq = 160,000 (live: follow $n$; $n$ = 10: 9 bonds, $1.02 \times 10^{13}$)

**Interaction:** `slider` "Amino acids $n$", 2 to 10, start 4. Beads, end labels, the panel and the metrics aa, bonds and seq update.

### Step 7 · Folding up · insight

**Title:** From a chain to a shape

**Scene:** The chain and panel go. Three columns. Left: 7 small beads in a line (`counter`s r 12), labels "primary" and "the order of amino acids". Middle: a coil (`polygon`, open, tone `accent`) with short dashed blue `segment`s between the turns, labels "secondary" and "helix held by H-bonds". Right: the chain folded into a compact shape (`polygon`, open, tone `teal`) with tags "H-bond", "ionic", "S–S", labels "tertiary" and "the whole fold".

**Body:**

The order of amino acids is the protein's <b>primary structure</b>. The C=O of one peptide bond hydrogen-bonds to the N–H of another a few places along, so parts of the chain wind into an <b>α-helix</b> or lie side by side as a <b>β-sheet</b>: the <b>secondary structure</b>.

The whole chain then folds into a 3D shape, its <b>tertiary structure</b>. Hydrogen bonds, ionic attractions between charged side chains, S–S bridges between cysteines and oily side chains huddling away from water all hold it. The shape decides the job.

**Callout (concept):** Some proteins pack several folded chains together, a fourth level called quaternary structure. Haemoglobin is four chains.

**Changes:** `− chain and panel` · `+ primary, secondary and tertiary structure`

**Metrics:** aa = hundreds · bonds = hundreds · mr = thousands · seq = astronomical

### Step 8 · Cooking an egg · predict

**Title:** What does boiling break?

**Scene:** The three columns go. Left: the folded protein from step 7 (same id, moved to centre (200, 210)), labelled "egg-white protein, folded". Middle: a `segment` arrow labelled "100 °C". Right: a big "?" (tone `unknown`). After the reveal the "?" goes and three loose, tangled chains (`polygon`, open, tone `teal`) appear on the right, labelled "denatured: unfolded and tangled".

**Body:**

Egg white is about one-tenth protein: folded chains floating in water. When you boil it, which bonds break?

After the reveal:

<b>The weak links that hold the fold:</b> hydrogen bonds and ionic attractions. Heat makes the chain shake until they let go. The chain unfolds and tangles with its neighbours, trapping the water: the white sets. This is <b>denaturation</b>.

Acid does it too. Lemon juice in hot milk changes the charges on the side chains of the milk protein, casein, so it clumps into paneer.

**Callout (warn):** Denaturing does not break a protein into amino acids. The peptide bonds and the sequence survive; only the shape is lost. That is why a boiled egg cannot unboil, yet it feeds you as well as a raw one.

**Changes:** `− the three columns` · `+ the folded protein, heat arrow, question` · `~ (after you answer) tangled denatured chains`

**Metrics:** aa = hundreds · bonds = hundreds · mr = thousands · seq = astronomical

**Interaction:** `predict`: "When an egg white boils, which bonds break?" Choices: (a) the peptide bonds between amino acids (b) hydrogen bonds and ionic attractions that hold the fold ✔ (c) the covalent bonds inside each amino acid (d) none: the water boils away. Hint for (a): "Peptide bonds are strong covalent bonds. Boiling water cannot break them; that needs hours with hot acid, or digestive enzymes." Hint for (c): "Those are strong covalent bonds too. Cooked egg still contains every amino acid." Hint for (d): "An egg sets inside its shell, where no water can escape. The protein itself changes."

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The protein drawings go. Left: glycine as a zwitterion (same `molecule` id as steps 2–3, centre (190, 200)), labelled "glycine at pH 7". Right: `panel` "Rules" (x 335, y 60, w 440): "Amino acid: $\ce{NH2}$, $\ce{COOH}$, R on one C", "At pH 7: zwitterion $\ce{H3N+ ... COO-}$", "Peptide bond –CO–NH–: 1 water per bond", "$n$ amino acids: $n - 1$ bonds, $20^n$ chains", "Heat or acid breaks the fold, not the chain".

**Body:**

<ul class="takeaways"><li>An <b>amino acid</b> has an amine group, a carboxylic acid group, an H and a side chain R on one carbon. Twenty different R groups build your proteins.</li><li>In water near pH 7 it is a <b>zwitterion</b>, $\ce{H3N+}$ at one end and $\ce{COO-}$ at the other; acid makes it positive, alkali negative.</li><li>Amino acids join by <b>condensation</b> into <b>peptide bonds</b>, –CO–NH–, one water per bond.</li><li>A chain of $n$ amino acids has $n - 1$ peptide bonds, and there are $20^n$ possible sequences. Order matters.</li><li>Structure: <b>primary</b> (sequence), <b>secondary</b> (helix or sheet, from H-bonds), <b>tertiary</b> (the whole fold).</li><li><b>Denaturation</b> by heat or acid breaks the weak links of the fold, not the peptide bonds.</li></ul>

**Callout (next):** Next: enzymes, folded proteins whose shape lets them speed up one reaction a million-fold.

**Changes:** `− protein drawings` · `+ glycine zwitterion` · `+ recap card`

**Metrics:** aa = 1 · bonds = 0 · mr = 75 · seq = 20

## Recap

- Amino acid: $\ce{H2N-CH(R)-COOH}$; 20 kinds; all but glycine are chiral.
- Zwitterion $\ce{H3N+-CH(R)-COO-}$ near pH 7; cation in acid, anion in alkali.
- Peptide bond –CO–NH– by condensation; one $\ce{H2O}$ per bond.
- $n$ amino acids: $n - 1$ bonds; $20^n$ sequences; Gly–Ala ≠ Ala–Gly.
- Primary, secondary (α-helix, β-sheet), tertiary structure; shape decides function.
- Denaturation breaks H-bonds and ionic links, not peptide bonds.

## Practice

1. Glycine is $\ce{C2H5NO2}$. What is its $M_r$? — **Answer:** 75 — _Why:_ $2(12.0) + 5(1.0) + 14.0 + 2(16.0) = 75$.
2. A protein chain has 120 amino acids. How many peptide bonds does it have, and how many water molecules were released making it? — **Answer:** 119 and 119 — _Why:_ $n$ amino acids need $n - 1$ links, and each link releases one water.
3. How many different tripeptides can you make from glycine, alanine and serine, using each exactly once? — **Answer:** 6 — _Why:_ 3 choices for the first place, 2 for the second, 1 for the last: $3 \times 2 \times 1 = 6$.
4. Draw glycine as it is in water at pH 7, and say its overall charge. — **Answer:** $\ce{H3N+-CH2-COO-}$, overall 0 — _Why:_ the acid group has passed an $\ce{H+}$ to the amine group: one + and one − charge.
5. What is the $M_r$ of the tripeptide Gly–Gly–Ala? — **Answer:** 203 — _Why:_ $75 + 75 + 89 = 239$; two peptide bonds release $2 \times 18 = 36$; $239 - 36 = 203$ ($\ce{C7H13N3O4}$).

## Visuals needed

- `molecule` (letters): an amino acid with stable atom ids (N, central C, C, =O, O, R, H, H on N) so labels and charges switch with pH; two amino acids in one molecule that join through a C–N bond while one OH fades out.
- `phScale` with a pointer; `counter` beads with three-letter names; `polygon` (open) for the helix, the fold and tangled chains; `glass` beakers with a solid for the egg; `table`, `panel`.

## Next up

`enzymes`: a folded protein's shape makes a pocket that fits one molecule and speeds its reaction, and denaturing destroys that pocket.
