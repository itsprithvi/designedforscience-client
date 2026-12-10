---
id: counting-by-weighing
module: 07-mole-and-stoichiometry
title: Counting atoms by weighing them
summary: Banks count coins without touching them, by weighing. Chemists count atoms the same way, using the relative atomic masses in the periodic table.
level: intermediate
minutes: 8
requires: [relative-atomic-mass, chemical-formulas]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701, IGCSE]
---

# Counting atoms by weighing them

## Why this matters

Every chemical formula is a count: $\ce{CO2}$ means one carbon atom for every two oxygen atoms. But atoms are far too small and too many to count. Shops, banks and chemists all solve the same problem in the same way: they count by weighing. This lesson shows how, and it is the first step to the mole.

## Goals

1. Count identical objects by weighing them: number = total mass ÷ mass of one (ticks at step 2)
2. Explain why equal masses of different things hold different numbers of pieces (ticks at step 3)
3. Show that masses in the ratio of the pieces' masses hold equal numbers (ticks at step 4)
4. Use relative atomic masses to weigh out equal numbers of atoms (ticks at step 6)
5. Find the mass of one element that combines with another, from a formula (ticks at step 7)

## Misconceptions this lesson fixes

- **Equal masses hold equal numbers of atoms** → 120 g of 12 g marbles is 10 marbles, but 120 g of 1 g beads is 120 beads (step 3).
- **Bigger or heavier pieces mean more of them** → heavier pieces mean fewer in the same mass (step 3).
- **To count atoms by weighing you must know the mass of one atom** → only the ratio of masses matters, which the periodic table gives (step 4).
- **$\ce{CO2}$ needs as many grams of oxygen as of carbon** → it needs two oxygen atoms per carbon atom, so 32 g of oxygen for 12 g of carbon (step 7).

## Metrics (HUD)

| key   | label  | meaning                                             |
| ----- | ------ | --------------------------------------------------- |
| mass  | Mass   | the mass on the scale (or the masses compared)      |
| one   | One    | the mass of one piece, or the ratio of those masses |
| count | Number | how many pieces (or atoms) that mass holds          |

Constants and checks (python3): relative atomic masses from the kit: H 1.0, C 12.0, O 16.0, Cu 63.5. A drop of water, 0.05 g: $0.05 / 18 \times 6.02 \times 10^{23} = 1.67 \times 10^{21}$ molecules, "about $1.7 \times 10^{21}$". At one a second: $1.67 \times 10^{21} / 3.156 \times 10^{7}$ s per year $= 5.3 \times 10^{13}$ years, "about 50 million million years". Coins: $60 \div 5 = 12$; slider 5–100 g gives 1–20 coins. Marbles $120 \div 12 = 10$, beads $120 \div 1 = 120$; $120 \div 10 = 12$ times as many. Equal numbers: $120 \div 12 = 10 \div 1 = 10$; $1200 \div 12 = 100 \div 1 = 100$. Slider (carbon 3, 6, 12, 24, 36 g): hydrogen $c/12$ = 0.25, 0.5, 1, 2, 3 g; oxygen $16c/12$ = 4, 8, 16, 32, 48 g; copper $63.5c/12$ = 15.875 (shown 15.9), 31.75 (31.8), 63.5, 127, 190.5 g. $\ce{CO2}$: $2 \times 16 = 32$ g of oxygen for 12 g carbon; $12 + 32 = 44$ g of $\ce{CO2}$. Practice: $50 \div 0.5 = 100$; $10 \div 1 = 10$ "units" against $10 \div 12$; $6 \times 16/12 = 8$; $2 \times 63.5 = 127$; $\ce{H2O}$: $2 \times 1 = 2$ g H per 16 g O.

## Storyboard

### Step 1 · Too many to count · problem

**Title:** How much oxygen does charcoal need?

**Scene:** Left: a kitchen scale (built from `rect`s: a platform x 70–330 at y 300, a body under it with a display reading "12 g") with four lumps of charcoal (`counter`s, tone `ink`) on the platform; label under it "12 g of charcoal (carbon)". Right: a carbon dioxide molecule (`molecule` 'carbon-dioxide', ball mode) at (580, 150), labelled "$\ce{CO2}$: 1 carbon atom, 2 oxygen atoms". Below it: `text` "12 g of carbon needs ? g of oxygen" (the "?" in tone `unknown`).

**Body:**

When charcoal burns in a sigdi or a barbecue, each carbon atom joins two oxygen atoms from the air. Together they make carbon dioxide, $\ce{CO2}$. Charcoal is mostly carbon.

Say 12 g of carbon burns. How many grams of oxygen join it? The formula counts atoms, but a speck of charcoal holds billions of billions of them. <b>How can you count things far too small to see?</b>

**Callout (concept):** A single drop of water holds about $1.7 \times 10^{21}$ molecules. Counting one every second would take about 50 million million years.

**Changes:** `+ a scale with 12 g of charcoal` · `+ a carbon dioxide molecule` · `+ the question`

**Metrics:** mass = 12 g · one = ? · count = ?

### Step 2 · Counting by weighing · explore

**Title:** Count coins without counting

**Scene:** The molecule and question go. The scale stays, now with coins (`counter`, style `coin`, tone `accent`, r 13) on its platform in rows of 10; the display shows the mass. Right: `panel` "Count by weighing" (x 430, y 110, w 340): "mass on the scale: 60 g", "mass of one coin: 5 g", "number $= 60 \div 5 = 12$" (highlighted).

**Body:**

Banks don't count big bags of coins one by one. They weigh them. Suppose every coin has a mass of 5 g. A pile with a mass of 60 g must hold $60 \div 5 = 12$ coins.

Drag the slider to put coins on the scale. The scale shows only the mass, yet you always know the count: <b>number = total mass ÷ mass of one</b>.

**Callout (tip):** Weighing counts things only when they are all alike. Atoms of one element are alike enough: the periodic table gives their average mass.

**Changes:** `− molecule and question` · `~ charcoal becomes coins` · `+ counting panel` · `+ mass slider`

**Metrics:** mass = 60 g · one = 5 g · count = 12 (live: mass and count follow the slider)

**Interaction:** `slider`: mass on the scale, 5 to 100 g in steps of 5 (start 60). The coins on the scale, the display, the panel and the metrics update.

### Step 3 · Big and small · predict

**Title:** Same mass, same number?

**Scene:** Two scales side by side (platforms x 40–360 and x 440–760 at y 300), both reading "120 g". Left: 10 marbles (`counter`, style `marble`, tone `blue`, r 15) in two rows, labelled "marbles, 12 g each". Right: a bag (`group`, style `jar`, filled) labelled "beads, 1 g each". After the reveal the bag is replaced by 120 beads (`counter`, style `dot`, tone `accent`, r 4.5) in a 15 × 8 block, and counts appear under each scale: "10 marbles" and "120 beads" (tone `result`).

**Body:**

Marbles of 12 g each go on one scale until it reads 120 g. Tiny beads of 1 g each go on another scale, also up to 120 g. Which pile holds more things?

After the reveal:

<b>The beads: 120 of them, against 10 marbles.</b> $120 \div 12 = 10$ marbles, and $120 \div 1 = 120$ beads. Each bead is 12 times lighter, so the same mass holds 12 times as many.

**Callout (warn):** Equal masses do not mean equal numbers. A gram of something light holds more pieces than a gram of something heavy. The same is true of atoms.

**Changes:** `− coins and panel` · `+ two scales at 120 g` · `+ marbles and a bag of beads` · `~ (after you answer) the beads pour out and both counts appear`

**Metrics:** mass = 120 g each · one = 12 g and 1 g · count = ? (after the answer: 10 and 120)

**Interaction:** `predict`: "Which pile holds more pieces?" Choices: (a) "The same number: the masses are equal" (b) "More marbles: they are bigger" (c) "More beads: 12 times as many" ✔. Hint for (a): "Equal masses give equal numbers only when every piece has the same mass. A bead is much lighter than a marble." Hint for (b): "Bigger, heavier pieces mean fewer of them fit into 120 g. Divide 120 by the mass of one."

### Step 4 · Equal numbers · derive

**Title:** How to weigh out equal numbers

**Scene:** The scales go. Left top: a row of 10 marbles (r 13) at y 110, labelled "120 g of marbles"; under it a row of 10 beads (r 6) at y 180, labelled "10 g of beads"; thin dashed `segment`s pair each marble with a bead. Left bottom: `table` (x 40, y 250, columns 120): "marbles | beads | number of each"; "12 g | 1 g | 1"; "120 g | 10 g | 10"; "1200 g | 100 g | 100" (row 3 highlighted). Right: `panel` "Why it works" (x 440, y 60, w 330): "number = mass ÷ mass of one", "marbles: $120 \div 12 = 10$", "beads: $10 \div 1 = 10$", "masses in the ratio 12 : 1", "→ the same number" (highlighted).

**Body:**

Now weigh 120 g of marbles but only 10 g of beads. That is 10 marbles and 10 beads: the same number. The masses, 120 g and 10 g, are in the ratio 12 : 1, the same ratio as one marble to one bead.

This always works. Number = total mass ÷ mass of one. If the two total masses are in the same ratio as the masses of one piece, the two divisions give the same answer. <b>You never need the mass of one piece, only how many times heavier it is.</b>

**Callout (insight):** This is the chemist's trick. Nobody can put one atom on a scale, but the periodic table tells you how many times heavier one atom is than another.

**Changes:** `− the two scales` · `+ 10 marbles paired with 10 beads` · `+ table of equal numbers` · `+ "why it works" panel`

**Metrics:** mass = 120 g and 10 g · one = 12 : 1 · count = 10 each

### Step 5 · On to atoms · insight

**Title:** Relative atomic masses are the ratio

**Scene:** Everything goes. Left: `periodicTable` (main layout, periods 1–3, show `mass`, cell 44) at (30, 110), highlighting H, C and O (others faded). Right: `table` (x 420, y 120, columns 120, 100, 120): "Element | $A_r$ | Weigh out"; "hydrogen | 1.0 | 1 g"; "carbon | 12.0 | 12 g"; "oxygen | 16.0 | 16 g". Under it: `text` "each pile: the same number of atoms" (tone `result`).

**Body:**

The periodic table gives each element's <b>relative atomic mass</b>: how heavy its atoms are compared with other atoms. A carbon atom is 12 times as heavy as a hydrogen atom, and an oxygen atom is 16 times as heavy.

Those are exactly the ratios the marbles needed. So <b>1 g of hydrogen, 12 g of carbon and 16 g of oxygen all hold the same number of atoms</b>. Weigh out any element's relative atomic mass in grams, and you get that same number again.

**Callout (tip):** Relative atomic masses have no unit: they are ratios. Put "g" after them and you get masses that hold equal numbers of atoms.

**Changes:** `− marbles, beads, table and panel` · `+ periodic table with H, C and O picked out` · `+ "weigh out" table`

**Metrics:** mass = 1 g, 12 g, 16 g · one = 1 : 12 : 16 · count = the same

### Step 6 · Match the count · explore

**Title:** Weigh out equal numbers of atoms

**Scene:** The periodic table goes; the table goes. Four bars (`rect`s, bottoms on y 360, x 90, 260, 430, 600, width 100), heights in proportion to mass (190.5 g = 250 units), for hydrogen (tone `muted`), carbon (tone `ink`), oxygen (tone `error`) and copper (tone `accent`). The mass is written above each bar, and under each "H · 1.0", "C · 12.0", "O · 16.0", "Cu · 63.5". Top: `text` "Each pile holds the same number of atoms" (tone `result`).

**Body:**

Drag the slider to change the mass of carbon. Every other pile changes with it, so that it still holds the same number of atoms. The masses always stay in the ratio 1 : 12 : 16 : 63.5. Halve the carbon and every pile halves.

Look how much more copper you need than hydrogen for the same count. Each copper atom is 63.5 times as heavy as a hydrogen atom.

**Callout (concept):** Relative atomic masses are averages over each element's isotopes, like chlorine's 35.5. Averages work here because any pile you can weigh holds a huge number of atoms.

**Changes:** `− periodic table and table` · `+ four bars: hydrogen, carbon, oxygen, copper` · `+ carbon slider`

**Metrics:** mass = 12 g of C · one = 1 : 12 : 16 : 63.5 · count = the same (live: mass follows the slider)

**Interaction:** `slider`: mass of carbon, snaps 3, 6, 12, 24, 36 g (start 12). Bars and labels update: hydrogen $c \div 12$, oxygen $16c \div 12$, copper $63.5c \div 12$ (at 3 g: 0.25, 4, 15.9 g; at 36 g: 3, 48, 190.5 g).

### Step 7 · Back to charcoal · technique

**Title:** How much oxygen for 12 g of carbon?

**Scene:** The bars go. Left: the $\ce{CO2}$ molecule from step 1 at (200, 130), with "1 carbon atom : 2 oxygen atoms" under it. Below: two piles drawn as `group` trays, each holding three balls: "12 g of carbon" and "16 g of oxygen", with "same number of atoms" above them. Right: `panel` "Working" (x 430, y 90, w 340): "12 g C, 16 g O: same count", "each C needs 2 O atoms", "oxygen $= 2 \times 16 = \ ?$ g". After the reveal the last line reads "oxygen $= 2 \times 16 = 32$ g" (highlighted), and a fourth line "$\ce{CO2}$ made $= 12 + 32 = 44$ g".

**Body:**

Back to the charcoal. 12 g of carbon and 16 g of oxygen hold the same number of atoms. But each carbon atom needs <b>two</b> oxygen atoms, so you need twice as many oxygen atoms as carbon atoms.

How many grams of oxygen join 12 g of carbon to make $\ce{CO2}$?

After the reveal:

<b>32 g.</b> 16 g of oxygen has as many atoms as 12 g of carbon. Twice as many atoms means twice the mass: $2 \times 16 = 32$ g. So 12 g of carbon makes $12 + 32 = 44$ g of carbon dioxide.

**Callout (tip):** Chemists have burned carbon in oxygen and weighed everything before and after. The masses agree: 12 g of carbon takes 32 g of oxygen.

**Changes:** `− the bars` · `+ $\ce{CO2}$ molecule, counted` · `+ piles of carbon and oxygen` · `+ working` · `~ (after you answer) the oxygen line fills in`

**Metrics:** mass = 12 g C, ? g O · one = 12 : 16 · count = 1 C : 2 O (after the answer: mass = 12 g C, 32 g O)

**Interaction:** `input`: "Mass of oxygen: … g" Answer 32, tolerance 0.5. Hint for 16: "16 g gives one oxygen atom for each carbon atom. $\ce{CO2}$ has two." Hint for 24: "That doubles the carbon's mass. Each oxygen atom is heavier than a carbon atom: use 16 g for each set." Hint for 44: "44 g is all the carbon dioxide: carbon plus oxygen. How much of it is oxygen?" Other: "16 g of oxygen matches 12 g of carbon atom for atom. You need two oxygen atoms for each carbon atom."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The molecule, piles and working go. Left: three atoms as `counter`s sized like the kit's balls (H small, C, O) in a row at y 170 (x 90, 200, 320), labelled "1 g H", "12 g C", "16 g O", and under them `text` "same number of atoms". Right: `panel` "Rules" (x 420, y 60, w 355): "Number = total mass ÷ mass of one", "Equal masses ≠ equal numbers", "Same ratio as one piece → same number", "$A_r$ in grams → same number of atoms", "Formula ratio → mass ratio".

**Body:**

<ul class="takeaways"><li>You can count identical things by weighing: <b>number = total mass ÷ mass of one</b>.</li><li>Equal masses hold equal numbers only if the pieces have equal masses. A gram of light things holds more pieces.</li><li>Masses in the same ratio as the masses of one piece hold <b>equal numbers</b>; you only need the ratio.</li><li>Relative atomic masses are that ratio for atoms: 1 g of hydrogen, 12 g of carbon and 16 g of oxygen hold the same number of atoms.</li><li>A formula gives the atom ratio; with relative atomic masses it becomes a mass ratio: 12 g of carbon needs 32 g of oxygen to make $\ce{CO2}$.</li></ul>

**Callout (next):** Next: that number of atoms in 12 g of carbon gets a name, the mole, and a value: $6.02 \times 10^{23}$.

**Changes:** `− everything from step 7` · `+ three atoms with equal counts` · `+ recap card`

**Metrics:** mass = 1 g, 12 g, 16 g · one = 1 : 12 : 16 · count = the same

## Recap

- Number of identical pieces = total mass ÷ mass of one piece.
- Equal masses of different things hold different numbers of pieces.
- Masses in the ratio of the pieces' masses hold equal numbers; only the ratio is needed.
- Relative atomic masses give that ratio for atoms: an element's $A_r$ in grams always holds the same number of atoms (1 g H, 12 g C, 16 g O, 63.5 g Cu).
- A formula's atom ratio times relative atomic masses gives a mass ratio: $\ce{CO2}$ is 12 g C to 32 g O.

## Practice

1. Each paper clip has a mass of 0.5 g. A heap of clips has a mass of 50 g. How many clips are in it? — **Answer:** 100 — _Why:_ number = total mass ÷ mass of one $= 50 \div 0.5 = 100$.
2. Which holds more atoms: 10 g of hydrogen or 10 g of carbon? — **Answer:** 10 g of hydrogen, 12 times as many — _Why:_ a hydrogen atom is 12 times lighter than a carbon atom, so the same mass holds 12 times as many.
3. What mass of oxygen holds the same number of atoms as 6 g of carbon? — **Answer:** 8 g — _Why:_ 6 g is half of 12 g, so take half of 16 g.
4. What mass of copper ($A_r$ = 63.5) holds as many atoms as 2 g of hydrogen? — **Answer:** 127 g — _Why:_ 1 g of hydrogen matches 63.5 g of copper, so 2 g matches $2 \times 63.5 = 127$ g.
5. Water is $\ce{H2O}$. What mass of hydrogen combines with 16 g of oxygen? — **Answer:** 2 g — _Why:_ 1 g of hydrogen has as many atoms as 16 g of oxygen; each oxygen atom needs two hydrogen atoms, so $2 \times 1 = 2$ g.

## Visuals needed

- `scale` (new; built from math-2d): a kitchen scale from `rect`s (platform, body) with a display `text` showing the mass; items sit on the platform.
- `counter`: coins (`coin`), marbles (`marble`), beads (`dot`), charcoal lumps, atoms as plain balls.
- `group` (style `jar` / `tray`): a bag of beads, piles of carbon and oxygen.
- `periodicTable` (main layout, periods 1–3, show `mass`, highlight H, C, O).
- `molecule`: carbon dioxide in ball mode.
- `rect` bars for the four equal-count piles; `table` and `panel` for working.

## Next up

`the-mole`: the number of atoms in 12 g of carbon is so useful that it gets its own name, the mole, and a measured value, $6.02 \times 10^{23}$.
