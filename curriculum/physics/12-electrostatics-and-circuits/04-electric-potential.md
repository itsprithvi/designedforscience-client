---
id: electric-potential
module: 12-electrostatics-and-circuits
title: Electric potential and equipotentials
summary: Pushing a charge towards another one stores energy, like lifting a weight. Measure that energy per coulomb, the potential, map it as contour lines, and see how it gives the field.
level: intermediate
minutes: 10
requires: [electric-field, gravitational-field-and-potential]
curricula: [CBSE 12, ISC 12, TN 12, A Level]
---

# Electric potential and equipotentials

## Why this matters

A cell says 1.5 V and a wall socket gives 230 V, but what exactly is a volt, and where does it come from? It is the same idea as height on a hill: the energy each coulomb has at a point. Maps of it, with contour lines called equipotentials, show which way charges will roll and how hard. Engineers use them to design everything from X-ray tubes to the circuits in your phone.

## Goals

1. Find the energy to bring a charge close as the area under the force graph (ticks at step 2)
2. Define the potential $V = U/q = kQ/r$, in volts (ticks at step 3)
3. Predict that the potential falls as $1/r$, not $1/r^2$ (ticks at step 4)
4. Draw equipotentials and know the field crosses them at right angles, pointing downhill (ticks at step 7)
5. Use $E = V/d$ in a uniform field and $W = qV$ for the energy a charge gains (ticks at step 9)

## Misconceptions this lesson fixes

- **Potential falls off like the field, as $1/r^2$** → twice as far, the potential halves: $9.0 \times 10^4 \to 4.5 \times 10^4$ V (step 4).
- **Potential is a vector, so a + and a − charge add like fields** → potentials add as plain numbers with signs: midway between +1 μC and −1 μC, $V = 0$ (step 6).
- **Zero potential means zero field** → at that midpoint $V = 0$ but $E = 1.8 \times 10^6$ N/C (step 6).
- **Moving a charge always takes energy** → along an equipotential it takes none (step 5).

## Metrics (HUD)

| key | label     | meaning                                                      |
| --- | --------- | ------------------------------------------------------------ |
| r   | Distance  | distance from the charge (or the gap between plates), in cm  |
| U   | Energy    | energy stored in bringing a +1 μC charge there from far away |
| V   | Potential | electric potential there, in volts (V), zero far away        |
| E   | Field     | electric field strength there                                |

Model: point charges in air; $k = 9.0 \times 10^9\ \text{N m}^2/\text{C}^2$, $e = 1.6 \times 10^{-19}$ C, electron mass $9.11 \times 10^{-31}$ kg. Checked values (python3), source $Q = +1$ μC: $V = kQ/r$ at 5 cm → $1.8 \times 10^5$; 10 cm → $9.0 \times 10^4$; 15 cm → $6.0 \times 10^4$; 20 cm → $4.5 \times 10^4$; 30 cm → $3.0 \times 10^4$ V. Energy for a +1 μC test charge, $U = kQq/r$: 5 cm → 0.18 J; 10 cm → 0.09 J; 20 cm → 0.045 J; 30 cm → 0.03 J. Force $F = 90/r^2$ N (r in cm): 5 cm → 3.6 N, 10 cm → 0.9 N. Midpoint of +1 μC and −1 μC, 20 cm apart: $V = 9.0 \times 10^4 - 9.0 \times 10^4 = 0$, $E = 1.8 \times 10^6$ N/C. Plates: 1000 V across 5 cm, $E = 1000/0.05 = 2.0 \times 10^4$ V/m, 200 V per cm. Electron across 1000 V: $W = 1.6 \times 10^{-16}$ J, $v = \sqrt{2 \times 1.6 \times 10^{-16}/9.11 \times 10^{-31}} = 1.87 \times 10^7$ m/s. Equipotentials drawn for the pair: ±20, ±50, ±100 kV and 0 V.

## Storyboard

### Step 1 · Pushing uphill · problem

**Title:** How much energy to push one charge towards another?

**Scene:** A fixed charge Q (`counter`, r 22, red, "+") at (130, 225), labelled "Q = +1 μC". A small +1 μC test charge (`counter`, r 12, red) far to the right at (700, 225), labelled "+1 μC". A ghost copy (alpha 0.35) of it at 10 cm from Q (14 units per cm: x 270), labelled "10 cm from Q". A dashed arrow (`segment`) from the far charge to the ghost: "push it in". Below: `text` "far away: force ≈ 0" (under the far charge) and "at 10 cm: 0.9 N" (under the ghost). Top: "Energy needed: ?" (tone `unknown`).

**Body:**

A +1 μC charge Q is held fixed. You push a small +1 μC test charge from very far away up to 10 cm from Q. Like charges repel, so you have to push the whole way.

The push you need grows from almost nothing to 0.9 N. <b>How much energy does the trip take?</b> Force × distance won't do, because the force keeps changing. You met the same problem lifting a satellite.

**Changes:** `+ a fixed +1 μC charge` · `+ a test charge pushed in from far away` · `+ the question`

**Metrics:** r = 10 cm · U = ? · V = ? · E = 9.0 × 10⁵ N/C

### Step 2 · Area under the graph · explore

**Title:** The energy is the area under the force graph

**Scene:** The far charge and arrow go. Left: Q at (60, 225) and the test charge (r 10) at the slider's distance (7 units per cm), with a distance marker below. Right: `axes` (x 340–760, y 80–360): distance 0–40 cm across, force 0–4 N up. A `plot` of $F = 90/r^2$ (r in cm), from 4.75 to 40 cm. The area under it from the slider's distance to 40 cm, shaded (`polygon`, tone `result`), with `text` "→ on to far away" at the right end. Readout `text` above the charges, top left: "Energy to bring it to 10 cm:" and, larger, "0.09 J".

**Body:**

Each small step closer costs the force × the step: a thin strip of area under the force graph. Add up all the strips from far away to where the charge ends: the energy is the <b>shaded area</b>.

Drag the slider. The area works out to $U = \dfrac{kQq}{r}$: 0.09 J at 10 cm. Halve the distance to 5 cm and the energy doubles to 0.18 J.

**Callout (tip):** The energy is stored, like a squashed spring. Let go of the test charge and it flies away, turning the 0.09 J into kinetic energy.

**Changes:** `− the far-away charge` · `+ graph of force against distance` · `+ the shaded area, and a distance slider`

**Metrics:** r = 10 cm · U = 0.09 J · V = ? · E = 9.0 × 10⁵ N/C (live: 5 cm → 0.18 J, 3.6 × 10⁶ N/C; 20 cm → 0.045 J; 30 cm → 0.03 J)

**Interaction:** `slider`: distance, 5–30 cm in steps of 1 cm (starts at 10). The test charge, marker, shaded area, readout and metrics update live.

### Step 3 · Energy per coulomb · derive

**Title:** Electric potential: energy for each coulomb

**Scene:** The graph goes. Q at (130, 225); the point P (`circle`, dashed) at 10 cm (x 270), labelled "P", with `text` "$V = 9.0 \times 10^4$ V" above it. Right: a `panel` (x 400, w 370) titled "Electric potential": "$U = \dfrac{kQq}{r}$", "$U = \dfrac{9.0 \times 10^9 \times 10^{-6} \times 10^{-6}}{0.10} = 0.09\ \text{J}$", "$V = \dfrac{U}{q} = \dfrac{kQ}{r}$ (J/C = V)", "$V = \dfrac{9.0 \times 10^9 \times 1 \times 10^{-6}}{0.10} = 9.0 \times 10^4\ \text{V}$" (highlighted).

**Body:**

Twice the test charge would need twice the energy. Divide by the test charge and you get the energy for each coulomb at that point: the <b>electric potential</b>, $V = \dfrac{U}{q} = \dfrac{kQ}{r}$.

Its unit is the joule per coulomb, which is the <b>volt</b>: the same volt as on a cell. At P, 10 cm from Q, $V = 9.0 \times 10^4$ V. Each coulomb brought there from far away needs 90 000 J.

**Callout (concept):** As with gravitational potential, $V$ is zero far away. Gravity pulls, so its potential is negative. A + charge pushes a + test charge away, so around it $V$ is positive; around a − charge $V$ is negative.

**Changes:** `− graph and slider` · `+ the point P and its potential` · `+ V = U/q = kQ/r`

**Metrics:** r = 10 cm · U = 0.09 J · V = 9.0 × 10⁴ V · E = 9.0 × 10⁵ N/C

### Step 4 · Twice as far · predict

**Title:** What is the potential at 20 cm?

**Scene:** The panel goes. Q at (130, 225); P at 10 cm (x 270) with "$9.0 \times 10^4$ V" above; a second point P₂ (dashed) at 20 cm (x 410), labelled "P₂", with "?" (tone `unknown`) above. Right: `text` "10 cm: 9.0 × 10⁴ V" and "20 cm: ? V" (tone `unknown`). After the reveal "$4.5 \times 10^4$ V" appears above P₂, the second text becomes "20 cm: half of 9.0 × 10⁴" and a third line appears, "= 4.5 × 10⁴ V" (both tone `result`).

**Body:**

At 10 cm from Q the potential is $9.0 \times 10^4$ V. Point P₂ is 20 cm from Q, twice as far. What is the potential there?

After the reveal:

<b>$4.5 \times 10^4$ V</b>: half as much, because $V = kQ/r$ has $r$, not $r^2$, underneath. The field at P₂ is a quarter of the field at P, but the potential is a half.

**Callout (warn):** Don't mix up field and potential. The field $E = kQ/r^2$ has a direction and falls as $1/r^2$. The potential $V = kQ/r$ is a plain number with no direction, and falls as $1/r$.

**Changes:** `− the panel` · `+ a second point, 20 cm from Q` · `~ (after you answer) + its potential`

**Metrics:** r = 20 cm · U = ? (after the answer: 0.045 J) · V = ? (after the answer: 4.5 × 10⁴ V) · E = 2.25 × 10⁵ N/C

**Interaction:** `predict`: "At 20 cm the potential is…" Choices: (a) "$2.25 \times 10^4$ V: a quarter, like the field" (b) "$4.5 \times 10^4$ V: a half" ✔ (c) "$9.0 \times 10^4$ V: same charge, same potential" (d) "$1.8 \times 10^5$ V: farther away, more energy". Hint for (a): "The field goes as $1/r^2$, but the potential goes as $1/r$. Twice as far halves it." Hint for (c): "Farther from Q, the charge has been pushed less far against the repulsion, so less energy is stored." Hint for (d): "Bringing the test charge only to 20 cm takes less pushing than bringing it to 10 cm."

### Step 5 · Same-potential circles · explore

**Title:** Equipotentials: where the potential is the same

**Scene:** The points go. Q at (230, 225). Three dashed circles (`circle`) around it at 10, 20 and 30 cm (6 units per cm: radius 60, 120, 180), labelled at their tops "$9.0 \times 10^4$ V", "$4.5 \times 10^4$ V", "$3.0 \times 10^4$ V". A point P (`point`, tone `result`) you drag anywhere in the box x 40–420, y 40–410 (pushed out to at least 6 cm from Q). Right: a `panel` (x 470, w 300) titled "At P": "Distance: 15 cm", "$V = 6.0 \times 10^4$ V", "$E = 4.0 \times 10^5$ N/C".

**Body:**

Drag P around the charge. Move it round one of the circles and V doesn't change: every point the same distance from Q has the same potential. These circles (spheres, in 3D) are called <b>equipotentials</b>.

Moving a charge along an equipotential takes no energy at all, because its energy per coulomb stays the same. The field pushes at right angles to that path, so it does no work.

**Callout (tip):** Equipotentials are like contour lines on a map of a hill. Walk along a contour line and you neither climb nor descend.

**Changes:** `− the two points` · `+ three equipotential circles` · `+ a point P you can drag`

**Metrics:** r = 15 cm · U = — · V = 6.0 × 10⁴ V · E = 4.0 × 10⁵ N/C (live, as you drag)

**Interaction:** `drag`: point P, anywhere in x 40–420, y 40–410 on a 1 cm grid (6 units), kept at least 6 cm from Q. The panel and metrics update live.

### Step 6 · Between + and − · predict

**Title:** What is the potential halfway between + and −?

**Scene:** The circles go. A +1 μC charge (red) at (140, 225) and a −1 μC charge (blue) at (380, 225), 20 cm apart (12 units per cm). The midpoint M (dashed circle) at (260, 225), labelled "M". Right: a `panel` (x 520, w 250) titled "At M": "$E = 1.8 \times 10^6$ N/C", "$V$ from +Q: ?", "$V$ from −Q: ?", "Total $V$: ?". After the reveal: equipotential curves (traced) appear: around + at +20, +50, +100 kV (red, dashed), around − at −20, −50, −100 kV (blue, dashed), and a straight line through M at 0 V (ink), labelled "0 V" at the bottom; the "M" label goes (the ±20 kV curves pass close by); the panel lines become "$V$ from +Q: $+9.0 \times 10^4$ V", "$V$ from −Q: $-9.0 \times 10^4$ V", "Total $V$: 0 V" (highlighted).

**Body:**

Back to the pair from the electric field lesson: +1 μC and −1 μC, 20 cm apart. At M, halfway, the field is $1.8 \times 10^6$ N/C. What is the potential at M?

After the reveal:

<b>Zero.</b> Potentials have no direction; they add as plain numbers, with their signs. +Q gives $+9.0 \times 10^4$ V at M and −Q gives $-9.0 \times 10^4$ V, so the total is 0 V. The whole line through M, at right angles to the pair, is at 0 V.

**Callout (insight):** $V = 0$ at M, yet the field there is strong. The field depends on how steeply the potential changes, not on how big it is.

**Changes:** `− the circles` · `+ a +1 μC and a −1 μC charge, with midpoint M` · `~ (after you answer) + the equipotentials`

**Metrics:** r = 10 cm from each · U = — · V = ? (after the answer: 0 V) · E = 1.8 × 10⁶ N/C

**Interaction:** `predict`: "At M, the potential is…" Choices: (a) "$1.8 \times 10^5$ V: the two add, like the fields" (b) "0 V" ✔ (c) "$9.0 \times 10^4$ V: only the + charge counts" (d) "it can't be zero, because the field there isn't zero". Hint for (a): "Potentials are plain numbers, with signs. What is $+9.0 \times 10^4$ plus $-9.0 \times 10^4$?" Hint for (c): "The − charge is just as close, and near a − charge the potential is negative." Hint for (d): "Zero potential doesn't mean zero field. The field is how fast V changes, not how big it is."

### Step 7 · Downhill · insight

**Title:** Field lines cross equipotentials at right angles

**Scene:** The "At M" panel and the marker at M go (the lines crowd there). The equipotentials stay; the dipole field lines (teal, traced, as in `electric-field`) are added. Right: a `panel` (x 520, w 250) titled "Field and potential": "Lines ⟂ equipotentials", "Field: high V → low V", "Crowded: strong field", "$E = \dfrac{\Delta V}{\Delta d}$".

**Body:**

Add the field lines. They cross every equipotential at right angles, and they point <b>downhill</b>, from high potential to low. A positive charge let go here rolls downhill like a ball; a negative charge rolls uphill.

Where the equipotentials crowd together, V changes quickly with distance and the field is strong. The field strength is how fast the potential drops per metre: $E = \dfrac{\Delta V}{\Delta d}$, in volts per metre (V/m).

**Changes:** `− the At M panel` · `+ the field lines` · `+ the rules linking field and potential`

**Metrics:** r = 10 cm from each · U = — · V = 0 V (at M) · E = 1.8 × 10⁶ N/C (at M)

### Step 8 · Between two plates · derive

**Title:** A uniform field: $E = V/d$

**Scene:** The pair goes. Two metal plates (`rect`, filled): left (red, "+") at x 110–120 and right (blue, "−") at x 370–380, y 90–360, 5 cm apart (50 units per cm), labelled "1000 V" and "0 V" above. Six dashed equipotentials (`segment`, vertical) every 1 cm, at x 120, 170, 220, 270, 320, 370, labelled "1000", "800", "600", "400", "200", "0" (in V) along the bottom. Four field arrows (teal) across the gap from left to right at y 140, 190, 260, 310. A dimension marker under the gap, "5 cm". Right: a `panel` (x 420, w 350) titled "Uniform field": "$E = \dfrac{V}{d}$", "$E = \dfrac{1000\ \text{V}}{0.05\ \text{m}} = 2.0 \times 10^4\ \text{V/m}$" (highlighted), "200 V for each 1 cm", "$\dfrac{\text{V}}{\text{m}} = \dfrac{\text{J/C}}{\text{m}} = \dfrac{\text{N m/C}}{\text{m}} = \dfrac{\text{N}}{\text{C}}$".

**Body:**

Between two flat, parallel metal plates the field is the same everywhere: a <b>uniform field</b>. The equipotentials are flat and evenly spaced, and the field lines are straight and parallel.

Join the plates to 1000 V, 5 cm apart. The potential drops 200 V for each centimetre, so $E = \dfrac{V}{d} = \dfrac{1000\ \text{V}}{0.05\ \text{m}} = 2.0 \times 10^4$ V/m. Turned round, $V = Ed$.

**Callout (concept):** Volts per metre and newtons per coulomb are the same unit, as the units line in the panel shows. So $2.0 \times 10^4$ V/m means a force of $2.0 \times 10^4$ N on each coulomb.

**Changes:** `− the pair` · `+ two plates at 1000 V and 0 V` · `+ evenly spaced equipotentials`

**Metrics:** r = 5 cm (gap) · U = — · V = 1000 V · E = 2.0 × 10⁴ V/m

### Step 9 · Speeding electrons · technique

**Title:** The energy a charge gains: $W = qV$

**Scene:** The panel changes. An electron (`counter`, r 9, blue, "−") near the 1000 V plate at (140, 225), with a ghost copy (alpha 0.35) where it started, next to the 0 V plate at (350, 225), and a dashed arrow from the ghost to the electron: "pulled to +". Right: a `panel` (x 420, w 350) titled "Electron across 1000 V": "$W = qV = 1.6 \times 10^{-19} \times 1000$", "$W = 1.6 \times 10^{-16}$ J", "$\tfrac12 mv^2 = W$", "$v = \sqrt{\dfrac{2 \times 1.6 \times 10^{-16}}{9.11 \times 10^{-31}}} = 1.9 \times 10^7$ m/s" (highlighted).

**Body:**

An electron starts at rest by the 0 V plate. It is negative, so the field pulls it towards the 1000 V plate. Crossing a potential difference $V$, a charge $q$ gains energy $W = qV$, in the same way as a mass gains $m\,\Delta V$ falling through a gravitational potential difference.

The electron gains $1.6 \times 10^{-16}$ J and reaches $1.9 \times 10^7$ m/s, about 19 000 km/s. X-ray tubes and old TV screens speed up electrons in exactly this way.

**Callout (tip):** The energy one electron gains across 1 V, $1.6 \times 10^{-19}$ J, is called an electronvolt (eV). This electron gained 1000 eV.

**Changes:** `− the plate working` · `+ an electron pulled across the gap` · `+ W = qV and its speed`

**Metrics:** r = 5 cm (gap) · U = 1.6 × 10⁻¹⁶ J (gained) · V = 1000 V · E = 2.0 × 10⁴ V/m

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The plates with their equipotentials on the left, beside a `panel` of rules.

**Body:**

- The energy to bring a charge in is the area under the force graph: $U = \dfrac{kQq}{r}$.
- <b>Potential</b> $V = \dfrac{U}{q} = \dfrac{kQ}{r}$, in volts (J/C), zero far away. It falls as $1/r$ and has no direction.
- Potentials from several charges add as plain numbers, with signs.
- <b>Equipotentials</b> cross field lines at right angles; the field points from high to low potential.
- Uniform field: $E = \dfrac{V}{d}$ (V/m = N/C). A charge crossing $V$ gains $W = qV$.

**Callout (next):** Next: two plates like these can store charge. That is a capacitor.

**Changes:** `− the electron` · `+ recap card`

**Metrics:** r = 5 cm (gap) · U = — · V = 1000 V · E = 2.0 × 10⁴ V/m

## Recap

- $U = kQq/r$ (area under $F$–$r$); $V = U/q = kQ/r$, zero at infinity, sign of $Q$.
- $V \propto 1/r$, scalar; $E \propto 1/r^2$, vector.
- Superposition: add potentials algebraically.
- Equipotentials ⟂ field lines; $E = -\Delta V/\Delta d$ (points downhill); no work along an equipotential.
- Uniform field $E = V/d$; work $W = qV$; 1 eV $= 1.6 \times 10^{-19}$ J.

## Practice

1. Find the potential 30 cm from a +3 μC charge. — **Answer:** $9.0 \times 10^4$ V — _Why:_ $V = kQ/r = 9.0 \times 10^9 \times 3 \times 10^{-6} / 0.30 = 9.0 \times 10^4$ V.
2. The potential 10 cm from a charge is $9.0 \times 10^4$ V. What is it 30 cm from the charge? — **Answer:** $3.0 \times 10^4$ V — _Why:_ $V \propto 1/r$, so three times as far divides it by 3.
3. How much work does it take to move a +2 μC charge from a point at 100 V to a point at 600 V? — **Answer:** $1.0 \times 10^{-3}$ J — _Why:_ $W = q\,\Delta V = 2 \times 10^{-6} \times 500 = 1.0 \times 10^{-3}$ J.
4. Two parallel plates 3 mm apart are joined to a 12 V battery. What is the field between them? — **Answer:** $4.0 \times 10^3$ V/m — _Why:_ $E = V/d = 12 / 0.003 = 4000$ V/m.
5. A +2 μC and a −2 μC charge are 40 cm apart. What is the potential at the midpoint? What if both were +2 μC? — **Answer:** 0 V; $1.8 \times 10^5$ V — _Why:_ each gives $9.0 \times 10^9 \times 2 \times 10^{-6} / 0.20 = 9.0 \times 10^4$ V in size; with opposite signs they cancel, with the same sign they add to $1.8 \times 10^5$ V.

## Visuals needed

- `body` (charges): `counter` with "+" (red) or "−" (blue); a ghost copy with alpha 0.35; an empty point is a dashed `circle`.
- `axes` + `plot` + `polygon` (with frame): force against distance, the area under it shaded.
- Equipotentials: dashed `circle`s for one charge; for the pair, open `polygon`s traced at right angles to the field (midpoint method) for ±20, ±50, ±100 kV and a straight 0 V line.
- `fieldLines`: traced open `polygon`s with arrowheads (as in `electric-field`).
- Plates: two filled `rect`s; dashed vertical `segment` equipotentials; teal field arrows.
- `point` (draggable) for P, with a `panel` readout.
- `panel`: potential working; field and potential rules; uniform field; electron working; recap rules.

## Next up

`capacitors`: a pair of plates with a potential difference across them holds equal and opposite charges, and the charge stored per volt is the capacitance.
