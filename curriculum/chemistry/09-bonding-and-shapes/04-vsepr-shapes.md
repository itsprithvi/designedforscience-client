---
id: vsepr-shapes
module: 09-bonding-and-shapes
title: VSEPR: why water is bent
summary: Carbon dioxide is a straight line but water is bent. Count the electron pairs round the middle atom and you can predict any molecule’s shape.
level: intermediate
minutes: 10
requires: [lewis-structures]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# VSEPR: why water is bent

## Why this matters

Carbon dioxide and water both have three atoms, but one is a straight line and the other is bent. That bend is why water sticks to itself, dissolves salt and forms ice that floats. One idea, that electron pairs push each other as far apart as they can, predicts the shape of almost any small molecule from its Lewis structure.

## Goals

1. Predict the arrangement of 2 to 6 electron regions round an atom (ticks at step 2)
2. Explain why methane’s angle is 109.5°, not 90° (ticks at step 4)
3. Use lone pairs to explain why ammonia is pyramidal and water is bent (ticks at step 6)
4. Count a double bond as one region to find the shapes of CO₂ and BF₃ (ticks at step 7)

## Misconceptions this lesson fixes

- **Methane is a flat cross with 90° angles** → the predict step springs the cross into a tetrahedron, 109.5° (steps 3–4).
- **Water is straight, as H–O–H is drawn** → oxygen has 4 regions, so its two H atoms sit at two corners of a tetrahedron (step 5).
- **Only bonds decide the shape; lone pairs don't count** → ammonia and water have 4 regions like methane (step 5) and lone pairs push harder (step 6).
- **A double bond counts as two regions** → CO₂ has 2 regions and is linear (step 7).

## Metrics (HUD)

| key | label      | meaning                                         |
| --- | ---------- | ----------------------------------------------- |
| rg  | Regions    | bonded atoms + lone pairs round the middle atom |
| lp  | Lone pairs | lone pairs on the middle atom                   |
| ang | Bond angle | angle between two bonds                         |
| sh  | Shape      | the shape named from the atoms                  |

Checks (python3): tetrahedral angle $\cos^{-1}(-1/3) = 109.47°$ ("109.5°"). Ideal angles: 2 regions 180°, 3 regions 120°, 5 regions 90° and 120°, 6 regions 90°. Measured: CH₄ 109.5°, NH₃ 107° (106.7°), H₂O 104.5°; each lone pair about 2.5° ($109.5 - 107 = 2.5$, $107 - 104.5 = 2.5$). CO₂ 180°, BF₃ 120°. The 3D model is projected after turning 22° about the vertical and tipping 28° towards you; that view keeps every ball at least 57 units from every other for 4, 5 and 6 regions (checked by search). Practice: CH₂O (methanal) 3 regions 120°; H₂S 4 regions, bent; PCl₃ 4 regions (1 lone pair) trigonal pyramidal; SF₆ octahedral 90°; HCN 2 regions linear.

## Storyboard

### Step 1 · Straight or bent? · problem

**Title:** Why is water bent when carbon dioxide is straight?

**Scene:** Left: carbon dioxide as a ball-and-stick `molecule` (preset, spread 1.3) at (210, 200), "180°" above it, "carbon dioxide, $\ce{CO2}$" under it. Right: water (preset, spread 1.5, no lone pairs) at (570, 205), an `angle` arc at the oxygen (217.75° to 322.25°), "104.5°" under it, "water, $\ce{H2O}$". Bottom: "Why the difference?" (tone `unknown`).

**Body:**

Carbon dioxide and water both have three atoms, a middle atom holding two others. Yet carbon dioxide is a <b>straight line</b>, 180°, while water is <b>bent</b>, 104.5°.

Their Lewis structures are both drawn flat on paper, so the drawing doesn’t tell you. What decides the angle?

**Callout (concept):** The bent shape matters a lot: it is why water molecules stick together so well, why water dissolves salt, and why ice floats.

**Changes:** `+ carbon dioxide, straight` · `+ water, bent` · `+ their angles`

**Metrics:** rg = ? · lp = ? · ang = ? · sh = ?

### Step 2 · Balloons push apart · explore

**Title:** Electron pairs get as far apart as they can

**Scene:** The two molecules go. Left: a 3D-looking model at (230, 215): a central ball "A" (tone `accent`) with one stick and teal ball per region, placed by projecting the ideal directions (nearer balls drawn bigger and in front). Shape name under it (tone `result`). Right: `panel` "Pairs as far apart as possible" (x 460, y 120, w 310): "regions: 4", "arrangement: tetrahedral", "angle: 109.5°" (highlighted).

**Body:**

Every bond and every lone pair round an atom is a cloud of negative charge. Negative pushes negative away, so the clouds spread out <b>as far apart as possible</b>. This idea is called <b>VSEPR</b>: valence shell electron pair repulsion.

Tie balloons together at their knots and they do the same thing. Drag the slider from 2 to 6 regions and watch the arrangement each number makes.

**Callout (tip):** A <b>region</b> is any place round the middle atom where electrons gather: a single bond, a double or triple bond, or a lone pair.

**Changes:** `− the two molecules` · `+ a model with movable regions` · `+ the arrangement and angle`

**Metrics:** rg = 4 · lp = 0 · ang = 109.5° · sh = tetrahedral (live: 2 linear 180°; 3 trigonal planar 120°; 5 trigonal bipyramidal 90° and 120°; 6 octahedral 90°)

**Interaction:** `slider` "Regions round the atom", 2 to 6, step 1 (start 4). Balls slide to the new arrangement (unused ones fade out); name, panel and metrics update.

### Step 3 · Methane’s angle · predict

**Title:** What is the real angle in methane?

**Scene:** The model becomes methane drawn as a flat cross: centre "C", four "H" balls up, right, down and left. Under it "methane as drawn on paper". `panel` "Methane, $\ce{CH4}$": "4 bond pairs round carbon", "flat drawing: 90°", "real angle: ?". After the reveal the H balls slide to the tetrahedral positions; label "real methane: tetrahedral" (tone `result`); last line "real angle: 109.5°" (highlighted).

**Body:**

Methane, $\ce{CH4}$, has four bond pairs round carbon. On paper we draw it as a flat cross, with 90° between neighbouring bonds.

Real molecules are 3D. What is the angle between two C–H bonds in a real methane molecule?

After the reveal:

<b>109.5°.</b> In 3D the four pairs point to the corners of a <b>tetrahedron</b>, a pyramid with four triangle faces. Every bond is 109.5° from every other one.

**Callout (insight):** The flat cross is a handy way to write methane, but it is a 2D picture of a 3D molecule.

**Changes:** `− the slider` · `+ methane as a flat cross` · `~ (after you answer) it springs into 3D`

**Metrics:** rg = 4 · lp = 0 · ang = ? · sh = ? (after the answer: 109.5°, tetrahedral)

**Interaction:** `predict`: "The H–C–H angle in real methane is…" Choices: (a) "90°, as in the cross" (b) "109.5°" ✔ (c) "120°" (d) "180°". Hint for (a): "That is the flat drawing. In 3D the pairs can get further apart than 90°." Hint for (c): "120° is for 3 regions in a flat triangle. Four regions can’t all be 120° apart." Hint for (d): "Only two regions can be opposite each other. With four, some must be closer."

### Step 4 · Why 109.5°? · derive

**Title:** Why a tetrahedron beats a flat cross

**Scene:** Left: the flat cross, smaller (centre (140, 200)), a right-angle mark (tone `error`) and "flat: 90°". Middle: the tetrahedral methane (centre (400, 200)), "tetrahedron: 109.5°" (tone `result`). Right: `panel` (x 560, y 110, w 215): "pairs push apart", "flat: some 90°", "3D: all 109.5°" (highlighted), "further apart".

**Body:**

In the flat cross, each bond has two neighbours only 90° away. Lift two opposite bonds up and push the other two down, and all four spread out until <b>every pair is the same distance from every other</b>.

That even spread is the tetrahedron, and its angle works out at 109.5°. It is bigger than 90°, so the pairs are further apart and push each other less: the molecule has lower energy.

**Callout (tip):** For the curious: the tetrahedral angle $\theta$ has $\cos\theta = -\tfrac{1}{3}$, which gives $\theta = 109.47°$.

**Changes:** `~ the flat cross shrinks to the side` · `+ the tetrahedron next to it` · `+ the comparison`

**Metrics:** rg = 4 · lp = 0 · ang = 109.5° · sh = tetrahedral

### Step 5 · Lone pairs count · explore

**Title:** Lone pairs take up room too

**Scene:** The flat cross goes. Left: the tetrahedral model at (230, 215) for the chosen molecule; lone pairs are bigger, faded blue balls on dashed sticks with no letter. Under it e.g. "$\ce{NH3}$: trigonal pyramidal" (tone `result`). Right: `panel` "Count the regions" (x 460, y 120, w 310): "bond pairs: 3", "lone pairs: 1", "regions: 4, tetrahedral", "H–N–H angle: 107°" (highlighted); key "blue balloon = lone pair".

**Body:**

Ammonia and water also have <b>4 regions</b> round the middle atom. Ammonia has 3 bond pairs and 1 lone pair; water has 2 bond pairs and 2 lone pairs. So their pairs point to the corners of a tetrahedron too.

Switch between methane, ammonia and water. The shape you <b>name</b> comes from where the atoms are, because lone pairs are invisible in most experiments. Ammonia is a pyramid; water is bent.

**Callout (warn):** Water is not straight. H–O–H on paper looks straight, but oxygen has 4 regions, so its two H atoms sit at two corners of a tetrahedron: a bent molecule.

**Changes:** `− the flat cross` · `~ regions can be lone pairs (blue)` · `+ shape names`

**Metrics:** rg = 4 · lp = 0 · ang = 109.5° · sh = tetrahedral (live: NH₃ 1, 107°, trigonal pyramidal; H₂O 2, 104.5°, bent)

**Interaction:** `toggle` Molecule: CH₄ (start) · NH₃ · H₂O. Balls change between H and lone pair; label, panel and metrics change.

### Step 6 · Lone pairs push more · derive

**Title:** Why the angle shrinks: 109.5°, 107°, 104.5°

**Scene:** Water stays. The panel lists: "$\ce{CH4}$: 0 lone pairs, 109.5°", "$\ce{NH3}$: 1 lone pair, 107°", "$\ce{H2O}$: 2 lone pairs, 104.5°", "each lone pair: about −2.5°" (highlighted).

**Body:**

A bond pair is held between two nuclei, stretched out along the bond. A lone pair is held by only one nucleus, so it sits closer to it and spreads wider. A lone pair <b>pushes harder</b> than a bond pair.

So the bond pairs get squeezed together. Each lone pair closes the angle by about 2.5°: methane 109.5°, ammonia (1 lone pair) 107°, water (2 lone pairs) 104.5°.

**Callout (concept):** Strength of push: lone pair–lone pair > lone pair–bond pair > bond pair–bond pair.

**Changes:** `− the switch` · `~ water stays` · `+ the order of pushes`

**Metrics:** rg = 4 · lp = 2 · ang = 104.5° · sh = bent

### Step 7 · Double bonds count 1 · technique

**Title:** A double bond is one region

**Scene:** Water goes. Left: CO₂ as a flat model (centre "C", two "O" balls left and right at 95), "$\ce{CO2}$: 2 regions", "linear, 180°" (tone `result`). Right: BF₃ as a flat model (centre "B", three "F" balls at 120°), "$\ce{BF3}$: 3 regions", "trigonal planar, 120°" (tone `result`).

**Body:**

Back to carbon dioxide, O=C=O. Carbon has no lone pairs, and each double bond points in one direction, so it counts as <b>one region</b>. Two regions get as far apart as possible: a straight line, 180°.

Boron trifluoride, $\ce{BF3}$, has 3 bond pairs and no lone pairs on boron: 3 regions, a flat triangle with 120° angles. Water has 4 regions, 2 of them lone pairs, so it is bent.

**Callout (tip):** Recipe: draw the Lewis structure, count the regions round the middle atom (bonded atoms + lone pairs), pick the arrangement, then name the shape from the atoms.

**Changes:** `− water` · `+ carbon dioxide: 2 regions` · `+ boron trifluoride: 3 regions`

**Metrics:** rg = 2 or 3 · lp = 0 · ang = 180° or 120° · sh = linear, trigonal planar

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the water model (bent, two lone pairs), "$\ce{H2O}$: bent, 104.5°". Right: `panel` "Rules" (x 410, y 70, w 365): "regions push as far apart as possible", "2: 180° 3: 120° 4: 109.5°", "double bond = one region", "lone pairs push harder", "name the shape from the atoms".

**Body:**

<ul class="takeaways"><li>Electron regions (bonds and lone pairs) round an atom push apart as far as possible: <b>VSEPR</b>.</li><li>2 regions: linear 180°. 3: trigonal planar 120°. 4: tetrahedral 109.5°. 5: 90° and 120°. 6: octahedral 90°.</li><li>A double or triple bond counts as <b>one</b> region.</li><li>Lone pairs push harder than bond pairs, closing the angle by about 2.5° each: 109.5°, 107°, 104.5°.</li><li>Name the shape from the atoms: $\ce{NH3}$ is trigonal pyramidal, $\ce{H2O}$ is bent.</li></ul>

**Callout (next):** Next: a bent molecule with lopsided bonds has a positive end and a negative end. Polar molecules.

**Changes:** `− carbon dioxide and boron trifluoride` · `+ water, bent` · `+ recap card`

**Metrics:** rg = 4 · lp = 2 · ang = 104.5° · sh = bent

## Recap

- Electron regions push as far apart as possible (VSEPR).
- 2 linear 180°, 3 trigonal planar 120°, 4 tetrahedral 109.5°, 5 trigonal bipyramidal 90°/120°, 6 octahedral 90°.
- A double or triple bond is one region.
- Lone pairs push harder: 109.5° → 107° → 104.5°.
- Name the shape from the atoms: NH₃ trigonal pyramidal, H₂O bent.

## Practice

1. Methanal, $\ce{CH2O}$ (H₂C=O), has no lone pairs on carbon. What is its shape and H–C–H angle? — **Answer:** trigonal planar, about 120° — _Why:_ 3 regions (2 C–H, 1 C=O counted once).
2. Hydrogen sulfide, $\ce{H2S}$ (the rotten-egg gas), has 2 bond pairs and 2 lone pairs on sulfur. What shape is it? — **Answer:** bent — _Why:_ 4 regions in a tetrahedral arrangement, but only 2 are atoms.
3. What shape is $\ce{PCl3}$ (one lone pair on P, from the Lewis structures lesson)? — **Answer:** trigonal pyramidal — _Why:_ 4 regions, 3 bonded atoms, like ammonia.
4. Sulfur hexafluoride, $\ce{SF6}$, has 6 bond pairs on S. What are its shape and bond angles? — **Answer:** octahedral, 90° — _Why:_ 6 regions as far apart as possible point along ±x, ±y, ±z.
5. Hydrogen cyanide is H–C≡N. A student says carbon has 4 regions because it has 4 shared pairs. What is the shape really, and why? — **Answer:** linear, 180° — _Why:_ the triple bond is one region, so carbon has 2 regions (C–H and C≡N).

## Visuals needed

- `ballModel3D` (new; built here from math-2d): a central `counter` with one `segment` stick and one `counter` ball per region, placed by projecting ideal 3D directions (turn 22°, tip 28°); nearer balls bigger and drawn in front; lone pairs as faded blue balls on dashed sticks; stable ids so balls slide when the number of regions changes (unused ones fade out).
- `molecule` (ball presets): CO₂ and water in step 1. `angle`: water's 104.5° and the flat cross's 90°.
- `panel`: arrangement, counts, rules.

## Next up

`bond-polarity`: now that we know shapes, lopsided bonds in a bent or pyramidal molecule add up to a positive end and a negative end.
