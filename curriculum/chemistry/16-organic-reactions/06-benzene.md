---
id: benzene
module: 16-organic-reactions
title: Benzene and aromaticity
summary: Cyclohexene wipes out the orange of bromine water in seconds. Benzene, drawn with three double bonds, doesn't react at all. A ring of shared electrons explains why.
level: advanced
minutes: 9
requires: [resonance, alkenes-and-addition]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Benzene and aromaticity

## Why this matters

Benzene, $\ce{C6H6}$, is the ring inside dyes, medicines such as paracetamol and aspirin, and plastics such as the polystyrene in a foam cup. Its drawing shows three double bonds, yet it refuses to react like an alkene. Understanding why explains a whole family of compounds, the aromatics, and why they react the way they do.

## Goals

1. Explain why all six ring bonds in benzene are the same length (ticks at step 2)
2. Describe the six delocalised p electrons above and below the ring (ticks at step 3)
3. Use enthalpies of hydrogenation to find benzene's extra stability, 152 kJ/mol (ticks at step 5)
4. Explain why benzene does substitution rather than addition (ticks at step 6)
5. Name simple aromatic compounds (ticks at step 7)

## Misconceptions this lesson fixes

- **Benzene has three C=C bonds, so it reacts like an alkene** → it keeps bromine water orange, and its hydrogenation gives out far less heat than three C=C would (steps 1 and 4).
- **Benzene flips quickly between its two Kekulé drawings** → the real molecule is always one blend, with six equal 140 pm bonds (step 2).
- **Adding across benzene's ring would be like adding to an alkene** → addition breaks the ring of six shared electrons and loses 152 kJ/mol of stability, so benzene swaps an H instead (step 6).

## Metrics (HUD)

| key   | label           | meaning                                                     |
| ----- | --------------- | ----------------------------------------------------------- |
| len   | Ring bonds      | the length of the carbon–carbon bonds in the ring           |
| dh    | ΔH with H₂      | heat change when benzene takes hydrogen to make cyclohexane |
| extra | Extra stability | how much lower in energy real benzene is than Kekulé's ring |

Checks (python3, kit masses C 12.0, H 1.0, Br 79.9): bond lengths from the resonance lesson: C–C 154 pm, C=C 134 pm, benzene ring 140 pm. $\ce{C6H10 + H2 -> C6H12}$: C 6, H 12 ✔; $\Delta H = -120$ kJ/mol. $\ce{C6H6 + 3H2 -> C6H12}$: H $6 + 6 = 12$ ✔; measured $-208$ kJ/mol; expected for three C=C $3 \times (-120) = -360$; extra stability $360 - 208 = 152$ kJ/mol. $\ce{C6H6 + Br2 -> C6H5Br + HBr}$: C 6, H $5 + 1 = 6$, Br 2 ✔. $\ce{C6H6 + Br2 -> C6H6Br2}$ ✔. Each carbon: 4 outer electrons, 3 in σ bonds, 1 in a p orbital; $6 \times 1 = 6$ delocalised electrons. Mr: benzene $6 \times 12.0 + 6 \times 1.0 = 78.0$; methylbenzene $\ce{C7H8}$ $84.0 + 8.0 = 92.0$. Practice 3: $2 \times 120 = 240$. Practice 4: $39 / 78.0 = 0.50$ mol benzene, $3 \times 0.50 = 1.5$ mol $\ce{H2}$, $1.5 \times 2.0 = 3.0$ g.

## Storyboard

### Step 1 · Bromine water · problem

**Title:** Why doesn't benzene take the colour away?

**Scene:** Left: cyclohexene (`molecule`, skeletal, hexagon radius 38, centre (150, 110), one double bond, name under it) above a test tube (`glass` tube, base (150, 385), fill 0.55, liquid pale, almost colourless), label "+ bromine water". Middle: benzene drawn with three double bonds (skeletal, centre (360, 110), name under it) above a tube whose liquid stays orange, label "+ bromine water". Right column (x 615): `text` "1 C=C: colourless in seconds" (tone `result`), "3 C=C?: stays orange" (tone `error`) and a big "?" (tone `unknown`).

**Body:**

Shake orange bromine water with cyclohexene, a ring of six carbons with one C=C. The colour vanishes in seconds: bromine adds across the double bond, as it does with ethene.

Kekulé's drawing of benzene, $\ce{C6H6}$, shows <b>three</b> C=C bonds, so it ought to react even more. It doesn't react at all: the mixture stays orange. <b>Why doesn't benzene behave like an alkene?</b>

**Callout (concept):** Benzene is harmful and can cause cancer, so schools don't use it. Results like this come from labs with fume cupboards, gloves and tiny amounts.

**Changes:** `+ cyclohexene and benzene` · `+ two tubes of bromine water` · `+ the puzzle`

**Metrics:** len = ? · dh = ? · extra = ?

### Step 2 · Six equal bonds · explore

**Title:** No separate double bonds

**Scene:** The tubes and cyclohexene go. Left: benzene (skeletal, hexagon radius 70, centre (220, 215)), switched by the toggle: drawing 1 and drawing 2 have alternating single and double bonds; "real" has six single lines and a `circle` (radius 42) inside. Label under it (y 330). Right: `panel` (x 440, y 110, w 330, title "Carbon–carbon bonds"): "C–C single bond: 154 pm", "C=C double bond: 134 pm", then "drawing: 3 long, 3 short" or "benzene: all six 140 pm" (highlighted), "flat ring, every angle 120°".

**Body:**

In the resonance lesson you met benzene's two Kekulé drawings. Switch between them and the real molecule. Measurements show all six ring bonds are <b>140 pm</b> long, between a C–C single bond (154 pm) and a C=C double bond (134 pm).

So the real molecule has no separate double bonds. Chemists draw it as a hexagon with a <b>circle</b> inside: the circle stands for six electrons shared by the whole ring.

**Callout (warn):** Benzene does not flip back and forth between the two drawings. The real molecule is always the same blend, with six equal bonds.

**Changes:** `− the tubes and cyclohexene` · `+ one benzene you can switch` · `+ bond-length panel`

**Metrics:** len = 140 pm · dh = ? · extra = ? (live: drawings "154 or 134 pm", real "140 pm")

**Interaction:** `toggle` "Benzene": drawing 1 · drawing 2 · real (start real). Ring bond orders tween; the circle, label, panel and metric change.

### Step 3 · A ring of electrons · insight

**Title:** Six p orbitals join into one ring

**Scene:** Left: the ring seen from the side, tilted (`polygon` hexagon squashed to an ellipse, rx 130, ry 40, centre (230, 240)), carbons as small dots. On each carbon a vertical p orbital: two lobes (`polygon` ellipses, rx 11, ry 28) above and below. Two flat rings of charge (`polygon` ellipses, tone `blue`, fill 0.2) wrap the tops and bottoms of the lobes, labelled "6 delocalised electrons". Right: `panel` (x 470, y 110, w 305, title "Each carbon"): "4 outer electrons", "3 in σ bonds: 2 C and 1 H", "1 in a p orbital, up and down", "6 p electrons shared by all" (highlighted).

**Body:**

Each carbon has four outer electrons. Three go into σ bonds, to its two neighbours and one hydrogen, all in the flat ring at 120°. The fourth sits in a <b>p orbital</b> standing up and down from the ring.

Each p orbital overlaps side by side with both neighbours, not only one. So the six p electrons spread into two rings of charge, one above and one below the plane. They are <b>delocalised</b>: shared by all six carbons.

**Callout (insight):** In ethene the p orbitals overlap in one pair, making one π bond between two carbons. In benzene the overlap runs all the way round the ring.

**Changes:** `− the flat drawing and bond panel` · `+ the ring seen from the side, with p orbitals` · `+ two rings of delocalised charge`

**Metrics:** len = 140 pm · dh = ? · extra = ?

### Step 4 · Heat from hydrogen · predict

**Title:** How much heat does benzene give out?

**Scene:** The side view goes. Top row (y 120): cyclohexene (skeletal, radius 38, x 130) → arrow (`segment`, labelled "+ $\ce{H2}$") → cyclohexane (x 350), then `text` "ΔH = −120 kJ/mol" (x 600). Bottom row (y 300): benzene with three double bonds (x 130) → arrow "+ $\ce{3H2}$" → cyclohexane (x 350), `text` "ΔH = ?" (tone `unknown`), after the reveal "ΔH = −208 kJ/mol" (tone `result`) with "three C=C would give −360" (tone `muted`) under it.

**Body:**

Hydrogen adds to a C=C when it is heated with a nickel catalyst, and heat is given out. For cyclohexene, with one C=C, $\Delta H = -120$ kJ/mol.

Benzene takes three molecules of hydrogen: $\ce{C6H6 + 3H2 -> C6H12}$. If it had three separate C=C bonds, it would give out $3 \times 120 = 360$ kJ/mol. What does the measurement say?

After the reveal:

<b>Less: only 208 kJ/mol.</b> Benzene gives out 152 kJ/mol less heat than three C=C bonds would. Less heat out means benzene started lower in energy: it is more stable than Kekulé's drawing.

**Callout (tip):** A negative ΔH means heat is given out. The more negative it is, the higher in energy the starting molecule was.

**Changes:** `− the side view` · `+ two hydrogenations` · `~ (after you answer) the measured ΔH for benzene`

**Metrics:** len = 140 pm · dh = ? · extra = ? (after the reveal dh = −208 kJ/mol)

**Interaction:** `predict`: "Benzene + 3H₂ → cyclohexane gives out…" Choices: (a) "exactly 360 kJ/mol: three C=C, three times as much" (b) "more than 360 kJ/mol" (c) "less than 360 kJ/mol" ✔. Hint for (a): "That is what three separate C=C bonds would give. Benzene's bonds are not separate, so expect a different number." Hint for (b): "More heat out would mean benzene starts higher in energy and is less stable. But benzene is the one that refuses to react."

### Step 5 · 152 kJ/mol · derive

**Title:** Delocalisation makes benzene more stable

**Scene:** The reactions go. An energy diagram: a vertical `segment` arrow at x 70 (y 410 → 40) labelled "energy" at the top. Levels (`segment`, width 4): "Kekulé benzene + 3H₂" (x 110–300, y 70), "real benzene + 3H₂" (x 330–520, y 207), "cyclohexane" (x 110–520, y 390). Down arrows: x 205 from y 70 to 390, labelled "−360 expected"; x 425 from y 207 to 390, labelled "−208 measured". Dashed extensions of the two upper levels to x 640 and a double arrow (tone `result`) at x 600 between them, labelled "152 kJ/mol" and "extra stability" (x 700). Scale: 0.9 scene units per kJ/mol.

**Body:**

Put both on one energy diagram. Both routes end at the same place, cyclohexane. Kekulé's benzene would sit 360 kJ/mol above it; real benzene sits only 208 kJ/mol above it.

So real benzene is $360 - 208 =$ <b>152 kJ/mol</b> lower in energy than a ring with three separate C=C bonds. This extra stability comes from the six delocalised electrons, and is called the <b>delocalisation energy</b>.

**Callout (insight):** Lower in energy means more stable. Electrons spread over a bigger space have lower energy, so sharing them round the whole ring pays.

**Changes:** `− the reactions` · `+ energy levels for Kekulé benzene, real benzene and cyclohexane` · `+ the 152 kJ/mol gap`

**Metrics:** len = 140 pm · dh = −208 kJ/mol · extra = 152 kJ/mol

### Step 6 · Keep the ring · explore

**Title:** Why benzene swaps instead of adding

**Scene:** The diagram goes. Left: benzene (skeletal with circle, radius 50, centre (130, 190)). Arrow (`segment`, x 220–310, y 190) labelled "+ $\ce{Br2}$". Right, switched by the toggle: "addition": a ring with Br on two neighbouring carbons and two C=C left (skeletal, centre (470, 190)), label "ring of 6 broken" (tone `error`); "substitution": bromobenzene (ring with circle, Br on the top carbon) and "+ HBr" (x 640), label "ring of 6 kept" (tone `result`). Under it the equation (`text`, y 360): $\ce{C6H6 + Br2 -> C6H6Br2}$ or $\ce{C6H6 + Br2 -> C6H5Br + HBr}$.

**Body:**

Switch between the two ways bromine could react. Addition would put Br on two carbons and use two of the ring's six shared electrons. The rest could no longer go all the way round, so the 152 kJ/mol of extra stability would be lost.

Substitution swaps one H for one Br. The ring and its six delocalised electrons stay whole. That is why benzene does <b>substitution</b>, not addition. It still needs a catalyst to get started, which is the next lesson.

**Callout (warn):** Benzene is not an alkene with three C=C bonds. It keeps its ring of electrons, so it swaps a hydrogen rather than adding across a bond.

**Changes:** `− the energy diagram` · `+ benzene and bromine` · `+ a product you can switch` · `+ the equation`

**Metrics:** len = 140 pm · dh = −208 kJ/mol · extra = kept (live: addition "lost", substitution "kept")

**Interaction:** `toggle` "Bromine could…": add · substitute (start substitute). The product, its label, the equation and the metric change.

### Step 7 · Aromatic family · technique

**Title:** Naming benzene compounds

**Scene:** The reaction goes. Four small rings with a circle (skeletal, radius 32) in a 2 × 2 grid: methylbenzene (130, 130), chlorobenzene (330, 130), phenol (130, 310), benzoic acid (330, 310), each with its group on the top carbon and its name under it. Right: `panel` (x 470, y 100, w 305, title "$\ce{C6H5}$– is phenyl"): "methylbenzene: $\ce{C6H5CH3}$", "chlorobenzene: $\ce{C6H5Cl}$", "phenol: $\ce{C6H5OH}$", "benzoic acid: $\ce{C6H5COOH}$".

**Body:**

A compound with a benzene ring is called <b>aromatic</b>. The name began because many of them smell strongly; today it means a ring with six delocalised electrons.

A group that takes the place of one hydrogen goes in front of "benzene": methylbenzene, chlorobenzene. A few keep older names: phenol has an –OH, benzoic acid a –COOH. The $\ce{C6H5}$– part is called <b>phenyl</b>.

**Callout (tip):** Each of these still has five H on its ring. Methylbenzene is $\ce{C6H5CH3}$, $\ce{C7H8}$, with Mr 92.0.

**Changes:** `− the bromine reaction` · `+ four aromatic compounds` · `+ formula panel`

**Metrics:** len = 140 pm · dh = −208 kJ/mol · extra = 152 kJ/mol

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: benzene with its circle (skeletal, radius 60, centre (200, 160)), "$\ce{C6H6}$" and "152 kJ/mol more stable" under it. Right: `panel` "Rules" (x 420, y 60, w 355).

**Body:**

<ul class="takeaways"><li>All six ring bonds in benzene are <b>140 pm</b>, between single and double: there are no separate C=C bonds.</li><li>Each carbon gives one p electron; the six overlap into rings of charge above and below: they are <b>delocalised</b>.</li><li>Benzene is drawn as a hexagon with a circle.</li><li>Hydrogenation gives out 208 kJ/mol, not 360: benzene is <b>152 kJ/mol</b> more stable than Kekulé's ring.</li><li>To keep that stability, benzene does <b>substitution</b>, not addition.</li><li>Compounds with a benzene ring are <b>aromatic</b>; $\ce{C6H5}$– is phenyl.</li></ul>

**Callout (next):** Next: electrophilic substitution, the two steps that swap a hydrogen on benzene for a new group.

**Changes:** `− the four compounds` · `+ benzene, small` · `+ recap card`

**Metrics:** len = 140 pm · dh = −208 kJ/mol · extra = 152 kJ/mol

## Recap

- Benzene's six ring bonds are equal, 140 pm, between C–C (154 pm) and C=C (134 pm).
- Six p electrons, one from each carbon, are delocalised above and below the flat ring.
- Hydrogenation: −208 kJ/mol measured against −360 expected, so 152 kJ/mol of extra stability.
- Addition would break the ring of electrons; benzene does substitution instead.
- Aromatic compounds contain a benzene ring; $\ce{C6H5}$– is called phenyl.

## Practice

1. How long is each carbon–carbon bond in benzene, and why? — **Answer:** 140 pm — _Why:_ the six p electrons are shared round the whole ring, so every bond is the same, between a single (154 pm) and a double bond (134 pm).
2. How many electrons are delocalised in benzene, and where do they come from? — **Answer:** 6 — _Why:_ each of the six carbons uses three electrons in σ bonds and puts its fourth in a p orbital.
3. Cyclohexene gives out 120 kJ/mol when it takes hydrogen. How much would a six-carbon ring with two separate C=C bonds give out? — **Answer:** 240 kJ/mol — _Why:_ two separate C=C bonds, $2 \times 120 = 240$.
4. Write the equation for benzene taking hydrogen, and find the mass of hydrogen that 39 g of benzene needs. — **Answer:** $\ce{C6H6 + 3H2 -> C6H12}$; 3.0 g — _Why:_ $39 / 78.0 = 0.50$ mol of benzene needs $3 \times 0.50 = 1.5$ mol of $\ce{H2}$, and $1.5 \times 2.0 = 3.0$ g.
5. Benzene reacts with bromine (with a catalyst) to give bromobenzene, not $\ce{C6H6Br2}$. Explain why. — **Answer:** substitution keeps the delocalised ring — _Why:_ adding two Br would use two of the six ring electrons and lose the 152 kJ/mol of extra stability; swapping one H for Br keeps it.

## Visuals needed

- `molecule`: skeletal rings with alternating double bonds (Kekulé), single bonds (cyclohexane), one double bond (cyclohexene), and substituents (Br, CH₃, Cl, OH, COOH); ring bond orders tween between drawings.
- `circle`: the circle inside the hexagon for real benzene.
- `polygon`: ellipses (many-sided polygons) for the tilted ring, the p-orbital lobes and the two rings of delocalised charge.
- `segment`: energy levels, arrows and dashed extensions for the hydrogenation diagram.
- `glass`: two test tubes of bromine water.
- `panel`: bond lengths, the electron count, formulas, recap.

## Next up

`electrophilic-substitution`: the ring's electrons attack a positive particle, then a hydrogen leaves, so the ring is restored.
