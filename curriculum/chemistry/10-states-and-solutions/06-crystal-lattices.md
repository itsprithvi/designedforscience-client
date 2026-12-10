---
id: crystal-lattices
module: 10-states-and-solutions
title: Crystals and unit cells
summary: X-rays show that copper's atoms repeat in cubes 361 pm wide. Count the atoms that really belong to one cube, and you can work out how heavy a lump of copper is.
level: intermediate
minutes: 9
requires: [ionic-lattices, metallic-bonding]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Crystals and unit cells

## Why this matters

A copper wire, a grain of salt and an ice cube are all crystals: their particles repeat in one pattern, over and over. Chemists describe the whole crystal by its smallest repeating box, the unit cell. Knowing how many particles really belong to that box lets you predict a metal's density from a measurement made with X-rays.

## Goals

1. Explain what a unit cell is and why a corner particle is shared by 8 cells (ticks at step 2)
2. Count the particles in simple cubic, body-centred and face-centred cells (ticks at step 4)
3. Compare how many neighbours each particle touches and how much space is filled (ticks at step 5)
4. Work out a metal's density from its unit cell (ticks at step 7)

## Misconceptions this lesson fixes

- **Every atom drawn in a unit cell belongs to it** → a corner atom is shared by 8 cells and a face atom by 2, so a face-centred cube with 14 atoms drawn holds only 4 (steps 2 and 4).
- **Packed tightly enough, round atoms fill all the space** → even the tightest packing leaves 26 % empty (step 5).
- **Salt is made of NaCl molecules sitting in boxes** → the cell holds 4 sodium ions and 4 chloride ions, shared with the cells next door; there are no separate molecules (step 6).

## Metrics (HUD)

| key  | label          | meaning                                  |
| ---- | -------------- | ---------------------------------------- |
| Z    | Atoms per cell | particles that belong to one unit cell   |
| CN   | Neighbours     | particles touching each one              |
| fill | Space filled   | share of the box filled by the particles |
| rho  | Density        | mass of 1 cm³ of the solid               |

Checked values (python3). Copper: face-centred, $a = 361$ pm $= 3.61 \times 10^{-8}$ cm; mass of 4 atoms $= 4 \times 63.5 \div (6.02 \times 10^{23}) = 4.219 \times 10^{-22}$ g; $a^3 = 4.705 \times 10^{-23}$ cm³; $\rho = 8.968$, about 8.97 g/cm³ (measured 8.96). $1 \text{ mm} \div 361 \text{ pm} = 2.77$ million boxes. Simple cubic growing crystal: $n = 1, 2, 3, 4$ boxes along an edge → $n^3 = 1, 8, 27, 64$ boxes, $(n+1)^3 = 8, 27, 64, 125$ atoms drawn, 8, 3.4, 2.4, 2.0 atoms per box; $n = 10$: 1331 ÷ 1000 = 1.3. Atoms per cell: $8 \times \frac18 = 1$; $8 \times \frac18 + 1 = 2$; $8 \times \frac18 + 6 \times \frac12 = 4$. Space filled: $\pi \div 6 = 52.4$ %, $\pi\sqrt3 \div 8 = 68.0$ %, $\pi \div (3\sqrt2) = 74.0$ %. NaCl: chloride $8 \times \frac18 + 6 \times \frac12 = 4$, sodium $12 \times \frac14 + 1 = 4$. Practice: iron 2; $8 \times \frac18 + 2 \times \frac12 = 2$; 12; CsCl 1 : 1; sodium $2 \times 23.0 \div (6.02 \times 10^{23} \times (4.29 \times 10^{-8})^3) = 0.968$ g/cm³.

## Storyboard

### Step 1 · A box of copper · problem

**Title:** How many atoms does each copper box hold?

**Scene:** Left: a face-centred cube drawn in oblique 3D (cube edge 170, centre (230, 235)): 12 thin edges (`segment`, tone `muted`), 8 corner atoms (`counter`, tone `blue`, r 15) and 6 face atoms (`counter`, tone `teal`, r 15), drawn back to front. Label above: "copper: 361 pm along each edge". Right: a `panel` (x 450, y 110, w 320) titled "One copper box": "atoms drawn: 14", "atoms that belong to it: ?", "density from the box: ?", "density measured: 8.96 g/cm³".

**Body:**

X-rays show that the atoms in a copper wire sit in a pattern that repeats: cubes 361 pm along each edge, with an atom at every corner and one in the middle of every face. That's 14 atoms drawn in each cube.

Copper's density, measured by weighing, is 8.96 g/cm³. Does each cube really hold 14 atoms? And can this tiny box <b>predict that density</b>?

**Callout (concept):** 1 pm (a picometre) is $10^{-12}$ m. About 2.8 million copper boxes side by side would stretch 1 mm.

**Changes:** `+ a cube of copper atoms` · `+ the question`

**Metrics:** Z = ? · CN = ? · fill = ? · rho = ?

### Step 2 · Shared corners · predict

**Title:** An atom at every corner: how many belong to the box?

**Scene:** The face atoms fade away, leaving a cube with 8 corner atoms (same place). Right: `text` "simple cubic:", "an atom at each corner", and "? atoms per box" (tone `unknown`). After the reveal: the picture becomes 8 boxes stacked 2 × 2 × 2 (box edge 110, 27 atoms, thin grid lines); the atom in the middle, where the 8 boxes meet, is circled (`circle`, tone `error`). The right text becomes "8 boxes share every corner", "each box gets 1/8 of it" and "$8 \times \frac18 = 1$ atom per box" (tone `result`).

**Body:**

A crystal is a stack of identical boxes, side by side in every direction, like bricks in a wall. The smallest box that repeats to build the whole crystal is the <b>unit cell</b>.

The simplest has an atom at each of its 8 corners: <b>simple cubic</b>. How many atoms belong to one box?

After the reveal:

Look at any corner inside the stack: 8 boxes meet there, 4 around it and 4 more above. Each box owns <b>only 1/8</b> of that atom. With 8 corners, one box holds $8 \times \frac18 = 1$ atom.

**Callout (insight):** We draw atoms small so you can see inside the box. In a real crystal they are bigger and touch their neighbours.

**Changes:** `− the face atoms` · `+ the question` · `~ (after you answer) 8 boxes meeting at one corner`

**Metrics:** Z = ? · CN = ? · fill = ? · rho = ? (after the reveal: Z = 1)

**Interaction:** `predict`: "In a simple cubic unit cell, an atom sits at each of the 8 corners. How many atoms belong to one cell?" Choices: (a) "8: one at each corner" (b) "1" ✔ (c) "4: each corner is shared by 2 boxes" (d) "0: none is fully inside". Hint for (a): "Each corner atom is also a corner of the boxes next door. Count how many boxes meet at one corner." Hint for (c): "A corner touches more than 2 boxes: 4 around it, and 4 more above or below." Hint for (d): "Parts of atoms still count. Add up the pieces that lie inside the box."

### Step 3 · Grow the crystal · explore

**Title:** Stack more boxes

**Scene:** The question text goes. Left: a simple cubic crystal of $n \times n \times n$ boxes (oblique 3D, centre (230, 240), atoms `counter` tone `blue`, outer edges and grid lines `segment` tone `muted`), sized to fit. Right: a `panel` (x 450, y 110, w 320) titled "Grow the crystal": "$n \times n \times n$ = … boxes", "… atoms", "atoms per box: …" (highlighted), "a real grain: about 1". A slider sets $n$ from 1 to 4.

**Body:**

Add boxes. One box shows 8 atoms; 2 × 2 × 2 = 8 boxes show 27 atoms; 4 × 4 × 4 = 64 boxes show 125 atoms. The atoms per box fall: 8, then 3.4, 2.4 and 2.0.

Only the atoms on the outside are shared by fewer than 8 boxes. A real grain of metal is <b>millions of boxes</b> along each edge, so almost every atom is inside, and the count is 1 atom per box.

**Callout (tip):** That is why chemists describe a crystal by one unit cell: repeat it in every direction and you get the whole crystal.

**Changes:** `− the question text` · `+ a crystal you can grow` · `+ slider for the boxes along an edge`

**Metrics:** Z = 3.4 (live: 8, 3.4, 2.4, 2.0) · CN = ? · fill = ? · rho = ?

**Interaction:** `slider`: boxes along an edge, 1 to 4 (starts at 2). The crystal, the card and the atoms per box update live.

### Step 4 · The sharing rule · derive

**Title:** Corners, edges, faces and the middle

**Scene:** The crystal and card go. Three cubes side by side (cube edge 100, centres x 130, 400, 660, y 150): simple cubic (corner atoms, tone `blue`), body-centred (corners plus one atom in the middle, tone `accent`) and face-centred (corners plus 6 face atoms, tone `teal`). Under each: its name, two metals that have it, and the count: "$8 \times \frac18 = 1$", "$8 \times \frac18 + 1 = 2$", "$8 \times \frac18 + 6 \times \frac12 = 4$". At the bottom a `table` (x 80, y 338): "where the atom sits" | corner | edge | face | inside; "share in one box" | 1/8 | 1/4 | 1/2 | 1.

**Body:**

The rule comes from counting the boxes that meet at each place. A corner touches 8 boxes, so each box gets 1/8. An edge is shared by 4 boxes (1/4 each), a face by 2 (1/2 each), and an atom in the middle belongs to one box only.

So simple cubic holds 1 atom per box, <b>body-centred</b> (iron, sodium) holds 2, and <b>face-centred</b> (copper, aluminium) holds 4.

**Callout (warn):** Never count the atoms you see. The face-centred cube shows 14 atoms, but only 4 atoms' worth lie inside it.

**Changes:** `− the growing crystal` · `+ three kinds of cubic cell` · `+ the sharing table`

**Metrics:** Z = 1, 2 and 4 · CN = ? · fill = ? · rho = ?

### Step 5 · Neighbours and gaps · explore

**Title:** How tightly do the atoms pack?

**Scene:** The three cubes and table go. Left: the chosen cell (oblique 3D, centre (230, 235)) with one atom circled (`circle`, tone `error`) and red links (`segment`, tone `error`) to every neighbour it touches; the other atoms are faded. Simple cubic is drawn as 2 × 2 × 2 boxes so its middle atom shows all 6 neighbours; face-centred shows the 8 neighbours inside this box and a note "+ 4 more in the box in front". Right: a `panel` (x 460, y 110, w 310) titled with the cell's name: "neighbours touching: …", "space filled: … %" (highlighted), "metals: …". A toggle picks the cell.

**Body:**

Switch between the cells. In simple cubic each atom touches 6 others and the atoms fill 52 % of the space. Body-centred: 8 neighbours, 68 %. Face-centred: <b>12 neighbours, 74 %</b>, the tightest any equal balls can pack.

Metal atoms (positive ions in their sea of electrons) pull on all their neighbours, so most metals choose a packing with 8 or 12 neighbours. This is the same pyramid a fruit seller makes with oranges.

**Callout (warn):** Round balls can never fill all the space. Even the tightest packing leaves 26 % as gaps between the atoms.

**Changes:** `− the three cubes and the table` · `+ one cell with an atom's neighbours linked` · `+ switch: simple, body-centred, face-centred`

**Metrics:** Z = 4 · CN = 12 · fill = 74 % · rho = ? (simple cubic: Z = 1 · CN = 6 · fill = 52 %; body-centred: Z = 2 · CN = 8 · fill = 68 %)

**Interaction:** `toggle`: "Simple cubic", "Body-centred", "Face-centred" (starts here). The picture, the card and the metrics change.

### Step 6 · Salt's unit cell · insight

**Title:** The salt cube from before is a unit cell

**Scene:** The cell and card go. Left: the 3 × 3 × 3 cube of ions from the ionic lattices lesson (oblique 3D, spacing 80, centre (230, 240)): sodium ions (`counter`, tone `accent`, r 13) and chloride ions (`counter`, tone `teal`, r 20) alternating, with the cube's edges. Legend at the bottom right. Right: a `panel` (x 450, y 90, w 320) titled "One NaCl unit cell": "$\ce{Cl-}$ at corners: $8 \times 1/8 = 1$", "$\ce{Cl-}$ on faces: $6 \times 1/2 = 3$", "$\ce{Na+}$ on edges: $12 \times 1/4 = 3$", "$\ce{Na+}$ in the middle: 1", "4 $\ce{Na+}$ and 4 $\ce{Cl-}$: 1 : 1" (highlighted).

**Body:**

Remember the cube of 27 ions from giant ionic lattices? It is the unit cell of sodium chloride. Chloride ions sit at the corners and face centres, like copper atoms; sodium ions sit on the edges and in the middle.

Use the sharing rule: 4 chloride ions and 4 sodium ions belong to each cell. The ratio is 1 : 1, which is why the formula is <b>$\ce{NaCl}$</b>, even though no ion belongs to one partner.

**Callout (concept):** Each ion here touches 6 ions of the other kind, as you counted in giant ionic lattices.

**Changes:** `− the metal cell` · `+ the sodium chloride cell` · `+ the ion count`

**Metrics:** Z = 4 of each ion · CN = 6 · fill = ? · rho = ?

### Step 7 · Weigh one box · technique

**Title:** From one box to copper's density

**Scene:** The ions go. The copper cube from step 1 returns on the left. Right: a `panel` (x 420, y 70, w 350) titled "Copper's density": "mass: $4 \times 63.5 \div (6.02 \times 10^{23})$", "$= 4.219 \times 10^{-22}$ g", "$a = 361$ pm $= 3.61 \times 10^{-8}$ cm", "volume: $a^3 = 4.705 \times 10^{-23}$ cm³", "$\rho$ = mass ÷ volume", "$\rho = 8.97$ g/cm³" (highlighted).

**Body:**

Now answer the question. A copper box holds 4 atoms. One mole of copper (63.5 g) is $6.02 \times 10^{23}$ atoms, so 4 atoms have a mass of $4.219 \times 10^{-22}$ g.

The box is 361 pm, or $3.61 \times 10^{-8}$ cm, along each edge, so its volume is $a^3 = 4.705 \times 10^{-23}$ cm³. Mass ÷ volume gives <b>8.97 g/cm³</b>, against 8.96 g/cm³ measured by weighing.

**Callout (tip):** In one line: $\rho = \dfrac{Z M}{N_A a^3}$, with $Z$ atoms per cell, $M$ the molar mass and $a$ the edge in cm.

**Changes:** `− the salt cell` · `+ the copper cell` · `+ the density working`

**Metrics:** Z = 4 · CN = 12 · fill = 74 % · rho = 8.97 g/cm³

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The working goes. The three cubes from step 4 return at the top. Below: a `panel` (x 60, y 250, w 680): "corner 1/8 · edge 1/4 · face 1/2 · inside 1", "atoms per cell: 1, 2 and 4", "neighbours: 6, 8 and 12; space filled: 52, 68 and 74 %", "$\rho = Z M \div (N_A a^3)$".

**Body:**

- A crystal is a <b>unit cell</b> repeated in every direction.
- Particles on corners, edges and faces are shared: count 1/8, 1/4 and 1/2.
- Simple cubic, body-centred and face-centred cells hold <b>1, 2 and 4</b> atoms.
- More neighbours means tighter packing: face-centred fills 74 %.
- Atoms per cell, molar mass and the cell's edge give the density.

**Callout (next):** Next in this module: solubility curves, how much solid a liquid can dissolve, and why it changes with temperature.

**Changes:** `− the copper working` · `+ the three cells and the rules`

**Metrics:** Z = 1, 2, 4 · CN = 6, 8, 12 · fill = 52, 68, 74 % · rho = $Z M \div (N_A a^3)$

## Recap

- A unit cell is the smallest box that repeats to build the whole crystal.
- Shares: corner 1/8, edge 1/4, face 1/2, inside 1.
- Simple cubic 1 atom, body-centred 2, face-centred 4.
- Neighbours 6, 8, 12; space filled 52 %, 68 %, 74 %.
- Density: $\rho = Z M \div (N_A a^3)$.

## Practice

1. Iron's unit cell is body-centred cubic. How many atoms belong to one cell? — **Answer:** 2 — _Why:_ $8 \times \frac18 = 1$ from the corners, plus 1 in the middle.
2. A cell has atoms at its 8 corners and in the middle of its top and bottom faces only. How many atoms does it hold? — **Answer:** 2 — _Why:_ $8 \times \frac18 + 2 \times \frac12 = 1 + 1 = 2$.
3. How many neighbours does each atom touch in a face-centred cubic metal such as aluminium? — **Answer:** 12 — _Why:_ 4 in its own layer, 4 above and 4 below; that is the tightest packing.
4. In caesium chloride, chloride ions sit at the corners of the cube and one caesium ion sits in the middle. What is the ratio of ions, and the formula? — **Answer:** 1 : 1, $\ce{CsCl}$ — _Why:_ chloride $8 \times \frac18 = 1$; caesium (cesium) 1 in the middle.
5. Sodium is body-centred cubic with an edge of 429 pm ($4.29 \times 10^{-8}$ cm). Its molar mass is 23.0 g/mol. Find its density. Will it float on water (1.00 g/cm³)? — **Answer:** about 0.968 g/cm³; yes, it is less dense than water — _Why:_ $\rho = 2 \times 23.0 \div (6.02 \times 10^{23} \times (4.29 \times 10^{-8})^3) = 0.968$ g/cm³. (Sodium also reacts with water, so this is only ever shown by a teacher with a tiny piece behind a screen.)

## Visuals needed

- Oblique 3D cubes built from `counter`s and `segment`s, as in giant ionic lattices (depth moves a point right 0.5 and up 0.36 of the edge), drawn back to front: simple cubic, body-centred and face-centred cells; a crystal of $n^3$ simple cubic cells with grid lines; the 3 × 3 × 3 sodium chloride cube.
- `circle` and `segment` links to show one atom's neighbours; faded atoms (`opacity`).
- `panel`: copper box question, growing crystal, NaCl count, density working; `table`: the sharing rule.

## Next up

`solubility-and-temperature`: from particles locked in a crystal to particles leaving it, how much solid dissolves and how temperature changes that.
