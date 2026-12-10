---
id: naming-organic-compounds
module: 14-organic-foundations
title: 'IUPAC names: but-2-ene and friends'
summary: A name like but-2-ene is a set of drawing instructions. Learn to read each piece and draw exactly one molecule from it.
level: intermediate
minutes: 9
requires: [drawing-organic-molecules]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# IUPAC names: but-2-ene and friends

## Why this matters

There are millions of carbon compounds, far too many to give each one a made-up name. So chemists agreed on a system, the IUPAC names, where the name itself says how to draw the molecule. A chemist in Chennai and one in Chile reading "but-2-ene" draw the same thing. Once you can read the pieces, you can do it too.

## Goals

1. Read the stem of a name as the number of carbons in the chain (ticks at step 2)
2. Tell -ane from -ene, and place a double bond from its number (ticks at step 4)
3. Number a chain from the end that gives the lowest numbers (ticks at step 5)
4. Name branches such as methyl, and find the longest chain even when it bends (ticks at step 7)

## Misconceptions this lesson fixes

- **The number in but-2-ene counts double bonds** → the number is a position: the double bond starts at carbon 2 (step 4).
- **A molecule can be numbered from either end** → but-1-ene turned round would read "but-3-ene"; a molecule has one name, so you number from the end that gives the lowest number (step 5).
- **The longest chain is the one drawn straight** → the longest chain in step 7 turns a corner up a branch (step 7, warn).
- **A branch is the same as a double bond** → a branch is a side chain, named with -yl (methyl); a double bond is in the chain, named -ene (steps 4 and 6).

## Metrics (HUD)

| key  | label  | meaning                                   |
| ---- | ------ | ----------------------------------------- |
| n    | Chain  | carbons in the longest chain              |
| end  | Ending | -ane (all single bonds) or -ene (one C=C) |
| name | Name   | the IUPAC name                            |

Checks (python3): alkanes $C_nH_{2n+2}$: $\ce{CH4}$, $\ce{C2H6}$, $\ce{C3H8}$, $\ce{C4H10}$, $\ce{C5H12}$, $\ce{C6H14}$. Propene $\ce{C3H6}$: H per carbon 2, 1, 3. But-2-ene $\ce{CH3CH=CHCH3}$ = $\ce{C4H8}$: H 3, 1, 1, 3. But-1-ene numbered from the other end puts the double bond at carbons 3–4, so "3" > "1". 2-methylpropane: chain 3, branch on carbon 2 from either end; $\ce{C4H10}$. Step 7: 7 carbons; paths end to end: straight row 5, a–b–c–d–f–g 6, e–d–f–g 4; longest 6. Methyl on carbon 3 (from g: g1 f2 d3) or 4 (from a: a1 b2 c3 d4); lowest 3, so 3-methylhexane, $\ce{C7H16}$ ($2 \times 7 + 2 = 16$). Practice: pent-1-ene $\ce{C5H10}$; 2,3-dimethylbutane $\ce{C6H14}$; hex-3-ene from either end.

## Storyboard

### Step 1 · A name to draw · problem

**Title:** Can you draw a molecule from its name?

**Scene:** Top: the name split into pieces, big `text` (size 46): "but" (tone `blue`) at x 220, "-" , "2" (tone `accent`) at x 330, "-", "ene" (tone `teal`) at x 440, all at y 140. Under each piece a "?" (tone `unknown`, y 210) and a small question (y 245, muted): "how many C?", "where?", "which bonds?". Right: a dashed box (`rect`, x 580–760, y 100–300) with a "?" in it, labelled "the drawing".

**Body:**

A chemical supplier's list includes a gas called <b>but-2-ene</b>. Chemists anywhere in the world can draw exactly one molecule from that name, without a picture.

The name is made of pieces: "but", "2" and "ene". What does each piece tell you?

**Callout (concept):** These are <b>IUPAC names</b>, from the International Union of Pure and Applied Chemistry, which agrees the rules for chemists everywhere.

**Changes:** `+ the name in three pieces` · `+ an empty drawing box`

**Metrics:** n = ? · end = ? · name = ?

### Step 2 · The stem · explore

**Title:** The stem counts the carbons

**Scene:** The pieces and box go. Left: a straight-chain alkane as a displayed formula (`molecule`, letters) centred at (280, 150), its name below (`text` size 30, y 290) and its molecular formula (y 335). Right: `table` (x 560, y 80, columns 100 and 100): "stem | carbons", "meth- | 1", "eth- | 2", "prop- | 3", "but- | 4", "pent- | 5", "hex- | 6"; the row for the slider's value is highlighted.

**Body:**

Drag the slider to grow the chain. The first part of the name, the <b>stem</b>, counts the carbons in the chain: meth- is 1, eth- 2, prop- 3, but- 4, pent- 5 and hex- 6.

From 5 on, the stems are Greek numbers: pent- as in pentagon, hex- as in hexagon. The first four are older names; the table is there to look back at until they feel familiar.

**Callout (tip):** Every name here ends in <b>-ane</b>, because these chains have only single bonds. They are the alkanes, $C_nH_{2n+2}$.

**Changes:** `− the name pieces and box` · `+ an alkane chain` · `+ table of stems` · `+ chain-length slider`

**Metrics:** n = 4 · end = -ane · name = butane (live: n follows the slider; name = methane, ethane, propane, butane, pentane, hexane)

**Interaction:** `slider` "Carbons in the chain", 1 to 6 (start 4). The molecule, its name and formula, and the highlighted table row change.

### Step 3 · The ending · insight

**Title:** The ending tells you the bonds

**Scene:** The table and slider go. Two displayed formulas stacked on the left: propane at (250, 130) and propene (C=C between carbons 1 and 2) at (250, 300). Beside each (x 470, `text`): "propane" (size 24) and "all single bonds: -ane" (muted); "propene" and "one C=C double bond: -ene" (muted).

**Body:**

The end of the name says what kind of bonds the chain has. <b>-ane</b> means every carbon–carbon bond is single. <b>-ene</b> means there is one C=C double bond: the molecule is an alkene.

Propane and propene both have a 3-carbon chain, so both start with prop-. Propene has 2 fewer hydrogens, because the double bond uses up two of the carbons' bonds.

**Callout (concept):** Propane is a gas in LPG. Propene is the starting material for polypropene (polypropylene), the plastic of many bottle caps and chairs.

**Changes:** `− the alkane, table and slider` · `+ propane and propene, one above the other`

**Metrics:** n = 3 · end = -ene · name = propene

### Step 4 · Where is it? · predict

**Title:** Where is the double bond in but-2-ene?

**Scene:** Propane and propene go. A chain of 4 carbon letters (`molecule` id `chain`, letters, C only, 90 apart) centred at (400, 180), with numbers 1, 2, 3, 4 under the carbons (tone `muted`, y 220). The name "but-2-ene" (size 30) at (400, 90). After the reveal, the bond between carbons 2 and 3 becomes double (bond order 1 → 2), and the condensed formula "$\ce{CH3CH=CHCH3}$" (size 26) appears at (400, 300).

**Body:**

"But" means 4 carbons and "ene" means one C=C double bond. Number the carbons along the chain, 1 to 4. Where does the double bond go?

After the reveal:

<b>Between carbons 2 and 3.</b> The number gives the position of the double bond: it starts at carbon 2, so it joins carbons 2 and 3.

So but-2-ene is $\ce{CH3CH=CHCH3}$, molecular formula $\ce{C4H8}$. From the name alone, you have drawn the molecule.

**Callout (tip):** The number sits right before the part it describes: but-<b>2-ene</b> means "the ene starts at carbon 2".

**Changes:** `− propane and propene` · `+ a numbered chain of 4 carbons` · `~ (after you answer) the double bond appears between carbons 2 and 3`

**Metrics:** n = 4 · end = -ene · name = ? (after the answer: name = but-2-ene)

**Interaction:** `predict`: "In but-2-ene, the double bond is…" Choices: (a) "between carbons 1 and 2" (b) "between carbons 2 and 3" ✔ (c) "on a branch at carbon 2" (d) "two double bonds". Hint for (a): "That molecule is but-1-ene: its double bond starts at carbon 1." Hint for (c): "-ene is about a C=C inside the chain. Branches get their own name, such as methyl." Hint for (d): "The 2 is a position, not a count. A chain with two C=C bonds would end in -diene."

### Step 5 · Which end? · derive

**Title:** Why you count from the nearer end

**Scene:** The chain and condensed formula go. But-1-ene as a displayed formula (`molecule` id `b1`, double bond on the left) centred at (330, 170). Under each carbon a number (y 268, tone `accent`). Below (y 330) the name it gives. Right: `panel` (x 560, y 110, w 210) "One molecule, one name": "from the left: 1", "from the right: 3", "lowest wins: 1" (highlighted). Toggle: Number from the left: numbers 1, 2, 3, 4, name "but-1-ene" (tone `result`). Number from the right: numbers 4, 3, 2, 1, name "but-3-ene?" (tone `error`) and a note "same molecule, turned round" (muted, y 365).

**Body:**

Switch which end you count from. From the left, the double bond starts at carbon 1: but-1-ene. From the right, it starts at carbon 3: "but-3-ene". Yet nothing about the molecule has changed.

A molecule turned round on the page is still the same molecule, so it must have <b>one</b> name. Chemists agreed to number from the end that gives the <b>lowest numbers</b>. This is but-1-ene, never but-3-ene.

**Callout (warn):** Always try both ends before you write a number. If the double bond or branch is nearer the right-hand end, number from the right.

**Changes:** `− the numbered chain` · `+ but-1-ene with numbered carbons` · `+ a switch: count from the left or the right`

**Metrics:** n = 4 · end = -ene · name = but-1-ene

**Interaction:** `toggle` "Number from": the left (start) / the right. The numbers under the carbons and the name change.

### Step 6 · Branches · technique

**Title:** Naming a branch: 2-methylpropane

**Scene:** But-1-ene, its numbers and the panel go. Isobutane from the last lesson as a skeletal formula (`molecule` id `iso`): a 3-carbon zigzag with a branch line going up from the middle carbon, at (250, 250). Numbers "1", "2", "3" by the chain carbons (tone `accent`). "methyl" (tone `blue`) beside the branch end. Right: `panel` "Naming it" (x 470, y 110, w 300): "longest chain: 3 C → propane", "branch: 1 C → methyl", "branch on carbon 2", "2-methylpropane" (highlighted).

**Body:**

Remember isobutane from the last lesson? Its longest chain has 3 carbons, so its name ends in propane. The extra carbon is a <b>branch</b>: a side chain named with the stem and the ending -yl. One carbon is <b>methyl</b> ($\ce{CH3}$), two carbons ethyl.

Put the branch's position and name in front of the chain's name: <b>2-methylpropane</b>. Counting from either end, the branch is on carbon 2.

**Callout (tip):** Two of the same branch get "di": 2,2-dimethylpropane has two methyls on carbon 2. Numbers are split by commas; numbers and words by hyphens.

**Changes:** `− but-1-ene and the panel` · `+ isobutane with its chain numbered` · `+ naming card`

**Metrics:** n = 3 · end = -ane · name = 2-methylpropane

### Step 7 · The longest chain · predict

**Title:** Find the longest chain

**Scene:** Isobutane and its card go. A skeletal formula (`molecule` id `bent`) at (260, 280): a zigzag of 5 carbons in a row, with a 2-carbon branch going up from the fourth carbon. Right: `panel` (x 480, y 110, w 290) "This molecule": "carbons in all: 7", "longest chain: ?". After the reveal: a thick green line (`polygon`, open, tone `result`, alpha 0.35) traces the 6-carbon chain round the corner, numbers 1 to 6 appear along it starting from the top end, and the card shows "longest chain: 6 → hexane", "methyl on carbon 3", "3-methylhexane" (highlighted).

**Body:**

This molecule has 7 carbons. The straight row has 5. But the chain doesn't have to stay straight. Find the longest path from one end to another, without lifting your finger or going back.

After the reveal:

<b>6 carbons.</b> Start at the top of the branch, go down, and turn along the row to its far end. The one carbon left over is a methyl branch.

Numbered from the top end, the methyl sits on carbon 3; from the other end it would be on carbon 4. Lowest wins: <b>3-methylhexane</b>, $\ce{C7H16}$.

**Callout (warn):** The longest chain is not always the one drawn straight. Try every path from one end to another, and count.

**Changes:** `− isobutane and its card` · `+ a bent 7-carbon molecule` · `~ (after you answer) the longest chain lights up and is numbered`

**Metrics:** n = ? · end = -ane · name = ? (after the answer: n = 6 · name = 3-methylhexane)

**Interaction:** `input`: "Carbons in the longest chain: …" Answer 6. Hint for 5: "That's the straight row. Follow the chain round the corner and up the branch." Hint for 7: "That counts every carbon. A chain can't split: pick one path from end to end." Other: "Put your finger on one end and trace to another end without going back. Count the corners and ends you pass."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The bent molecule and card go. Left: but-2-ene as a displayed formula (`molecule`, letters) at (220, 150), with "but-2-ene" (size 28) under it at y 290 and "$\ce{CH3CH=CHCH3}$" at y 335. Right: `panel` "Reading a name" (x 415, y 70, w 365): "Stem = carbons in longest chain", "meth 1, eth 2, prop 3, but 4…", "-ane: all single · -ene: one C=C", "Number from the nearer end", "Branch first: 2-methylpropane".

**Body:**

<ul class="takeaways"><li>The <b>stem</b> counts the carbons in the longest chain: meth- 1, eth- 2, prop- 3, but- 4, pent- 5, hex- 6.</li><li>The <b>ending</b> gives the bonds: -ane all single, -ene one C=C double bond.</li><li>A <b>number</b> is a position, not a count: but-2-ene has its double bond starting at carbon 2.</li><li>Number the chain from the end that gives the <b>lowest numbers</b>, because a molecule has one name.</li><li><b>Branches</b> end in -yl (methyl, ethyl) and go in front with their position: 2-methylpropane. The longest chain may bend.</li></ul>

**Callout (next):** Next: the endings for groups like –OH and –COOH, the parts of a molecule that react.

**Changes:** `− the bent molecule and card` · `+ but-2-ene with its name` · `+ recap card`

**Metrics:** n = 4 · end = -ene · name = but-2-ene

## Recap

- Stem = number of carbons in the longest chain (meth 1, eth 2, prop 3, but 4, pent 5, hex 6).
- Ending: -ane all single bonds; -ene one C=C.
- Numbers are positions; number from the end that gives the lowest numbers.
- Branches: methyl ($\ce{CH3}$), ethyl ($\ce{C2H5}$), written first with their position; two of the same get di-.
- The longest chain can turn corners.

## Practice

1. How many carbons are in the chain of pentane, and what is its molecular formula? — **Answer:** 5; $\ce{C5H12}$ — _Why:_ pent- means 5; an alkane has $2 \times 5 + 2 = 12$ hydrogens.
2. Draw (or write the condensed formula of) pent-1-ene. — **Answer:** $\ce{CH2=CHCH2CH2CH3}$ ($\ce{C5H10}$) — _Why:_ 5 carbons, with the double bond starting at carbon 1, so between carbons 1 and 2.
3. A student names a molecule "pent-4-ene". What should it be called? — **Answer:** pent-1-ene — _Why:_ a double bond at carbons 4–5 counted from one end is at carbons 1–2 from the other; use the lowest number.
4. Name $\ce{CH3CH(CH3)CH(CH3)CH3}$: a 4-carbon chain with a methyl on carbon 2 and another on carbon 3. — **Answer:** 2,3-dimethylbutane — _Why:_ longest chain 4 (butane); two methyls, so di-, at positions 2 and 3 (the same from either end).
5. Hex-3-ene: why can't you make its number smaller by counting from the other end? — **Answer:** from either end the double bond starts at carbon 3 — _Why:_ in a 6-carbon chain, carbons 3–4 are the middle bond: from the left it starts at 3, from the right at $7 - 4 = 3$ too.

## Visuals needed

- `molecule`: straight-chain alkanes 1–6 carbons as displayed formulas (letters), propane, propene, but-1-ene and but-2-ene displayed; a 4-carbon chain of C letters whose middle bond order tweens 1 → 2; isobutane and the bent 7-carbon molecule as skeletal formulas.
- `table`: stems and carbon counts, a highlighted row. `panel`: working and recap. `text`: name pieces, numbers by the carbons. `rect` (dashed): the empty drawing box. `polygon` (open, thick, translucent): the longest chain traced.

## Next up

`functional-groups`: names also end in -ol, -al, -one or -oic acid; each ending marks a group of atoms that decides how the molecule reacts.
