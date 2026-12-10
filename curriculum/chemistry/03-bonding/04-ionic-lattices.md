---
id: ionic-lattices
module: 03-bonding
title: 'Giant ionic lattices: why salt is a cube'
summary: Look at salt through a magnifier and every grain is a tiny cube. Stack the ions and you'll see why, and why salt shatters instead of bending.
level: beginner
minutes: 8
requires: [ionic-bonding]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# Giant ionic lattices: why salt is a cube

## Why this matters

Pour some table salt onto a dark plate and look through a magnifying glass: every grain is a tiny cube. Nobody cut them. The cubes come from the way sodium ions and chloride ions stack, and the same stacking explains why salt melts only at 801 °C, why it shatters when you hit it, and why salt water conducts electricity.

## Goals

1. See that in one layer, every ion is surrounded by ions of the opposite charge (ticks at step 2)
2. Find that each ion in salt touches 6 ions of the opposite charge (ticks at step 3)
3. Build a giant ionic lattice and see the ratio of ions stay 1 : 1 (ticks at step 4)
4. Explain why the crystal grows as a cube and what the formula NaCl really means (ticks at step 5)
5. Explain why salt is brittle, melts at a high temperature and conducts only when melted or dissolved (ticks at step 7)

## Misconceptions this lesson fixes

- **Salt is made of NaCl molecules, one sodium paired with one chlorine** → each ion is held by 6 neighbours equally; NaCl only gives the 1 : 1 ratio (steps 3 and 5).
- **Each sodium ion is bonded only to the chloride ion that took its electron** → all 6 neighbours pull on it the same (step 3).
- **Strong bonds mean a crystal can bend without breaking** → a small shift lines up like charges, which push apart, so the crystal splits (step 6).
- **Solid salt conducts electricity because it is made of ions** → the ions are locked in place; they carry charge only when they can move, in melted salt or salt water (step 7).

## Metrics (HUD)

| key   | label            | meaning                                       |
| ----- | ---------------- | --------------------------------------------- |
| nb    | Neighbours       | ions of the opposite charge touching each ion |
| ratio | Na⁺ : Cl⁻        | number of sodium ions to chloride ions        |
| ions  | Ions in the cube | how many ions the drawn cube holds            |

Checked values (python3): cubes of n × n × n ions with sodium where i + j + k is odd: n = 2 → 8 ions, 4 : 4; n = 3 → 27, 13 : 14; n = 4 → 64, 32 : 32; n = 5 → 125, 62 : 63. Na⁺–Cl⁻ spacing 0.282 nm: 1 mm ÷ 0.282 nm = 3.55 million ions along an edge; (3.55 × 10⁶)³ = 4.5 × 10¹⁹ ions in a 1 mm grain (check: 2.16 mg ÷ 58.5 g/mol × 2 × 6.02 × 10²³ = 4.5 × 10¹⁹). Melting points: sodium chloride 801 °C; sugar (sucrose) about 186 °C. Projection used for the 3D pictures: depth moves a point right 0.5 and up 0.36 of the spacing, so nearest ions are at least 0.62 spacings apart on screen.

## Storyboard

### Step 1 · Tiny cubes · problem

**Title:** Why is every grain of salt a cube?

**Scene:** A magnifier `circle` (centre (250, 225), r 165) with five salt grains inside, each a small cube drawn from three `polygon` faces (front, top, side) of slightly different sizes. A handle `segment` from the circle down-right. Right: `text` lines "Table salt," / "magnified about 20 times", and a big "?" (tone unknown). At the bottom right: "Nobody cut them into cubes."

**Body:**

Sprinkle table salt on a dark plate and look at it through a magnifying glass. Every grain is a <b>tiny cube</b>, with flat faces and square corners.

Nobody cut them. Salt crystals grow that way by themselves, even when salt water dries out in a dish. What is it about sodium chloride that makes cubes?

**Callout (tip):** You can grow your own: dissolve salt in warm water, pour a little into a saucer and leave it for a few days. As the water evaporates, small square crystals appear.

**Changes:** `+ magnifier` · `+ salt grains, each a cube` · `+ the question`

**Metrics:** nb = ? · ratio = ? · ions = ?

### Step 2 · One layer · explore

**Title:** In one layer, opposite charges sit side by side

**Scene:** The magnifier goes. Left: one flat layer of ions, a 6 × 5 checkerboard 60 units apart (x 80–380, y 100–340): sodium ions (`counter`, accent, r 16, "+") and chloride ions (`counter`, teal, r 26, "−"). The sodium ion at (200, 220) has a red ring (`circle`). Right: `text` "Each $\ce{Na+}$ has 4 $\ce{Cl-}$ next to it" and "Each $\ce{Cl-}$ has 4 $\ce{Na+}$ next to it" and, lower, "like charges never touch". Legend at the bottom right: a small sodium ion "$\ce{Na+}$" and chloride ion "$\ce{Cl-}$".

**Body:**

From the last lessons: salt is made of $\ce{Na+}$ and $\ce{Cl-}$ ions, and opposite charges attract. So the ions settle with <b>opposite charges next to each other</b> and like charges kept apart.

In one flat layer that makes a checkerboard. The ringed sodium ion has a chloride ion on its left, right, top and bottom: <b>4</b> neighbours, all pulling on it.

**Callout (concept):** The chloride ions are drawn bigger because they really are: their radius (centre to edge) is 0.181 nm, against 0.102 nm for sodium ions. Both are far too small to see.

**Changes:** `− magnifier` · `+ one layer of ions, like a checkerboard` · `+ ring on one sodium ion`

**Metrics:** nb = 4 (in one layer) · ratio = 1 : 1 · ions = ?

### Step 3 · In three dimensions · predict

**Title:** How many chloride ions touch each sodium ion?

**Scene:** The layer goes. Left: a 3 × 3 × 3 cube of ions drawn in 3D (`counter`s, sodium accent r 13, chloride teal r 20, 70 apart; each layer behind is shifted right and up), the centre sodium ion ringed in red. Right: `text` "Layers stack on top of each other" and "Count the centre ion's neighbours". After the reveal: every other ion fades except the centre and its 6 neighbours (up, down, left, right, front, back), joined to the centre by `segment`s; `text` "6 neighbours".

**Body:**

Real salt is not one flat layer. Layers stack on top of each other, each one shifted so that opposite charges still sit on top of each other. How many chloride ions touch the sodium ion in the middle?

After the reveal:

<b>Six</b>: one on each side, one above, one below, one in front and one behind. Each of those 6 chloride ions pulls on it equally.

It works the other way too: every chloride ion touches 6 sodium ions. No ion has a single partner.

**Changes:** `− the flat layer` · `+ a 3 × 3 × 3 cube of ions` · `~ (after you answer) the 6 neighbours light up`

**Metrics:** nb = ? · ratio = 1 : 1 · ions = 27 (after the reveal: nb = 6)

**Interaction:** `predict`: "In a salt crystal, each sodium ion touches…" Choices: (a) "1 chloride ion: the one that took its electron" — hint: "An ion pulls on every opposite charge near it, not only its old partner. Count the ones touching the centre ion." (b) "4 chloride ions" — hint: "That is one layer. Don't forget the layer in front and the layer behind." (c) "6 chloride ions" ✔ (d) "8 chloride ions" — hint: "The ions on the corners of the small cube around the centre are farther away, along the diagonals. Only the 6 face-to-face ions touch it."

### Step 4 · Grow a crystal · explore

**Title:** A giant lattice: the pattern repeats

**Scene:** The predict picture goes. Left: a cube of n × n × n ions in 3D (`counter`s, sodium r 10, chloride r 16, 50 apart, centred near (250, 230)), its outline drawn with 12 thin `segment`s. Right: a `panel` (x 470, y 90, w 300): "$3 \times 3 \times 3 = 27$ ions", "13 $\ce{Na+}$ and 14 $\ce{Cl-}$", "ratio: about 1 : 1". Legend at the bottom right.

**Body:**

Use the slider to grow the cube. The same pattern repeats in every direction: a <b>giant ionic lattice</b>. A lattice is a regular, repeating arrangement.

Count the ions. There are always about as many sodium ions as chloride ions, and the bigger the crystal, the closer the ratio gets to exactly <b>1 : 1</b>.

**Callout (insight):** A real grain 1 mm across has about 3.5 million ions along each edge, and about $4.5 \times 10^{19}$ ions in all.

**Changes:** `− the predict picture` · `+ a cube of ions you can grow` · `+ ion count panel` · `+ slider for the edge length`

**Metrics:** nb = 6 · ratio = 13 : 14 · ions = 27 (live: n = 2 → 4 : 4 · 8; n = 4 → 32 : 32 · 64; n = 5 → 62 : 63 · 125)

**Interaction:** `slider`: ions along each edge, 2–5 (starts at 3). The cube, its outline, the panel and the metrics update live.

### Step 5 · Why a cube? · derive

**Title:** Right angles in, cube out

**Scene:** The slider goes. Left: the 3 × 3 × 3 cube of ions (spacing 60) with its outline. Right: a `panel` (x 450, y 80, w 320): "Opposite charges side by side", "Rows meet at right angles", "Layers add on every face", "Flat faces, square corners".

**Body:**

Each ion sits face to face with its 6 neighbours: left and right, up and down, front and back. So the rows of ions meet at <b>right angles</b>, like the edges of a box.

As salt water dries, new ions join on every face, in the same pattern. The crystal can only grow as a box with flat faces and square corners. That is why every grain is a <b>cube</b>, a picture of the lattice inside it.

**Callout (warn):** There is no such thing as an NaCl molecule. The formula $\ce{NaCl}$ only tells you the ratio: one $\ce{Na+}$ for every $\ce{Cl-}$ in the whole lattice. Each ion is bonded equally to all 6 of its neighbours.

**Changes:** `− slider and count panel` · `+ "why a cube" panel`

**Metrics:** nb = 6 · ratio = 1 : 1 · ions = 27

### Step 6 · Why it shatters · insight

**Title:** Push one layer and the crystal splits

**Scene:** The cube goes. Left: four rows of six ions (checkerboard, 60 apart, x 80–380, y 120–300). A `toggle` switches between:

- **As it grows:** the checkerboard; opposite charges next to each other.
- **Pushed sideways:** the top two rows slide right by one ion (x 140–440), so like charges sit on top of each other; a red dashed crack `segment` across at y 210 and two red arrows `segment` at x 470 pointing away from it.

Right: `text` lines that change: "Opposite charges touch: they attract" / "Like charges touch: they repel, so the crystal splits".

**Body:**

Hit a salt crystal with a hammer and it doesn't bend or dent like a metal. It <b>shatters</b>. Switch to see why.

A small push slides one layer along by one ion. Now <b>like charges face each other</b>, $\ce{Na+}$ over $\ce{Na+}$ and $\ce{Cl-}$ over $\ce{Cl-}$. They push apart, and the crystal splits cleanly along that layer. Ionic crystals are <b>brittle</b>.

**Callout (tip):** Salt crystals split along flat faces, so even the broken pieces are little boxes.

**Changes:** `− the cube` · `+ four rows of ions` · `+ switch: as it grows, pushed sideways`

**Metrics:** nb = 6 · ratio = 1 : 1 · ions = 24 in the picture

**Interaction:** `toggle`: "As it grows", "Pushed sideways". The top two rows slide; the crack, the arrows and the text appear.

### Step 7 · Hot and wet · insight

**Title:** High melting point, and ions that move

**Scene:** The rows go. Left: a `table` (x 30, y 90; columns 180, 130, 170; row height 50): "| Salt (ionic) | Sugar (molecules)"; "Melting point | 801 °C | about 186 °C"; "Conducts as a solid? | no | no"; "Conducts in water? | yes | no". Right: a beaker (`glass`, w 160, h 180, at (670, 380), water) with 8 ions (`counter`s, sodium r 10, chloride r 16) spread through the water; `text` "salt water: ions free to move" above it.

**Body:**

To melt salt you must shake the ions loose from millions of strong attractions pulling in every direction. That takes a lot of energy, so salt melts only at <b>801 °C</b>. Sugar, made of separate molecules, melts at about 186 °C.

In solid salt the ions are locked in place, so it can't carry electricity. Melt it or dissolve it in water and the ions are <b>free to move</b>, carrying charge through the liquid. Sugar water has no ions, so it doesn't conduct.

**Callout (concept):** Electricity in a wire is moving electrons. In salt water it is moving ions: $\ce{Na+}$ one way, $\ce{Cl-}$ the other.

**Changes:** `− the rows of ions` · `+ table: salt against sugar` · `+ beaker of salt water with free ions`

**Metrics:** nb = 6 (solid) · ratio = 1 : 1 · ions = free in water

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The table and beaker go. Left: the 3 × 3 × 3 cube of ions (spacing 60) with its outline. Right: `text` lines "giant ionic lattice", "6 neighbours each", "ratio 1 : 1", "cube-shaped crystals", "melts at 801 °C", "brittle".

**Body:**

- Ionic compounds form a <b>giant ionic lattice</b>: a regular, repeating 3D pattern of ions.
- In salt each ion touches <b>6</b> ions of the opposite charge, at right angles.
- So salt crystals grow as cubes, and $\ce{NaCl}$ means the ratio 1 : 1, not a molecule.
- Many strong attractions in every direction: high melting point (801 °C).
- Brittle: a push lines up like charges. Conducts only when melted or dissolved.

**Callout (next):** Next: two non-metals can't give and take. They share electrons instead.

**Changes:** `− table and beaker` · `+ the lattice` · `+ its properties`

**Metrics:** nb = 6 · ratio = 1 : 1 · ions = 27

## Recap

- An ionic compound is a giant ionic lattice: a regular 3D arrangement of positive and negative ions.
- In sodium chloride each ion is surrounded by 6 ions of the opposite charge.
- The ions meet at right angles, so salt crystals are cubes; the formula NaCl gives the 1 : 1 ratio, not a molecule.
- Strong attractions in every direction give a high melting point.
- Ionic solids are brittle and don't conduct; melted or dissolved, their ions move and they conduct.

## Practice

1. In the salt lattice, how many sodium ions touch each chloride ion? — **Answer:** 6 — _Why:_ the pattern is the same from either ion's point of view: one on each face.
2. Why is there no such thing as a molecule of sodium chloride? — **Answer:** each ion is bonded equally to all its neighbours in a giant lattice — _Why:_ no ion has one partner, so there is no small separate group to call a molecule; NaCl is only the ratio.
3. Why does solid salt not conduct electricity, while salt water does? — **Answer:** in the solid the ions can't move; in water they are free to move — _Why:_ an electric current needs charged particles that can move.
4. A cube of salt has 4 ions along each edge. How many ions does it hold, and how many are sodium ions? — **Answer:** 64 ions, 32 sodium — _Why:_ $4 \times 4 \times 4 = 64$, and the checkerboard pattern makes exactly half of them sodium.
5. Magnesium oxide, $\ce{MgO}$, has the same lattice as salt but its ions are $\ce{Mg^2+}$ and $\ce{O^2-}$. It melts at 2852 °C. Why is that so much higher than salt's 801 °C? — **Answer:** doubly charged ions attract each other much more strongly — _Why:_ +2 and −2 pull harder than +1 and −1, so far more energy is needed to shake the ions loose.

## Visuals needed

- `counter`: sodium ions (accent, small) and chloride ions (teal, larger), in flat checkerboards and in 3D cubes; `opacity` to fade all but the 6 neighbours.
- 3D cube of ions (new, built from `counter` + `segment`): points (i, j, k) projected with depth shifting right 0.5 and up 0.36 of the spacing, drawn back to front, with the 12 cube edges as thin `segment`s.
- `polygon`: salt grains as small cubes (front, top and side faces).
- `circle` + `segment`: the magnifier; ring on the centre ion.
- `glass`: a beaker of salt water with free ions.
- `table`, `panel`: salt against sugar; ion counts; why a cube.

## Next up

`covalent-bonding`: when two non-metals meet, neither gives electrons away, so they share pairs of electrons instead.
