---
id: the-mole
module: 07-mole-and-stoichiometry
title: "The mole: chemistry's dozen"
summary: Eggs come by the dozen and paper by the ream. Atoms come by the mole, a counting word for 602,000 billion billion things.
level: intermediate
minutes: 8
requires: [counting-by-weighing]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701, IGCSE]
---

# The mole: chemistry's dozen

## Why this matters

The last lesson showed that 12 g of carbon, 1 g of hydrogen and 16 g of oxygen all hold the same number of atoms. That number is so useful that chemists gave it a name, the mole, as shopkeepers say "a dozen". Every amount in chemistry, from medicine doses to fuel, is measured in moles.

## Goals

1. See a mole as a counting word, like a pair, a dozen or a ream (ticks at step 2)
2. Define the mole and the Avogadro constant, $N_A = 6.02 \times 10^{23}$ per mole (ticks at step 3)
3. Explain why a mole of any element holds the same number of atoms, whatever its mass (ticks at step 4)
4. Convert between moles and number of particles: $N = n \times N_A$ (ticks at step 6)
5. Say which particle you are counting: moles of molecules against moles of atoms (ticks at step 7)

## Misconceptions this lesson fixes

- **A mole is a mass, or a weight** → a mole is a count, like a dozen; a mole of carbon has a mass of 12 g, a mole of hydrogen atoms 1 g (steps 2 and 3).
- **A mole of a heavier element holds more atoms** → a mole of anything holds $6.02 \times 10^{23}$ of them (step 4).
- **A mole of lighter atoms holds more atoms** → same count; lighter atoms only make the mole lighter (step 4).
- **"A mole of water" means a mole of atoms** → it means a mole of molecules, which is 3 mol of atoms (step 7).

## Metrics (HUD)

| key | label     | meaning                                       |
| --- | --------- | --------------------------------------------- |
| n   | Moles     | amount in moles, $n$                          |
| N   | Particles | number of particles (atoms or molecules), $N$ |
| m   | Mass      | the mass of that amount                       |

Constants and checks (python3): $N_A = 6.02 \times 10^{23}$ /mol. Mass of one carbon atom $12 / 6.02 \times 10^{23} = 1.99 \times 10^{-23}$ g; hydrogen $1 / 6.02 \times 10^{23} = 1.66 \times 10^{-24}$ g. $3 \times 2 = 6$; $3 \times 12 = 36$; $3 \times 500 = 1500$; $3 \times 6.02 \times 10^{23} = 1.806 \times 10^{24}$. Counting: $6.02 \times 10^{23} / 3.156 \times 10^{7}$ s per year $= 1.9 \times 10^{16}$ years; $1.9 \times 10^{16} / 13.8 \times 10^{9} = 1.38 \times 10^{6}$, "more than a million times the age of the universe" (same values as the intermediate hook). Slider $n$ = 0.5 … 4: $N$ = 3.01, 6.02, 9.03, 12.04 (shown $1.204 \times 10^{24}$), 15.05, 18.06, 21.07, 24.08 $\times 10^{23}$; masses of carbon $12n$ = 6 … 48 g. $3.01 \times 10^{24} / 6.02 \times 10^{23} = 5$ mol. Water: 2 mol $\ce{H2O}$ → 4 mol H + 2 mol O = 6 mol atoms. Practice: $2 \times 6.02 = 12.04$, so $1.204 \times 10^{24}$; $1.806 \times 10^{24} / 6.02 \times 10^{23} = 3$; $0.5 \times 6.02 \times 10^{23} = 3.01 \times 10^{23}$; $\ce{CH4}$: 4 mol H, $4 \times 6.02 \times 10^{23} = 2.408 \times 10^{24}$; 3 g C $= 3/12 = 0.25$ mol, $0.25 \times 6.02 \times 10^{23} = 1.505 \times 10^{23}$.

## Storyboard

### Step 1 · Counting words · problem

**Title:** A dozen eggs, a ream of paper, and…?

**Scene:** Left: an egg tray (`group`, style `tray`) holding 12 eggs (`counter`, tone `given`, r 13) in 2 rows of 6, labelled "1 dozen = 12". Middle: a ream of paper (a stack of thin `rect`s) labelled "1 ream = 500 sheets". Right: a kitchen scale (`rect`s) with charcoal lumps, display "12 g", labelled "12 g of carbon = ? atoms" (the "?" in tone `unknown`).

**Body:**

Shops count in groups. Eggs come by the <b>dozen</b>, 12 at a time. Paper comes by the <b>ream</b>, 500 sheets. Nobody counts 500 sheets; they buy one ream.

Atoms need a group too, but a far bigger one. You saw that 12 g of carbon, 1 g of hydrogen and 16 g of oxygen hold the same number of atoms. <b>How many is that, and what should we call it?</b>

**Callout (concept):** A counting word says how many, not what or how heavy. A dozen eggs and a dozen elephants are both 12.

**Changes:** `+ a dozen eggs` · `+ a ream of paper` · `+ 12 g of carbon on a scale`

**Metrics:** n = ? · N = ? · m = 12 g

### Step 2 · Three of them · explore

**Title:** Counting words multiply

**Scene:** Left half shows three of the chosen unit: "pair" → three pairs of shoes (`counter`, style `shoe`, 6 in all); "dozen" → three trays of 12 eggs (36 counters); "ream" → three paper stacks, each labelled "500"; "mole" → three small scales of 12 g carbon, each labelled "$6.02 \times 10^{23}$ atoms". Right: `panel` (x 470, y 130, w 300): "1 pair = 2", "3 pairs = $3 \times 2 = 6$" (second line highlighted; changes with the unit: 12 and 36; 500 and 1500; $6.02 \times 10^{23}$ and $1.806 \times 10^{24}$).

**Body:**

Tap the counting words. Three pairs is 6. Three dozen is 36. Three reams is 1,500 sheets. The rule is always the same: <b>number of things = how many groups × size of one group</b>.

Chemistry's counting word is the <b>mole</b> (short form mol). One mole is $6.02 \times 10^{23}$ things. Three moles is $3 \times 6.02 \times 10^{23} = 1.806 \times 10^{24}$.

**Callout (tip):** $6.02 \times 10^{23}$ is standard form (scientific notation): 6.02 with the decimal point moved 23 places to the right.

**Changes:** `− egg tray, ream and scale` · `+ three of the chosen unit` · `+ panel` · `+ unit toggle`

**Metrics:** n = 3 (for "mole") · N = 6, 36, 1500 or $1.806 \times 10^{24}$ · m = — (live)

**Interaction:** `toggle`: pair / dozen / ream / mole (start: dozen). The picture, the panel and N change.

### Step 3 · Defining the mole · derive

**Title:** The mole and the Avogadro constant

**Scene:** Left: the kitchen scale with 12 g of carbon (display "12 g"), labelled "1 mol of carbon atoms". Under it: `text` "$6.02 \times 10^{23}$ atoms" (tone `result`). Right: `panel` "Mass of one atom" (x 420, y 80, w 350): "1 mol = atoms in 12 g of carbon", "$N_A = 6.02 \times 10^{23}$ per mole", "one C atom $= 12 \div (6.02 \times 10^{23})$", "$= 1.99 \times 10^{-23}$ g" (highlighted), "one H atom $= 1.66 \times 10^{-24}$ g".

**Body:**

A <b>mole</b> is the number of atoms in 12 g of carbon (carbon-12). Experiments that count atoms in crystals, or count charges in electrolysis, all give the same answer: $6.02 \times 10^{23}$. This number per mole is the <b>Avogadro constant</b>, $N_A = 6.02 \times 10^{23}$ /mol.

Now you can find the mass of one atom. Share 12 g between $6.02 \times 10^{23}$ atoms: each carbon atom has a mass of $1.99 \times 10^{-23}$ g. No scale could ever weigh that.

**Callout (concept):** Since 2019 the mole is defined as exactly $6.02214076 \times 10^{23}$ particles. 12 g of carbon-12 still holds that number to within a tiny fraction.

**Changes:** `− the three units and toggle` · `+ 12 g of carbon labelled 1 mol` · `+ mass-of-one-atom panel`

**Metrics:** n = 1 mol · N = $6.02 \times 10^{23}$ · m = 12 g

### Step 4 · Light or heavy · predict

**Title:** Which mole holds more atoms?

**Scene:** The panel goes. Two scales (platforms x 40–360 and x 440–760 at y 300): left "1 g" with a small pile (3 `counter`s, tone `muted`), labelled "1 mol of hydrogen atoms"; right "12 g" with a bigger pile (4 `counter`s, tone `ink`), labelled "1 mol of carbon atoms". Under each scale: "? atoms" (tone `unknown`). After the reveal both read "$6.02 \times 10^{23}$ atoms" (tone `result`).

**Body:**

On the left scale: 1 g of hydrogen, which is 1 mol of hydrogen atoms. On the right: 12 g of carbon, 1 mol of carbon atoms. The carbon pile is 12 times heavier.

Which pile holds more atoms?

After the reveal:

<b>Neither: both hold $6.02 \times 10^{23}$ atoms.</b> A mole is a count, so one mole of anything has the same number of particles. The carbon mole is heavier only because each carbon atom is 12 times heavier.

**Callout (insight):** A dozen eggs and a dozen watermelons are both 12, but the watermelons are far heavier. A mole works the same way.

**Changes:** `− panel` · `+ 1 g of hydrogen and 12 g of carbon on two scales` · `~ (after you answer) both counts fill in`

**Metrics:** n = 1 mol each · N = ? (after the answer: $6.02 \times 10^{23}$ each) · m = 1 g and 12 g

**Interaction:** `predict`: "Which holds more atoms?" Choices: (a) "The carbon: it has 12 times the mass" (b) "The hydrogen: its atoms are smaller" (c) "Both hold the same number" ✔. Hint for (a): "More mass here comes from heavier atoms, not more atoms. Each pile is one mole." Hint for (b): "Lighter atoms would mean more atoms in equal masses. But these masses are not equal: they were chosen to hold one mole each."

### Step 5 · How big is a mole? · insight

**Title:** A number too big to picture

**Scene:** The scales go. Top: the number written out, `text` "602 000 000 000 000 000 000 000" (size 30, tone `accent`), and under it "$= 6.02 \times 10^{23}$". Below: `panel` "Counting one a second" (x 160, y 190, w 480): "seconds in a year: $3.16 \times 10^{7}$", "years: $6.02 \times 10^{23} \div 3.16 \times 10^{7} = 1.9 \times 10^{16}$" (highlighted), "age of the universe: $1.38 \times 10^{10}$ years", "→ more than a million times as long".

**Body:**

Written out, one mole is 602,000 billion billion. If you counted one atom every second, day and night, a mole would take $1.9 \times 10^{16}$ years. That is <b>more than a million times the age of the universe</b>.

Yet a mole of carbon fits in your hand: 12 g, a few lumps of charcoal. Atoms are that small.

**Callout (tip):** A teaspoon of water, about 5 g, is less than a third of a mole of water molecules.

**Changes:** `− the two scales` · `+ the mole written out` · `+ counting panel`

**Metrics:** n = 1 mol · N = $6.02 \times 10^{23}$ · m = —

### Step 6 · Moles to particles · technique

**Title:** From moles to number of particles

**Scene:** Left: bags (`group`, style `jar`, filled, tone `accent`), one per mole, each labelled "$6.02 \times 10^{23}$"; a half mole is a half-height bag. Up to 4 bags in a row (x 70–390, y 220). Right: `panel` "$N = n \times N_A$" (x 430, y 110, w 340): "$n$ = 2 mol", "$N = 2 \times 6.02 \times 10^{23}$", "$= 1.204 \times 10^{24}$ atoms" (highlighted), "back: $n = N \div N_A$".

**Body:**

Drag the slider to change the number of moles, $n$. Each mole is one bag of $6.02 \times 10^{23}$ particles, so the number of particles is <b>$N = n \times N_A$</b>.

To go back, divide: $n = N \div N_A$. For example, $3.01 \times 10^{24}$ atoms is $3.01 \times 10^{24} \div 6.02 \times 10^{23} = 5$ mol.

**Callout (tip):** Multiplying in standard form: multiply the front numbers, keep the power of ten, then tidy up. $2 \times 6.02 = 12.04$, so $12.04 \times 10^{23} = 1.204 \times 10^{24}$.

**Changes:** `− the big number and panel` · `+ bags of one mole each` · `+ working panel` · `+ moles slider`

**Metrics:** n = 2 mol · N = $1.204 \times 10^{24}$ · m = 24 g of carbon (live: all three follow the slider; carbon mass $12n$)

**Interaction:** `slider`: moles $n$, 0.5 to 4 in steps of 0.5 (start 2). Bags, panel and metrics update.

### Step 7 · Moles of what? · technique

**Title:** Count molecules or atoms?

**Scene:** The bags go. Left: two water molecules (`molecule` 'water', ball mode) at (130, 160) and (290, 160), labelled "2 molecules of $\ce{H2O}$". After the reveal, `text` under them: "4 H atoms + 2 O atoms = 6 atoms" (tone `result`). Right: `panel` "Moles of atoms" (x 430, y 90, w 340): "1 mol $\ce{H2O}$ = 2 mol H + 1 mol O", "2 mol $\ce{H2O}$ = ? mol of atoms". After the reveal: "2 mol $\ce{H2O}$ = 4 mol H + 2 mol O", "= 6 mol of atoms" (highlighted).

**Body:**

"One mole of water" means one mole of water <b>molecules</b>. Each molecule has 2 hydrogen atoms and 1 oxygen atom, so 1 mol of water holds 2 mol of hydrogen atoms and 1 mol of oxygen atoms.

How many moles of atoms are there in 2 mol of water?

After the reveal:

<b>6 mol.</b> Each molecule has 3 atoms, so 2 mol of molecules hold $2 \times 3 = 6$ mol of atoms: 4 mol of hydrogen and 2 mol of oxygen.

**Callout (warn):** Always say what you are counting. "A mole of oxygen" could mean $\ce{O}$ atoms or $\ce{O2}$ molecules, and 1 mol of $\ce{O2}$ holds 2 mol of oxygen atoms.

**Changes:** `− the bags` · `+ two water molecules, atoms counted` · `+ moles-of-atoms panel` · `~ (after you answer) the total fills in`

**Metrics:** n = 2 mol of $\ce{H2O}$ · N = $1.204 \times 10^{24}$ molecules · m = — (after the answer: n = 6 mol of atoms)

**Interaction:** `input`: "Moles of atoms: …" Answer 6, tolerance 0.01. Hint for 2: "That counts the molecules. Each molecule has 3 atoms." Hint for 4: "That's the hydrogen only. Add the oxygen atoms too." Hint for 3: "That's the atoms in 1 mol of water. You have 2 mol." Other: "Count the atoms in one molecule of $\ce{H2O}$, then multiply by 2."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the egg tray from step 1 (smaller) labelled "1 dozen = 12" and a scale with 12 g of carbon labelled "1 mol = $6.02 \times 10^{23}$". Right: `panel` "Rules" (x 420, y 60, w 355): "A mole is a count, like a dozen", "$N_A = 6.02 \times 10^{23}$ per mole", "1 mol of any element: same count", "$N = n \times N_A$, $n = N \div N_A$", "Say what you count: atoms or molecules".

**Body:**

<ul class="takeaways"><li>A <b>mole</b> (mol) is a counting word, like a dozen: it says how many, not how heavy.</li><li>One mole is the number of atoms in 12 g of carbon: the <b>Avogadro constant</b>, $N_A = 6.02 \times 10^{23}$ per mole.</li><li>A mole of any substance holds the same number of particles; heavier particles only make it heavier.</li><li>Number of particles <b>$N = n \times N_A$</b>; moles $n = N \div N_A$.</li><li>Always say which particle: 1 mol of $\ce{H2O}$ is 3 mol of atoms, and 1 mol of $\ce{O2}$ is 2 mol of oxygen atoms.</li></ul>

**Callout (next):** Next: the mass of one mole, the molar mass, turns any mass on a scale into moles.

**Changes:** `− water molecules and panel` · `+ a dozen and a mole side by side` · `+ recap card`

**Metrics:** n = 1 mol · N = $6.02 \times 10^{23}$ · m = 12 g

## Recap

- A mole is a count: $6.02 \times 10^{23}$ particles, the number of atoms in 12 g of carbon.
- Avogadro constant $N_A = 6.02 \times 10^{23}$ /mol.
- One mole of any substance has the same number of particles; its mass depends on the particles.
- $N = n \times N_A$ and $n = N \div N_A$.
- Say which particle you mean: 1 mol $\ce{H2O}$ = 2 mol H atoms + 1 mol O atoms.

## Practice

1. How many atoms are there in 2 mol of carbon? — **Answer:** $1.204 \times 10^{24}$ — _Why:_ $N = 2 \times 6.02 \times 10^{23} = 12.04 \times 10^{23} = 1.204 \times 10^{24}$.
2. How many moles is $1.806 \times 10^{24}$ molecules? — **Answer:** 3 mol — _Why:_ $n = 1.806 \times 10^{24} \div 6.02 \times 10^{23} = 3$.
3. How many atoms are in 0.5 mol of copper? — **Answer:** $3.01 \times 10^{23}$ — _Why:_ $0.5 \times 6.02 \times 10^{23}$.
4. Methane is $\ce{CH4}$. How many moles, and how many atoms, of hydrogen are in 1 mol of methane? — **Answer:** 4 mol, $2.408 \times 10^{24}$ atoms — _Why:_ each molecule has 4 H atoms; $4 \times 6.02 \times 10^{23} = 2.408 \times 10^{24}$.
5. 12 g of carbon is 1 mol. How many carbon atoms are in a 3 g piece of charcoal (take it as pure carbon)? — **Answer:** $1.505 \times 10^{23}$ — _Why:_ 3 g is a quarter of 12 g, so 0.25 mol; $0.25 \times 6.02 \times 10^{23} = 1.505 \times 10^{23}$.

## Visuals needed

- `group` (tray, jar): egg tray, bags of one mole (a half-height bag for half a mole).
- `counter`: eggs (`given`), shoes (`shoe`), charcoal lumps and atoms.
- `scale` (built from `rect`s and `text`, as in `counting-by-weighing`).
- Ream of paper: a stack of thin `rect`s.
- `molecule`: water in ball mode.
- `panel`s for working; big `text` for the number written out.

## Next up

`molar-mass`: the mass of one mole of a substance, in g/mol, lets you turn any mass into moles and back.
