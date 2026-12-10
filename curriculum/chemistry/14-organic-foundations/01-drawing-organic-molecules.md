---
id: drawing-organic-molecules
module: 14-organic-foundations
title: 'Drawing organic molecules: skeletal formulas'
summary: Chemists draw the gas in an LPG cylinder as three lines in a zigzag. Learn to see every carbon and hydrogen atom hiding in that drawing.
level: intermediate
minutes: 8
requires: [hydrocarbons, lewis-structures]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Drawing organic molecules: skeletal formulas

## Why this matters

Open any organic chemistry book and the molecules have no letters: only zigzags, corners and the odd OH. That is the skeletal formula, the way every chemist draws carbon compounds, from LPG to medicines. Once you can read it, a drawing that looks like doodling turns into an exact list of atoms.

## Goals

1. Draw a molecule as a displayed formula and count its molecular formula (ticks at step 2)
2. Switch between displayed, condensed, skeletal and ball-and-stick formulas of the same molecule (ticks at step 3)
3. Read a skeletal formula: every end and corner is a carbon, and H = 4 − bonds (ticks at step 4)
4. Count hydrogens on branches and double bonds, and read atoms written into a skeletal formula (ticks at step 7)

## Misconceptions this lesson fixes

- **A skeletal formula leaves atoms out of the molecule** → the H atoms are only left off the drawing; the rule H = 4 − bonds puts every one back (steps 4 and 5).
- **The ends of the lines are hydrogen atoms** → every end and corner is a carbon; the hydrogens on it are not drawn (step 7, warn).
- **Every carbon carries 2 or 3 hydrogens** → a carbon with 3 lines has room for only 1 H (step 5); a double line counts as 2 bonds (step 6).
- **Different drawings are different molecules** → the four kinds of formula all describe the same atoms joined in the same order (step 3).

## Metrics (HUD)

| key | label     | meaning                                  |
| --- | --------- | ---------------------------------------- |
| C   | Carbons   | number of carbon atoms in the molecule   |
| H   | Hydrogens | number of hydrogen atoms in the molecule |
| f   | Formula   | molecular formula: how many of each atom |

Checks (python3): butane: ends 3 + 3, corners 2 + 2 = 10 H, $\ce{C4H10}$ (alkane $C_nH_{2n+2}$: $2 \times 4 + 2 = 10$); 14 atoms. Isobutane: 3 + 3 + 3 + (4 − 3) = 10 H, $\ce{C4H10}$. But-1-ene: C1 4 − 2 = 2, C2 4 − 3 = 1, C3 4 − 2 = 2, C4 4 − 1 = 3: 8 H, $\ce{C4H8}$ ($C_nH_{2n}$). Ethanol: 3 + 2 on carbon + 1 on oxygen = 6 H, $\ce{C2H6O}$, written $\ce{C2H5OH}$. Practice: hexane 3 + 3 + 4 × 2 = 14, $\ce{C6H14}$; propane $\ce{C3H8}$; cyclohexane 6 × 2 = 12, $\ce{C6H12}$; propan-1-ol 3 + 2 + 2 + 1 = 8 H, $\ce{C3H8O}$. Bond angle in a carbon chain about 109.5°.

## Storyboard

### Step 1 · A zigzag of gas · problem

**Title:** Where are the atoms in this zigzag?

**Scene:** Left: butane as a skeletal formula (`molecule` id `bu`, mode skeletal, three lines in a zigzag) centred at (260, 220), drawn large. Under it `text` "skeletal formula" (muted). A big "?" (tone `unknown`) above right of the zigzag. Right: `panel` "Butane, a gas in LPG" (x 470, y 130, w 290): "carbon atoms: ?", "hydrogen atoms: ?".

**Body:**

The gas in an LPG cylinder is mostly butane and propane. In a chemistry book, butane is drawn like this: <b>three short lines in a zigzag</b>, with no letters at all.

Yet a butane molecule is made of carbon and hydrogen atoms. Where are they in this drawing, and how many are there?

**Callout (concept):** This drawing is called a <b>skeletal formula</b>. Chemists use it because big molecules become much quicker to draw and to read.

**Changes:** `+ butane as a zigzag` · `+ "how many?" card`

**Metrics:** C = ? · H = ? · f = ?

### Step 2 · Every atom drawn · explore

**Title:** Butane with every atom drawn

**Scene:** The zigzag `bu` unfolds into a displayed formula (mode letters): 4 C in a row (70 apart) at (260, 225), an H above and below each C, and one more H at each end. The caption becomes "displayed formula". The panel becomes "Count the bonds": "each C: 4 bonds", "each H: 1 bond", "$\ce{C4H10}$" (highlighted). The "?" goes.

**Body:**

Here is the same molecule with every atom and every bond drawn. This is a <b>displayed formula</b>. There are 4 carbon atoms in a chain, and 10 hydrogen atoms around them.

Count the lines at each atom. Every carbon has exactly 4 bonds, and every hydrogen has 1. You saw why with Lewis structures: carbon has 4 outer electrons to share, and hydrogen has 1.

**Callout (tip):** Counting the atoms gives the <b>molecular formula</b>: $\ce{C4H10}$, 4 carbons and 10 hydrogens.

**Changes:** `~ the zigzag unfolds into every atom and bond` · `~ caption: displayed formula` · `~ the card counts bonds`

**Metrics:** C = 4 · H = 10 · f = $\ce{C4H10}$

### Step 3 · Four ways to draw · explore

**Title:** Four ways to write one molecule

**Scene:** The panel goes. `bu` sits in the middle (centre (400, 200)). A caption (y 345) and a second line (y 378) under it name the drawing. Toggle: Displayed: letters, every H drawn; caption "Displayed formula", "every atom and every bond". Condensed: the molecule fades out and `text` "$\ce{CH3CH2CH2CH3}$" (size 34) appears; caption "Condensed formula", "each C written with its H atoms". Skeletal: the atoms slide into a zigzag, H hidden; caption "Skeletal formula", "only the carbon chain is drawn". Ball-and-stick: balls (C dark, H white) on the zigzag with the H around each C; caption "Ball-and-stick model", "atoms as balls, bonds as sticks".

**Body:**

Switch between the four ways chemists write butane. Each one describes the <b>same molecule</b>: the same 14 atoms joined in the same order.

The displayed formula shows every bond. The condensed formula writes each carbon followed by its hydrogens. The skeletal formula keeps only the carbon chain. Ball-and-stick is a model you could build.

**Callout (concept):** A condensed formula (some books call it a structural formula) is read left to right: $\ce{CH3CH2CH2CH3}$ is a $\ce{CH3}$, then two $\ce{CH2}$, then a $\ce{CH3}$.

**Changes:** `− the card` · `~ the molecule moves to the middle` · `+ a switch between four drawings`

**Metrics:** C = 4 · H = 10 · f = $\ce{C4H10}$

**Interaction:** `toggle` "Drawing": Displayed (start) / Condensed / Skeletal / Ball-and-stick. The molecule changes mode and its atoms slide; the captions change.

### Step 4 · Reading the zigzag · derive

**Title:** Why a skeletal formula hides nothing

**Scene:** `bu` returns to a skeletal zigzag, larger, centred at (280, 220). At each carbon a small `text`: "3 H" under the left end, "2 H" over the first corner, "2 H" under the second corner, "3 H" over the right end (tone `accent`). Right: `panel` "Reading it" (x 490, y 110, w 280): "end or corner = 1 carbon", "H on a C = 4 − lines", "end: 4 − 1 = 3 H", "corner: 4 − 2 = 2 H", "3 + 2 + 2 + 3 = 10" (highlighted).

**Body:**

Two rules turn the zigzag back into atoms. <b>Every end and every corner of a line is a carbon atom.</b> Each carbon makes 4 bonds, so any bond that isn't drawn goes to a hydrogen.

So the number of H on a carbon is 4 minus the lines meeting there. An end has 1 line, so it carries 3 H. A corner has 2 lines, so 2 H. For butane: 3 + 2 + 2 + 3 = 10. Nothing is missing; the hydrogens are only left off the drawing.

**Callout (insight):** Why a zigzag? A carbon's four bonds point as far apart as they can, about 109.5° apart, so a real carbon chain does zigzag. The drawing is the true shape, flattened onto the page.

**Changes:** `− the switch and captions` · `~ the molecule becomes a large zigzag` · `+ H count at each carbon` · `+ the two rules`

**Metrics:** C = 4 · H = 10 · f = $\ce{C4H10}$

### Step 5 · A branch · predict

**Title:** How many hydrogens does this one hide?

**Scene:** The zigzag and its labels go. Left: a skeletal formula shaped like a Y (`molecule` id `iso`): a centre carbon at (250, 225) with three lines, up and to the lower left and lower right. A "?" (tone `unknown`) beside each end and under the centre. Right: `panel` "Isobutane" (x 470, y 130, w 290): "carbons: 4", "hydrogens: ?". After the reveal the "?"s become "3 H", "3 H", "3 H" and "1 H", and the card's last line becomes "3 + 3 + 3 + 1 = 10" (highlighted).

**Body:**

LPG also contains a gas called isobutane. Its skeletal formula has three lines meeting at one corner. Use the rule at every carbon: H = 4 − the lines meeting there.

After the reveal:

<b>10.</b> The three ends carry 3 H each. The centre carbon already has 3 lines, so it has room for only 4 − 3 = 1 H. That makes 3 + 3 + 3 + 1 = 10.

So isobutane is $\ce{C4H10}$, the same formula as butane, but with its atoms joined in a different way. A later lesson looks at molecules like this pair.

**Callout (concept):** A branch is drawn as a line coming off a corner. Its end is a carbon too, like every line end.

**Changes:** `− the butane zigzag and the rules` · `+ isobutane, shaped like a Y` · `~ (after you answer) the H counts fill in`

**Metrics:** C = 4 · H = ? · f = ? (after the answer: H = 10 · f = $\ce{C4H10}$)

**Interaction:** `predict`: "How many hydrogen atoms does isobutane have?" Choices: (a) "8" (b) "10" ✔ (c) "12" (d) "None: no H is drawn". Hint for (a): "You gave every carbon 2 H. Each end has only 1 line, so it carries 3 H." Hint for (c): "The centre carbon has 3 lines to other carbons, so it has room for only 1 H, not 3." Hint for (d): "Skeletal formulas leave the H atoms on carbon off the drawing, but they are still in the molecule."

### Step 6 · Double bonds · explore

**Title:** A double line counts as two bonds

**Scene:** Isobutane and its card go. A skeletal zigzag of 4 carbons with a double line between the first two (`molecule` id `ene`), centred at (280, 220), the same size as in step 4. A dashed `circle` (r 18, muted) round each carbon: the tap targets. Right: `panel` "Count bonds, not lines" (x 490, y 130, w 280): "double line = 2 bonds", "H on a C = 4 − bonds", and, once all four are tapped, "2 + 1 + 2 + 3 = 8" (highlighted). Each tapped carbon shows its count: "2 H", "1 H", "2 H", "3 H" (tone `accent`).

**Body:**

This molecule is an alkene: 4 carbons with one C=C double bond, drawn as a <b>double line</b>. A double bond uses 2 of a carbon's 4 bonds.

Tap each carbon to see how many hydrogens it carries. The carbon at the end of the double bond has 2 bonds used, so 2 H. Its neighbour has 3 bonds used, so only 1 H.

**Callout (tip):** Count bonds, not lines on the page: a double line counts as 2. Every alkene has 2 fewer H than the alkane with the same carbons: $\ce{C4H8}$, not $\ce{C4H10}$.

**Changes:** `− isobutane and its card` · `+ an alkene zigzag with a double line` · `~ each carbon shows its H count when tapped`

**Metrics:** C = 4 · H = ? · f = ? (when all four are tapped: H = 8 · f = $\ce{C4H8}$)

**Interaction:** `tap` "Tap each carbon" (many): the four circles. Each tapped carbon shows its H count; when all four are tapped, the card adds the total and the metrics fill in.

### Step 7 · Other atoms · insight

**Title:** Other atoms are always written in

**Scene:** The alkene, circles and card go. Left: ethanol as a displayed formula (`molecule` id `ethD`, letters, preset `ethanol`, bond length 60) centred at (220, 210), labelled "displayed" underneath. Right: ethanol as a skeletal formula (`molecule` id `ethS`): two carbons in a zigzag ending in "OH", at (580, 215), labelled "skeletal". An arrow (`segment`) from left to right. Bottom: `text` "ethanol, $\ce{C2H5OH}$".

**Body:**

Ethanol, the alcohol in hand sanitiser, contains an oxygen atom. In a skeletal formula, <b>every atom that isn't carbon is written as its symbol</b>, together with any H atoms on it.

So ethanol's zigzag is 2 carbons, then OH. The 5 hydrogens on carbon are left off the drawing; the hydrogen on oxygen is written. Its molecular formula is $\ce{C2H6O}$, usually written $\ce{C2H5OH}$ to show the OH.

**Callout (warn):** The commonest slip: counting the ends of lines as hydrogen atoms. A line end is always a carbon, unless a symbol is written there, and the hydrogens on it are not drawn at all.

**Changes:** `− the alkene, circles and card` · `+ ethanol drawn two ways`

**Metrics:** C = 2 · H = 6 · f = $\ce{C2H6O}$

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Ethanol's displayed formula and the arrow go. Left column, three small skeletal formulas with their molecular formulas beside them: butane `bu` at (110, 100), isobutane `iso` at (110, 230), ethanol `ethS` at (110, 355), each with its formula at x 270. Right: `panel` "Rules" (x 370, y 80, w 400): "End or corner of a line = a carbon", "C makes 4 bonds; H fills the rest", "H on a carbon = 4 − bonds drawn", "A double line counts as 2 bonds", "Other atoms (O, N, Cl…) are written".

**Body:**

<ul class="takeaways"><li>A <b>displayed formula</b> shows every atom and bond; a <b>condensed formula</b> such as $\ce{CH3CH2CH2CH3}$ writes each carbon with its hydrogens; the <b>molecular formula</b> such as $\ce{C4H10}$ counts the atoms.</li><li>In a <b>skeletal formula</b>, every end and every corner of a line is a carbon atom.</li><li>Carbon makes 4 bonds, so the H on a carbon = 4 − the bonds drawn there. The H on carbon are left off the drawing, never out of the molecule.</li><li>A double line counts as 2 bonds.</li><li>Atoms other than C, and any H on them, are written in: ethanol ends in OH.</li></ul>

**Callout (next):** Next: how a name such as but-2-ene tells you exactly what to draw.

**Changes:** `− displayed ethanol and the arrow` · `+ butane, isobutane and ethanol, small` · `+ recap card`

**Metrics:** C = 4 · H = 10 · f = $\ce{C4H10}$

## Recap

- Displayed formula: every atom and bond. Condensed: $\ce{CH3CH2CH2CH3}$. Molecular: $\ce{C4H10}$. Skeletal: only the carbon lines.
- Every end and corner of a skeletal line is a carbon atom.
- H on a carbon = 4 − bonds drawn at it (a double line counts as 2).
- Atoms other than carbon, and the H on them, are always written.
- A carbon chain really zigzags: its bonds are about 109.5° apart.

## Practice

1. A skeletal formula is a zigzag of 5 lines in a row, with no branches. What is its molecular formula? — **Answer:** $\ce{C6H14}$ (hexane) — _Why:_ 5 lines join 6 carbons; the 2 ends carry 3 H each and the 4 corners 2 H each: 3 + 3 + 4 × 2 = 14.
2. Propane is a zigzag of 2 lines. Write its condensed and molecular formulas. — **Answer:** $\ce{CH3CH2CH3}$; $\ce{C3H8}$ — _Why:_ two ends with 3 H and a corner with 2 H: 3 + 2 + 3 = 8.
3. In a skeletal formula, 3 lines meet at one carbon. How many hydrogens are on that carbon? — **Answer:** 1 — _Why:_ carbon makes 4 bonds; 3 are drawn, so 4 − 3 = 1 goes to hydrogen.
4. Cyclohexane is drawn as a hexagon: 6 lines in a closed ring, no ends. What is its molecular formula? — **Answer:** $\ce{C6H12}$ — _Why:_ 6 corners, each with 2 lines, so each carbon has 2 H: 6 × 2 = 12.
5. A skeletal formula is a zigzag of 2 lines with "OH" written at the right-hand end. Write its molecular formula. — **Answer:** $\ce{C3H8O}$ ($\ce{CH3CH2CH2OH}$) — _Why:_ 3 carbons: the left end has 3 H, the middle corner 2 H, the carbon next to OH has 2 lines (to C and to O) so 2 H, plus the H on oxygen: 3 + 2 + 2 + 1 = 8.

## Visuals needed

- `molecule`: one butane (14 atoms, stable atom order) whose positions and mode change between displayed (letters), skeletal and ball-and-stick, so atoms slide between drawings; skeletal mode hides H on carbon. Isobutane and the alkene as carbon-only skeletal specs (double bond order 2). Ethanol preset in letters mode, and a 3-atom skeletal spec with the O labelled "OH".
- `text`: the condensed formula, captions, H counts at each carbon. `panel`: counts and rules. `circle` (dashed): tap targets round the carbons. `segment`: arrow from displayed to skeletal ethanol.

## Next up

`naming-organic-compounds`: now that you can draw a carbon chain, a name like but-2-ene tells you how long the chain is and where the double bond sits.
