---
id: capacitors
module: 12-electrostatics-and-circuits
title: 'Capacitors: storing charge'
summary: Two metal plates with a gap between them can hold charge, ready to dump it in a flash. Find out how much they hold, and why a real capacitor is a long strip of foil rolled up tight.
level: intermediate
minutes: 10
requires: [electric-potential]
curricula: [CBSE 12, ISC 12, TN 12, A Level]
---

# Capacitors: storing charge

## Why this matters

A camera flash, the touch screen of your phone and the circuit that keeps a ceiling fan's motor turning all use capacitors: pairs of metal plates separated by a gap. A capacitor fills up with charge from a battery and can give it back in a fraction of a second. How much charge it holds depends on the battery's voltage and on the plates themselves.

## Goals

1. Predict that closing the switch gives a short current that stops, leaving $+Q$ and $-Q$ on the plates (ticks at step 2)
2. See that the charge is proportional to the voltage, and define capacitance $C = Q/V$ in farads (ticks at step 4)
3. Explore and derive $C = \varepsilon_0 A/d$ for two parallel plates (ticks at step 6)
4. See why one farad is enormous, and how real capacitors pack in a large area (ticks at step 7)
5. Combine capacitors side by side (parallel) and in a row (series) (ticks at step 8)

## Misconceptions this lesson fixes

- **Current flows through a capacitor, across the gap** → no charge crosses the gap; current flows in the wires only while the plates fill up, then stops (step 2).
- **A charged capacitor carries extra charge** → one plate has $+Q$ and the other $-Q$, so the total is still zero; "the charge stored" means the charge on one plate (step 2).
- **A higher voltage gives a bigger capacitance** → $Q$ grows with $V$, but $Q/V$ stays at 100 μF for this capacitor; $C$ depends only on the plates and the gap (steps 3–4).
- **Capacitors in series add up, like resistors in series** → two 100 μF capacitors in a row make only 50 μF; side by side they make 200 μF (step 8).

## Metrics (HUD)

| key | label         | meaning                                                        |
| --- | ------------- | -------------------------------------------------------------- |
| v   | Voltage V     | battery voltage, which is the p.d. across the plates once full |
| q   | Charge Q      | charge on each plate (+Q on one, −Q on the other)              |
| c   | Capacitance C | charge stored for each volt: $Q \div V$                        |

Checked values (python3), $\varepsilon_0 = 8.85 \times 10^{-12}\ \text{C}^2/(\text{N m}^2)$ (as in `coulombs-law`). Capacitor of 100 μF: $Q = 100\ \mu\text{F} \times V$: 0 V → 0, 1 V → 100 μC, 6 V → 600 μC, 12 V → 1200 μC; $600\ \mu\text{C} \div 6\ \text{V} = 100\ \mu\text{F}$. Parallel plates, each 10 cm wide and $L$ cm long, so $A = 10L\ \text{cm}^2$; with $A$ in cm² and $d$ in mm, $C = 0.885\,A/d$ pF. $L = 10$ cm, $d = 1$ mm: $8.85 \times 10^{-12} \times 0.01 / 0.001 = 8.85 \times 10^{-11}$ F = 88.5 pF, $Q = 6 \times 88.5 = 531$ pC at 6 V. $L = 20$, $d = 1$ → 177 pF; $L = 40$, $d = 1$ → 354 pF (2124 pC); $L = 10$, $d = 4$ → 22.1 pF; $L = 20$, $d = 2$ → 88.5 pF. One farad with a 1 mm gap: $A = 1 \times 0.001 / 8.85 \times 10^{-12} = 1.13 \times 10^8\ \text{m}^2$, a square $\sqrt{1.13 \times 10^8} = 10\,630$ m ≈ 10.6 km on each side. Two 100 μF on 6 V: parallel $C = 200$ μF, $Q = 1200$ μC (600 μC each); series: 3 V each, $Q = 100 \times 3 = 300$ μC, $C = 300 \div 6 = 50$ μF, and $1/C = 1/100 + 1/100$ gives 50 μF. Drawing: plates in steps 1–4 and 6 are 200 units tall with a 116-unit gap (not to scale); in step 5 a plate is 8 units per cm long and the gap 25 units per mm, one charge dot for each 22 pF (rounded).

## Storyboard

### Step 1 · Plates and a battery · problem

**Title:** What happens when you close the switch?

**Scene:** Left: a circuit loop (`segment` wires, x 70–400, y 150–370). On the top wire a capacitor drawn as two tall metal plates (`rect`, dark, x 172–182 and 298–308, y 50–250) facing each other across a gap, labelled "100 μF" under them. A 6 V cell on the bottom wire ("6 V", long plate on the left), an ammeter (`circle` "A") on the bottom wire reading "0 A", and an open switch on the right wire (a tilted `segment` between two contact dots). Right: `text` "Close the switch." / "Does current cross the gap?" / "How much charge? ?" (tone `unknown`).

**Body:**

A <b>capacitor</b> is two metal plates with a gap between them. The gap is filled with air or another insulator, so charge cannot jump across it. This one is joined to a 6 V cell through a switch.

The circuit seems broken at the gap. So what happens when you close the switch, and how much charge ends up on the plates?

**Callout (concept):** The circuit symbol for a capacitor is two short parallel lines: a picture of the two plates.

**Changes:** `+ capacitor, cell, ammeter and open switch` · `+ the questions`

**Metrics:** v = 6 V · q = ? · c = ?

### Step 2 · Close the switch · predict

**Title:** Does a current flow?

**Scene:** As step 1, with the question "Close the switch: what happens?" on the right. After the reveal the switch closes; 6 red dots line the inner face of the left plate and 6 blue dots the inner face of the right plate, with labels "+Q" and "−Q" above the plates. Three field arrows (`segment`, tone `accent`) cross the gap from left to right. Small blue arrows beside the wires show electrons leaving the left plate and arriving at the right plate. The ammeter label reads "flick, then 0 A". Right: "electrons leave the left plate", "and pile onto the right plate", "until the plates are at 6 V" (tone `result`).

**Body:**

Close the switch. What does the ammeter show?

After the reveal:

<b>A short flick of current, then nothing.</b> The cell pulls electrons off the left plate and pushes the same number onto the right plate. The left plate becomes $+Q$ and the right plate $-Q$.

As the plates fill, the voltage between them rises. When it reaches the cell's 6 V, the push from the cell is balanced and the current stops.

**Callout (warn):** No charge ever crosses the gap. And the capacitor as a whole is still neutral: $+Q$ on one plate, $-Q$ on the other. "A capacitor stores charge $Q$" means $Q$ on each plate, kept apart.

**Changes:** `~ the switch closes` · `~ (after you answer) + and − charge on the plates` · `+ field across the gap`

**Metrics:** v = 6 V · q = ? · c = ?

**Interaction:** `predict`: "When you close the switch, the ammeter shows…" Choices: (a) "a steady current: charge flows across the gap" (b) "a short flick of current, then zero" ✔ (c) "no current at all: the gap breaks the circuit". Hint for (a): "The gap is an insulator. Charge can move in the wires, but nothing jumps across between the plates." Hint for (c): "The wires are full of free electrons. The cell can move some off one plate and onto the other, even with a gap in the middle."

### Step 3 · More volts · explore

**Title:** Double the voltage, double the charge

**Scene:** The circuit stays, switch closed, ammeter "0 A". The cell's label shows the slider value. Each plate carries one dot per 100 μC (V dots), with labels "+600 μC" and "−600 μC" above the plates; three field arrows cross the gap when $V > 0$. Right: `axes` (x 500–750, y 70–340): voltage 0–12 V across, charge on each plate 0–1200 μC up, a straight `plot` line through 0 and a `point` at the slider's value. Readout under the graph: "6 V → 600 μC".

**Body:**

Drag the slider to change the cell. At 6 V each plate holds 600 μC. At 12 V it holds 1200 μC. <b>Double the voltage, double the charge</b>: the points lie on a straight line through 0.

A bigger voltage pushes harder, so more electrons are moved before the plates push back as hard as the cell.

**Callout (tip):** The ammeter reads 0 A at every setting: the current flows only while the charge is changing.

**Changes:** `+ voltage slider` · `+ graph of charge against voltage` · `~ charge labels in μC`

**Metrics:** v = 6 V · q = 600 μC · c = ? (live: 1 V → 100 μC; 12 V → 1200 μC)

**Interaction:** `slider`: cell voltage, 0–12 V in steps of 1 V (starts at 6 V). The cell label, dots, charge labels, point, readout and metrics update live.

### Step 4 · Charge per volt · derive

**Title:** Capacitance: charge for each volt

**Scene:** The graph goes; the circuit stays at 6 V with 600 μC on each plate. Right: a `panel` titled "Capacitance" (x 470, w 300): "$C = \dfrac{Q}{V}$", "$C = \dfrac{600\ \mu\text{C}}{6\ \text{V}} = 100\ \mu\text{F}$" (highlighted), "$1\ \text{F} = 1\ \text{C/V}$", "$1\ \mu\text{F} = 10^{-6}\ \text{F}$".

**Body:**

Divide the charge by the voltage: $600 \div 6$, $1200 \div 12$ and $100 \div 1$ all give 100. This capacitor stores <b>100 μC for every volt</b>. That number is its <b>capacitance</b>, $C = Q/V$.

The unit is the <b>farad</b> (F): 1 F stores 1 coulomb for each volt. So $Q = CV$: double $V$ and you double $Q$, while $C$ stays the same.

**Callout (concept):** Capacitance belongs to the capacitor, like resistance belongs to a resistor. Changing the battery changes $Q$, not $C$.

**Changes:** `− graph` · `+ capacitance working`

**Metrics:** v = 6 V · q = 600 μC · c = 100 μF

### Step 5 · Bigger and closer · explore

**Title:** What decides the capacitance?

**Scene:** The circuit goes; the two plates stay and grow, seen edge-on, centred at (230, 225): each 10 cm wide, drawn 8 units per cm long, with a gap drawn 25 units per mm. A dimension arrow on the left shows the length ("10 cm"), a label under the gap shows "1 mm", and a caption at the top says "each plate 10 cm wide". Red dots on the left plate and blue dots on the right, one for each 22 pF (4 at the start). Right: a `panel` titled "At 6 V" (x 470, w 300): "area $A$ = 100 cm²", "gap $d$ = 1 mm", "$C$ = 88.5 pF" (highlighted), "charge: 531 pC".

**Body:**

These plates are 10 cm by 10 cm, 1 mm apart, in air. Make them longer: <b>twice the area, twice the capacitance</b>. Widen the gap: <b>twice the gap, half the capacitance</b>.

A bigger area spreads the charge out, so more can fit before the voltage reaches 6 V. A narrower gap lets the + and − charges hold each other more tightly.

**Callout (tip):** 88.5 pF is 88.5 picofarads, $88.5 \times 10^{-12}$ F: about a million times smaller than the 100 μF capacitor. The gap is drawn far bigger than it really is.

**Changes:** `− the circuit` · `~ the plates seen edge-on, at true proportions of length` · `+ length and gap sliders`

**Metrics:** v = 6 V · q = 531 pC · c = 88.5 pF (live: 20 cm, 1 mm → 177 pF; 40 cm, 1 mm → 354 pF; 10 cm, 4 mm → 22.1 pF; 20 cm, 2 mm → 88.5 pF)

**Interaction:** `slider`: plate length $L$, 10–40 cm in steps of 10 (starts at 10); gap $d$, 1–4 mm in steps of 1 (starts at 1). The plates, dots, labels, panel and metrics update live.

### Step 6 · Why ε₀A/d · derive

**Title:** The parallel-plate formula

**Scene:** The plates return to the circuit layout (x 172–182 and 298–308, y 50–250), without wires: 6 red dots and 6 blue dots on the inner faces, labels "+Q" and "−Q", three field arrows across the gap labelled "$E$". A dimension arrow under the gap labelled "$d$", and "area $A$" beside the left plate. Right: a `panel` titled "Why $C = \varepsilon_0 A/d$" (x 440, w 330): "field: $E = \dfrac{Q}{\varepsilon_0 A}$", "voltage: $V = Ed = \dfrac{Qd}{\varepsilon_0 A}$", "$C = \dfrac{Q}{V} = \dfrac{\varepsilon_0 A}{d}$" (highlighted), "$\dfrac{8.85 \times 10^{-12} \times 0.01}{0.001} = 88.5\ \text{pF}$".

**Body:**

Draw a Gaussian box around the left plate. The field is only in the gap, so its lines leave through one face, of area $A$: $EA = Q/\varepsilon_0$, so $E = \dfrac{Q}{\varepsilon_0 A}$, the same everywhere in the gap. In a uniform field the voltage is the field times the distance, so $V = Ed = \dfrac{Qd}{\varepsilon_0 A}$.

Divide: $C = \dfrac{Q}{V} = \dfrac{\varepsilon_0 A}{d}$. The charge cancels, so $C$ depends only on the <b>area</b>, the <b>gap</b> and what fills it. For 0.01 m² and 0.001 m in air, $C = 88.5$ pF.

**Callout (concept):** Units: $\dfrac{\text{C}^2}{\text{N m}^2} \times \dfrac{\text{m}^2}{\text{m}} = \dfrac{\text{C}^2}{\text{N m}} = \dfrac{\text{C}^2}{\text{J}} = \dfrac{\text{C}}{\text{V}} = \text{F}$, since 1 V = 1 J/C.

**Changes:** `− sliders` · `~ plates back to the big drawing` · `+ the derivation`

**Metrics:** v = 6 V · q = 531 pC · c = 88.5 pF

### Step 7 · A farad is huge · insight

**Title:** How big is one farad?

**Scene:** The plates go. Left: two long metal foil strips (`rect`, tone `muted`, x 40–340, y 112–120 and y 132–140) with "metal foil" above and "thin insulator" between them on the right; a downward arrow "roll it up"; below it a rolled capacitor drawn as four concentric `circle`s at (190, 300), radius 15–51, and "big area, tiny gap" under it. Right: a `panel` titled "One farad, 1 mm gap" (x 430, w 340): "$A = \dfrac{Cd}{\varepsilon_0} = \dfrac{1 \times 0.001}{8.85 \times 10^{-12}}$", "$A = 1.1 \times 10^8\ \text{m}^2$", "a square 10.6 km on each side" (highlighted).

**Body:**

To make 1 F from plates 1 mm apart in air you would need $1.1 \times 10^8$ m² of plate: <b>a square more than 10 km on each side</b>. That is why everyday capacitors are measured in μF, nF and pF.

Real capacitors cheat. They use two long strips of metal foil with an insulating layer only micrometres thick between them, and roll the sandwich up into a small can. Area big, gap tiny.

**Callout (insight):** The insulator between the foils also raises the capacitance. The next lesson shows how.

**Changes:** `− the plates` · `+ rolled-up foil capacitor` · `+ the size of one farad`

**Metrics:** v = — · q = — · c = 1 F

### Step 8 · Two capacitors · explore

**Title:** Side by side, and in a row

**Scene:** The roll goes. Left: a 6 V cell with capacitors (each two short thick plates, `segment`s, labelled "100 μF"). A `toggle` picks the circuit:

- **One:** one capacitor on the top wire, "600 μC".
- **Side by side:** two capacitors on two branches, each labelled "6 V, 600 μC".
- **In a row:** two capacitors one after the other on the top wire, each labelled "3 V" and "300 μC" on two lines.

Right: a `panel` (x 445, w 330) with the working for the chosen circuit: one: "$Q = CV = 100\ \mu\text{F} \times 6\ \text{V}$", "$Q = 600\ \mu\text{C}$, $C = 100\ \mu\text{F}$"; side by side: "each gets 6 V: 600 μC each", "total $Q = 1200\ \mu\text{C}$", "$C = C_1 + C_2 = 200\ \mu\text{F}$"; in a row: "each gets 3 V: 300 μC each", "the cell moves $Q = 300\ \mu\text{C}$", "$\dfrac{1}{C} = \dfrac{1}{C_1} + \dfrac{1}{C_2}$, so $C = 50\ \mu\text{F}$".

**Body:**

<b>Side by side</b> (in parallel), each capacitor gets the full 6 V and stores 600 μC. Together they store 1200 μC: like one capacitor with twice the plate area. Capacitances in parallel add: $C = C_1 + C_2$.

<b>In a row</b> (in series), the 6 V is shared: 3 V each. The two inner plates are joined to each other and to nothing else, so they gain $-Q$ and $+Q$ from each other: every plate holds the same 300 μC. That is like one capacitor with twice the gap, so $C$ halves: $\dfrac{1}{C} = \dfrac{1}{C_1} + \dfrac{1}{C_2}$.

**Changes:** `− the roll` · `+ one, two side by side, or two in a row`

**Metrics:** v = 6 V · q = 600 μC · c = 100 μF (side by side: q = 1200 μC, c = 200 μF; in a row: q = 300 μC, c = 50 μF)

**Interaction:** `toggle`: "One", "Side by side", "In a row". The circuit, labels, panel and metrics update.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The circuit from step 4 (6 V, 600 μC on each plate) on the left, beside a `panel` of rules.

**Body:**

- A <b>capacitor</b> is two conductors separated by an insulator. Charging moves charge from one plate to the other: $+Q$ and $-Q$.
- Current flows only while the charge changes. No charge crosses the gap.
- <b>Capacitance</b> $C = Q/V$, in farads: 1 F = 1 C/V. $Q$ is proportional to $V$.
- Parallel plates: $C = \dfrac{\varepsilon_0 A}{d}$. Bigger area or smaller gap, more capacitance.
- Parallel: $C = C_1 + C_2$. Series: $\dfrac{1}{C} = \dfrac{1}{C_1} + \dfrac{1}{C_2}$.

**Callout (next):** Next: slide an insulator into the gap, and find out where the energy of a camera flash is stored.

**Changes:** `− the combinations` · `+ the rules`

**Metrics:** v = 6 V · q = 600 μC · c = 100 μF

## Recap

- A capacitor stores equal and opposite charges $\pm Q$ on two conductors separated by an insulator.
- $C = Q/V$; unit farad (F) = C/V; μF, nF and pF are common.
- Parallel-plate capacitor in air: $C = \varepsilon_0 A/d$, from $E = Q/(\varepsilon_0 A)$ and $V = Ed$.
- Capacitors in parallel: $C = C_1 + C_2$ (same $V$). In series: $1/C = 1/C_1 + 1/C_2$ (same $Q$).

## Practice

1. A capacitor stores 50 μC when joined to 10 V. What is its capacitance? — **Answer:** 5 μF — _Why:_ $C = Q/V = 50\ \mu\text{C} \div 10\ \text{V} = 5\ \mu\text{F}$.
2. A 470 μF capacitor is charged by a 9 V battery. How much charge is on each plate? — **Answer:** 4230 μC = 4.23 mC — _Why:_ $Q = CV = 470 \times 10^{-6} \times 9 = 4.23 \times 10^{-3}$ C.
3. Two square plates 20 cm by 20 cm are 2 mm apart in air. Find the capacitance. — **Answer:** 177 pF — _Why:_ $C = 8.85 \times 10^{-12} \times 0.04 \div 0.002 = 1.77 \times 10^{-10}$ F.
4. You double the area of a parallel-plate capacitor and halve the gap. What happens to $C$? — **Answer:** it becomes 4 times bigger — _Why:_ $C \propto A/d$: $2 \div \tfrac12 = 4$.
5. A 2 μF and a 3 μF capacitor are joined in series to a 12 V battery. Find the combined capacitance, the charge on each, and the voltage across each. — **Answer:** 1.2 μF; 14.4 μC each; 7.2 V and 4.8 V — _Why:_ $1/C = 1/2 + 1/3 = 5/6$, so $C = 1.2$ μF; $Q = 1.2 \times 12 = 14.4$ μC on each; $V_1 = 14.4 \div 2 = 7.2$ V, $V_2 = 14.4 \div 3 = 4.8$ V, and $7.2 + 4.8 = 12$ V.

## Visuals needed

- `circuit` (planned for `physics-2d`): cell, ammeter, switch (open and closed) and a capacitor drawn as two tall plates (`rect`) or two short thick `segment`s. Until the kit exists: `segment` wires broken around each part, as in `resistance-and-ohms-law`.
- Charges on the plates: small red and blue `counter`s on the inner faces, with "+Q"/"−Q" or "+600 μC" labels above the plates; field arrows across the gap (`segment`, arrow).
- Edge-on plates whose length and gap follow two sliders, with dimension arrows and dots for the charge.
- `axes` + `plot` + `point`: charge against voltage.
- Rolled capacitor: two foil `rect`s and concentric `circle`s.
- `panel`: capacitance, the parallel-plate derivation, one farad, combinations, recap rules.

## Next up

`dielectrics-and-energy`: an insulator in the gap raises the capacitance, and the energy needed to charge a capacitor is stored in its field, ready for a camera flash.
