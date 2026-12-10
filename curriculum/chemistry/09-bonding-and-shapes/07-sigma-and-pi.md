---
id: sigma-and-pi
module: 09-bonding-and-shapes
title: Sigma and pi bonds
summary: A double bond is not two single bonds: a C=C is weaker than two C–C bonds. Head-on and sideways overlap of orbitals explain why.
level: intermediate
minutes: 10
requires: [hybridisation]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Sigma and pi bonds

## Why this matters

A C=C double bond takes 610 kJ/mol to break, not the 700 kJ/mol of two C–C single bonds. The two shared pairs are different kinds of bond: one head-on (σ), one sideways (π). This explains why double bonds are where reactions happen, why a C=C can’t twist (the start of cis and trans isomers), and leads on to molecular orbitals.

## Goals

1. Describe a σ bond as head-on overlap on the bond axis (ticks at step 2)
2. Describe a π bond as sideways overlap of parallel p orbitals (ticks at step 3)
3. Explain why a C=C is less than twice as strong as a C–C (ticks at step 6)
4. Count σ and π bonds in single, double and triple bonds (ticks at step 7)

## Misconceptions this lesson fixes

- **A double bond is two identical bonds, twice as strong as a single bond** → 610 kJ/mol, not 700; one σ plus one weaker π (steps 1, 4 and 6).
- **A π bond is two separate bonds, one above and one below** → it is one shared pair in two clouds (step 3).
- **A triple bond is three σ bonds** → only one pair fits on the axis: 1σ + 2π (step 7).
- **Double bonds can twist like single bonds** → twisting breaks the π overlap (step 6).

## Metrics (HUD)

| key | label         | meaning                              |
| --- | ------------- | ------------------------------------ |
| bd  | Bond          | the bond on the stage                |
| sg  | σ bonds       | σ bonds counted                      |
| pb  | π bonds       | π bonds counted                      |
| en  | Bond enthalpy | energy to break one mole of the bond |

Checks (python3): average bond enthalpies from the A Level data booklet, as in "Bond enthalpy" (kJ/mol): H–H 436, H–Cl 431, Cl–Cl 242, C–H 410, C–C 350, C=C 610, C≡C 840. $2 \times 350 = 700$; π in C=C $610 - 350 = 260$ (the same 260 kJ/mol as in "Stereoisomers"); second π in C≡C $840 - 610 = 230$. Bars drawn at 0.4 units per kJ/mol: 350 → 140, 260 → 104, 700 → 280. Counts: ethane $\ce{C2H6}$ 6 C–H + 1 C–C = 7 σ; ethene 4 + 1 = 5 σ, 1 π; ethyne 2 + 1 = 3 σ, 2 π. Practice: $\ce{N2}$ 1σ + 2π; propene $\ce{CH2=CH-CH3}$ 6 C–H + 1 C–C + 1 C=C = 8 σ, 1 π; $\ce{CO2}$ 2σ + 2π; HCN 2σ + 2π.

## Storyboard

### Step 1 · Twice as strong? · problem

**Title:** Why isn’t a double bond twice as strong?

**Scene:** Left: a bar `chart` (x 80, y 90, w 340, h 250, max 800, ticks 200, "bond enthalpy, kJ/mol") of C–C 350 (`accent`), C=C 610 (`result`) and a dashed outline "2 × C–C" 700. Right: ethane (letters, (610, 120)) "ethane: C–C" and ethene (letters, (610, 280)) "ethene: C=C". Bottom right: "Why less than double?" (tone `unknown`).

**Body:**

Breaking a C–C single bond takes 350 kJ/mol. A C=C double bond has two shared pairs, so you might expect it to take twice as much, 700 kJ/mol.

It takes only <b>610 kJ/mol</b>. So the two pairs in a double bond can’t be the same kind of bond. What is different about the second one?

**Callout (concept):** Bond enthalpy is the energy needed to break one mole of a bond, with everything as a gas.

**Changes:** `+ bond enthalpies: C–C, C=C, 2 × C–C` · `+ ethane and ethene`

**Metrics:** bd = ? · sg = ? · pb = ? · en = ?

### Step 2 · Head-on: sigma · explore

**Title:** Head-on overlap makes a σ bond

**Scene:** The chart and molecules go. Two nuclei (`counter`s) at (195, 230) and (345, 230) on a dashed bond axis. Each has its orbital (`polygon`s): an s orbital is a blue sphere, a p orbital or sp³ hybrid a teal lobe pointing at the partner. Where they meet, an overlap (`result` ellipse at (270, 230)). Under it "overlap on the line between the nuclei" (tone `result`) and "dashed line: the bond axis". `panel` "Head-on" (x 510, y 110, w 265), e.g. "H–H", "H 1s + H 1s", "head-on overlap", "σ bond" (highlighted).

**Body:**

A covalent bond forms where two orbitals <b>overlap</b>, so the shared pair sits between the two nuclei and pulls both. In every single bond the orbitals meet <b>head-on</b>, along the line joining the nuclei.

This kind of bond is a <b>sigma (σ) bond</b>. Switch between four bonds: s with s, s with p, p with p, and a carbon sp³ hybrid with hydrogen. Each overlaps on the axis.

**Callout (tip):** Every single bond is a σ bond. A σ bond is the same all the way round the axis, so the two ends can spin without breaking it.

**Changes:** `− the chart and molecules` · `+ two atoms and their orbitals` · `+ the overlap on the axis`

**Metrics:** bd = H–H · sg = 1 · pb = 0 · en = 436 kJ/mol (live: H–Cl 431; Cl–Cl 242; C–H 410)

**Interaction:** `toggle` Bond: H–H (start) · H–Cl · Cl–Cl · C–H. The orbitals morph (sphere, p lobe, sp³ lobe), labels, panel and metrics change.

### Step 3 · Sideways: pi · derive

**Title:** Sideways overlap makes a π bond

**Scene:** The switch goes. Two "C" nuclei at (225, 230) and (315, 230), each with an upright p orbital (two teal lobes, up and down). Their edges overlap above and below the axis (two `result` ellipses at (270, 165) and (270, 295)). "overlap above and below the axis" (tone `result`), "nothing on the axis itself". `panel` "Sideways": "two p orbitals, side by side", "overlap above and below", "less overlap than head-on", "π bond: weaker than σ" (highlighted).

**Body:**

Two p orbitals standing <b>side by side</b>, parallel, can overlap too. They touch above the axis and below it, but not on it. This is a <b>pi (π) bond</b>: one shared pair in two clouds, one above and one below.

The lobes meet only at their edges, so the overlap is smaller than head-on, and the electrons sit further from the line between the nuclei. They pull the nuclei together less: <b>a π bond is weaker than a σ bond</b>.

**Callout (concept):** σ is the Greek s, π is the Greek p. A π bond needs p orbitals, and they must be parallel.

**Changes:** `− the switch` · `~ the p orbitals stand upright, side by side` · `+ two overlaps, above and below`

**Metrics:** bd = π · sg = 0 · pb = 1 · en = ?

### Step 4 · What is C=C? · predict

**Title:** What are the two bonds in C=C?

**Scene:** The orbitals go. Left: ethene (letters, spread 1.6, at (240, 225)), carbons ringed `accent`, "ethene, $\ce{C2H4}$". `panel` "Ethene" (x 470, y 110, w 305): "each C: 3 regions → sp²", "each C: 1 spare p", "the C=C is: ?" (highlighted). After the reveal: "the C=C is: 1 σ + 1 π".

**Body:**

In ethene, $\ce{H2C=CH2}$, each carbon has 3 regions, so it is sp² with one spare p orbital, as you saw in "Hybrid orbitals". The sp² orbitals point at the two H atoms and at the other carbon.

The C=C double bond has two shared pairs. What kind of bonds are they?

After the reveal:

<b>One σ and one π.</b> The sp² orbitals of the two carbons meet head-on: a σ bond. The spare p orbitals, one on each carbon, stand parallel and overlap sideways: a π bond.

**Callout (insight):** Only one pair can sit on the line between two nuclei. Any second or third bond between the same atoms has to be a π bond.

**Changes:** `− the p orbitals` · `+ ethene` · `~ (after you answer) the double bond named`

**Metrics:** bd = C=C · sg = ? · pb = ? · en = 610 kJ/mol (after the answer: sg = 5 · pb = 1)

**Interaction:** `predict`: "The C=C double bond in ethene is…" Choices: (a) "two σ bonds, side by side" (b) "one σ bond and one π bond" ✔ (c) "two π bonds". Hint for (a): "Only one pair can lie on the line between the nuclei. Where would the second σ bond go?" Hint for (c): "The sp² orbitals of the two carbons point straight at each other. Head-on overlap is a σ bond."

### Step 5 · Build ethene · explore

**Title:** Build ethene: σ first, then π

**Scene:** Ethene in 3D at (260, 245), lying flat (same view as the VSEPR lesson): "C" and "H" `counter`s joined by `accent` σ bonds. With the switch: spare p orbitals stand upright on each carbon (teal lobes); then they fade and the π bond appears as two long `result` clouds above and below the C–C. "ethene, $\ce{C2H4}$: σ bonds in orange". `panel` "Building ethene" (x 500, y 110, w 275): σ framework: "sp² orbitals overlap head-on", "4 C–H + 1 C–C", "σ bonds: 5" (highlighted), "all six atoms flat"; spare p: "each C keeps 1 spare p", "upright, at 90° to the plane", "the two p are parallel" (highlighted), "side by side: ready"; π bond: "the p orbitals overlap sideways", "π cloud above and below", "π bonds: 1", "C=C = 1 σ + 1 π" (highlighted).

**Body:**

Build the molecule in three stages. First the <b>σ framework</b>: sp² orbitals overlap head-on to make 4 C–H bonds and the C–C σ bond, all in one flat plane.

Then add the spare p orbital on each carbon, standing upright. Last, let them overlap sideways into the <b>π bond</b>, a cloud above and below the plane.

**Callout (tip):** The π cloud sits above and below the molecule, sticking out. That is why the C=C in ethene is where other chemicals attack it.

**Changes:** `~ ethene in 3D` · `+ switch: σ framework, p orbitals, π bond` · `+ the π cloud`

**Metrics:** bd = C=C · sg = 5 · pb = 0 · en = 610 kJ/mol (live: π bond, pb = 1)

**Interaction:** `toggle` Show: σ framework (start) · spare p · π bond. Orbitals and clouds fade in and out; panel and metric change.

### Step 6 · Why 610, not 700 · derive

**Title:** The π bond adds less than the σ bond

**Scene:** Ethene goes. Left: hand-built bars on a baseline (y 380, 0.4 units per kJ/mol) under "bond enthalpy, kJ/mol": C–C "σ 350" (`accent`); C=C stacked "σ 350" + "π 260" (`result`), "610" on top; "2 × C–C" dashed outline, "700". `panel` "Split the double bond" (x 470, y 110, w 305): "C–C (σ): 350 kJ/mol", "C=C (σ + π): 610 kJ/mol", "π: 610 − 350 = 260" (highlighted), "π is weaker than σ", "2 × σ would be 700".

**Body:**

A C=C is one σ bond plus one π bond. The σ part is like the C–C single bond, about 350 kJ/mol. So the π bond adds $610 - 350 =$ <b>260 kJ/mol</b>.

That is less than a σ bond, because sideways overlap is smaller than head-on overlap. Two σ bonds would give 700 kJ/mol; one σ and one π give 610.

**Callout (insight):** Twisting one end of a C=C would turn the p orbitals away from each other and break the π bond, costing about 260 kJ/mol. So a C=C doesn’t twist at room temperature, unlike a C–C σ bond.

**Changes:** `− ethene` · `+ bars: σ and π in each bond` · `+ the sum`

**Metrics:** bd = C=C · sg = 1 · pb = 1 · en = 610 kJ/mol

### Step 7 · Count σ and π · technique

**Title:** Counting σ and π bonds

**Scene:** The bars go. Top left: ethyne H–C≡C–H (letters, (240, 140)), "ethyne, $\ce{C2H2}$". Below: `table` (x 85, y 235) "Bond | σ | π": single 1 0, double 1 1, triple 1 2 (triple highlighted). `panel` "Ethyne" (x 470, y 110, w 305): "2 C–H + 1 C≡C", "each C: 2 regions → sp", "σ bonds: ?" (highlighted), "π bonds: ?". After the answer: "σ bonds: 2 + 1 = 3", "π bonds: 2, at 90°".

**Body:**

Every bond between two atoms has <b>one σ</b>. A double bond adds one π; a triple bond adds two π. So single = 1σ, double = 1σ + 1π, triple = 1σ + 2π.

Ethyne, H–C≡C–H, is used in welding torches. Each carbon has 2 regions, so it is sp, with two spare p orbitals. How many σ bonds does ethyne have?

After the reveal:

<b>3 σ bonds</b>: the two C–H bonds and the first bond of the C≡C. The other two bonds of the triple are π bonds, made by the two pairs of spare p orbitals at 90° to each other.

**Callout (warn):** A triple bond is not three identical bonds. It is one σ and two π bonds, and the two π clouds sit at 90° to each other round the axis.

**Changes:** `− the bars` · `+ ethyne` · `+ table: σ and π in each bond` · `~ (after you answer) the count`

**Metrics:** bd = C≡C · sg = ? · pb = ? · en = 840 kJ/mol (after the answer: sg = 3 · pb = 2)

**Interaction:** `input`: "σ bonds in ethyne: …" Answer 3 (tolerance 0.01). Hint for 5: "You counted all three bonds in C≡C as σ. Only one of them lies on the axis; the other two are π." Hint for 2: "Count the C–H bonds too: each one is a σ bond." Hint for 1: "The C≡C has one σ, and each C–H is a σ bond as well." Other: "Count 1 σ for each C–H, and 1 σ + 2 π for the triple bond."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: ethene in 3D with its π clouds at (220, 235), "ethene: 5 σ + 1 π" (tone `result`). Right: `panel` "Rules" (x 430, y 70, w 345): "σ: head-on, on the axis", "π: sideways, above and below", "single 1σ, double 1σ + 1π", "triple 1σ + 2π", "π weaker: 260 vs 350", "π bond stops C=C twisting".

**Body:**

<ul class="takeaways"><li>A <b>σ bond</b> is head-on overlap, on the line between the nuclei. Every single bond is σ.</li><li>A <b>π bond</b> is sideways overlap of two parallel p orbitals, above and below the axis.</li><li>Single = 1σ; double = 1σ + 1π; triple = 1σ + 2π.</li><li>π overlap is smaller, so a π bond is weaker: C=C is 610 kJ/mol, not 2 × 350 = 700.</li><li>Breaking the π bond is the price of twisting, so a C=C doesn’t turn at room temperature.</li></ul>

**Callout (next):** Next: the forces between molecules, which decide boiling points.

**Changes:** `− ethyne and the table` · `+ ethene with its π bond` · `+ recap card`

**Metrics:** bd = C=C · sg = 5 · pb = 1 · en = 610 kJ/mol

## Recap

- σ: head-on overlap on the bond axis; every single bond is σ.
- π: sideways overlap of parallel p orbitals, above and below the axis.
- Single 1σ; double 1σ + 1π; triple 1σ + 2π.
- π is weaker (about 260 vs 350 kJ/mol), so C=C is 610, not 700.
- A C=C can’t twist without breaking its π bond.

## Practice

1. How many σ and π bonds are in nitrogen, N≡N? — **Answer:** 1 σ, 2 π — _Why:_ a triple bond is 1σ + 2π.
2. Count the σ and π bonds in propene, $\ce{CH2=CH-CH3}$. — **Answer:** 8 σ, 1 π — _Why:_ 6 C–H + 1 C–C + the σ of the C=C = 8; the C=C adds 1 π.
3. Carbon dioxide is O=C=O. How many σ and π bonds? — **Answer:** 2 σ, 2 π — _Why:_ two double bonds, each 1σ + 1π.
4. Use C=C 610 and C≡C 840 kJ/mol to find how much the second π bond adds. — **Answer:** 230 kJ/mol — _Why:_ $840 - 610 = 230$.
5. A student says "a π bond is two bonds, one above and one below the molecule". What is wrong? — **Answer:** a π bond is one shared pair in two clouds — _Why:_ two parallel p orbitals overlap sideways in two places, but together they hold only one pair of electrons.

## Visuals needed

- `orbitalLobe` (new; built here from `polygon`): 20-point teardrop lobes and ellipses so an s sphere, a p lobe and an sp³ lobe morph into each other; overlap shown as a `result` ellipse.
- Ethene in 3D (built here from `counter`s and `segment`s with the VSEPR lesson’s view), upright p lobes and two π clouds.
- `chart` with a dashed bar; hand-built stacked bars (`rect`); `molecule` (letters: ethane, ethene, ethyne); `table`; `panel`.

## Next up

`intermolecular-forces`: bonds hold atoms together inside a molecule; much weaker forces hold molecules to each other and decide boiling points.
