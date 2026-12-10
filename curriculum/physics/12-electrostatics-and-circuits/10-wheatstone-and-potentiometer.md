---
id: wheatstone-and-potentiometer
module: 12-electrostatics-and-circuits
title: The Wheatstone bridge and potentiometer
summary: A kitchen scale notices a resistance change of 0.1%, far smaller than any ordinary meter can read. The trick is to balance a circuit until a needle reads exactly zero.
level: intermediate
minutes: 10
requires: [kirchhoffs-laws]
curricula: [CBSE 12, ISC 12, TN 12, A Level]
---

# The Wheatstone bridge and potentiometer

## Why this matters

A digital kitchen scale works by squashing a tiny wire, which changes its resistance by about 0.1%. An ordinary meter is only accurate to about 1%, so it can't see that. The scale uses a cleverer idea: compare resistors until a needle reads exactly zero. The same idea measures the true emf of a cell, without taking any current from it.

## Goals

1. Predict that no current flows through the middle of a balanced bridge (ticks at step 2)
2. Use Kirchhoff's laws to show that a bridge balances when $\dfrac{P}{Q} = \dfrac{R}{X}$ (ticks at step 3)
3. Find an unknown resistance by balancing a bridge (ticks at step 4)
4. Explain why a null (zero) reading is more exact than reading a meter's scale (ticks at step 5)
5. Use a potentiometer wire to measure the emf of a cell without drawing current from it (ticks at step 8)

## Misconceptions this lesson fixes

- **Every wire joined to a cell carries current** → the bridge wire between B and D carries none when both ends sit at 4 V (step 2).
- **A balanced bridge has no current anywhere** → 0.2 A still flows through P and Q, and 0.1 A through R and X; only the bridge wire is empty (step 3).
- **To measure accurately you need an accurate meter** → at balance the galvanometer only has to show zero, so its scale and resistance don't matter (step 5).
- **A voltmeter across a cell reads its emf** → it draws current and reads 1.40 V for a cell whose emf is 1.50 V; the potentiometer draws none (step 8).

## Metrics (HUD)

| key | label            | meaning                                                    |
| --- | ---------------- | ---------------------------------------------------------- |
| R   | Known resistor R | the adjustable resistor in the bridge, in Ω                |
| X   | Unknown X        | the resistance being measured, in Ω                        |
| L   | Jockey at        | the distance AJ along the potentiometer wire, in cm        |
| E   | Test cell emf    | the emf $\varepsilon$ of the cell being measured, in volts |

Checked values (python3). Bridge: cell 6 V (ideal), C taken as 0 V, so A is at 6 V; galvanometer 50 Ω. Step 2: $P = 10$, $Q = 20$, $R = 20$, $X = 40$ Ω: $I_1 = 6 \div 30 = 0.2$ A, $I_2 = 6 \div 60 = 0.1$ A, $V_B = 6 - 0.2 \times 10 = 4$ V, $V_D = 6 - 0.1 \times 20 = 4$ V, galvanometer current 0. Step 4: $P = 10$, $Q = 20$, $X = 26$ Ω, solving the two junction equations for $V_B$ and $V_D$ (with the 50 Ω galvanometer): R = 5 Ω → 17.0 mA from D to B; 10 Ω → 5.2 mA D to B; 12 Ω → 1.6 mA D to B; 13 Ω → 0 ($V_B = V_D = 4.00$ V); 14 Ω → 1.5 mA B to D; 20 Ω → 9.0 mA B to D ($V_B = 3.94$ V, $V_D = 3.49$ V); 25 Ω → 13.6 mA B to D. $X = 13 \times 20 \div 10 = 26$ Ω. Step 5: four 120 Ω arms, then $X = 120.12$ Ω (+0.1%): without the galvanometer $V_D - V_B = 6 \times 120.12 \div 240.12 - 3 = 1.4993 \times 10^{-3}$ V ≈ 1.5 mV. Potentiometer: 100 cm wire with 2.00 V across it: 0.02 V/cm; 25 cm → 0.5 V, 50 → 1.0 V, 75 → 1.5 V, 100 → 2.0 V. Test cell $\varepsilon = 1.50$ V balances at $1.50 \div 0.02 = 75$ cm. Voltmeter comparison: old cell, $\varepsilon = 1.50$ V, $r = 10$ Ω, voltmeter 140 Ω: $I = 1.5 \div 150 = 0.01$ A, reading $1.50 - 0.01 \times 10 = 1.40$ V. Drawing: potentiometer wire 4 units per cm (x 60–460).

## Storyboard

### Step 1 · A sensitive scale · problem

**Title:** How does a scale notice 0.1%?

**Scene:** Left: a kitchen scale (`rect` body x 60–360, y 260–330, tone muted; `rect` platform x 90–330, y 232–250) with a display (`rect`, "500 g") on its front, and seven laddoos (`counter`, r 16, tone accent) piled on the platform; caption "kitchen scale" below. Right: a strain gauge drawn as a zigzag of thin foil (`polygon`, open, x 480–720, y 120–200) titled "strain gauge inside"; under it `text` "empty: 120.00 Ω", "500 g on: 120.12 Ω" (tone accent) and "change: 0.1%". Bottom: `text` "How can a circuit notice a change this small?" (tone `unknown`).

**Body:**

Inside a digital kitchen scale is a metal bar with a <b>strain gauge</b> glued to it: a zigzag of thin foil. Put 500 g of laddoos on the scale, the bar bends a tiny bit, and the foil stretches. Its resistance rises from 120.00 Ω to 120.12 Ω.

That is a change of 0.1%. An ordinary meter is only accurate to about 1%, so its error is ten times bigger than the change. How can the scale notice it?

**Callout (concept):** Stretching a wire makes it longer and thinner, and both raise its resistance.

**Changes:** `+ kitchen scale with 500 g of laddoos` · `+ strain gauge: 120.00 Ω → 120.12 Ω` · `+ the question`

**Metrics:** R = ? · X = ? · L = ? · E = ?

### Step 2 · The bridge · predict

**Title:** Does current flow across the bridge?

**Scene:** The scale and gauge go. A bridge circuit fills the left. Top branch (y 120) from A (x 90) to C (x 450): resistor P at x 175 labelled "P = 10 Ω" above, node B at x 270, resistor Q at x 365 labelled "Q = 20 Ω". Bottom branch (y 260): R at x 175 ("R = 20 Ω" below), node D at x 270, X at x 365 ("X = 40 Ω" below). Node dots and letters A (left), B (top), C (right), D (bottom). A galvanometer joins B to D: a vertical wire at x 270 with a dial (`circle` r 26 at (270, 190)) and a "G" beside it; before the answer its needle is hidden and a "?" (tone `unknown`) sits beside it. The left and right wires carry on down to y 360, where a 6 V cell sits on the bottom wire (x 270, long + plate on the A side), labelled "6 V". Right: `text` "Which way does current flow from B to D?". After the reveal the needle points straight up (zero) and the label beside the dial reads "0 mA" (tone `result`).

**Body:**

Four resistors are joined in a square called a <b>bridge</b>: P and Q along the top, R and X along the bottom. A 6 V cell drives current from A to C through both branches.

A <b>galvanometer</b> G joins the middle points B and D. It is a very sensitive meter whose needle sits in the middle at zero and swings left or right with the direction of a tiny current. What does it show here?

After the reveal:

<b>No current flows through G.</b> The needle stays at zero, even though the galvanometer is joined to the cell through the resistors.

**Changes:** `− scale and strain gauge` · `+ bridge: P, Q, R, X, a galvanometer and a 6 V cell` · `~ (after you answer) the needle shows zero`

**Metrics:** R = 20 Ω · X = 40 Ω · L = ? · E = ?

**Interaction:** `predict`: "Through the galvanometer from B to D…" Choices: (a) "current flows: every wire joined to a cell carries current" (b) "current flows: the bottom branch has bigger resistors, so it pushes harder" (c) "no current flows" ✔. Hint for (a): "Current only flows between two points at different potentials. Work out the potential at B and at D." Hint for (b): "The bottom resistors are bigger, but in the same ratio, 1 to 2, as the top ones. Compare how each branch shares the 6 V."

### Step 3 · Why it balances · derive

**Title:** Two potential dividers at the same level

**Scene:** The bridge stays, needle at zero, "0 mA". New: the potential at B and D (tone accent) next to their letters: "4 V" each; blue current labels "0.2 A" under the top wire near A and "0.1 A" over the bottom wire near A. Right: a `panel` (x 490, w 285) titled "Balanced bridge": "No current in G: $V_B = V_D$", "P, Q: $I_1$; R, X: $I_2$", "A to B = A to D: $I_1 P = I_2 R$", "B to C = D to C: $I_1 Q = I_2 X$", "Divide: $\dfrac{P}{Q} = \dfrac{R}{X}$" (highlighted).

**Body:**

Take C as 0 V, so A is at 6 V. The top branch is a potential divider (a chain of resistors that shares out a voltage): 0.2 A flows through 30 Ω, so P takes 2 V and B sits at <b>4 V</b>. Along the bottom, 0.1 A flows through 60 Ω, R takes 2 V, and D sits at <b>4 V</b> too. With no potential difference between B and D, nothing pushes charge through G.

Kirchhoff's laws give the rule. With no current in G, the junction rule says P and Q carry the same current $I_1$, and R and X carry $I_2$. The loop rule round A, B, D says the drops from A to B and from A to D are equal; round B, C, D, so are B to C and D to C. Divide one equation by the other: the bridge balances when $\dfrac{P}{Q} = \dfrac{R}{X}$.

**Callout (warn):** Balanced does not mean no current anywhere. 0.2 A still flows through P and Q, and 0.1 A through R and X. Only the bridge wire between B and D carries none.

**Changes:** `+ potentials at B and D: 4 V each` · `+ branch currents 0.2 A and 0.1 A` · `+ panel: the balance condition`

**Metrics:** R = 20 Ω · X = 40 Ω · L = ? · E = ?

### Step 4 · Find the unknown · explore

**Title:** Balance the bridge to measure X

**Scene:** X is swapped for an unknown resistor labelled "X = ?"; P = 10 Ω and Q = 20 Ω stay. The current labels go. A slider sets R (its label follows: "R = 20 Ω"). The potentials at B and D, the needle and the current label beside the dial (for example "9.0 mA, B → D") follow the slider: the needle swings right for current from B to D, left for D to B, and points straight up only at R = 13 Ω. The panel shows "$V_B$ = 3.94 V", "$V_D$ = 3.49 V", "Not balanced: change R". At R = 13 Ω the panel becomes "Balanced at $R = 13\ \Omega$", "$X = R \times \dfrac{Q}{P}$", "$X = 13 \times \dfrac{20}{10} = 26\ \Omega$" (highlighted), and the label on X becomes "X = 26 Ω".

**Body:**

Now X is a resistor you don't know. Drag the slider to change R, and watch the galvanometer. When R is too small, D sits higher than B and the needle swings one way. When R is too big, it swings the other way.

Find the one value where the needle reads <b>exactly zero</b>. Then the balance rule gives X: $X = R \times \dfrac{Q}{P}$.

**Callout (tip):** The needle tells you which way to go: its side shows whether R is too big or too small.

**Changes:** `− branch currents` · `~ X is now unknown` · `+ slider for R`

**Metrics:** R = 20 Ω · X = ? · L = ? · E = ? (live: R follows the slider; at R = 13 Ω, X = 26 Ω)

**Interaction:** `slider`: known resistor R, 5–25 Ω in steps of 1 Ω (starts at 20). The R label, the potentials at B and D, the needle, the current label, the panel and the metrics update live.

### Step 5 · Why zero is exact · insight

**Title:** A zero is easier to trust than a reading

**Scene:** The bridge stays, now with all four arms labelled "120 Ω" except X, the strain gauge, labelled "X = 120.12 Ω". The needle leans a little to the left; the label beside the dial reads "1.5 mV" (tone accent), and B and D show "3.0000 V" and "3.0015 V". The slider goes. Right: a `panel` (x 490, w 285) titled "Kitchen scale": "Empty: all four 120 Ω", "Balanced: the meter reads 0", "500 g: $X = 120.12\ \Omega$", "$V_D - V_B = 1.5$ mV" (highlighted), "More weight, more millivolts".

**Body:**

At balance the galvanometer carries no current, so its own resistance doesn't matter, and nobody has to read its scale. It only has to show <b>zero</b>, and a zero is the same on any meter. The rule $\dfrac{P}{Q} = \dfrac{R}{X}$ doesn't even contain the cell's voltage.

The kitchen scale uses a bridge of four 120 Ω arms, one of them the strain gauge. Empty, it is balanced. With 500 g on, the gauge becomes 120.12 Ω and D rises 1.5 mV above B. An amplifier measures that small voltage, which starts from an exact zero, and turns it into grams.

**Callout (insight):** The balance point doesn't depend on the cell. A weak cell only makes the needle less lively near balance; the balance itself stays at the same R.

**Changes:** `~ arms are now 120 Ω; X is the strain gauge, 120.12 Ω` · `~ the meter shows 1.5 mV` · `+ panel: the kitchen scale`

**Metrics:** R = 120 Ω · X = 120.12 Ω · L = ? · E = ?

### Step 6 · Volts along a wire · derive

**Title:** The potentiometer: volts by the centimetre

**Scene:** The bridge and panel go. A long resistance wire (`segment`, width 5, tone accent) runs from A (x 60) to B (x 460) at y 150, 4 units per cm, with ticks and labels above it "0", "25", "50", "75", "100 cm". A driver loop rises from both ends to y 60, with a cell on top (x 260, long + plate on the A side), labelled "2.00 V across the wire" under it. Under the wire, the potential difference from A at each tick (tone accent): "0 V", "0.5 V", "1.0 V", "1.5 V", "2.0 V". Right: a `panel` (x 500, w 275) titled "Uniform wire": "100 cm: 2.00 V", "1 cm: $2.00 \div 100 = 0.02$ V", "$V = 0.02 \times L$" (highlighted).

**Body:**

A <b>potentiometer</b> is a long, even wire with a steady current through it, here driven by a cell that keeps 2.00 V across 100 cm. Every centimetre has the same resistance and carries the same current, so every centimetre has the same voltage across it: <b>0.02 V per cm</b>.

So the voltage between A and any point is proportional to the length: $V = 0.02 \times L$. At 75 cm it is 1.5 V. The wire is a ruler for volts.

**Changes:** `− bridge and panel` · `+ potentiometer wire, 100 cm, with its driver cell` · `+ voltage at each 25 cm`

**Metrics:** R = ? · X = ? · L = ? · E = ?

### Step 7 · Balance a cell · explore

**Title:** Slide the jockey to find the emf

**Scene:** The voltage labels under the wire go. From A a wire runs down to y 330 and along to the right, through a test cell (x 140, long + plate on the A side) labelled "test cell, ε = ?" and a galvanometer (dial r 26 at (240, 330), "G" under it), to a dot at x 330. From that dot a flexible lead runs up to a jockey (`polygon`, a small triangle under the wire) at the slider's distance, labelled "J". The needle follows: left when $V_{AJ}$ is less than 1.5 V, right when it is more, straight up at 75 cm. The panel shows "Wire: 0.02 V per cm", "$V_{AJ} = 0.02 \times 40 = 0.80$ V", "G swings: not balanced". At 75 cm: "$V_{AJ} = 0.02 \times 75 = 1.50$ V", "G reads zero", "$\varepsilon = 1.50$ V" (highlighted).

**Body:**

The test cell pushes one way through the galvanometer, and the wire from A to J pushes the other way. Drag the slider to move the <b>jockey</b> J, a sliding contact, along the wire.

When the voltage from A to J equals the cell's emf, the two pushes cancel and the needle reads zero. That happens at 75 cm, so $\varepsilon = 0.02 \times 75 = 1.50$ V.

**Callout (tip):** The + end of the test cell must face the + end of the wire, at A. Joined the other way round, the two pushes add and there is no balance point.

**Changes:** `− voltage labels` · `+ test cell, galvanometer and jockey` · `+ slider for the jockey`

**Metrics:** R = ? · X = ? · L = 40 cm · E = ? (live: L follows the slider; at 75 cm, E = 1.50 V)

**Interaction:** `slider`: jockey position, 0–100 cm in steps of 1 cm (starts at 40). The jockey, the lead, the needle, the panel and the metrics update live.

### Step 8 · Better than a voltmeter · insight

**Title:** Measuring emf without taking current

**Scene:** The potentiometer stays balanced at 75 cm, needle at zero; the test cell's label becomes "old cell, ε = 1.50 V, r = 10 Ω". The slider goes. The panel is retitled "Same old cell": "Voltmeter (140 Ω):", "$I = 1.50 \div (10 + 140) = 0.01$ A", "reads $1.50 - 0.01 \times 10 = 1.40$ V", "Potentiometer: $I = 0$", "reads $\varepsilon = 1.50$ V" (highlighted).

**Body:**

At balance no current flows through the test cell, so <b>no volts are lost inside it</b>. The potentiometer reads its true emf, 1.50 V.

A voltmeter can't do that. Joined across this old cell, which has an internal resistance of 10 Ω, a 140 Ω voltmeter draws 0.01 A. That loses $0.01 \times 10 = 0.10$ V inside the cell, so the voltmeter reads only 1.40 V.

**Callout (warn):** A voltmeter across a cell reads its terminal voltage, not its emf, because it draws a little current. The two are equal only when the current is zero, which is exactly what a balanced potentiometer gives.

**Changes:** `− slider` · `~ jockey stays at 75 cm` · `~ panel: voltmeter against potentiometer`

**Metrics:** R = ? · X = ? · L = 75 cm · E = 1.50 V

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The potentiometer goes. The balanced bridge from step 4 (P = 10 Ω, Q = 20 Ω, R = 13 Ω, X = 26 Ω, G reading "0 mA") on the left, beside a `panel` (x 490, w 285) titled "Rules": "Bridge balances: $\dfrac{P}{Q} = \dfrac{R}{X}$", "Null method: only a zero", "Potentiometer: $V \propto L$", "$\varepsilon = 0.02 \times 75 = 1.50$ V", "Balance: no current drawn".

**Body:**

- A <b>Wheatstone bridge</b> balances, with no current through the galvanometer, when $\dfrac{P}{Q} = \dfrac{R}{X}$. Then $X = R \times \dfrac{Q}{P}$.
- At balance B and D are at the same potential. Current still flows through all four arms.
- A <b>null method</b> only needs a zero, so the meter's scale, its resistance and the cell's voltage don't matter.
- A <b>potentiometer</b> wire has the same voltage per centimetre all along it, so $V \propto L$.
- At balance a potentiometer draws no current from the test cell, so it measures the true emf.

**Callout (next):** Next: put a capacitor in a circuit with a resistor. It fills fast at first, then slower and slower. How long does it take?

**Changes:** `− potentiometer` · `+ the balanced bridge beside the rules`

**Metrics:** R = 13 Ω · X = 26 Ω · L = 75 cm · E = 1.50 V

## Recap

- Wheatstone bridge balance: $P/Q = R/X$, from Kirchhoff's laws with zero galvanometer current.
- A null method is exact because only a zero has to be seen; it is independent of the meter and the supply voltage.
- Strain-gauge sensors (scales, load cells) use bridges to turn tiny resistance changes into millivolts.
- Potentiometer: uniform wire, potential gradient $k = V/L$; at balance $\varepsilon = kL$ and no current flows from the test cell.
- A voltmeter reads terminal voltage $\varepsilon - Ir$, less than the emf.

## Practice

1. A bridge has $P = 5$ Ω, $Q = 10$ Ω and balances when $R = 8$ Ω. Find X. — **Answer:** 16 Ω — _Why:_ $X = R \times Q/P = 8 \times 10 \div 5 = 16$ Ω.
2. In a bridge with $P = Q = 100$ Ω, the galvanometer reads zero when $R = 47$ Ω. What is X? — **Answer:** 47 Ω — _Why:_ $P/Q = 1$, so $X = R = 47$ Ω.
3. A potentiometer wire is 100 cm long with 2.00 V across it. A cell balances at 60 cm. What is its emf? — **Answer:** 1.20 V — _Why:_ $0.02\ \text{V/cm} \times 60\ \text{cm} = 1.20$ V.
4. On the same wire, a 1.50 V cell balances at 75 cm and a second cell at 55 cm. Find the second emf. — **Answer:** 1.10 V — _Why:_ $\varepsilon \propto L$: $1.50 \times 55 \div 75 = 1.10$ V.
5. A cell balances at 75 cm on its own (0.02 V/cm). With a 2 Ω resistor joined across it, it balances at 60 cm. Find its internal resistance. — **Answer:** 0.5 Ω — _Why:_ emf $= 1.50$ V; terminal voltage $= 0.02 \times 60 = 1.20$ V; $I = 1.20 \div 2 = 0.6$ A; lost volts $0.30$ V; $r = 0.30 \div 0.6 = 0.5$ Ω.

## Visuals needed

- `circuit` (bridge): `segment` wires broken at each symbol, `rect` resistors, node `counter` dots with letters, a 6 V cell (long thin + plate, short thick − plate), as in `series-and-parallel`.
- Galvanometer: a `circle` dial (r 26) on the bridge wire with a needle (`segment`) pivoting near the bottom, up for zero, swinging up to 50° left or right with the current, and a "G" label.
- Kitchen scale: `rect` body, platform and display, `counter` laddoos; strain gauge as an open zigzag `polygon`.
- Potentiometer: a thick `segment` wire with tick `segment`s and labels, a driver loop and cell, a test loop with cell and galvanometer, a triangular `polygon` jockey and a `segment` lead that follows it.
- `panel`: balance condition; balancing working; kitchen scale; uniform wire; balance working; voltmeter comparison; recap rules.

## Next up

`rc-circuits`: a resistor and a capacitor together make the current fade away over time, and the product $RC$ tells you how fast.
