---
id: stereoisomers
module: 14-organic-foundations
title: Cis–trans and mirror-image molecules
summary: Pudina and shahi jeera owe their smells to the same molecule, carvone, with the same bonds in the same order. The difference is which way it faces in space.
level: intermediate
minutes: 10
requires: [structural-isomers, sigma-and-pi]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Cis–trans and mirror-image molecules

## Why this matters

Spearmint (pudina) and caraway (shahi jeera) smell nothing alike, yet the molecule behind each smell is carvone, $\ce{C10H14O}$, with exactly the same atoms bonded in exactly the same order. The two carvones are mirror images, like your left and right hands. Molecules that differ only in how their atoms point in space are stereoisomers, and your nose, your medicines and your food can all tell them apart.

## Goals

1. Explain why a C=C double bond can't turn, using the π bond (ticks at step 2)
2. Recognise cis and trans isomers, such as cis- and trans-but-2-ene (ticks at step 3)
3. State and justify the condition for cis–trans isomers: two different groups on each carbon of the C=C (ticks at step 4)
4. Explain chirality: four different groups give two mirror images that can't be laid on top of each other (ticks at step 6)
5. Find the chiral carbon in a molecule (ticks at step 7)

## Misconceptions this lesson fixes

- **Every molecule can twist into every shape** → turning about a C=C would break the π bond, which costs about 100 times the energy of a collision at room temperature (steps 2 and 3).
- **Every C=C gives cis and trans forms** → if one carbon carries two identical groups, swapping them changes nothing (step 4).
- **A mirror image is the same molecule** → turning the mirror image any way leaves only 2 of 4 groups matching (step 6, warn).
- **Same bonds in the same order means identical** → the two carvones have identical bonds but smell different (steps 1 and 7).

## Metrics (HUD)

| key   | label    | meaning                                                    |
| ----- | -------- | ---------------------------------------------------------- |
| mol   | Molecule | the molecule on stage                                      |
| kind  | Type     | which kind of stereoisomer it shows                        |
| check | Check    | the number being tested: π overlap, or groups that line up |

Checks (python3): carvone C: 6 ring + 1 methyl + 3 = 10; H on ring 0 + 1 + 2 + 1 + 2 (C2, C3, C4, C5, C6) + methyl 3 + =CH₂ 2 + CH₃ 3 = 14; $\ce{C10H14O}$. The wedge drawing: priorities at C5 are isopropenyl (C,C,C) > C6 (leads to C1 with O,O,C) > C4 (leads to C3 with C,C,H) > H; 1 → 2 → 3 runs clockwise with H at the back, so it is (R)-carvone, the spearmint form; its mirror image is (S)-carvone, caraway. π overlap goes as cos θ: 0° 100%, 30° 87%, 45° 71%, 60° 50%, 90° 0%. π bond about 610 − 350 = 260 kJ/mol from the mean bond enthalpies used in bond-enthalpy; collision energy at room temperature about $RT = 8.31 \times 298 = 2480$ J/mol = 2.5 kJ/mol; 260 / 2.5 ≈ 104, "about 100 times". cis-but-2-ene boils at 3.7 °C ("4 °C"), trans at 0.9 °C ("1 °C"); both $\ce{C4H8}$. Rotating the mirror-image CHFClBr about its C–H bond: 0°, 120°, 240° match the original in 2 of 4 places each. Butan-2-ol carbon 2: H, OH, CH₃, CH₂CH₃, four different groups; carbons 1 and 4 carry 3 H; carbon 3 carries 2 H. Practice: pent-2-ene yes; 2-methylbut-2-ene no; but-1-ene no; 2-chlorobutane chiral at C2; propan-2-ol not chiral; lactic acid chiral at C2.

## Storyboard

### Step 1 · Two smells · problem

**Title:** One molecule, two smells?

**Scene:** Left: carvone as a skeletal formula (`molecule` id `cvL`, a six-carbon ring with C=O at the top, a C=C, a methyl, and a side group on a wedge bond) at (210, 200). Right: its mirror image (`molecule` id `cvR`, x positions mirrored) at (590, 200). A dashed vertical `segment` at x 400 (the mirror). Under them: "carvone in pudina (spearmint)" and "carvone in shahi jeera (caraway)" (y 350), both "$\ce{C10H14O}$" (y 380, muted). A "?" (tone `unknown`) at (400, 60).

**Body:**

Pudina leaves (spearmint) and shahi jeera seeds (caraway) smell completely different. Yet the molecule behind both smells is <b>carvone</b>, $\ce{C10H14O}$, with exactly the same atoms bonded in exactly the same order.

Look closely: one drawing is the <b>mirror image</b> of the other. How can a mirror image be a different substance, with a different smell?

**Callout (concept):** The wedge-shaped bond points towards you, out of the page. A molecule is 3D; the wedge shows which way the side group points.

**Changes:** `+ carvone and its mirror image` · `+ a mirror line` · `+ what each smells of`

**Metrics:** mol = carvone · kind = ? · check = ?

### Step 2 · A bond that won't turn · explore

**Title:** Why a double bond can't twist

**Scene:** The carvones and mirror go. Left: an end-on view down a C=C bond: the front carbon's p orbital (`orbital` pz, tone `blue`, r 80) at (260, 225), and the back carbon's p orbital (`orbital` pz, tone `accent`, alpha 0.55, same centre) turned by the slider. Labels: "front carbon's p orbital" (y 345) and "back carbon's p orbital" (y 375, tone `accent`). Right: `panel` "Looking along C=C" (x 480, y 120, w 290): "twist: 0°", "π overlap: 100%", "σ bond: unchanged".

**Body:**

A C=C double bond is a σ bond plus a π bond. The π bond is the sideways overlap of a p orbital on each carbon. Here you look straight along the bond, so the two p orbitals sit one behind the other.

Drag the slider to twist the back carbon. The overlap shrinks, and at 90° it is gone: <b>the π bond is broken</b>. The σ bond lies along the axis, so twisting doesn't change it.

**Callout (insight):** Breaking the π bond costs about 260 kJ/mol. Molecules bumping into each other at room temperature carry only about 2.5 kJ/mol, about 100 times too little. So at room temperature a C=C stays put.

**Changes:** `− the carvones and mirror` · `+ two p orbitals seen end on` · `+ a twist slider` · `+ overlap card`

**Metrics:** mol = C=C bond · kind = — · check = 100% overlap (live: cos θ at 15° steps: 97%, 87%, 71%, 50%, 26%, 0%)

**Interaction:** `slider` "Twist the back carbon", 0° to 90° in steps of 15° (start 0°). The back orbital turns; the card shows the twist and the overlap (cos of the angle).

### Step 3 · Same side or opposite · predict

**Title:** Can the CH₃ groups swap sides?

**Scene:** The orbitals and card go. Left: but-2-ene as a displayed formula (`molecule` id `cis`, letters): C=C in the middle at (210, 210), a CH₃ up-left and up-right, an H down-left and down-right. Under it: "both CH₃ on the same side" (y 320). Right: an empty dashed box (`rect`, x 470–750, y 120–300) with a "?". After the reveal the box goes and the other form appears there (`molecule` id `trans`, CH₃ up-left and down-right) at (610, 210); labels under each (y 320 and 350): "cis-but-2-ene", "boils at 4 °C"; "trans-but-2-ene", "boils at 1 °C".

**Body:**

In this but-2-ene, both $\ce{CH3}$ groups are on the same side of the C=C. Could the molecule turn its right-hand carbon over, so the $\ce{CH3}$ groups end up on opposite sides, at room temperature?

After the reveal:

<b>No: it would have to break the π bond.</b> So the two arrangements can't turn into each other. They are two different molecules: <b>cis</b> (same side, from Latin "on this side") and <b>trans</b> ("across").

Both are $\ce{C4H8}$ with the same bonds in the same order, yet they boil at different temperatures. Molecules like this, differing only in how their atoms point in space, are <b>stereoisomers</b>.

**Callout (concept):** Single bonds can turn freely, so a C–C single bond never gives cis and trans forms. It takes something rigid: a double bond, or a ring.

**Changes:** `− the orbitals and card` · `+ cis-but-2-ene` · `+ an empty box` · `~ (after you answer) trans-but-2-ene appears`

**Metrics:** mol = but-2-ene · kind = ? · check = — (after the answer: kind = cis–trans)

**Interaction:** `predict`: "At room temperature, can the CH₃ groups end up on opposite sides?" Choices: (a) "Yes: the molecule twists freely about the C=C" (b) "No: it would have to break the π bond, so the two forms are different molecules" ✔ (c) "No: the CH₃ groups can never be on opposite sides". Hint for (a): "Twisting about a C=C breaks the π bond: about 260 kJ/mol, far more than room temperature supplies." Hint for (c): "They can be: that molecule exists. It just can't be made from this one by turning."

### Step 4 · When is it possible? · derive

**Title:** Two different groups on each carbon

**Scene:** Top row: but-2-ene (`molecule` id `b2`, letters) at (220, 140), label beside it (x 400). Bottom row: propene (`molecule` id `pr`, letters, right-hand carbon carrying two H) at (220, 320), label beside it (x 400). Toggle: Before: but-2-ene cis, label "cis-but-2-ene"; propene, label "propene". Swapped: on the right-hand carbon of each, the two groups swap places (they slide). But-2-ene becomes trans, label "trans-but-2-ene: new molecule" (tone `result`); propene looks the same, label "propene: the same molecule" (tone `muted`).

**Body:**

Swap the two groups on the right-hand carbon. In but-2-ene, the $\ce{CH3}$ and H change places, and you get trans-but-2-ene: a different molecule. In propene, that carbon holds two H atoms, so swapping them gives exactly the same molecule.

So cis–trans isomers need <b>two different groups on each carbon of the C=C</b>. If either carbon carries two identical groups, there is only one form.

**Callout (tip):** When the four groups are all different, chemists use E (opposite, from German "entgegen") and Z (same side, "zusammen") with priority rules. For but-2-ene, Z is cis and E is trans.

**Changes:** `− cis and trans side by side` · `+ but-2-ene and propene, one above the other` · `+ a switch: swap the groups`

**Metrics:** mol = but-2-ene · kind = cis–trans · check = 2 different groups

**Interaction:** `toggle` "Right-hand carbon": Before (start) / Swapped. The groups slide; the labels change.

### Step 5 · Mirror images · insight

**Title:** Four different groups and a mirror

**Scene:** The two rows go. Left: a carbon with four different atoms (`molecule` id `mL`, ball): H up, F to the lower left in the page, Cl on a wedge to the lower right, Br on a hashed bond down; centre (230, 215). A dashed mirror `segment` at x 400. Right: its reflection (`molecule` id `mR`, x positions mirrored) at (570, 215). Labels "a molecule" and "its mirror image" (y 350).

**Body:**

Now a carbon with four single bonds to <b>four different atoms</b>: H, F, Cl and Br. Single bonds can turn, so cis and trans don't apply. But look in the mirror.

The mirror image has the same atoms joined in the same way, like your left and right hands. A molecule that can't be laid exactly on top of its mirror image is <b>chiral</b> (from the Greek for hand), and the carbon with four different groups is a <b>chiral carbon</b>.

**Callout (concept):** The hashed bond points away from you, behind the page; the wedge comes towards you. A carbon's four bonds point to the corners of a tetrahedron.

**Changes:** `− but-2-ene and propene` · `+ a carbon with four different atoms` · `+ its mirror image`

**Metrics:** mol = CHFClBr · kind = mirror images · check = ?

### Step 6 · Try to match · prove

**Title:** Turn it all you like: it never fits

**Scene:** The mirror line and the reflected drawing go. Left: the original `mL` at (220, 215). Right: the mirror image drawn the same way round (`mR`, same bond layout as the left, but Cl and Br swapped) at (520, 215). Each ball sits in a slot: top, in-page left, wedge, hash. Turning the right molecule about its C–H bond moves F, Cl and Br round the three lower slots (they slide). Right: `panel` (x 600, y 110, w 170) "Compare": "H: matches", "F, Cl, Br: 1 of 3", "match: 2 of 4" (highlighted).

**Body:**

Here is the mirror image again, redrawn the same way round: swapping any two groups on a chiral carbon gives its mirror image. Turn it about its C–H bond, a third of a turn at a time.

Whatever you do, only <b>2 of the 4</b> groups ever line up with the original. The two molecules can't be laid on top of each other. They are different molecules, a pair called <b>enantiomers</b> (or optical isomers).

**Callout (warn):** A mirror image is not automatically the same molecule. Enantiomers have the same bonds in the same order, so you can only tell them apart in 3D: turn one and try to lay it exactly on the other.

**Changes:** `− the mirror line` · `~ the mirror image is redrawn the same way round` · `+ a switch to turn it` · `+ compare card`

**Metrics:** mol = CHFClBr · kind = enantiomers · check = 2 of 4

**Interaction:** `toggle` "Turn the right one": 0° (start) / 120° / 240°. The three lower groups slide round; the card always shows 2 of 4.

### Step 7 · Find the chiral carbon · technique

**Title:** Which carbon is chiral?

**Scene:** The two molecules and card go. Butan-2-ol as a displayed formula (`molecule` id `bol`, letters) at (290, 200): 4 carbons in a row, an H above carbon 2 and an OH below it. A dashed `circle` (r 20, muted) round each carbon to tap (`c1`–`c4`). Right: `panel` "Butan-2-ol" (x 520, y 120, w 250): "tap the chiral carbon". After the right tap, `c2` turns tone `result` and the card lists its groups: "H", "OH", "$\ce{CH3}$", "$\ce{CH2CH3}$", "4 different: chiral".

**Body:**

A chiral carbon carries four different groups. Check each carbon of butan-2-ol: look at all four things bonded to it, counting whole groups, not only the first atom. Tap the chiral carbon.

After the reveal:

Carvone has one chiral carbon too: the ring carbon holding the side group. Your nose's smell receptors are themselves chiral molecules, so they fit one carvone better than the other, like a right hand in a right glove. That is why pudina and shahi jeera smell different.

**Callout (insight):** Enantiomers boil and melt at the same temperatures. One way to tell them apart: they turn polarised light by equal amounts in opposite directions. That is why they are also called optical isomers.

**Changes:** `− the two molecules and card` · `+ butan-2-ol with a circle on each carbon` · `~ (after you find it) the chiral carbon lights up`

**Metrics:** mol = butan-2-ol · kind = ? · check = ? (after the answer: kind = chiral carbon · check = 4 different groups)

**Interaction:** `tap` "Tap the chiral carbon" (one), answer `c2`. Hint for `c1` and `c4`: "This carbon has three H atoms: three of its groups are the same." Hint for `c3`: "This carbon has two H atoms: two of its groups are the same."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Butan-2-ol and its card go. Left: the two carvones from step 1, small (spread 0.6), at (110, 200) and (290, 200), with the mirror line at x 200 and "pudina" / "shahi jeera" under them (y 300). Right: `panel` "Stereoisomers" (x 390, y 70, w 380): "Same bonds, different 3D arrangement", "C=C can't turn: cis and trans", "Needs 2 different groups on each C", "4 different groups: chiral carbon", "Mirror images: enantiomers".

**Body:**

<ul class="takeaways"><li><b>Stereoisomers</b> have the same atoms bonded in the same order, but point differently in space.</li><li>A C=C can't turn without breaking its π bond, so groups can be fixed on the same side (<b>cis</b>) or opposite sides (<b>trans</b>).</li><li>Cis–trans isomers need <b>two different groups on each carbon</b> of the C=C.</li><li>A carbon with <b>four different groups</b> is chiral: the molecule and its mirror image can't be laid on top of each other.</li><li>Mirror-image pairs are <b>enantiomers</b>: same boiling point, but they turn polarised light opposite ways and fit chiral receptors differently, like the two carvones.</li></ul>

**Callout (next):** Next: curly arrows, the chemist's way of drawing which electrons move when bonds break and form.

**Changes:** `− butan-2-ol and its card` · `+ the two carvones, small` · `+ recap card`

**Metrics:** mol = carvone · kind = enantiomers · check = 4 different groups

## Recap

- Stereoisomers: same structure (bonds and order), different arrangement in space.
- No rotation about C=C (it would break the π bond, about 260 kJ/mol), so cis and trans forms exist.
- Condition for cis–trans: each carbon of the C=C has two different groups.
- Chiral carbon: four different groups; the molecule and its mirror image are non-superimposable enantiomers.
- Enantiomers turn polarised light in opposite directions and can smell or act differently in the body.

## Practice

1. Does pent-2-ene ($\ce{CH3CH=CHCH2CH3}$) have cis and trans forms? — **Answer:** yes — _Why:_ carbon 2 carries $\ce{CH3}$ and H; carbon 3 carries $\ce{C2H5}$ and H; two different groups on each.
2. Does 2-methylbut-2-ene ($\ce{(CH3)2C=CHCH3}$) have cis and trans forms? — **Answer:** no — _Why:_ carbon 2 carries two identical $\ce{CH3}$ groups, so swapping them changes nothing.
3. Is propan-2-ol, $\ce{CH3CH(OH)CH3}$, chiral? — **Answer:** no — _Why:_ carbon 2 carries H, OH and two identical $\ce{CH3}$ groups: only three different groups.
4. Which carbon in 2-chlorobutane, $\ce{CH3CHClCH2CH3}$, is chiral? — **Answer:** carbon 2 — _Why:_ its groups are H, Cl, $\ce{CH3}$ and $\ce{CH2CH3}$, four different groups.
5. Lactic acid from curd, $\ce{CH3CH(OH)COOH}$, comes in two forms that turn polarised light in opposite directions. Explain. — **Answer:** carbon 2 is chiral — _Why:_ it carries H, OH, $\ce{CH3}$ and COOH, four different groups, so lactic acid has two enantiomers.

## Visuals needed

- `molecule`: carvone (skeletal, wedge bond) and its x-mirrored copy; but-2-ene cis and trans and propene (letters, CH₃ as atom labels) whose groups slide when swapped; CHFClBr (ball, wedge and hash bonds) with atoms that slide between slots when turned; butan-2-ol (letters).
- `orbital` pz ×2, the back one turned (`turn`, `origin`) and faded (`alpha`). `segment` (dashed): mirror lines. `circle` (dashed): tap targets. `panel`, `rect`, `text`.

## Next up

`curly-arrows`: with structures and 3D shapes in hand, you can start to show how reactions happen: curly arrows track the electrons as bonds break and form.
