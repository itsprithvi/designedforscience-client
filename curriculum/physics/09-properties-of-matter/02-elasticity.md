---
id: elasticity
module: 09-properties-of-matter
title: "Stress, strain and Young's modulus"
summary: A steel wire twice as long and twice as thick carries the same load. Does it stretch more, less, or exactly the same?
level: intermediate
minutes: 9
requires: [hookes-law, pressure]
curricula: [CBSE 11, ISC 11, TN 11, A-level]
---

# Stress, strain and Young's modulus

## Why this matters

A spring's constant $k$ tells you how far that one spring stretches. But a bridge cable, a guitar string and a lift cable are all made of steel, and each has a different length and thickness. Engineers need one number that belongs to steel itself, so they can work out the stretch of any steel wire before it is made. That number is Young's modulus.

## Goals

1. See that a longer wire stretches more, in proportion to its length (ticks at step 3)
2. See that a thicker wire stretches less, and work out stress as force ÷ area (ticks at step 4)
3. Work out strain and Young's modulus, $E = \text{stress} \div \text{strain}$ (ticks at step 5)
4. Compare materials by their Young's modulus (ticks at step 6)
5. Read a stress–strain graph: elastic, plastic and breaking (ticks at step 7)

## Misconceptions this lesson fixes

- **A longer wire is stiffer, or stretches the same as a short one** → each metre stretches its own share, so 4 m stretches twice as much as 2 m (step 3).
- **Young's modulus changes with the size of the wire** → $k$ changes with length and thickness, but $E$ belongs to the material: thick, thin, long or short, steel is 200 GPa (steps 5–6).
- **Stiff means strong** → glass is about as stiff as aluminium but snaps with no warning; stiffness and strength are different things (step 7).
- **Twice the diameter means half the stretch** → twice the diameter is four times the area, so a quarter of the stretch (practice 5).

## Metrics (HUD)

| key    | label           | meaning                                                       |
| ------ | --------------- | ------------------------------------------------------------- |
| ext    | Extension       | how much longer the wire gets                                 |
| stress | Stress          | force on each square metre of the wire's cross-section, in Pa |
| strain | Strain          | extension ÷ original length (no unit)                         |
| E      | Young's modulus | stress ÷ strain, in Pa                                        |

Checked numbers (python3): extension $e = FL \div (AE)$ with $E = 2 \times 10^{11}$ Pa (steel), $F = 100$ N (a mass of $100 \div 9.8 = 10.2$ kg). Wire A: 2 m, 1 mm² ($10^{-6}$ m²): $100 \times 2 \div (10^{-6} \times 2 \times 10^{11}) = 0.001$ m = 1 mm. Wire B: 4 m, 2 mm²: also 0.001 m = 1 mm. Length slider at 1 mm², 100 N: 1, 2, 3, 4 m → 0.5, 1.0, 1.5, 2.0 mm. Area toggle at 2 m: 1, 2, 4 mm² → 1, 0.5, 0.25 mm; stress 100, 50, 25 MPa (1 N/mm² = 1 MPa). Wire A: stress $100 \div 10^{-6} = 10^8$ Pa, strain $0.001 \div 2 = 5 \times 10^{-4}$, $E = 10^8 \div (5 \times 10^{-4}) = 2 \times 10^{11}$ Pa = 200 GPa. Wire B: stress $100 \div (2 \times 10^{-6}) = 5 \times 10^7$ Pa, strain $5 \times 10^7 \div (2 \times 10^{11}) = 2.5 \times 10^{-4}$, $e = 2.5 \times 10^{-4} \times 4 = 0.001$ m. Materials, wire A's size and load: steel 200 GPa → 1.00 mm (strain $5.0 \times 10^{-4}$, $k = EA/L = 100{,}000$ N/m); copper 120 GPa → 1.67 mm ($8.3 \times 10^{-4}$, 60,000 N/m); aluminium 70 GPa → 2.86 mm ($1.43 \times 10^{-3}$, 35,000 N/m). Mild steel: limit of proportionality about 250 MPa (strain $250 \times 10^6 \div 2 \times 10^{11} = 0.00125$), breaking stress about 400 MPa. Lift: 1000 kg → 9800 N on 100 mm² ($10^{-4}$ m²): stress $9.8 \times 10^7$ Pa (98 MPa, about a quarter of 400 MPa), strain $4.9 \times 10^{-4}$, $e = 4.9 \times 10^{-4} \times 50 = 0.0245$ m ≈ 2.5 cm. Scene scale: 75 units per metre of wire; stretches drawn 18.75 units per mm, so 250 times bigger than the length scale.

## Storyboard

### Step 1 · Two steel wires · problem

**Title:** Which wire stretches more?

**Scene:** A ceiling beam (`segment`, thick, y 40, x 60–420, with short hatch `segment`s above it). Two steel wires (`segment`s) hang from it: A at x 120, 2 m long (150 units) and thin; B at x 300, 4 m long (300 units) and twice as thick. Each ends in a hook and a 100 N weight (`rect`, labelled "100 N"). Beside each wire: "A: 2 m, 1 mm²" and "B: 4 m, 2 mm²". A dashed `segment` marks where each wire would end with no load; A's stretch has a bracket "1 mm", B's has a big "?" (tone `unknown`). On the right a `table`: Wire · Length · Area · Load · Stretch; A · 2 m · 1 mm² · 100 N · 1 mm; B · 4 m · 2 mm² · 100 N · ?. Under it "Same steel, same 100 N load", and at the bottom right, small and muted, "stretches drawn 250 × bigger".

**Body:**

Steel wire A is 2 m long, and its cross-section (the area you would see if you cut it straight across) is 1 mm². Hang a 100 N weight on it, about 10 kg, and it stretches by 1 mm.

Wire B is made of the same steel. It is twice as long, 4 m, and twice as thick, 2 mm². You hang the same 100 N on it. <b>How far does wire B stretch?</b>

**Callout (concept):** 1 mm² is a square 1 mm on each side. A wire with this cross-section is about as thick as a guitar string.

**Changes:** `+ ceiling beam` · `+ wire A: 2 m, 1 mm², stretches 1 mm` · `+ wire B: 4 m, 2 mm²` · `+ the question`

**Metrics:** ext = ? · stress = ? · strain = ? · E = ?

### Step 2 · Your guess · predict

**Title:** Longer and thicker: how far?

**Scene:** As step 1. After the reveal: wire B's weight drops to its stretched place, its "?" becomes a bracket "1 mm" (tone `result`), and the table's "?" becomes "1 mm".

**Body:**

Wire B is twice as long as A and has twice the cross-section. Both carry 100 N. What happens to B?

After the reveal:

Wire B stretches <b>exactly 1 mm</b>, the same as A. Being twice as long doubles the stretch. Being twice as thick halves it. The two effects cancel.

The next two steps show why each one works.

**Changes:** `~ (after you answer) wire B stretches 1 mm`

**Metrics:** ext = ? · stress = ? · strain = ? · E = ? (after the answer: ext = 1 mm)

**Interaction:** `predict`: "With the same 100 N, wire B stretches…" Choices: (a) "2 mm: a longer wire stretches more" (b) "0.5 mm: a thicker wire stretches less" (c) "1 mm, the same as A" ✔ (d) "4 mm: longer and thicker both add stretch". Hint for (a): "Length matters, but so does thickness. B is thicker too." Hint for (b): "Thickness matters, but so does length. B is longer too." Hint for (d): "A thicker wire is harder to stretch, not easier: more steel shares the load."

### Step 3 · Longer wire · explore

**Title:** Every metre stretches its own share

**Scene:** Wire B and the table go; wire A moves to x 160 and its length changes with the slider. Small ticks across the wire mark each metre. A bracket on its left, "L = 2 m", and the extension bracket on its right, "e = 1 mm". On the right, `axes` (x 470–740, y 80–340): length 0–4 m across, extension 0–2.5 mm up, with a `point` for every whole length from 1 m to the current one. A readout under the graph: "2 m: stretches 1 mm".

**Body:**

Change the length of the wire, keeping it 1 mm² thick with 100 N on it. Every metre of wire feels the full 100 N pull, and every metre stretches by <b>0.5 mm</b>.

So a 4 m wire stretches 4 × 0.5 = 2 mm, twice as much as a 2 m wire. The extension is <b>proportional to the length</b>.

**Changes:** `− wire B and the table` · `+ metre marks on the wire` · `+ graph of extension against length` · `+ length slider`

**Metrics:** ext = 1 mm · stress = ? · strain = ? · E = ? (live: 1 m → 0.5 mm; 3 m → 1.5 mm; 4 m → 2 mm)

**Interaction:** `slider`: length, 1–4 m in steps of 1 m (starts at 2 m). The wire, its metre marks, the weight, both brackets, the graph's points, the readout and the extension metric update live.

### Step 4 · Thicker wire · explore

**Title:** A thicker wire shares the load

**Scene:** The graph goes. The wire is 2 m long again, drawn as 1, 2 or 4 strands side by side (`segment`s), joined at the bottom by a bar that holds the 100 N weight; the extension bracket shows the stretch. On the right, "seen end-on": one circle (`circle`) per strand, each with its share written in it ("100 N", "50 N" or "25 N"). Below, a `panel` with the working. A `toggle` picks the cross-section:

- **1 mm²:** 1 strand, 100 N each, stretches 1 mm; "stress = 100 N ÷ 1 mm² = 100 MPa".
- **2 mm²:** 2 strands, 50 N each, stretches 0.5 mm; "stress = 100 N ÷ 2 mm² = 50 MPa".
- **4 mm²:** 4 strands, 25 N each, stretches 0.25 mm; "stress = 100 N ÷ 4 mm² = 25 MPa".

**Body:**

A wire of 2 mm² is like two 1 mm² wires side by side. They share the 100 N, so each carries only 50 N and stretches <b>half as much</b>: 0.5 mm.

What matters is the force on each bit of cross-section. You met this idea as pressure. For a stretched wire, force ÷ area is called the <b>stress</b>: $\sigma = F \div A$, measured in pascals.

**Callout (tip):** 1 N on each mm² is a stress of 1,000,000 Pa, one megapascal (1 MPa), because 1 m² holds 1,000,000 mm².

**Changes:** `− graph and slider` · `+ strands side by side` · `+ end-on view and stress working` · `+ cross-section toggle`

**Metrics:** ext = 1 mm · stress = 100 MPa · strain = ? · E = ? (live: 2 mm² → 0.5 mm, 50 MPa; 4 mm² → 0.25 mm, 25 MPa)

**Interaction:** `toggle`: "1 mm²" (starts here), "2 mm²", "4 mm²". The strands, the weight, the bracket, the end-on circles, the panel and the metrics update.

### Step 5 · Young's modulus · derive

**Title:** Stress ÷ strain is the same for all steel

**Scene:** The strands become wire A again (2 m, 1 mm², 100 N) with brackets "L = 2 m" and "e = 1 mm". On the right a `panel` "Wire A": "$\sigma = \dfrac{F}{A} = \dfrac{100}{1 \times 10^{-6}} = 1 \times 10^{8}$ Pa", "$\varepsilon = \dfrac{e}{L} = \dfrac{0.001}{2} = 5 \times 10^{-4}$", "$E = \dfrac{\sigma}{\varepsilon} = 2 \times 10^{11}$ Pa" (highlighted). Below it a second `panel` "Wire B": "$\sigma = 5 \times 10^{7}$ Pa, so $\varepsilon = \sigma \div E = 2.5 \times 10^{-4}$", "$e = \varepsilon L = 2.5 \times 10^{-4} \times 4 = 0.001$ m".

**Body:**

To compare wires of any length, divide the extension by the original length. This is the <b>strain</b>: $\varepsilon = e \div L$. It is metres ÷ metres, so it has no unit. For wire A, $0.001 \div 2 = 5 \times 10^{-4}$.

For wire A the stress is $100\ \text{N} \div 10^{-6}\ \text{m}^2 = 10^8$ Pa, since 1 mm² is $10^{-6}$ m². Stress ÷ strain $= 10^8 \div (5 \times 10^{-4}) = 2 \times 10^{11}$ Pa. This is <b>Young's modulus</b> $E$, and every steel wire gives the same answer: 200 GPa (1 GPa = $10^9$ Pa).

Wire B: stress $5 \times 10^7$ Pa, strain $= 5 \times 10^7 \div (2 \times 10^{11}) = 2.5 \times 10^{-4}$, extension $= 2.5 \times 10^{-4} \times 4\ \text{m} = 1$ mm. Same as A.

**Callout (insight):** Put together: $E = \dfrac{F/A}{e/L} = \dfrac{FL}{Ae}$, so $e = \dfrac{FL}{AE}$. Double $L$ and $e$ doubles; double $A$ and $e$ halves.

**Changes:** `− strands and end-on view` · `+ strain and Young's modulus for wire A` · `+ wire B checked`

**Metrics:** ext = 1 mm · stress = 100 MPa · strain = 5 × 10⁻⁴ · E = 200 GPa

### Step 6 · Other metals · explore

**Title:** Young's modulus belongs to the material

**Scene:** Wire A (2 m, 1 mm², 100 N) on the left, its colour and stretch set by the chosen metal. On the right a `table`: Material · E · Stretch: steel · 200 GPa · 1.00 mm; copper · 120 GPa · 1.67 mm; aluminium · 70 GPa · 2.86 mm; the chosen row highlighted. Under it a `text` "$k = \dfrac{EA}{L}$ = 100,000 N/m" for the chosen metal. A `toggle` picks the metal.

**Body:**

Make wire A from other metals, the same size and with the same 100 N. Copper has $E = 120$ GPa, so it stretches $100 \times 2 \div (10^{-6} \times 120 \times 10^9) = 1.67$ mm. Aluminium, 70 GPa, stretches 2.86 mm. <b>A bigger $E$ means a stiffer material.</b>

A wire is a spring, so Hooke's law still works: $F = kx$ with $k = EA \div L$. For the steel wire, $k = 100{,}000$ N/m.

**Callout (warn):** Don't mix up $k$ and $E$. A longer or thinner wire has a smaller $k$, but its Young's modulus is the same: $E$ belongs to the material, not to the wire.

**Changes:** `− the two panels` · `+ table of three metals` · `+ $k = EA/L$` · `+ metal toggle`

**Metrics:** ext = 1 mm · stress = 100 MPa · strain = 5 × 10⁻⁴ · E = 200 GPa (live: copper 1.67 mm, 8.3 × 10⁻⁴, 120 GPa; aluminium 2.86 mm, 1.43 × 10⁻³, 70 GPa)

**Interaction:** `toggle`: "Steel" (starts here), "Copper", "Aluminium". The wire's stretch, the highlighted row, $k$ and the metrics update.

### Step 7 · Pull until it breaks · insight

**Title:** The stress–strain graph

**Scene:** The wire and table go. Left: `axes` (x 90–510, y 70–370): strain across (not to scale, no numbers), stress 0–500 MPa up. A `plot` of mild steel: a straight line from the origin to a `point` at 250 MPa labelled "limit of proportionality", a second point just above it labelled "elastic limit", a nearly flat stretch, a rise to a peak at 400 MPa labelled "breaking stress", then a short drop to an ✕ labelled "breaks". Under the axis, two brackets: "elastic" under the straight part, "plastic" under the rest. Right: a `panel` "Mild steel": "straight part: slope $= E = 200$ GPa", "elastic: goes back when unloaded", "plastic: stays stretched", "breaking stress about 400 MPa".

**Body:**

Keep adding load to a steel wire and plot stress against strain. Up to about 250 MPa the graph is a <b>straight line</b> whose slope is $E$: this is Hooke's law for the material.

Past the <b>elastic limit</b> the wire no longer goes back to its length. It stretches a lot for a little more load: this is <b>plastic</b> stretching. The biggest stress it can take, about 400 MPa for mild steel, is its <b>breaking stress</b>.

**Callout (concept):** Stiff is not the same as strong. Glass is about as stiff as aluminium ($E$ about 70 GPa), but it snaps with no plastic stretch at all. Steel bends and stretches before it breaks, which gives a warning.

**Changes:** `− wire and table` · `+ stress–strain graph to breaking` · `+ elastic and plastic regions`

**Metrics:** ext = — · stress = 400 MPa · strain = — · E = 200 GPa

### Step 8 · A lift cable · technique

**Title:** How much does a lift cable stretch?

**Scene:** The graph goes. Left: a lift shaft (`rect` outline, x 90–290, y 30–420) with a pulley wheel (`circle`) at the top, a steel cable (`segment`) down to a cabin (`rect`) holding three people (`counter`, person). Beside the cable: "steel cable", "50 m, 100 mm²". Right: a `panel` "Full lift: 1000 kg": "$F = 1000 \times 9.8 = 9800$ N", "$\sigma = \dfrac{9800}{1 \times 10^{-4}} = 9.8 \times 10^{7}$ Pa", "$\varepsilon = \dfrac{\sigma}{E} = \dfrac{9.8 \times 10^{7}}{2 \times 10^{11}} = 4.9 \times 10^{-4}$", "$e = \varepsilon L = 4.9 \times 10^{-4} \times 50 = 0.0245$ m" (highlighted).

**Body:**

A lift in a tall building hangs from a steel cable 50 m long with a cross-section of 100 mm², which is $10^{-4}$ m². The cabin and the people in it have a mass of 1000 kg, so they pull with 9800 N.

Stress $= 9800 \div 10^{-4} = 9.8 \times 10^7$ Pa. Strain $= \sigma \div E = 4.9 \times 10^{-4}$. Extension $= 4.9 \times 10^{-4} \times 50 = 0.0245$ m: <b>about 2.5 cm</b>. That is why a lift floor dips a little when a crowd steps in.

**Callout (tip):** 98 MPa is about a quarter of the 400 MPa that breaks mild steel. Real lift cables are many strands of even stronger steel, so they are safer still.

**Changes:** `− stress–strain graph` · `+ lift, cable and people` · `+ working`

**Metrics:** ext = 2.45 cm · stress = 98 MPa · strain = 4.9 × 10⁻⁴ · E = 200 GPa

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** Wire A on the left (2 m, 1 mm², 100 N, brackets "L = 2 m" and "e = 1 mm"), beside a `panel` of rules.

**Body:**

- <b>Stress</b> = force ÷ cross-section area, $\sigma = F/A$, in pascals.
- <b>Strain</b> = extension ÷ original length, $\varepsilon = e/L$, with no unit.
- <b>Young's modulus</b> $E = \sigma / \varepsilon$ belongs to the material: steel is 200 GPa, whatever the wire's size.
- Extension $e = FL/(AE)$: twice as long, twice the stretch; twice the area, half the stretch.
- Past the elastic limit a wire stretches plastically and stays longer; at the breaking stress it snaps.

**Callout (next):** Next: liquids. Why the pressure in water grows the deeper you go.

**Changes:** `− lift` · `+ wire A` · `+ recap card`

**Metrics:** ext = 1 mm · stress = 100 MPa · strain = 5 × 10⁻⁴ · E = 200 GPa

## Recap

- Stress $\sigma = F/A$ (Pa); strain $\varepsilon = e/L$ (no unit).
- Young's modulus $E = \sigma/\varepsilon$, a property of the material.
- $e = FL/(AE)$: extension ∝ length, ∝ 1/area.
- A wire's spring constant is $k = EA/L$.
- Straight up to the limit of proportionality; plastic past the elastic limit; snaps at the breaking stress.

## Practice

1. A wire with a cross-section of 2 mm² carries 200 N. What is the stress? — **Answer:** $1 \times 10^8$ Pa (100 MPa) — _Why:_ $2\ \text{mm}^2 = 2 \times 10^{-6}$ m², and $200 \div (2 \times 10^{-6}) = 10^8$ Pa.
2. A 3 m wire stretches by 1.5 mm. What is the strain? — **Answer:** $5 \times 10^{-4}$ — _Why:_ $\varepsilon = e \div L = 0.0015 \div 3 = 0.0005$; metres ÷ metres, so no unit.
3. A copper wire is under a stress of $6 \times 10^7$ Pa and its strain is $5 \times 10^{-4}$. What is copper's Young's modulus? — **Answer:** $1.2 \times 10^{11}$ Pa (120 GPa) — _Why:_ $E = \sigma \div \varepsilon = 6 \times 10^7 \div (5 \times 10^{-4}) = 1.2 \times 10^{11}$ Pa.
4. A steel wire ($E = 200$ GPa) is 1 m long with a cross-section of 0.5 mm². How far does a 50 N load stretch it? — **Answer:** 0.5 mm — _Why:_ $e = FL \div (AE) = 50 \times 1 \div (0.5 \times 10^{-6} \times 2 \times 10^{11}) = 50 \div 100{,}000 = 5 \times 10^{-4}$ m.
5. Two wires of the same metal carry the same load. Wire Q is twice as long as wire P and has twice the diameter. How does Q's extension compare with P's? — **Answer:** half as much — _Why:_ twice the diameter gives $2^2 = 4$ times the area, which divides the stretch by 4; twice the length doubles it; $2 \div 4 = \tfrac12$.

## Visuals needed

- Hanging wire (new, for kit `physics-2d`): a straight wire of any length and thickness from a ceiling beam, with a weight, a natural-length mark and an exaggerated stretch. Until it exists: `segment`s (width shows thickness), `rect` weights, dashed `segment` marks and arrow brackets.
- Strands and end-on view: 1, 2 or 4 parallel `segment`s joined by a bar, and `circle`s with each strand's share.
- `axes`, `point`, `plot`: extension against length (live points); a schematic stress–strain curve with labelled points and elastic/plastic brackets.
- `table` and `panel`: the two-wire comparison, the metals, stress/strain/E working, the lift working, recap.
- Lift: `rect` shaft and cabin, `circle` pulley, `segment` cable, `counter` (person) riders.

## Next up

`fluid-pressure`: from stretched solids to liquids, where the pressure grows with every metre you go down.
