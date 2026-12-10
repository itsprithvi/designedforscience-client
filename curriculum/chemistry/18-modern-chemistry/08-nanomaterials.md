---
id: nanomaterials
module: 18-modern-chemistry
title: Nanomaterials, graphene and buckyballs
summary: Gold is yellow, yet gold particles 20 nanometres across are ruby red. Shrink a material far enough and its surface takes over, and carbon turns into sheets, tubes and footballs.
level: advanced
minutes: 10
requires: [giant-covalent, band-theory]
curricula: [CBSE 12, ISC 12, TN HSC 2, A Level 9701]
---

# Nanomaterials, graphene and buckyballs

## Why this matters

Sunscreens that go on clear, car exhausts that clean themselves, phone screens and stronger, lighter sports gear all use materials made of particles only a few nanometres across. At that size a large share of the atoms sit on the surface, and properties such as colour and reactivity change. Carbon goes further, building sheets one atom thick, tubes and hollow footballs, whose properties follow from their bonding and their bands.

## Goals

1. Use the nanometre and the 1–100 nm range of nanomaterials (ticks at step 2)
2. Work out the share of atoms on a particle's surface, and why it grows as size falls (ticks at step 4)
3. Explain how size changes colour and reactivity (ticks at step 5)
4. Describe graphene, nanotubes and buckyballs and link their properties to bonding (ticks at step 6)
5. Prove that a closed carbon cage needs exactly 12 pentagons (ticks at step 7)

## Misconceptions this lesson fixes

- **The surface is a thin skin that hardly matters** → in a particle 10 atoms across, about half the atoms are on the surface (step 3).
- **A substance has the same properties at any size** → gold particles 20 nm across are red, not yellow, and nanoparticles are better catalysts (steps 1 and 5).
- **A nanoparticle is a new substance** → it is the same element or compound; only its size has changed (step 5).
- **All forms of carbon behave alike** → diamond is an insulator, graphene conducts very well, and $\ce{C60}$ is a molecule that dissolves (step 6).

## Metrics (HUD)

| key  | label                | meaning                                       |
| ---- | -------------------- | --------------------------------------------- |
| size | Size                 | how big the particle or structure is          |
| surf | Atoms on the surface | share of atoms that sit on the surface        |
| form | Carbon form          | which arrangement of carbon atoms (steps 6–8) |

Checks (python3). Model particle: a cube of $n \times n \times n$ gold atoms, 0.29 nm apart (gold atom diameter 0.29 nm, so about 3.4 atoms per nm). Surface share $1 - ((n - 2)/n)^3$: $n = 2$ 100%, 3 96%, 4 88% (87.5), 5 78%, 6 70%, 7 64%, 8 58%, 9 53%, 10 49% ($1000 - 512 = 488$). Sizes $0.29n$: 0.6 to 2.9 nm. A 20 nm particle: $n = 69$, $1 - (67/69)^3 = 8\%$. A 1 cm lump: $n = 0.01 / 0.29 \times 10^{-9} = 3.4 \times 10^7$, share $\approx 6/n = 1.7 \times 10^{-7}$ ("fewer than 2 in 10 million"). In the 10 × 10 slice the outer ring holds $100 - 64 = 36$. Scale (nm): gold atom 0.29, $\ce{C60}$ 0.7, gold particle 20, virus 100, red blood cell 7000, hair 80,000; $80\,000 / 20 = 4000$. Light microscopes can't show things much under about 200 nm. Gold particles about 20 nm absorb most strongly near 520 nm (green); the colour wheel from `colour-and-light` makes the rest look red. Graphite layers 0.34 nm apart; diamond band gap 5.5 eV as in `band-theory`. Fullerene: $V = (5p + 6h)/3$, $E = (5p + 6h)/2$, $F = p + h$; $V - E + F = 2$, times 6: $10p + 12h - 15p - 18h + 6p + 6h = 12$, so $p = 12$. $\ce{C60}$: $h = 20$, $V = 180/3 = 60$, $E = 90$, $60 - 90 + 32 = 2$; $\ce{C70}$: $h = 25$, $V = 210/3 = 70$. $M(\ce{C60}) = 60 \times 12.0 = 720$ g/mol. Practice: $1\ \text{mm} = 10^{-3} / 10^{-9} = 10^6$ nm; $n = 4$: $64 - 8 = 56$, 87.5%; $0.72 / 720 = 0.0010$ mol, $\times 6.02 \times 10^{23} = 6.02 \times 10^{20}$.

## Storyboard

### Step 1 · Red gold · problem

**Title:** Why are tiny gold particles red?

**Scene:** Left: a gold ring (two `circle`s, r 70 and 52, tone `accent`) at (200, 200), "a gold ring: yellow" under it. Right: a beaker (`glass` beaker at x 560, base y 270) of ruby-red liquid, labelled "tiny gold particles in water:" and "ruby red" (tone `error`). Bottom: "The same gold atoms. Why red?" (tone `unknown`).

**Body:**

For centuries, glassmakers made ruby-red glass for windows by adding a pinch of gold. Today chemists make the same red by spreading tiny gold particles through water.

A gold ring is yellow. These are the same gold atoms, so <b>why is the liquid red?</b>

**Callout (concept):** Each red particle is about 20 nanometres across. A nanometre is a billionth of a metre.

**Changes:** `+ a gold ring` · `+ a beaker of red gold particles`

**Metrics:** size = ? · surf = ? · form = —

### Step 2 · How small is nano · insight

**Title:** From a hair to an atom

**Scene:** The ring and beaker go. Top: "1 nm = $10^{-9}$ m, a billionth of a metre". A ruler (`segment`, x 70–750, y 230) on a log scale: ticks every 110 units from 0.1 nm (x 80) to 100,000 nm (x 740), each 10 times the last, numbered under it. A green band (`rect`) over 1–100 nm, "nano: 1 to 100 nm" (tone `result`). Dots on the ruler with labels alternately above and below: "gold atom 0.29 nm", "buckyball 0.7 nm", "red gold particle 20 nm" (red dot), "virus 100 nm", "red blood cell 7000 nm", "hair 80,000 nm".

**Body:**

A <b>nanometre</b> (nm) is $10^{-9}$ m, a billionth of a metre. Line up about 3 gold atoms and they span 1 nm.

A <b>nanomaterial</b> has particles or features between about 1 and 100 nm: bigger than single atoms, but too small to see even with an ordinary microscope.

**Callout (tip):** Each step along this scale is 10 times bigger than the last. A hair is about 4000 times wider than one of the red gold particles.

**Changes:** `− ring and beaker` · `+ a size scale from atoms to a hair` · `+ the nano range`

**Metrics:** size = 20 nm · surf = ? · form = —

### Step 3 · On the surface · predict

**Title:** How many atoms are on the surface?

**Scene:** The scale goes. Left: one slice through a cube of gold atoms: a 10 × 10 square of `counter`s (r 12, 30 apart, centred on (190, 220)), all tone `accent`; under it "one slice through the cube" and "model: atoms in a simple cube" (muted). Right: a `panel` (x 400, y 70, w 375) "A gold nanoparticle": "10 atoms along each edge, 2.9 nm", "all: $10^3 = 1000$ atoms", "on the surface: ?" (highlighted). After the reveal the outer ring of the slice turns green and the inner atoms grey, and the panel reads "10 atoms along each edge, 2.9 nm", "all: $10^3 = 1000$ atoms", "inside: $8^3 = 512$", "surface: $1000 - 512 = 488$", "share: $488 \div 1000 = 49\%$" (highlighted).

**Body:**

Picture a gold nanoparticle as a cube of atoms, 10 along each edge: 1000 atoms, about 2.9 nm across. About what share of them sit on the surface?

After the reveal:

<b>About half: 488 of 1000.</b> Peel off the outer layer and a cube 8 atoms along each edge is left inside: $8^3 = 512$ atoms. The other $1000 - 512 = 488$ are on the surface.

In a 1 cm lump of gold, fewer than 2 atoms in 10 million are on the surface.

**Callout (warn):** A surface is not a thin, unimportant skin. In a nanoparticle about half the atoms are surface atoms, and they behave differently from the atoms inside.

**Changes:** `− size scale` · `+ a slice through a cube of 1000 gold atoms` · `~ (after you answer) the surface atoms light up`

**Metrics:** size = 2.9 nm · surf = ? (after the answer: 49%) · form = —

**Interaction:** `predict`: "About what share of the 1000 atoms are on the surface?" Choices: (a) "about 1%: the surface is a thin skin" (b) "about 10%" (c) "about half" ✔ (d) "all of them". Hint for (a): "For a big lump it is. Here one layer is a big part: count the outer ring of the slice." Hint for (b): "In this slice the outer ring alone holds 36 of the 100 atoms, and in 3D the top and bottom layers add more." Hint for (d): "The atoms inside the outer layer, $8 \times 8 \times 8 = 512$ of them, are not on the surface."

### Step 4 · Shrink it · explore

**Title:** The smaller the particle, the more surface

**Scene:** The slice shows $n \times n$ atoms (outer ring green, inner grey). The panel, "Shrink the particle": "$n$ atoms along each edge, $0.29n$ nm", "all: $n^3$ atoms", "inside: $(n-2)^3$", "surface: …", "share on the surface: …%" (highlighted). Under it: "a 1 cm lump: under 2 in 10 million" (muted).

**Body:**

Drag the slider to change the particle's size. The smaller it is, the bigger the share of its atoms on the surface: 49% at 10 atoms across, 78% at 5.

Surface atoms have fewer neighbours to bond to, so they are more reactive. That is why <b>nanoparticles behave differently</b> from a lump of the same substance.

**Callout (tip):** A catalyst works at its surface. Car exhausts use platinum and palladium as nanoparticles, so far less of these costly metals is needed.

**Changes:** `~ surface atoms counted for any size` · `+ slider: atoms along each edge`

**Metrics:** size = 2.9 nm · surf = 49% · form = — (live: 2 → 0.6 nm, 100%; 3 → 0.9 nm, 96%; 4 → 1.2 nm, 88%; 5 → 1.5 nm, 78%; 6 → 1.7 nm, 70%; 7 → 2.0 nm, 64%; 8 → 2.3 nm, 58%; 9 → 2.6 nm, 53%)

**Interaction:** `slider`: atoms along each edge, 2 to 10, step 1 (starts at 10). The slice, the panel and the metrics update.

### Step 5 · New properties · insight

**Title:** Size changes colour and reactivity

**Scene:** The slice goes. Three `panel`s (w 240, at x 25, 280, 535, y 50): "Colour": "20 nm gold absorbs", "green light, 520 nm,", "so it looks ruby red"; "Reactivity": "many atoms exposed:", "Pt and Pd particles", "clean car exhausts"; "Sunscreen": "zinc oxide under 100 nm", "blocks ultraviolet", "but looks clear on skin". Below: "white light after passing through red gold: green missing" and a rainbow strip (`spectrum`, absorption, x 130–670, 400–700 nm) with a dark line at 520 nm.

**Body:**

In the red liquid, the electrons at the surface of each gold particle slosh back and forth together and absorb <b>green light</b>, about 520 nm. White light minus green looks ruby red. A big lump of gold absorbs blue instead, and looks yellow.

Size changes other properties too: nanoparticles make better catalysts, and zinc oxide particles smaller than 100 nm block ultraviolet light yet look clear on skin.

**Callout (insight):** A nanoparticle is not a new substance. It is the same element or compound; only its size, and so its share of surface atoms, has changed.

**Changes:** `− the slice` · `+ three properties that change with size` · `+ the light red gold absorbs`

**Metrics:** size = 20 nm · surf = about 8% at 20 nm · form = —

### Step 6 · Carbon shapes · explore

**Title:** Carbon as sheets, tubes and balls

**Scene:** The cards and spectrum go. Left: a drawing of the chosen form, built from hexagons (`polygon`s) with a dot (`counter`) at each carbon atom. Right: a `panel` (x 410, y 90, w 365) titled with the form, and its size under it (muted). A toggle picks:

- **Graphite:** three flattened layers of hexagons, dashed blue lines between them, "weak forces between layers"; "layers of hexagons", "each C bonded to 3 others", "layers slide: soft, pencil “lead”", "conducts along the layers"; "layers 0.34 nm apart".
- **Graphene:** one honeycomb sheet, "one sheet of carbon atoms"; "one layer, one atom thick", "each C: 3 bonds + 1 free electron", "no band gap: conducts very well", "strongest material ever measured"; "0.34 nm thick".
- **Nanotube:** a honeycomb between two lines with an ellipse at each end, "a rolled-up sheet"; "graphene rolled into a tube", "about 1 nm wide", "very strong, light fibres", "a metal or a semiconductor"; "about 1 nm wide".
- **Buckyball:** a dashed circle with a red pentagon in the middle ringed by 5 hexagons, "front: a pentagon ringed by hexagons"; "a molecule of 60 carbon atoms", "12 pentagons + 20 hexagons", "shaped like a football", "dissolves in some solvents"; "0.7 nm across".

**Body:**

Diamond and graphite are giant structures of carbon. Peel off one layer of graphite and you have <b>graphene</b>: a sheet one atom thick. Roll it up and you have a <b>nanotube</b>; close it into a cage and you have a <b>buckyball</b>.

Switch between them. In graphene each carbon uses 3 electrons in bonds and the 4th is shared over the whole sheet; its bands touch with no gap, so it conducts very well.

**Callout (concept):** Diamond uses all 4 electrons in bonds and has a band gap of 5.5 eV, so it doesn't conduct. Same element, different bonding, different properties.

**Changes:** `− the three properties` · `+ a carbon form and its properties` · `+ toggle: carbon form`

**Metrics:** size = 0.34 nm thick · surf = every atom · form = graphene (live: graphite → layers 0.34 nm apart, only the outer layers; nanotube → about 1 nm wide, every atom; buckyball → 0.7 nm across, every atom)

**Interaction:** `toggle`: Graphite / Graphene / Nanotube / Buckyball (starts on Graphene). The drawing, the panel and the metrics update.

### Step 7 · Twelve pentagons · prove

**Title:** Why every carbon cage has 12 pentagons

**Scene:** The toggle goes; the buckyball drawing stays on the left. Right: a `panel` (x 385, y 40, w 390) "p pentagons, h hexagons": "corners $V = \dfrac{5p + 6h}{3}$ (3 rings per atom)", "edges $E = \dfrac{5p + 6h}{2}$ (2 rings per bond)", "Euler, closed cage: $V - E + (p + h) = 2$", "$\times 6$: $10p + 12h - 15p - 18h + 6p + 6h = 12$", "so $p = 12$, whatever $h$ is" (highlighted), "$h = 20$: $V = \dfrac{60 + 120}{3} = 60$ atoms".

**Body:**

Count the corners and edges of a cage made of $p$ pentagons and $h$ hexagons. Three rings meet at every carbon atom, and two rings share every bond.

Euler's rule says corners − edges + faces = 2 for any closed cage without holes. Put the counts in and the hexagons cancel: <b>$p = 12$, always</b>. Twelve pentagons curve the sheet into a closed ball; with 20 hexagons you get $\ce{C60}$.

**Callout (tip):** Hexagons alone make a flat sheet, graphene, which never closes. Bigger cages such as $\ce{C70}$ still have exactly 12 pentagons, only more hexagons.

**Changes:** `− toggle` · `+ buckyball` · `+ proof: 12 pentagons`

**Metrics:** size = 0.7 nm · surf = every atom · form = buckyball $\ce{C60}$

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The proof goes. Left: a graphene sheet, "graphene". Right: a `panel` "Rules" (x 400, y 40, w 380): "1 nm = $10^{-9}$ m; nano: 1–100 nm", "Smaller particle → more surface", "Surface atoms: reactive, new colours", "Graphene: one layer, conducts", "Nanotubes: rolled-up graphene", "Fullerene cages: 12 pentagons".

**Body:**

- A <b>nanometre</b> is $10^{-9}$ m; nanomaterials have particles or features about 1–100 nm across.
- The smaller a particle, the bigger the share of its atoms on the surface: about half at 10 atoms across.
- Surface atoms change properties: nanoparticles are better catalysts and can have new colours.
- <b>Graphene</b> is one layer of graphite; it conducts because every carbon has a delocalised electron. <b>Nanotubes</b> are rolled-up graphene.
- A closed carbon cage always has 12 pentagons; $\ce{C60}$ adds 20 hexagons.

**Callout (next):** Next: green chemistry. Designing reactions, catalysts and solvents so that less waste is made in the first place.

**Changes:** `− buckyball and proof` · `+ graphene` · `+ rules`

**Metrics:** size = 1–100 nm · surf = grows as size falls · form = sheet, tube, ball

## Recap

- 1 nm = $10^{-9}$ m; nanomaterials are about 1–100 nm.
- Surface share $= 1 - \left(\tfrac{n-2}{n}\right)^3$ for a cube $n$ atoms across: it grows fast as $n$ shrinks.
- Size changes colour (red gold) and reactivity (catalysts).
- Graphene, nanotubes and fullerenes are forms of carbon with 3 bonds per atom; graphene conducts with no band gap.
- Every closed fullerene cage has exactly 12 pentagons.

## Practice

1. How many nanometres are there in 1 mm? — **Answer:** 1,000,000 — _Why:_ $10^{-3}\ \text{m} \div 10^{-9}\ \text{m} = 10^6$.
2. A particle is a cube 4 atoms along each edge. What share of its atoms are on the surface? — **Answer:** 87.5% — _Why:_ $4^3 = 64$ atoms; inside $2^3 = 8$; surface $64 - 8 = 56$; $56 \div 64 = 0.875$.
3. Why is 1 g of platinum as nanoparticles a far better catalyst than a 1 g lump? — **Answer:** far more of its atoms are on the surface, where reactions happen — _Why:_ a catalyst works only at its surface, and nanoparticles have a much bigger share of surface atoms.
4. Find the molar mass of $\ce{C60}$, and the number of molecules in 0.72 g. — **Answer:** 720 g/mol; $6.02 \times 10^{20}$ molecules — _Why:_ $60 \times 12.0 = 720$; $0.72 \div 720 = 0.0010$ mol; $0.0010 \times 6.02 \times 10^{23} = 6.02 \times 10^{20}$.
5. Graphene conducts electricity but diamond doesn't. Explain using bonding and bands. — **Answer:** in graphene each carbon bonds to 3 others and its 4th electron is delocalised, so its bands touch with no gap; in diamond all 4 electrons are in bonds and there is a 5.5 eV gap — _Why:_ a current needs electrons that can move into empty levels right above them.

## Visuals needed

- Gold ring from `circle`s; `glass` beaker of red liquid.
- A log-scale size ruler from `segment`s, `counter` dots and `text`, with a shaded `rect` for 1–100 nm (math-2d has `logScale`, but this ruler needs alternating labels above and below).
- An $n \times n$ slice of `counter`s with the outer ring coloured.
- `spectrum` (absorption) with a line at 520 nm; three `panel` cards.
- Honeycomb sheets built from hexagon `polygon`s and `counter` atoms (flattened for graphite layers, clipped between two `segment`s with `circle` ends for a nanotube); a buckyball face from a pentagon and 5 hexagons in a dashed `circle`. These are new drawings built from math-2d pieces (the chem kit's `molecule` has no lattice or cage presets).

## Next up

`green-chemistry`: from making new materials to making any chemical with as little waste and harm as possible, using atom economy, catalysts and safer solvents.
