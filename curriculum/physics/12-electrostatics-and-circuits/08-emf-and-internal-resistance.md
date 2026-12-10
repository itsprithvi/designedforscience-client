---
id: emf-and-internal-resistance
module: 12-electrostatics-and-circuits
title: EMF and internal resistance
summary: A 9 V battery reads 9 V on its own, but only 8 V once it lights something. Find where the missing volt goes, and why car headlights dim when the engine starts.
level: intermediate
minutes: 9
requires: [series-and-parallel, voltage]
curricula: [CBSE 12, ISC 12, TN 12, A Level]
---

# EMF and internal resistance

## Why this matters

Put a voltmeter across a fresh 9 V battery and it reads 9.0 V. Connect a small resistor as well and the reading drops to 8.0 V. The battery hasn't changed, so where did a volt go? The answer explains why car headlights dim when the engine starts, why a shorted battery gets hot, and why an old torch cell can read 1.5 V and still give a dim beam.

## Goals

1. Say what the emf of a battery is, and that a real battery has an internal resistance (ticks at step 2)
2. Use $\varepsilon = V + Ir$ and $I = \dfrac{\varepsilon}{R + r}$ to find the current and the terminal voltage (ticks at step 3)
3. Explain why the terminal voltage falls as the current rises, and find the short-circuit current (ticks at step 5)
4. Read $\varepsilon$ and $r$ from a graph of terminal voltage against current (ticks at step 6)

## Misconceptions this lesson fixes

- **A battery always gives the voltage printed on it** → the 9 V battery gives only 8 V across a 4 Ω resistor (steps 1 and 3).
- **EMF is a force** → it is energy for each coulomb, measured in volts (step 2).
- **A smaller outside resistance gets a bigger share of the voltage** → less outside resistance means more current, more volts lost inside and a smaller terminal voltage (step 4).
- **With no resistance outside, the current is infinite** → the battery's own 0.5 Ω limits it to 18 A (step 5).

## Metrics (HUD)

| key  | label            | meaning                                                 |
| ---- | ---------------- | ------------------------------------------------------- |
| R    | Outside resistor | the resistance connected to the battery, R, in Ω        |
| I    | Current I        | the current through the battery and the resistor, in A  |
| V    | Terminal voltage | the voltage across the battery's terminals, V, in volts |
| lost | Lost volts Ir    | the voltage used up inside the battery, in volts        |

Checked values (python3). Battery $\varepsilon = 9$ V, $r = 0.5$ Ω. With $R = 4$ Ω: $I = 9 \div 4.5 = 2$ A, $V = 2 \times 4 = 8$ V, $Ir = 2 \times 0.5 = 1$ V, $8 + 1 = 9$ V. Slider snaps (R → I, V, Ir): 0.5 Ω → 9 A, 4.5 V, 4.5 V; 1 Ω → 6 A, 6 V, 3 V; 2.5 Ω → 3 A, 7.5 V, 1.5 V; 4 Ω → 2 A, 8 V, 1 V; 8.5 Ω → 1 A, 8.5 V, 0.5 V; 17.5 Ω → 0.5 A, 8.75 V, 0.25 V. Short circuit: $9 \div 0.5 = 18$ A, $V = 0$, heat inside $9 \times 18 = 162$ W. Graph $V = 9 - 0.5I$: points (0, 9), (2, 8), (6, 6), (10, 4), (18, 0); slope $-2 \div 4 = -0.5$ Ω. Car battery $\varepsilon = 12$ V, $r = 0.02$ Ω: 10 A → $Ir = 0.2$ V, $V = 11.8$ V; 150 A → $Ir = 3$ V, $V = 9$ V; headlight power falls to $(9 \div 11.8)^2 = 0.58$ of normal. Practice: $1.5 \div 3 = 0.5$ A, $0.5 \times 2.5 = 1.25$ V; $0.6 \div 1.2 = 0.5$ Ω; $12 \div 0.04 = 300$ A; $3 \div (1 + 2) = 1$ A, $1 \times 2 = 2$ V; $r = 0.3 \div 0.6 = 0.5$ Ω, $\varepsilon = 1.4 + 0.2 \times 0.5 = 1.5$ V.

## Storyboard

### Step 1 · The missing volt · problem

**Title:** Where did the missing volt go?

**Scene:** Two small circuits side by side, each with a 9 V battery (cell symbol: long thin + plate, short thick − plate) on its bottom wire and a voltmeter (`circle` r 15 with "V") joined across the battery. Left (loop x 60–330, y 130–330): only the voltmeter, reading "9.0 V" (tone `accent`); caption "battery alone". Right (loop x 450–740): the same, plus a resistor box "4 Ω" on the top wire; the voltmeter reads "8.0 V" (tone `accent`) with a "?" (tone `unknown`) beside it; caption "with a 4 Ω resistor". At the top: "Where did 1 V go?" (tone `unknown`).

**Body:**

A voltmeter across a new 9 V battery reads <b>9.0 V</b>. Now join a 4 Ω resistor across the battery as well. The voltmeter reading drops to <b>8.0 V</b>.

The battery is the same battery. Nothing else is in the circuit except wires. Where did the missing volt go?

**Changes:** `+ a battery with a voltmeter: 9.0 V` · `+ the same battery with a 4 Ω resistor: 8.0 V` · `+ the question`

**Metrics:** R = 4 Ω · I = ? · V = 8 V · lost = ?

### Step 2 · Inside the battery · explore

**Title:** A battery is a perfect cell plus a small resistance

**Scene:** The two small circuits go. One circuit fills the left (loop x 80–440, y 100–330). On the bottom wire the battery is drawn opened up: a dashed box (x 180–340, y 295–365) holding a cell at x 205 labelled "ε = 9 V" below the box, and a small resistor box at x 310 labelled "r = 0.5 Ω" below the box. Terminal dots on the wire at x 160 and x 360, just outside the box; caption "the battery" under the labels. A voltmeter is joined between the terminals by leads that rise to y 220 (voltmeter at (260, 220)), reading "9 V" (tone `accent`) above it. On the top wire: a switch (two contact dots at x 140 and x 180, lever open) and the 4 Ω resistor at x 300. Right: a `panel` (x 495, w 280) titled "No current": "$\varepsilon$ = energy per coulomb", "$\varepsilon = 9$ V", "Switch open: $I = 0$", "No volts lost in $r$", "$V = \varepsilon = 9$ V".

**Body:**

Inside a battery, chemical reactions give every coulomb of charge the same energy. That energy per coulomb is called the <b>emf</b>, written $\varepsilon$ (some books write $E$). This battery's emf is 9 V: 9 J for each coulomb.

But the charge also has to push through the battery's own chemicals and plates, which resist it a little. This is the <b>internal resistance</b> $r$, here 0.5 Ω. With the switch open no current flows, so nothing is lost in $r$, and the voltmeter reads the full 9 V.

**Callout (warn):** EMF stands for "electromotive force", an old name. It is not a force at all: it is energy per coulomb, measured in volts, like any voltage.

**Changes:** `− the two small circuits` · `+ the battery opened up: a perfect 9 V cell and r = 0.5 Ω` · `+ an open switch and the 4 Ω resistor` · `+ panel: no current`

**Metrics:** R = 4 Ω · I = 0 A · V = 9 V · lost = 0 V

### Step 3 · Volts lost inside · derive

**Title:** Some of the emf is used up inside the battery

**Scene:** The switch closes (the lever swings down onto the second contact). Current arrows (tone `blue`) on the wires, and "I = 2 A" (tone `blue`) beside the right wire. Under the resistor box inside the loop: "8 V" (tone `accent`); under the r box, "1 V" (tone `error`). The voltmeter reading changes to "8 V". The panel is retitled "Switch closed" and shows: "$I = \dfrac{\varepsilon}{R + r} = \dfrac{9}{4 + 0.5} = 2$ A", "Inside: $Ir = 2 \times 0.5 = 1$ V", "Outside: $V = 2 \times 4 = 8$ V", "$\varepsilon = V + Ir$", "$9 = 8 + 1$" (last line highlighted).

**Body:**

Close the switch. Now the current goes through two resistances in series: the 4 Ω outside and the 0.5 Ω inside the battery. So $I = \dfrac{\varepsilon}{R + r} = \dfrac{9\ \text{V}}{4.5\ \Omega} = 2$ A.

Each coulomb gets 9 J from the chemicals. It spends 1 J pushing through $r$ before it even leaves the battery, so only 8 J reaches the outside. The voltage across the terminals, the <b>terminal voltage</b> $V$, is 8 V. That 1 V is often called the <b>lost volts</b>: $\varepsilon = V + Ir$.

**Callout (concept):** A voltmeter across the terminals always reads $V$, not $\varepsilon$. It reads the emf only when no current flows through the battery.

**Changes:** `~ switch closed` · `+ current 2 A` · `+ 8 V across R and 1 V lost inside` · `~ voltmeter: 8 V` · `~ panel: ε = V + Ir`

**Metrics:** R = 4 Ω · I = 2 A · V = 8 V · lost = 1 V

### Step 4 · Change the load · explore

**Title:** More current, more volts lost

**Scene:** The panel goes. The circuit stays, with the resistor's label, the current, the two voltages and the voltmeter reading following the slider. Right: an energy bar for each coulomb (x 505–765, y 150–190, 9 J in all, 260 units long) split in two: the part delivered outside, $V$ (tone `teal`), and the part lost inside, $Ir$ (tone `error`), with labels under each piece ("8 J outside", "1 J inside") and a title above: "9 J for each coulomb". Under the bar: a small `panel` (x 495, y 250, w 280) with "$I = 9 \div (R + 0.5)$" and the current, "$V = IR$" and "$Ir$" lines with the live numbers.

**Body:**

Drag the slider to change the outside resistor. A smaller resistor lets more current flow. Every amp of current loses 0.5 V inside the battery, so <b>more current means more volts lost</b> and less left for the outside.

With a big resistor, the current is small and the terminal voltage is close to 9 V. With a small one, the battery can only manage a few volts across its terminals.

**Callout (tip):** This is why a phone or torch battery that is fine on its own may sag when a heavy load is switched on.

**Changes:** `− panel` · `+ slider for the outside resistor` · `+ bar: energy outside and inside for each coulomb` · `+ live numbers`

**Metrics:** R = 4 Ω · I = 2 A · V = 8 V · lost = 1 V (live: 0.5 Ω → 9 A, 4.5 V, 4.5 V; 1 Ω → 6 A, 6 V, 3 V; 2.5 Ω → 3 A, 7.5 V, 1.5 V; 8.5 Ω → 1 A, 8.5 V, 0.5 V; 17.5 Ω → 0.5 A, 8.75 V, 0.25 V)

**Interaction:** `slider`: outside resistor R, snapping to 0.5, 1, 2.5, 4, 8.5 and 17.5 Ω (starts at 4 Ω). The resistor label, current, voltages, voltmeter, bar and metrics update live.

### Step 5 · Short circuit · predict

**Title:** What if the outside resistance is zero?

**Scene:** The slider, bar and small panel go. The resistor on the top wire is replaced by a thick plain wire (width 6) labelled "thick wire: R ≈ 0" just under it. "I = ?" and the voltmeter reading "?" (tone `unknown`). After the reveal: "I = 18 A" (tone `blue`), the voltmeter reads "0 V", the r label reads "9 V" (tone `error`), and a red glow (filled `circle`, tone `error`, alpha 0.3) appears behind the battery box with "hot!" beside it. Right: a `panel` (x 495, w 280) titled "Short circuit": "$I = \dfrac{9}{0 + 0.5} = 18$ A", "Inside: $Ir = 18 \times 0.5 = 9$ V", "$V = 9 - 9 = 0$ V", "Heat in battery: $9 \times 18 = 162$ W" (revealed with the answer).

**Body:**

Someone joins the two terminals with a thick copper wire, which has almost no resistance. This is a <b>short circuit</b>. What happens?

After the reveal:

The only resistance left is the battery's own 0.5 Ω, so $I = 9 \div 0.5 = 18$ A. That is the <b>biggest current this battery can give</b>. All 9 V are lost inside; the terminal voltage is 0 V.

All the energy, 162 J every second, is turned to heat inside the battery itself. The battery gets hot fast.

**Callout (warn):** Never join the terminals of a battery with a wire or a coin in your pocket. A shorted phone or car battery can get hot enough to burn, melt its case or catch fire.

**Changes:** `− slider and bar` · `~ resistor replaced by a thick wire` · `~ (after you answer) 18 A, 0 V, the battery gets hot`

**Metrics:** R = 0 Ω · I = ? · V = ? · lost = ? (after the reveal: I = 18 A · V = 0 V · lost = 9 V)

**Interaction:** `predict`: "With a thick wire straight across the battery, the current is…" Choices: (a) "infinite, because there is no resistance to stop it" (b) "18 A, and the terminal voltage falls to 0 V" ✔ (c) "zero: with nothing to push through, no current flows" (d) "18 A, and the terminal voltage stays at 9 V". Hint for (a): "There is still one resistance in the loop: the battery's own 0.5 Ω." Hint for (c): "A wire with no resistance lets current through more easily, not less." Hint for (d): "The current flows through r too. How many volts does 18 A lose in 0.5 Ω?"

### Step 6 · The V–I graph · technique

**Title:** Read the emf and internal resistance from a graph

**Scene:** The circuit and panel go. Axes on the left (frame x 80–440, y 70–370; current I from 0 to 20 A, step 2; terminal voltage V from 0 to 10 V, step 1), labelled "I (A)" and "V (V)". The straight line $V = 9 - 0.5I$ from (0, 9) to (18, 0) (tone `teal`). Dots at the slider's points (0.5, 8.75), (1, 8.5), (2, 8), (3, 7.5), (6, 6), (9, 4.5) (tone `blue`). The intercepts are marked: "ε = 9 V" at (0, 9) and "18 A" at (18, 0) (tone `accent`). A slope triangle from (6, 6) across to (10, 6) and down to (10, 4), labelled "4 A" and "−2 V" (tone `muted`). Right: a `panel` (x 480, w 295) titled "Reading the line": "$V = \varepsilon - rI$", "Where $I = 0$: $V = \varepsilon = 9$ V", "Slope $= \dfrac{-2}{4} = -0.5$ Ω", "So $r = 0.5$ Ω", "Where $V = 0$: $I = \dfrac{\varepsilon}{r} = 18$ A".

**Body:**

Rearrange $\varepsilon = V + Ir$ to get $V = \varepsilon - rI$. Plot the terminal voltage against the current for different resistors and you get a <b>straight line sloping down</b>.

Where the line meets the V-axis, no current flows, so $V$ is the emf: 9 V. The slope is $-r$: every 4 A loses 2 V, so $r = 0.5$ Ω. Where the line meets the I-axis is the short-circuit current, 18 A. This is how you measure a cell's emf and internal resistance in the lab.

**Changes:** `− circuit and panel` · `+ graph of V against I with the measured points` · `+ panel: intercept and slope`

**Metrics:** R = changes along the line · I = 0 to 18 A · V = 9 V down to 0 V · lost = rI

### Step 7 · Starting the car · insight

**Title:** Why headlights dim when the engine starts

**Scene:** The graph goes. The car battery, opened up as before (dashed box, "ε = 12 V", "r = 0.02 Ω", caption "car battery"), sits on the bottom wire with the voltmeter across its terminals. Two branches run between the top wire (y 100) and the bottom wire (y 330): the headlights (one bulb symbol at (470, 215) with its glow, labelled "headlights") and, on the right at x 640, the starter motor (`circle` r 22 with "M", labelled "starter") with its own switch above it. The lost volts show above the r box. A caption at the top gives the current. A `toggle` picks "Headlights only" or "Starting the engine".

- **Headlights only:** starter switch open, motor branch grey (`muted`); current 10 A; lost $10 \times 0.02 = 0.2$ V; reading "11.8 V"; bulb glow full. Caption: "10 A: 0.2 V lost inside, 11.8 V at the terminals".
- **Starting the engine:** starter switch closed, motor branch dark; current 150 A; lost $150 \times 0.02 = 3$ V; reading "9.0 V"; bulb glow at 0.58. Caption: "150 A: 3 V lost inside, only 9 V at the terminals".

**Body:**

A car battery has a tiny internal resistance, about 0.02 Ω. With only the headlights on it gives 10 A and loses only 0.2 V inside. Turn the key and the starter motor pulls about <b>150 A</b>. Now $150 \times 0.02 = 3$ V is lost inside, and the headlights get only 9 V.

A bulb's power goes with the voltage squared, so at 9 V instead of 11.8 V the headlights give only about 58% of their power, and they visibly dim until the engine starts.

**Callout (tip):** As a cell ages, its internal resistance grows. An old torch cell can still read 1.5 V on a voltmeter (which takes almost no current) but give a dim beam, because most of its emf is lost inside once the bulb draws current.

**Changes:** `− graph` · `+ car battery with headlights and starter motor` · `+ switch: headlights only or starting the engine`

**Metrics:** R = headlights · I = 10 A · V = 11.8 V · lost = 0.2 V (starting the engine: R = headlights and starter · I = 150 A · V = 9 V · lost = 3 V)

**Interaction:** `toggle`: "Headlights only", "Starting the engine". The starter switch and branch, the bulb's glow, the voltmeter, the caption and the metrics update.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The car circuit goes. Left: the opened-up battery (dashed box with the cell "ε" and the small resistor "r") joined to an outside resistor "R", with "V" across the terminals. Right: a `panel` (x 480, w 295) titled "The battery model" with the rules: "$\varepsilon$ = energy per coulomb", "$I = \dfrac{\varepsilon}{R + r}$", "$\varepsilon = V + Ir$", "$V = \varepsilon - rI$", "Short circuit: $I = \dfrac{\varepsilon}{r}$".

**Body:**

- The <b>emf</b> $\varepsilon$ is the energy a battery gives each coulomb, in volts. It is not a force.
- A real battery has an <b>internal resistance</b> $r$, in series with the outside resistance: $I = \dfrac{\varepsilon}{R + r}$.
- The terminal voltage is the emf minus the lost volts: $V = \varepsilon - Ir$. It equals $\varepsilon$ only when no current flows.
- More current means more volts lost. A short circuit gives the biggest current, $\varepsilon \div r$, and heats the battery.
- On a graph of $V$ against $I$, the V-intercept is $\varepsilon$ and the slope is $-r$.

**Callout (next):** Next: circuits with more than one battery and branches that series and parallel rules can't untangle. Two laws, one for charge and one for energy, solve them all.

**Changes:** `− car circuit` · `+ the battery model and its rules`

**Metrics:** R = any · I = ε ÷ (R + r) · V = ε − Ir · lost = Ir

## Recap

- EMF $\varepsilon$: the energy given to each coulomb by the battery, in volts.
- Internal resistance $r$ sits in series inside the battery: $I = \dfrac{\varepsilon}{R + r}$.
- Terminal voltage $V = \varepsilon - Ir$; it is $\varepsilon$ only when $I = 0$.
- Short-circuit current $\varepsilon \div r$; the battery heats up.
- $V$ against $I$ is a straight line: intercept $\varepsilon$, slope $-r$.

## Practice

1. A cell of emf 1.5 V and internal resistance 0.5 Ω is joined to a 2.5 Ω resistor. Find the current and the terminal voltage. — **Answer:** 0.5 A; 1.25 V — _Why:_ $I = 1.5 \div (2.5 + 0.5) = 0.5$ A; $V = 0.5 \times 2.5 = 1.25$ V (and $Ir = 0.25$ V, which adds up to 1.5 V).
2. A battery reads 6.0 V with nothing connected. When it gives a current of 1.2 A, its terminal voltage is 5.4 V. What is its internal resistance? — **Answer:** 0.5 Ω — _Why:_ the emf is 6.0 V, so the lost volts are $6.0 - 5.4 = 0.6$ V; $r = 0.6 \div 1.2 = 0.5$ Ω.
3. A 12 V car battery has an internal resistance of 0.04 Ω. What current flows if a spanner shorts its terminals? — **Answer:** 300 A — _Why:_ only $r$ limits the current: $12 \div 0.04 = 300$ A, enough to make the spanner and battery very hot.
4. Two cells, each of emf 1.5 V and internal resistance 0.5 Ω, are joined + to − in a torch with a 2 Ω bulb. Find the current and the voltage across the bulb. — **Answer:** 1 A; 2 V — _Why:_ in series the emfs add to 3 V and the internal resistances add to 1 Ω; $I = 3 \div (2 + 1) = 1$ A; $V = 1 \times 2 = 2$ V.
5. In a lab, a cell's terminal voltage is 1.4 V when the current is 0.2 A, and 1.1 V when the current is 0.8 A. Find its internal resistance and its emf. — **Answer:** $r = 0.5$ Ω; $\varepsilon = 1.5$ V — _Why:_ the slope of $V$ against $I$ is $(1.1 - 1.4) \div (0.8 - 0.2) = -0.5$ Ω, so $r = 0.5$ Ω; $\varepsilon = V + Ir = 1.4 + 0.2 \times 0.5 = 1.5$ V.

## Visuals needed

- `circuit` (planned for `physics-2d`), drawn from math-2d pieces as in `series-and-parallel`: wires are `segment`s broken at each symbol; a cell is two plates; a resistor is an outline `rect`; a voltmeter is a `circle` with "V"; a switch is two contact `counter`s and a lever `segment` whose end moves to close it; a bulb is a `circle` with a cross and a `given` glow; a motor is a `circle` with "M".
- Opened-up battery: a dashed `rect` around a cell and a small resistor box "r", with terminal dots on the wire outside the box.
- Energy bar for each coulomb: two `rect`s side by side whose widths follow $V$ and $Ir$.
- `axes` + `plot` + `point` for the V–I line, with a slope triangle from `segment`s.
- `panel`: working, short circuit, graph reading, recap.

## Next up

`kirchhoffs-laws`: with internal resistance and emf in hand, solve circuits with several batteries and branches using two laws: one for charge at a junction and one for energy round a loop.
