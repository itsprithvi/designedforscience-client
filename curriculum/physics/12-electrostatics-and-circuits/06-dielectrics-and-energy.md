---
id: dielectrics-and-energy
module: 12-electrostatics-and-circuits
title: Dielectrics and the energy in a capacitor
summary: A camera flash stores a few joules in a capacitor and lets them go in a thousandth of a second. Find how much energy a capacitor holds, and why slipping glass between its plates changes everything.
level: intermediate
minutes: 9
requires: [capacitors]
curricula: [CBSE 12, ISC 12, TN 12, A Level]
---

# Dielectrics and the energy in a capacitor

## Why this matters

A camera flash charges a 100 μF capacitor to 300 V, then empties it through a flash tube in about a millisecond: a burst of light far brighter than the small battery could make on its own. Where is that energy kept, and how much is there? And why is every real capacitor filled with plastic, paper or ceramic instead of air?

## Goals

1. Predict that the energy stored is $\tfrac12 QV$, not $QV$ (ticks at step 2)
2. Derive $U = \tfrac12 QV = \tfrac12 CV^2$ from the area under the voltage–charge graph (ticks at step 3)
3. See that doubling the voltage gives four times the energy (ticks at step 4)
4. Predict and explain how a dielectric lowers the voltage and raises the capacitance by $\kappa$ (ticks at step 6)
5. Compare dielectrics, and know that each has a breakdown limit (ticks at step 7)

## Misconceptions this lesson fixes

- **The energy stored is $QV$, charge times voltage** → the first charges cross almost no voltage, so the average is half: $\tfrac12 QV$, 4.5 J and not 9 J (steps 2–3).
- **A capacitor stores charge, not energy** → its total charge is zero; what it really stores is energy, in the field between the plates (steps 2 and 4).
- **An insulator in the gap blocks the field, or lets charge leak across** → the dielectric's molecules stretch and line up, cancelling part of the field; no charge crosses it (steps 5–6).
- **A dielectric always lowers the voltage** → only if the charge is kept fixed; with the battery still joined, the voltage stays at 10 V and the charge grows instead (step 7).

## Metrics (HUD)

| key | label         | meaning                              |
| --- | ------------- | ------------------------------------ |
| c   | Capacitance C | charge stored per volt               |
| v   | Voltage V     | p.d. across the plates               |
| q   | Charge Q      | charge on each plate                 |
| u   | Energy U      | energy stored in the capacitor, in J |

Checked values (python3). Flash: $C = 100$ μF, $V = 300$ V: $Q = 10^{-4} \times 300 = 0.03$ C; $U = \tfrac12 \times 0.03 \times 300 = 4.5$ J (the wrong $QV = 9$ J); $\tfrac12 CV^2 = 0.5 \times 10^{-4} \times 9 \times 10^4 = 4.5$ J; emptied in 1 ms: $4.5 \div 0.001 = 4500$ W. Slider $U = \tfrac12 CV^2$: 0, 50, 100, 150, 200, 250, 300 V → 0, 0.125, 0.5, 1.125, 2, 3.125, 4.5 J ($Q$ = 0 to 0.03 C). Dielectric demo: air capacitor $C_0 = 100$ pF charged to 10 V: $Q = 1$ nC, $U = \tfrac12 \times 10^{-10} \times 100 = 5 \times 10^{-9}$ J = 5 nJ. Glass, $\kappa = 5$, battery removed: $V = 10 \div 5 = 2$ V, $C = 500$ pF, $U = Q^2/2C = 10^{-18} \div 10^{-9} = 1$ nJ. Battery joined at 10 V ($C = 100\kappa$ pF, $Q = \kappa$ nC, $U = 5\kappa$ nJ): air 1 → 100 pF, 1 nC, 5 nJ; polythene 2.3 → 230 pF, 2.3 nC, 11.5 nJ; glass 5 → 500 pF, 5 nC, 25 nJ; pure water 80 → 8000 pF, 80 nC, 400 nJ. Air breaks down at about $3 \times 10^6$ V/m, 3 kV per mm. Plates drawn as in `capacitors`: x 172–182 and 298–308, y 50–250; one charge dot per 0.0025 C in steps 1–4 and per 0.1 nC in steps 5, 6 and 8.

## Storyboard

### Step 1 · A camera flash · problem

**Title:** How much energy does the flash hold?

**Scene:** Left: the capacitor from `capacitors` (two tall plates, x 172–182 and 298–308, y 50–250), with 12 red dots on the left plate's inner face and 12 blue dots on the right's (one per 0.0025 C), labels "+0.03 C" and "−0.03 C" above the plates, field arrows across the gap, and "100 μF, 300 V" under them. Wires from the plates run out to a flash tube on the right of the loop (`rect`, tone `given`, x 380–404, y 190–270) through a button switch (open) on the bottom wire. Right: `text` "100 μF charged to 300 V", "empties in 1 ms", "Energy stored: ? J" (tone `unknown`).

**Body:**

A camera flash has a <b>100 μF capacitor</b>. A small battery and a circuit charge it to <b>300 V</b>. Press the button and it empties through a flash tube in about a thousandth of a second.

From the last lesson: each plate holds $Q = CV = 100\ \mu\text{F} \times 300\ \text{V} = 0.03$ C. How much energy is stored, ready to make the flash?

**Callout (concept):** Energy is measured in joules (J). Moving 1 C of charge across 1 V takes 1 J of work.

**Changes:** `+ charged capacitor, flash tube and button` · `+ the question`

**Metrics:** c = 100 μF · v = 300 V · q = 0.03 C · u = ?

### Step 2 · Charge times volts? · predict

**Title:** Is it charge × voltage?

**Scene:** As step 1, with "$Q = 0.03$ C at 300 V" and "Energy stored: ? J" on the right. After the reveal the second line becomes "$U = \tfrac12 QV = 4.5$ J" (tone `result`).

**Body:**

Charging moved 0.03 C from one plate to the other, and the capacitor ends at 300 V. How much energy is stored?

After the reveal:

<b>4.5 J, half of $QV$.</b> The first bit of charge was moved when the plates were empty, across almost 0 V, so it cost almost nothing. Only the very last bit had to cross the full 300 V. On average, the charge crossed 150 V: $0.03 \times 150 = 4.5$ J.

**Callout (warn):** $QV$ is the energy for charge $Q$ moved across a <b>fixed</b> voltage $V$. Filling a capacitor is different: the voltage climbs from 0 to $V$ as you go, so the energy is $\tfrac12 QV$.

**Changes:** `~ (after you answer) the energy fills in`

**Metrics:** c = 100 μF · v = 300 V · q = 0.03 C · u = ? (after the answer: 4.5 J)

**Interaction:** `predict`: "The energy stored is…" Choices: (a) "9 J: $Q \times V = 0.03 \times 300$" (b) "4.5 J: half of that" ✔ (c) "0 J: a capacitor stores charge, not energy". Hint for (a): "That would be true if every bit of charge crossed the full 300 V. But when charging starts, the plates are at 0 V." Hint for (c): "The total charge is zero (+Q and −Q). Yet the flash gets its light from somewhere: work was done pulling + and − apart."

### Step 3 · The area · derive

**Title:** Energy = area under the graph

**Scene:** The flash circuit goes. Left: `axes` (x 90–420, y 60–360): charge moved 0–0.03 C across, voltage 0–300 V up. A straight line from 0 to (0.03 C, 300 V), the triangle under it shaded (`polygon`, tone `accent`), and one thin strip at 0.015 C, up to 150 V, in a darker tone, labelled "small bit: $V\,\Delta Q$". Right: a `panel` titled "Energy = area" (x 470, w 300): "each bit $\Delta Q$ needs $V\,\Delta Q$", "total = area of the triangle", "$U = \tfrac12 QV$", "$= \tfrac12 \times 0.03 \times 300 = 4.5\ \text{J}$" (highlighted), "$U = \tfrac12 CV^2 = \dfrac{Q^2}{2C}$".

**Body:**

The voltage rises in step with the charge: $V = Q/C$, a straight line. To move one more small bit of charge $\Delta Q$ across the plates at voltage $V$ takes energy $V\,\Delta Q$: the area of one thin strip under the line.

Add up all the strips and you get the <b>area of the triangle</b>: $U = \tfrac12 QV$. Put in $Q = CV$ to get $U = \tfrac12 CV^2$, or $V = Q/C$ to get $U = \dfrac{Q^2}{2C}$.

**Callout (concept):** Units: $\text{F} \times \text{V}^2 = \dfrac{\text{C}}{\text{V}} \times \text{V}^2 = \text{C V} = \text{J}$.

**Changes:** `− the flash circuit` · `+ voltage–charge graph` · `+ the shaded triangle`

**Metrics:** c = 100 μF · v = 300 V · q = 0.03 C · u = 4.5 J

### Step 4 · Turn up the volts · explore

**Title:** Twice the voltage, four times the energy

**Scene:** The graph goes. Left: the capacitor plates with one dot per 0.0025 C on each (12 at 300 V), labels "+0.03 C" and "−0.03 C" above, "300 V" under; field arrows when $V > 0$. Right: `axes` (x 480–750, y 70–340): voltage 0–300 V across, energy 0–5 J up, the curve $U = \tfrac12 CV^2$ (`plot`) and a `point` at the slider's voltage. Readout under the graph: "300 V → 4.5 J".

**Body:**

Drag the voltage. At 150 V the capacitor holds 1.125 J; at 300 V, 4.5 J. <b>Twice the voltage, four times the energy</b>, because $U = \tfrac12 CV^2$ has $V$ squared: twice the charge, each bit pushed across twice the voltage on average.

That is why flash circuits charge to hundreds of volts.

**Callout (insight):** The energy lives in the electric field between the plates: every cubic metre of field holds $\tfrac12 \varepsilon_0 E^2$ joules. Empty the capacitor and the field, and its energy, are gone.

**Changes:** `− the triangle` · `+ energy against voltage` · `+ voltage slider`

**Metrics:** c = 100 μF · v = 300 V · q = 0.03 C · u = 4.5 J (live: 150 V → 0.015 C, 1.125 J; 100 V → 0.5 J; 0 V → 0 J)

**Interaction:** `slider`: voltage, 0–300 V in steps of 50 V (starts at 300). The dots, labels, point, readout and metrics update live.

### Step 5 · Slide in glass · predict

**Title:** What does the voltmeter do?

**Scene:** The graph goes. A 100 pF air capacitor (the same plates, 10 dots each side, labels "+1 nC" and "−1 nC", five field arrows) with no battery, only a voltmeter (`circle` "V", below the plates at (240, 330), leads down from each plate) reading "10 V". A glass slab (`rect`, tone `teal`, x 330–406, y 60–240) waits to the right, labelled "glass, κ = 5". Right: "battery removed: Q stays 1 nC", "voltmeter: 10 V", "slide the glass in". After the reveal the slab slides into the gap (x 202–278), its molecules shown as 10 small pairs (blue − dot on the left, red + dot on the right), only one field arrow is left in the gap, the voltmeter reads "2 V" (tone `result`), and the right-hand texts say "voltmeter: 2 V" and "glass fills the gap".

**Body:**

Charge the 100 pF capacitor to 10 V, then take the battery away. Each plate keeps its 1 nC: there is nowhere for it to go. Now slide a slab of glass into the gap, filling it. What happens to the voltmeter's reading?

After the reveal:

<b>It falls to 2 V</b>, a fifth of 10 V. The charge is the same, the voltage is 5 times smaller, so $C = Q/V$ is <b>5 times bigger</b>: 500 pF. Glass has a <b>dielectric constant</b> $\kappa = 5$.

**Changes:** `+ voltmeter, no battery` · `+ glass slab` · `~ (after you answer) the slab slides in`

**Metrics:** c = 100 pF · v = 10 V · q = 1 nC · u = 5 nJ (after the answer: c = 500 pF · v = 2 V · u = 1 nJ)

**Interaction:** `predict`: "With the glass in the gap, the voltmeter reads…" Choices: (a) "10 V: the charge hasn't changed" (b) "more than 10 V: the glass blocks the field and pushes back" (c) "less than 10 V" ✔ (d) "0 V: charge leaks across through the glass". Hint for (a): "The charge is the same, but the glass changes the field between the plates, and $V = Ed$." Hint for (b): "The glass does not push the charge back. Its molecules partly cancel the field instead." Hint for (d): "Glass is an insulator: no charge crosses it. The plates keep their 1 nC."

### Step 6 · Molecules line up · derive

**Title:** Why the field gets weaker

**Scene:** The voltmeter and right-hand text go; the plates with the glass inside stay. The 10 molecule pairs in the glass are clear: each blue − end points towards the + plate, each red + end towards the − plate. One weak field arrow crosses the glass. Right: a `panel` titled "Dielectric, $\kappa = 5$" (x 440, w 330): "$-$ ends face the $+$ plate", "field inside: $E = E_0/\kappa$", "$V = Ed = 10\ \text{V} \div 5 = 2\ \text{V}$", "$C = \kappa C_0 = \dfrac{\kappa \varepsilon_0 A}{d}$" (highlighted), "$C = 5 \times 100\ \text{pF} = 500\ \text{pF}$".

**Body:**

The field tugs on every molecule in the glass. Its electrons shift a little towards the + plate, so each molecule becomes a tiny stretched pair: − end towards the + plate, + end towards the − plate. These are called <b>polarised</b> molecules.

At the glass's surfaces the stretched ends add up to a layer of charge facing each plate, and it cancels part of the plates' field. The field inside is $\kappa$ times weaker, so $V = Ed$ is $\kappa$ times smaller and $C = \kappa\,\dfrac{\varepsilon_0 A}{d}$.

**Callout (insight):** The energy dropped too, from $\dfrac{Q^2}{2C} = 5$ nJ to 1 nJ. The missing 4 nJ went into pulling the glass in: the plates' charges attract its polarised molecules.

**Changes:** `− voltmeter` · `+ polarised molecules explained` · `+ $C = \kappa C_0$`

**Metrics:** c = 500 pF · v = 2 V · q = 1 nC · u = 1 nJ

### Step 7 · Different fillings · explore

**Title:** Comparing dielectrics, battery joined

**Scene:** The plates are joined again to a 10 V cell on the bottom wire ("10 V"). A slab fills the gap, labelled with the chosen material under the plates; labels "+Q" and "−Q" above the plates. A `toggle` picks the filling: **Air** (no slab), **Polythene** ($\kappa$ = 2.3), **Glass** ($\kappa$ = 5), **Pure water** ($\kappa$ = 80). Right: a `panel` titled with the material (x 450, w 320): "$\kappa$ = 5", "$C = \kappa C_0 = 500$ pF", "$Q = CV = 5$ nC", "$U = \tfrac12 CV^2 = 25$ nJ".

**Body:**

Now keep the battery joined, so the voltage stays at 10 V. A dielectric still multiplies $C$ by $\kappa$, so the battery pushes $\kappa$ times as much charge on: 5 nC with glass instead of 1 nC.

With the voltage fixed, the energy $\tfrac12 CV^2$ grows by $\kappa$ too. That is why real capacitors are filled with plastic film, paper soaked in oil, or ceramics with large $\kappa$.

**Callout (warn):** A dielectric is an insulator, but every insulator has a limit. Air sparks across at about 3 kV per mm ($3 \times 10^6$ V/m). A good dielectric raises $C$ and also lets the capacitor take a bigger voltage before a spark breaks through.

**Changes:** `− the polarised close-up` · `+ 10 V cell` · `+ four fillings to switch between`

**Metrics:** c = 100 pF · v = 10 V · q = 1 nC · u = 5 nJ (polythene: 230 pF, 2.3 nC, 11.5 nJ; glass: 500 pF, 5 nC, 25 nJ; pure water: 8000 pF, 80 nC, 400 nJ)

**Interaction:** `toggle`: "Air", "Polythene", "Glass", "Pure water". The slab, labels, panel and metrics update.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The plates with the glass slab and its polarised molecules on the left, beside a `panel` of rules.

**Body:**

- Charging a capacitor stores <b>energy</b>: $U = \tfrac12 QV = \tfrac12 CV^2 = \dfrac{Q^2}{2C}$, the area under the voltage–charge graph.
- It is half of $QV$ because the voltage rises from 0 as the charge goes on.
- Twice the voltage, four times the energy. The energy is stored in the field.
- A <b>dielectric</b> is polarised by the field and weakens it by a factor $\kappa$: $C = \kappa\varepsilon_0 A/d$.
- Fixed charge: $V$ falls by $\kappa$. Fixed voltage: $Q$ rises by $\kappa$.

**Callout (next):** Next: from charges sitting still on plates to charges moving through a wire. How fast do electrons really drift?

**Changes:** `− the cell` · `+ the rules`

**Metrics:** c = 500 pF · v = 2 V · q = 1 nC · u = 1 nJ

## Recap

- $U = \tfrac12 QV = \tfrac12 CV^2 = Q^2/2C$; energy density in the field $\tfrac12 \varepsilon_0 E^2$.
- Dielectric constant (relative permittivity) $\kappa$: $C = \kappa C_0$; the field in the dielectric is $E_0/\kappa$.
- Isolated capacitor (fixed $Q$): inserting a dielectric lowers $V$ and $U$ by $\kappa$.
- Capacitor joined to a battery (fixed $V$): inserting a dielectric raises $Q$ and $U$ by $\kappa$.
- Every dielectric has a breakdown field (air about $3 \times 10^6$ V/m).

## Practice

1. A 2 μF capacitor is charged to 10 V. How much energy does it store? — **Answer:** $1 \times 10^{-4}$ J (100 μJ) — _Why:_ $U = \tfrac12 CV^2 = 0.5 \times 2 \times 10^{-6} \times 100 = 1 \times 10^{-4}$ J.
2. A 470 μF capacitor is charged to 12 V. Find the energy stored. — **Answer:** about 0.034 J — _Why:_ $0.5 \times 470 \times 10^{-6} \times 144 = 0.0338$ J.
3. The voltage across a capacitor is tripled. What happens to the energy stored? — **Answer:** it becomes 9 times bigger — _Why:_ $U \propto V^2$ and $3^2 = 9$.
4. A 100 pF air capacitor stays joined to a 10 V battery while the gap is filled with a dielectric of $\kappa = 5$. Find the new capacitance, charge and energy. — **Answer:** 500 pF, 5 nC, 25 nJ — _Why:_ $C = 5 \times 100$ pF; $Q = CV = 500 \times 10^{-12} \times 10 = 5 \times 10^{-9}$ C; $U = \tfrac12 \times 500 \times 10^{-12} \times 100 = 2.5 \times 10^{-8}$ J.
5. A hospital defibrillator must store 200 J in a 32 μF capacitor. To what voltage must it be charged? — **Answer:** about 3500 V — _Why:_ $V = \sqrt{2U/C} = \sqrt{400 \div (32 \times 10^{-6})} = \sqrt{1.25 \times 10^7} = 3536$ V.

## Visuals needed

- The capacitor plates from `capacitors` (`rect`s, charge dots, field arrows), with a voltmeter (`circle` "V") and leads, a 10 V cell, and a flash tube (`rect`, tone `given`) with a button switch.
- Dielectric slab: a `rect` (tone `teal`) that slides from beside the plates into the gap; polarised molecules as pairs of small blue and red `counter`s.
- `axes` + `plot` + `polygon`: voltage–charge line with the shaded triangle and one thin strip; energy–voltage curve with a `point` for the slider.
- `panel`: energy as an area, the dielectric derivation, material comparison, recap rules.

## Next up

`resistivity-and-drift`: from charges held still on plates to charges moving through a wire, and what sets a wire's resistance.
