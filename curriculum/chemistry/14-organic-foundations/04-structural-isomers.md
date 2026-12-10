---
id: structural-isomers
module: 14-organic-foundations
title: Same formula, different molecule
summary: Butane and isobutane are both C4H10, yet one boils at −0.5 °C and the other at −12 °C. Meet isomers, and learn to find every one without counting any twice.
level: intermediate
minutes: 9
requires: [naming-organic-compounds]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Same formula, different molecule

## Why this matters

An LPG cylinder holds two gases with the same formula, $\ce{C4H10}$, that boil at different temperatures. A molecular formula only counts atoms; it doesn't say how they are joined. Molecules with the same formula but different structures are isomers, and they explain why one formula can stand for a liquid, a gas, an alcohol or something else entirely.

## Goals

1. Explain what structural isomers are, using butane and 2-methylpropane (ticks at step 2)
2. Find all the isomers of $\ce{C5H12}$ (ticks at step 3)
3. Show that a bent or turned chain is the same molecule, not a new isomer (ticks at step 4)
4. Tell chain, position and functional group isomers apart (ticks at step 5)
5. Explain why branched isomers boil lower, and list the isomers of $\ce{C6H14}$ in an orderly way (ticks at step 7)

## Misconceptions this lesson fixes

- **Same formula means same substance** → butane and 2-methylpropane are both $\ce{C4H10}$ but boil 11 °C apart (steps 1 and 2).
- **Bending a chain on paper makes a new isomer** → straightening it changes no bond; a molecule is defined by what is joined to what (step 4, warn).
- **Isomers only differ in branching** → the –OH can move (propan-1-ol, propan-2-ol), or the atoms can form a different family (ethanol, methoxymethane) (step 5).
- **A bigger, bushier molecule boils higher** → the most branched pentane boils lowest, because compact molecules touch each other less (step 6).

## Metrics (HUD)

| key | label    | meaning                                         |
| --- | -------- | ----------------------------------------------- |
| f   | Formula  | the molecular formula being explored            |
| iso | Isomers  | how many different structures are shown         |
| bp  | Boils at | boiling point(s) of the molecules shown (1 atm) |

Checks (python3): butane and 2-methylpropane both C4 H10 (2-methylpropane: 3 + 1 + 3 + 3). Boiling points (1 atm, measured): butane −0.5 °C, 2-methylpropane −11.7 °C ("−12 °C"), difference about 11 °C. Pentane 36.1, 2-methylbutane 27.8, 2,2-dimethylpropane 9.5 °C ("36, 28, 10 °C"). Propan-1-ol 97.2, propan-2-ol 82.6 ("97, 83 °C"); both $\ce{C3H8O}$. Ethanol 78.4 ("78 °C"), methoxymethane −24 °C; both $\ce{C2H6O}$. Hexane isomers $\ce{C6H14}$: hexane 68.7, 2-methylpentane 60.3, 3-methylpentane 63.3, 2,2-dimethylbutane 49.7, 2,3-dimethylbutane 58.0 °C; 1 + 2 + 2 = 5 isomers; a longest chain of 3 would need branches on its middle carbon, but then a 4-carbon chain runs through a branch, so none. Practice: $\ce{C4H9Cl}$ has 4 structural isomers; $\ce{C3H6O}$ propanal and propanone; butan-1-ol, butan-2-ol, 2-methylpropan-1-ol, 2-methylpropan-2-ol (4 alcohols of $\ce{C4H10O}$).

## Storyboard

### Step 1 · Two gases, one formula · problem

**Title:** Same formula, different boiling points

**Scene:** Two ball-and-stick molecules (`molecule`, ball): butane (id `bu`, a zigzag) at (210, 190) and 2-methylpropane (id `ib`, a Y) at (580, 190). Under each: its name (y 300), "$\ce{C4H10}$" (y 332) and "boils at −0.5 °C" / "boils at −12 °C" (y 362, muted). A "?" (tone `unknown`) between them at (395, 190).

**Body:**

Your LPG cylinder holds two gases with exactly the same formula, $\ce{C4H10}$: 4 carbon atoms and 10 hydrogen atoms each. Butane boils at −0.5 °C. Its partner, 2-methylpropane (isobutane), boils at −12 °C.

If they are made of the same atoms, <b>how can they be different substances?</b>

**Callout (concept):** Boiling points here are at normal air pressure (1 atm). Both are gases at room temperature; under pressure in the cylinder they are liquid.

**Changes:** `+ butane and 2-methylpropane as ball-and-stick models` · `+ their formulas and boiling points`

**Metrics:** f = $\ce{C4H10}$ · iso = ? · bp = −0.5 °C, −12 °C

### Step 2 · Joined differently · explore

**Title:** Same atoms, joined differently

**Scene:** The ball models give way to one displayed formula (letters) at (300, 200): butane (id `chainM`) or 2-methylpropane (id `branchM`). Under it, its name (y 330). Right: `panel` "Count the atoms" (x 520, y 120, w 250): "carbon: 4", "hydrogen: 10", "formula: $\ce{C4H10}$", and the last line "chain of 4" or "chain of 3 + a branch" (highlighted).

**Body:**

Switch between the two. Count the atoms: both have 4 carbons and 10 hydrogens. What differs is <b>which atom is joined to which</b>. In butane the 4 carbons form one chain; in 2-methylpropane, 3 form a chain and the fourth is a branch.

Molecules with the same molecular formula but different structures are <b>isomers</b>. When the atoms are joined in a different order, they are <b>structural isomers</b>.

**Callout (insight):** A molecular formula is only a count of atoms. A displayed or skeletal formula is what tells you the molecule.

**Changes:** `− the ball models` · `+ one displayed formula` · `+ atom-count card` · `+ a switch: chain or branched`

**Metrics:** f = $\ce{C4H10}$ · iso = 2 · bp = −0.5 °C (live: branched: bp = −12 °C)

**Interaction:** `toggle` "Molecule": butane (start) / 2-methylpropane. The displayed formula, the name and the card's last line change.

### Step 3 · Five carbons · predict

**Title:** How many isomers does C₅H₁₂ have?

**Scene:** The displayed formula and card go. Three slots in a row (centres x 140, 400, 660, y 170). The first holds pentane (skeletal zigzag, id `p1`) with "pentane" under it (y 270). The other two hold a "?" each (tone `unknown`). After the reveal: 2-methylbutane (id `p2`) and 2,2-dimethylpropane (id `p3`, a cross) fill them, with names (y 270) and boiling points under all three (y 300): "36 °C", "28 °C", "10 °C".

**Body:**

Now try 5 carbons and 12 hydrogens. Pentane is a straight chain of 5. How many different molecules can you build from $\ce{C5H12}$, counting pentane? Try branches in different places, and name each one to check for repeats.

After the reveal:

<b>3.</b> A chain of 5: pentane. A chain of 4 with a methyl on carbon 2: 2-methylbutane. A chain of 3 with two methyls on carbon 2: 2,2-dimethylpropane.

A methyl on carbon 3 of butane is the same as on carbon 2, counted from the other end. So there is no fourth.

**Callout (concept):** The number grows fast: 5 isomers for 6 carbons, 9 for 7, and 75 for 10. That is one reason there are so many carbon compounds.

**Changes:** `− the displayed formula and card` · `+ pentane and two empty slots` · `~ (after you answer) the other two isomers appear`

**Metrics:** f = $\ce{C5H12}$ · iso = ? · bp = 36 °C (after the answer: iso = 3 · bp = 36, 28, 10 °C)

**Interaction:** `predict`: "How many structural isomers does $\ce{C5H12}$ have?" Choices: (a) "2" (b) "3" ✔ (c) "4" (d) "5". Hint for (a): "There's one more: put two methyl branches on the same carbon." Hint for (c): "Two of your drawings are the same molecule. Name each one; a repeat gets the same name." Hint for (d): "Bending the chain doesn't make a new molecule. Name each drawing and cross out repeats."

### Step 4 · Bending isn't new · prove

**Title:** A bent chain is the same molecule

**Scene:** The other isomers go; pentane (id `p1`, skeletal) moves to (300, 230), drawn larger. Its carbons are numbered 1–5 (tone `accent`). A slider bends it from a straight zigzag (0) to an arch (1): the bond angles turn while every bond keeps its length. Right: `panel` (x 520, y 110, w 250) "Still pentane": "bonds: 1–2, 2–3, 3–4, 4–5", "no bond made or broken", "longest chain: 5".

**Body:**

Drag the slider to bend the chain. However you curl it, carbon 1 is joined to 2, 2 to 3, 3 to 4 and 4 to 5. No bond is made or broken, so it is <b>the same molecule</b>: pentane.

That is what decides whether two drawings are isomers: <b>which atoms are bonded to which</b>, not how the drawing looks. A real pentane molecule flexes like this all the time, because single bonds can turn.

**Callout (warn):** Don't count a chain drawn bent, or turned over, as a new isomer. Find its longest chain and name it: two drawings with the same name are the same molecule.

**Changes:** `− the other two isomers` · `~ pentane grows and is numbered` · `+ a slider that bends the chain` · `+ "still pentane" card`

**Metrics:** f = $\ce{C5H12}$ · iso = 1 · bp = 36 °C

**Interaction:** `slider` "Bend the chain", 0 to 1 in steps of 0.25 (start 0). The chain's bond angles change; the numbers move with the carbons.

### Step 5 · Three kinds · explore

**Title:** Three ways to be an isomer

**Scene:** Pentane and card go. Top: `text` "both $\ce{…}$" naming the shared formula (y 60). Two displayed formulas (letters) side by side at (210, 200) and (570, 200), names under them (y 320), and a caption at the bottom (y 385, muted). Toggle: Chain: butane / 2-methylpropane, "both $\ce{C4H10}$", "the carbon chain is branched differently". Position: propan-1-ol / propan-2-ol, "both $\ce{C3H8O}$", "the same group in a different place". Functional group: ethanol / methoxymethane, "both $\ce{C2H6O}$", "different families: an alcohol and an ether".

**Body:**

Switch between three kinds of structural isomer. <b>Chain isomers</b> have different carbon skeletons. <b>Position isomers</b> have the same group on a different carbon: the –OH of propan-1-ol is on an end carbon, that of propan-2-ol on the middle one.

<b>Functional group isomers</b> are in different families. Ethanol has –OH; methoxymethane has an O between two carbons. Same atoms, yet they react quite differently.

**Callout (concept):** Methoxymethane is an ether. It boils at −24 °C, while ethanol boils at 78 °C, because only ethanol's –OH lets its molecules hold on to each other strongly.

**Changes:** `− pentane and card` · `+ a pair of isomers side by side` · `+ a switch between three kinds`

**Metrics:** f = $\ce{C4H10}$ · iso = 2 · bp = −0.5 °C, −12 °C (live: position: $\ce{C3H8O}$ · 97 °C, 83 °C; functional group: $\ce{C2H6O}$ · 78 °C, −24 °C)

**Interaction:** `toggle` "Kind": Chain (start) / Position / Functional group. The pair, the shared formula and the caption change.

### Step 6 · Branches boil lower · insight

**Title:** Why branched isomers boil lower

**Scene:** The pair goes. The three pentane isomers (skeletal) along the top at x 150, 400, 650, y 100, names under them (y 165). Under each a bar (`rect`, tone `accent`, width 80) rising from a baseline at y 400, height 5 × boiling point: 180, 140, 50; its boiling point above it ("36 °C", "28 °C", "10 °C").

**Body:**

All three are $\ce{C5H12}$, with the same mass. Yet the more branched the molecule, the <b>lower it boils</b>: 36 °C, 28 °C, 10 °C.

Boiling means pulling molecules apart from each other. Long chains lie side by side and touch along their whole length, so they hold on more. A compact, ball-shaped molecule touches its neighbours at only a few points, so it lets go more easily.

**Callout (tip):** The pulls between molecules get their own lesson later. For now: more surface in contact, more pull, higher boiling point.

**Changes:** `− the pair of isomers` · `+ the three pentane isomers` · `+ boiling-point bars`

**Metrics:** f = $\ce{C5H12}$ · iso = 3 · bp = 36, 28, 10 °C

### Step 7 · Finding them all · technique

**Title:** All five isomers of C₆H₁₄

**Scene:** The bars and pentanes go. Left: the isomers whose longest chain matches the slider, as skeletal formulas at (150, 200) and (420, 200) (one isomer at (280, 200) for chain 6), names under them (y 300) and boiling points (y 328, muted). Right: `panel` "Longest chain" (x 575, y 110, w 195): "6: hexane", "5: two isomers", "4: two isomers", "3: none", "total: 5"; the line for the slider's value is highlighted.

**Body:**

To find every isomer without repeats, work down by the length of the longest chain. Slide from 6 to 4. A chain of 6 gives hexane. A chain of 5 leaves one methyl, on carbon 2 or carbon 3.

A chain of 4 leaves two methyls: both on carbon 2, or one on carbon 2 and one on carbon 3. A chain of 3 can't work, because any branch would make a longer chain. <b>Total: 5.</b>

**Callout (tip):** Name every isomer you draw. If two drawings get the same name, cross one out.

**Changes:** `− the bars and pentanes` · `+ the isomers for one chain length` · `+ "longest chain" card` · `+ a chain-length slider`

**Metrics:** f = $\ce{C6H14}$ · iso = 1 · bp = 69 °C (live: chain 5: iso = 2 · bp = 60, 63 °C; chain 4: iso = 2 · bp = 50, 58 °C)

**Interaction:** `slider` "Longest chain", 4 to 6 (start 6). The isomers shown and the highlighted line change.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The hexane isomers and card go. Left: butane (id `bk`) at (160, 130) and 2-methylpropane (id `ik`) at (160, 320) as small skeletal formulas, with "$\ce{C4H10}$" between them (y 225). Right: `panel` "Isomers" (x 340, y 70, w 430): "Same molecular formula, different structure", "Decided by which atoms are bonded", "Bending or turning: same molecule", "Kinds: chain, position, functional group", "More branching: lower boiling point".

**Body:**

<ul class="takeaways"><li><b>Structural isomers</b> have the same molecular formula but their atoms are joined in a different order.</li><li>What counts is <b>which atoms are bonded to which</b>; a chain drawn bent or turned round is the same molecule. Name each drawing to spot repeats.</li><li>Three kinds: <b>chain</b> (butane, 2-methylpropane), <b>position</b> (propan-1-ol, propan-2-ol) and <b>functional group</b> (ethanol, methoxymethane).</li><li>Isomers are different substances: more branching means less contact between molecules and a lower boiling point.</li><li>To find them all, work down by the longest chain: $\ce{C5H12}$ has 3 isomers, $\ce{C6H14}$ has 5.</li></ul>

**Callout (next):** Next: molecules with the same bonds in the same order that still differ, because their atoms point different ways in space.

**Changes:** `− the hexane isomers and card` · `+ butane and 2-methylpropane, small` · `+ recap card`

**Metrics:** f = $\ce{C4H10}$ · iso = 2 · bp = −0.5 °C, −12 °C

## Recap

- Structural isomers: same molecular formula, atoms joined differently.
- A molecule is defined by its bonds, not by the shape of the drawing.
- Chain isomers, position isomers, functional group isomers.
- More branching → smaller contact area → lower boiling point.
- $\ce{C4H10}$: 2 isomers; $\ce{C5H12}$: 3; $\ce{C6H14}$: 5 (work down by longest chain).

## Practice

1. Are butane and 2-methylpropane isomers? Explain. — **Answer:** yes — _Why:_ both are $\ce{C4H10}$, but butane has a 4-carbon chain and 2-methylpropane a 3-carbon chain with a methyl branch.
2. Which kind of isomer are propanal ($\ce{CH3CH2CHO}$) and propanone ($\ce{CH3COCH3}$)? — **Answer:** functional group isomers — _Why:_ both are $\ce{C3H6O}$, but one is an aldehyde and the other a ketone.
3. A student draws pentane in an L shape and says it is a new isomer. Is it? — **Answer:** no — _Why:_ its longest chain is still 5 carbons joined 1–2–3–4–5; no bond has changed, so it is pentane.
4. How many structural isomers does $\ce{C4H9Cl}$ have? — **Answer:** 4 — _Why:_ on butane the Cl can be on an end carbon (1-chlorobutane) or a middle carbon (2-chlorobutane); on 2-methylpropane, on an end carbon (1-chloro-2-methylpropane) or the centre carbon (2-chloro-2-methylpropane).
5. Which boils higher, hexane or 2,2-dimethylbutane, and why? — **Answer:** hexane (69 °C against 50 °C) — _Why:_ both are $\ce{C6H14}$; the straight chain touches its neighbours along more of its length, so the pull between molecules is stronger.

## Visuals needed

- `molecule`: butane and 2-methylpropane (ball, displayed and skeletal); pentane, 2-methylbutane, 2,2-dimethylpropane, the five hexane isomers (skeletal); propan-1-ol, propan-2-ol, ethanol, methoxymethane (displayed). Pentane bent by a slider: positions rebuilt from bond angles so bonds keep their length.
- `rect`: boiling-point bars. `panel`: atom counts, "still pentane", longest-chain list, recap. `text`: names, numbers, boiling points.

## Next up

`stereoisomers`: some molecules have the same bonds in the same order but differ in how their atoms are arranged in space: cis and trans, and mirror images.
