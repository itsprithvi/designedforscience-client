---
id: giant-covalent
module: 03-bonding
title: Diamond, graphite and sand
summary: Pencil lead and a diamond are both pure carbon. One is soft enough to write with, the other cuts glass. The difference is how the atoms are joined.
level: beginner
minutes: 9
requires: [covalent-bonding]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# Diamond, graphite and sand

## Why this matters

The "lead" in a pencil and the diamond in a ring are both nothing but carbon atoms, yet one rubs off on paper and the other cuts glass. Sand, quartz and glass are made of silicon and oxygen joined the same giant way. Seeing how the atoms are joined explains why these substances melt only at furnace temperatures, why diamond is used on cutting blades and why graphite, alone among them, conducts electricity.

## Goals

1. Build diamond as a network where every carbon makes 4 bonds (ticks at step 2)
2. Explain why giant covalent substances have very high melting points (ticks at step 4)
3. Explain why graphite is soft and conducts electricity (ticks at step 5)
4. Work out the formula $\ce{SiO2}$ by counting bonds in silica (ticks at step 6)
5. Compare the properties of diamond, graphite and silica (ticks at step 7)

## Misconceptions this lesson fixes

- **Covalent substances always melt and boil at low temperatures** → diamond is covalent and melts at about 3550 °C, because melting it means breaking covalent bonds (steps 3 and 4).
- **A diamond is made of many small molecules** → the whole crystal is one network; there are no separate molecules (step 2).
- **Only metals conduct electricity** → graphite conducts because each carbon has one outer electron that is not in a bond (step 5).
- **Graphite is soft because its bonds are weak** → the bonds inside each layer are strong; only the pulls between layers are weak, so the layers slide (step 5).

## Metrics (HUD)

| key   | label          | meaning                                    |
| ----- | -------------- | ------------------------------------------ |
| bonds | Bonds per atom | covalent bonds each atom makes             |
| mp    | Melting point  | temperature at which the network breaks up |
| cond  | Conducts?      | whether the solid conducts electricity     |
| hard  | Hardness       | how hard or soft the solid is              |

Checked values (python3): carbon has 4 outer electrons, needs 4, so 4 bonds; in graphite 3 bonds, 4 − 3 = 1 free electron per carbon. 1 carat = 0.2 g; 0.2 ÷ 12.0 = 0.0167 mol; × 6.02 × 10²³ = 1.0 × 10²² atoms. Diamond unit cell: 8 corners + 6 faces + 4 inside = 18 atoms drawn; bonds join atoms √3/4 = 0.433 of a cell apart: 4 inside atoms × 4 = 16 bonds. Silica: Si 4 bonds, O 2 bonds; 4 O per Si, each O shared by 2 Si, 4 ÷ 2 = 2 → $\ce{SiO2}$; flat model with 12 Si has 9 + 8 = 17 O. Melting points (textbook values): diamond about 3550 °C; graphite turns to gas at about 3650 °C; silica (quartz) about 1700 °C (1713 °C); water boils at 100 °C, salt melts at 801 °C. Diamond burns in air when strongly heated, so melting is quoted for heating with no air.

## Storyboard

### Step 1 · Same atoms · problem

**Title:** Pencil lead and diamond: both pure carbon?

**Scene:** Left: a pencil (`rect` body x 70–290, y 180–224, tone `accent`; `polygon` sharpened tip with a dark lead point), "pencil lead: graphite" / "soft, conducts electricity". Right: a cut diamond (`polygon` gem around (600, 200), tone `blue`, with facet `segment`s), "diamond" / "hardest natural substance". `text` (400, 360) "both: only carbon atoms, C" and (400, 400) "So why so different?" (tone `unknown`).

**Body:**

The "lead" in your pencil is graphite. It is so soft that it rubs off onto paper, and it conducts electricity. A diamond is the hardest natural substance: it can cut glass, and it does not conduct.

Both are made of nothing but <b>carbon atoms</b>. How can the same atoms make two such different things?

**Callout (concept):** Different forms of the same element are called allotropes. Diamond and graphite are allotropes of carbon.

**Changes:** `+ a pencil` · `+ a diamond` · `+ the question`

**Metrics:** bonds = ? · mp = ? · cond = graphite yes, diamond no · hard = ?

### Step 2 · Build a diamond · explore

**Title:** Every carbon makes 4 bonds

**Scene:** The pencil and diamond go. Diamond's unit cell (`molecule` from a spec: 18 carbon balls, 16 bonds; turned 28° and tipped 18°, drawn far to near) centred at (300, 225), with the cube's 12 edges as faint dashed `segment`s. One carbon (the one a quarter of the way in) is ringed in accent. A slider shows 1 atom, then its 4 neighbours (a pyramid of bonds), then all 18 atoms and the cube outline. `text` at (620, 225): "1 carbon atom" / "4 bonds to 4 neighbours" / "the network goes on" + "in every direction".

**Body:**

Drag the slider to build a diamond. Carbon has 4 outer electrons and needs 4 more, so each carbon atom makes <b>4 covalent bonds</b>, pointing to the corners of a pyramid shape.

Each neighbour makes 4 bonds too, and so on, in every direction. There are no separate molecules: the whole crystal is <b>one giant network</b> of bonded atoms.

**Callout (insight):** A 1-carat diamond weighs 0.2 g and holds about $10^{22}$ carbon atoms, all joined into one network.

**Changes:** `− the pencil and diamond` · `+ one carbon atom` · `+ slider: add its neighbours, then the whole cell`

**Metrics:** bonds = 4 · mp = ? · cond = ? · hard = ?

**Interaction:** `slider`: atoms shown 1, 5 or 18 (starts at 1). Atoms and bonds fade in; the cube outline appears at 18; the caption changes.

### Step 3 · Melt a diamond? · predict

**Title:** Covalent like water, so does it melt easily?

**Scene:** The whole cell stays. Right: `text` (620, 210) "heated with no air:" and (620, 250) "melts at ? °C" (tone `unknown`). After the reveal: "melts at about 3550 °C" (tone `result`).

**Body:**

Water is covalent and boils at 100 °C. Diamond is covalent too. Heated with no air (so it cannot burn), at what temperature does diamond melt?

After the reveal:

Diamond does not melt until about <b>3550 °C</b>, hotter than almost any furnace. To melt it, you must break <b>covalent bonds</b>: there are no weak pulls between molecules, because there are no separate molecules.

**Changes:** `~ the whole cell stays` · `+ the question` · `~ (after you answer) its melting point`

**Metrics:** bonds = 4 · mp = ? · cond = ? · hard = ? (after the reveal: mp = about 3550 °C)

**Interaction:** `predict`: "Heated with no air, diamond melts at…" Choices: (a) "about 100 °C, like water" — hint: "Water boils low because only weak pulls hold its molecules together. Diamond has no separate molecules." (b) "about 800 °C, like salt" — hint: "Salt is held by attractions between ions. Diamond's atoms are held by covalent bonds, which are stronger still." (c) "about 3550 °C" ✔ (d) "never: diamond cannot melt" — hint: "With enough energy any bond can be broken. Diamond needs a lot, but not an endless amount."

### Step 4 · No weak links · prove

**Title:** To melt it, bonds must break

**Scene:** The question goes. Left: three small water molecules around (180, 230) with dashed accent pulls between them; "water: break weak pulls" / "boils at 100 °C". Right: the diamond cell (smaller, centred at (560, 190)); "diamond: break covalent bonds" / "melts at about 3550 °C".

**Body:**

Compare the two pictures. To boil water you only beat the <b>weak pulls</b> between molecules. In diamond every atom is joined to its neighbours by strong covalent bonds, so there is <b>no weak link</b> anywhere.

Melting diamond means breaking millions upon millions of covalent bonds. That is why <b>giant covalent</b> substances have very high melting points and are very hard.

**Callout (warn):** "Covalent" does not decide the melting point on its own. Small covalent molecules melt low; a giant covalent network melts very high. What matters is what has to break.

**Changes:** `− the question` · `~ diamond moves right` · `+ water molecules with weak pulls`

**Metrics:** bonds = 4 · mp = about 3550 °C · cond = ? · hard = very hard

### Step 5 · Graphite layers · explore

**Title:** Graphite: layers that slide

**Scene:** Water and diamond go. Three graphite layers (each a `molecule`: a honeycomb of carbon balls seen from above at a slant), centred at (270, 225), 80 apart, with dashed accent `segment`s between the layers. Right (x 620): "3 bonds per carbon", "1 free electron each" (blue), "weak pulls between layers" (accent). A slider pushes the top layer up to 60 to the right; its dashed links lean, and "the top layer slides" appears.

**Body:**

In graphite each carbon makes only <b>3 bonds</b>, in flat sheets of hexagons. The sheets are stacked in layers, held to each other only by <b>weak pulls</b>. Drag the slider to push the top layer.

The layers slide easily, so graphite is soft and slippery: pencil marks are layers rubbed off onto paper. Each carbon's fourth outer electron is not in a bond; it is <b>free to move</b> along its layer, so graphite conducts electricity.

**Callout (tip):** A single layer of graphite is called graphene. It is one atom thick and stronger than steel for its weight.

**Changes:** `− water and diamond` · `+ three layers of graphite` · `+ weak pulls between the layers` · `+ slider to push the top layer`

**Metrics:** bonds = 3 · mp = about 3650 °C · cond = yes · hard = soft

**Interaction:** `slider`: push the top layer, 0–1 in quarters (starts at 0). The top layer slides right; the caption appears once it moves.

### Step 6 · Why SiO₂? · derive

**Title:** Sand: counting gives the formula

**Scene:** Graphite goes. Left: a flat silica network (`molecule`, ball): 12 Si on a 4 × 3 grid 104 apart with an O between each pair of neighbours (17 O); one Si and its 4 O ringed in accent. Right: `panel` (x 455, y 110, w 310): "each Si: 4 bonds to O", "each O: shared by 2 Si", "O per Si: $4 \div 2 = 2$", "formula: $\ce{SiO2}$" (highlighted).

**Body:**

Sand and quartz are silica, a giant network of silicon and oxygen atoms. Silicon is below carbon in the table, so it makes <b>4 bonds</b>; oxygen makes <b>2</b>.

Look at the orange silicon: it has 4 oxygens. But each oxygen sits between <b>2</b> silicons, so only half of each belongs to it. $4 \div 2 = 2$ oxygens per silicon, so the formula is $\ce{SiO2}$.

**Callout (concept):** This flat picture is a model. Real silica is 3D: each silicon sits in the middle of 4 oxygens arranged like diamond's bonds.

**Changes:** `− graphite` · `+ a silica network` · `+ card: counting the oxygens`

**Metrics:** bonds = Si 4, O 2 · mp = about 1700 °C · cond = no · hard = hard

### Step 7 · Three networks · explore

**Title:** Diamond, graphite and silica side by side

**Scene:** The card goes. Left: the chosen structure centred at (230, 225). Right: `panel` (x 450, y 110, w 320), first line highlighted. A `toggle` picks:

- **Diamond:** the unit cell; "diamond, C", "bonds per atom: 4", "melts: about 3550 °C", "conducts: no", "very hard: cutting tools".
- **Graphite:** the three layers; "graphite, C", "bonds per atom: 3", "about 3650 °C (to gas)", "conducts: yes", "soft, slippery: pencils".
- **Silica:** the network; "silica, $\ce{SiO2}$", "bonds: Si 4, O 2", "melts: about 1700 °C", "conducts: no", "hard: sand, quartz".

**Body:**

Switch between the three giant covalent structures. All of them have very high melting points, because melting means breaking covalent bonds.

Only graphite conducts, because only graphite has electrons that are not in bonds. Diamond and silica are hard because their bonds point in every direction; graphite is soft because its layers slide.

**Callout (insight):** Diamond-tipped blades cut stone and tiles. Sand is melted at about 1700 °C to make glass.

**Changes:** `− the counting card` · `+ the chosen structure` · `+ its properties` · `+ switch: three structures`

**Metrics:** bonds = 4 · mp = about 3550 °C · cond = no · hard = very hard (graphite: 3 · about 3650 °C · yes · soft; silica: Si 4, O 2 · about 1700 °C · no · hard)

**Interaction:** `toggle`: "Diamond", "Graphite", "Silica". The picture, the card and the metrics change.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The toggle picture goes. Left: diamond's unit cell. Right (x 580): "one giant network", "no separate molecules", "melting breaks covalent bonds", "very high melting point" (tone `result`).

**Body:**

- A <b>giant covalent</b> structure is one huge network of atoms joined by covalent bonds, with no separate molecules.
- Melting it means breaking covalent bonds, so the melting point is very high.
- Diamond: each carbon makes 4 bonds; very hard, does not conduct.
- Graphite: 3 bonds per carbon in sliding layers; soft, and its free electrons conduct.
- Silica, $\ce{SiO2}$: each Si bonds to 4 O and each O to 2 Si; hard, melts at about 1700 °C.

**Callout (next):** Next: metals are giant structures too, held together by a sea of electrons.

**Changes:** `− the toggle picture` · `+ diamond's network` · `+ the rules`

**Metrics:** bonds = 4 or 3 · mp = very high · cond = graphite only · hard = mostly hard

## Recap

- Giant covalent substances are single networks of covalently bonded atoms, with no separate molecules.
- They have very high melting points because melting breaks covalent bonds.
- Diamond (4 bonds per C) is very hard and does not conduct.
- Graphite (3 bonds per C, layers) is soft and conducts, thanks to one free electron per carbon.
- Silica, $\ce{SiO2}$, has 4 bonds per Si and 2 per O, giving 2 O for every Si.

## Practice

1. Why does graphite conduct electricity but diamond does not? — **Answer:** graphite has one free electron per carbon; diamond has none — _Why:_ in graphite each carbon uses 3 of its 4 outer electrons in bonds; in diamond all 4 are in bonds.
2. Why is graphite used in pencils and as a lubricant for locks? — **Answer:** its layers slide over each other easily — _Why:_ the layers are held together only by weak pulls, so they rub off or slip.
3. Silicon carbide is a giant covalent substance where each silicon bonds to 4 carbons and each carbon to 4 silicons. What is its formula? — **Answer:** $\ce{SiC}$ — _Why:_ each Si has 4 C, but each C is shared by 4 Si, so 4 ÷ 4 = 1 C per Si.
4. Iodine and diamond are both held by covalent bonds. Iodine melts at 114 °C and diamond at about 3550 °C. Explain the difference. — **Answer:** iodine is made of small $\ce{I2}$ molecules; diamond is one giant network — _Why:_ melting iodine breaks only weak pulls between molecules; melting diamond breaks covalent bonds.
5. A 1-carat diamond has a mass of 0.2 g. About how many carbon atoms does it contain, and how many separate molecules? ($N_A = 6.02 \times 10^{23}$ per mole, C = 12.0) — **Answer:** about $1.0 \times 10^{22}$ atoms, in a single network (no separate molecules) — _Why:_ 0.2 ÷ 12.0 × 6.02 × 10²³ = 1.0 × 10²²; every atom is bonded into the same structure.

## Visuals needed

- `molecule` from a spec: diamond's 18-atom unit cell projected (yaw −28°, pitch 18°), atoms sorted far to near, `atomAlpha` to build it 1 → 5 → 18, `atomTones` ring on the centre atom; graphite layers as honeycomb patches flattened (y × 0.45), one molecule per layer so the top one can slide; flat silica network with `atomTones`.
- `segment`: dashed cube edges (`alpha` hides them until the cell is complete), dashed weak pulls between graphite layers and between water molecules, diamond facets.
- `rect`, `polygon`: pencil and diamond. `panel`: the counting card and property cards.

## Next up

`metallic-bonding`: metals are giant structures too, but held together by positive ions in a sea of moving electrons.
