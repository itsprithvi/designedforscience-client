---
id: kirchhoffs-laws
module: 12-electrostatics-and-circuits
title: "Kirchhoff's laws"
summary: Two batteries feed one lamp, and the series and parallel rules give up. Two laws, one for charge and one for energy, find every current in any circuit.
level: intermediate
minutes: 10
requires: [emf-and-internal-resistance]
curricula: [CBSE 12, ISC 12, TN 12, A Level]
---

# Kirchhoff's laws

## Why this matters

When someone jump-starts a car, two batteries are joined into one circuit. Inverters, solar chargers and phone circuits also have several sources and many branches. The series and parallel rules can't untangle these. In 1845 Gustav Kirchhoff, a 21-year-old student, wrote down two laws that solve any circuit: one says charge is never lost, the other says energy is never lost.

## Goals

1. Use the junction rule: the current into a junction equals the current out (ticks at step 2)
2. Use the loop rule: round any closed loop, the emfs equal the $IR$ drops (ticks at step 3)
3. Get the signs right when two batteries face each other in a loop (ticks at step 4)
4. Write junction and loop equations and solve them together to find every current (ticks at step 5)
5. Explain a negative current, and check the answer with energy (ticks at step 7)

## Misconceptions this lesson fixes

- **Some current is lost at a junction** → 3 A and 2 A in always means 5 A out (step 2).
- **Batteries in a loop always add** → a 12 V and a 6 V battery facing each other drive only 2 A through 3 Ω, not 6 A (step 4).
- **A battery always pushes current out of its + terminal** → the 6 V battery in step 4, and the right battery in step 6 when its emf is below 4.8 V, have current forced in at + and are being charged.
- **A negative answer means a mistake** → it means the current flows the other way from your guess (steps 5 and 6).

## Metrics (HUD)

| key | label      | meaning                                          |
| --- | ---------- | ------------------------------------------------ |
| I1  | I₁ (left)  | current through the left battery, in A, up is +  |
| I2  | I₂ (right) | current through the right battery, in A, up is + |
| I3  | I₃ (lamp)  | current down through the 2 Ω lamp, in A          |

Model: the batteries' internal resistances are included in the 3 Ω resistor beside each one; connecting wires have no resistance.

Checked values (python3). Circuit: left branch $\varepsilon_1 = 12$ V with 3 Ω, right branch $\varepsilon_2 = 9$ V with 3 Ω, middle branch a 2 Ω lamp. Junction $I_3 = I_1 + I_2$. Loop 1: $12 - 3I_1 - 2I_3 = 0$ → $5I_1 + 2I_2 = 12$. Loop 2: $9 - 3I_2 - 2I_3 = 0$ → $2I_1 + 5I_2 = 9$. $25I_1 + 10I_2 = 60$, $4I_1 + 10I_2 = 18$, subtract: $21I_1 = 42$, $I_1 = 2$ A; $I_2 = (9 - 4) \div 5 = 1$ A; $I_3 = 3$ A. Lamp voltage $2 \times 3 = 6$ V. Outer loop check: $12 - 3 \times 2 + 3 \times 1 - 9 = 0$. Energy: batteries $12 \times 2 + 9 \times 1 = 33$ W; resistors $3 \times 4 + 3 \times 1 + 2 \times 9 = 12 + 3 + 18 = 33$ W. Slider ($\varepsilon_2$ from 0 to 12 V): lamp voltage $V = \tfrac{2(12 + \varepsilon_2)}{7}$; 0 V → $I_1 = 2.86$, $I_2 = -1.14$, $I_3 = 1.71$ A; 3 V → 2.57, −0.43, 2.14 A; 6 V → 2.29, 0.29, 2.57 A; 9 V → 2, 1, 3 A; 12 V → 1.71, 1.71, 3.43 A; $I_2 = 0$ at $\varepsilon_2 = 4.8$ V. Single loop: $12 \div (2 + 4) = 2$ A, drops 4 V and 8 V, corner voltages 12 V, 8 V, 0 V. Opposed batteries: $(12 - 6) \div 3 = 2$ A. Junction slider: $3 + x$ for $x$ = 0 to 4 A. Practice: $4 + 1.5 - 2 = 3.5$ A; $9 \div 3 = 3$ A, 3 V and 6 V; $12 - 8 = 4$ V, $4 \div 2 = 2$ Ω; $(9 - 3) \div 4 = 1.5$ A; $5I_1 + I_2 = 12$, $I_1 + 2I_2 = 6$ → $I_1 = 2$, $I_2 = 2$, $I_3 = 4$ A.

## Storyboard

### Step 1 · Two batteries · problem

**Title:** Two batteries, one lamp: what flows where?

**Scene:** Left: a circuit with three vertical branches between a top wire (y 100) and a bottom wire (y 350), x 90 to 450. Left branch (x 90): a cell (plates horizontal, long + plate on top) at y 270 labelled "12 V" and a resistor box at y 170 labelled "3 Ω". Middle branch (x 270): a resistor at y 225 labelled "lamp 2 Ω". Right branch (x 450): a cell at y 270 labelled "9 V" (+ on top) and a resistor at y 170 labelled "3 Ω". Junction dots where the middle branch meets the top and bottom wires. Current arrows: $I_1$ to the right on the top wire left of the junction, $I_2$ to the left on the top wire right of it, $I_3$ down beside the lamp; each labelled "$I_1 = ?$", "$I_2 = ?$", "$I_3 = ?$" (tone `unknown`). Right: "How much current flows in each branch?" (tone `unknown`) and, under it, "Two batteries: series and parallel rules can't help."

**Body:**

Jump-starting a car joins two batteries into one circuit. Here is a simpler version: a 12 V battery and a 9 V battery, each with 3 Ω of resistance beside it, both joined to a 2 Ω lamp.

The resistors aren't all in series or all in parallel, and there are two pushes. <b>How much current flows through each battery and through the lamp?</b>

**Changes:** `+ circuit: 12 V and 9 V batteries feeding a 2 Ω lamp` · `+ three unknown currents` · `+ the question`

**Metrics:** I1 = ? · I2 = ? · I3 = ?

### Step 2 · The junction rule · explore

**Title:** What goes into a junction comes out

**Scene:** The circuit goes. A junction (dot, r 7) at (250, 230) with three wires: one from the left carrying 3 A in (arrow pointing in, label "3 A"), one from the top carrying $x$ A in (label follows the slider), and one to the right carrying the total out (label "5 A" at the start). Arrows tone `blue`. Right: a `panel` (x 500, w 275) titled "Junction rule": "In: $3 + 2 = 5$ A", "Out: $5$ A", "In = out" (live; last line highlighted).

**Body:**

A <b>junction</b> is a point where three or more wires meet. Charge can't pile up there and can't vanish, so every coulomb that flows in each second must flow out.

Drag the slider to change the current in the top wire. The current out always equals the total in. This is <b>Kirchhoff's first law</b>, the junction rule: $\sum I_\text{in} = \sum I_\text{out}$.

**Callout (concept):** You met this in parallel circuits: 3 A and 1.5 A from two branches joined to make 4.5 A. The junction rule says it is true at every junction in every circuit.

**Changes:** `− circuit` · `+ a junction with two currents in and one out` · `+ slider for the top current` · `+ panel: in = out`

**Metrics:** I1 = ? · I2 = ? · I3 = ?

**Interaction:** `slider`: current in the top wire, 0 to 4 A in steps of 0.5 (starts at 2 A). The top label, the out label and the panel update live.

### Step 3 · The loop rule · derive

**Title:** Round a loop, the rises and drops cancel

**Scene:** The junction and slider go. A single loop (x 90–430, y 100–350): a 12 V cell on the left wire at y 225 (+ on top), a resistor "2 Ω" on the top wire at x 260 and a resistor "4 Ω" on the right wire at y 225. "I = 2 A" with an arrow on the top wire (tone `blue`). Changes in voltage beside each part: "+12 V" beside the cell (tone `teal`), "−4 V" under the 2 Ω (tone `error`), "−8 V" beside the 4 Ω (tone `error`). Voltage at the corners, taking the bottom wire as 0 V (tone `accent`): "12 V" at the top-left corner, "8 V" at the top-right corner, "0 V" under the bottom wire. Right: a `panel` (x 500, w 275) titled "Round the loop": "Start at the bottom: 0 V", "Through the cell: $+12$ V", "Through 2 Ω: $-2 \times 2 = -4$ V", "Through 4 Ω: $-2 \times 4 = -8$ V", "$12 - 4 - 8 = 0$" (last line highlighted).

**Body:**

Voltage is like height on a hill. Walk round this loop from the bottom wire. The cell lifts each coulomb 12 V up. The 2 Ω resistor drops it 4 V, and the 4 Ω drops it 8 V. You are back where you started, at 0 V.

Energy can't be made or lost on the way round, so <b>the rises and drops round any closed loop add to zero</b>. This is <b>Kirchhoff's second law</b>, the loop rule: $\sum \varepsilon = \sum IR$.

**Callout (concept):** The junction rule is conservation of charge. The loop rule is conservation of energy: every joule a coulomb gains from a battery, it gives out on the way round.

**Changes:** `− junction and slider` · `+ a single loop: 12 V, 2 Ω and 4 Ω` · `+ the rise and drops, and the corner voltages` · `+ panel: round the loop`

**Metrics:** I1 = ? · I2 = ? · I3 = ?

### Step 4 · Batteries face to face · predict

**Title:** Two batteries pushing against each other

**Scene:** The panel goes. The loop changes: the 4 Ω resistor on the right wire is replaced by a 6 V cell (also + on top), and the top resistor becomes "3 Ω". "+12 V" and "6 V" labels beside the cells; "I = ?" (tone `unknown`) on the top wire. After the reveal: "I = 2 A" with a clockwise arrow (tone `blue`), "being charged" (tone `accent`) beside the 6 V cell, and a `panel` (x 500, w 275) titled "Clockwise round the loop": "Up through 12 V: $+12$", "Through 3 Ω: $-3I$", "Down through 6 V: $-6$", "$12 - 3I - 6 = 0$", "$I = 2$ A".

**Body:**

Now a 12 V battery and a 6 V battery sit in one loop with a 3 Ω resistor. Both + terminals are at the top, so the batteries push current in opposite directions round the loop. What current flows?

After the reveal:

Go round clockwise. Up through the 12 V battery: +12 V. Through the resistor with the current: $-3I$. Down through the 6 V battery from + to −: −6 V. So $12 - 3I - 6 = 0$ and <b>$I = 2$ A</b>.

The current goes into the 6 V battery at its + terminal. The 12 V battery is <b>charging it</b>, the way a charger charges a phone battery.

**Changes:** `~ 4 Ω replaced by a 6 V battery facing the other way` · `~ top resistor: 3 Ω` · `− panel` · `~ (after you answer) 2 A, the 6 V battery is charged`

**Metrics:** I1 = ? · I2 = ? · I3 = ? (after the reveal, in this loop: I = 2 A)

**Interaction:** `predict`: "The current in the loop is…" Choices: (a) "6 A: the batteries add to 18 V" (b) "4 A: only the bigger battery counts" (c) "2 A: the net push is 12 − 6 = 6 V" ✔ (d) "0 A: the two batteries cancel out". Hint for (a): "Batteries add only when they push the same way round. Here both + terminals face the top, so they push against each other." Hint for (b): "The 6 V battery still pushes back. Its emf must be counted in the loop, with a minus sign." Hint for (d): "They cancel only if their emfs are equal. 12 V beats 6 V by 6 V."

### Step 5 · Solve the circuit · technique

**Title:** One equation for each junction and each loop

**Scene:** The single loop and panel go; the two-battery circuit from step 1 returns, with the three current arrows labelled $I_1$, $I_2$, $I_3$ (tone `blue`) and "loop 1" and "loop 2" written inside the left and right windows (tone `muted`). Right: a `panel` (x 495, w 280) titled "Kirchhoff's laws": "Junction: $I_3 = I_1 + I_2$", "Loop 1: $12 - 3I_1 - 2I_3 = 0$", "Loop 2: $9 - 3I_2 - 2I_3 = 0$", "So $5I_1 + 2I_2 = 12$", "and $2I_1 + 5I_2 = 9$", "$I_1 = 2$ A, $I_2 = 1$ A, $I_3 = 3$ A" (last line highlighted). After the panel, the arrow labels read "$I_1 = 2$ A", "$I_2 = 1$ A", "$I_3 = 3$ A".

**Body:**

Guess a direction for each current and draw an arrow. The top junction gives $I_3 = I_1 + I_2$. Loop 1 (left battery and lamp) gives $12 - 3I_1 - 2I_3 = 0$; loop 2 (right battery and lamp) gives $9 - 3I_2 - 2I_3 = 0$.

Put $I_3 = I_1 + I_2$ into both: $5I_1 + 2I_2 = 12$ and $2I_1 + 5I_2 = 9$. These are <b>simultaneous equations</b>. Multiply the first by 5 and the second by 2, then subtract: $21I_1 = 42$, so $I_1 = 2$ A. Then $I_2 = 1$ A and $I_3 = 3$ A.

**Callout (warn):** You don't need to know the directions in advance. Guess them. If a current comes out negative, your working is not wrong: that current flows the opposite way to your arrow.

**Changes:** `− single loop` · `+ the two-battery circuit, with guessed directions and two loops` · `+ panel: three equations, solved`

**Metrics:** I1 = 2 A · I2 = 1 A · I3 = 3 A

### Step 6 · A weaker battery · explore

**Title:** Turn the right battery down and its current reverses

**Scene:** The loop labels go. The right battery's label follows the slider. The three current labels update; when $I_2$ is negative its arrow on the top wire turns round to point right, towards the right battery's + terminal, and turns `accent`, with "being charged" beside the right battery. Caption under the circuit: "Both batteries push current into the lamp" or "$I_2$ is negative: the right battery is being charged". The panel is retitled "Right battery: 9 V" (live) and shows "$I_1 = 2$ A", "$I_2 = 1$ A", "$I_3 = 3$ A", "$I_1 + I_2 = I_3$" (live).

**Body:**

Drag the slider to change the right battery's emf. As it gets weaker, it gives less current. Below about <b>4.8 V</b>, $I_2$ turns negative: current is now forced backwards through it, in at its + terminal.

The 12 V battery is now lighting the lamp and charging the weak battery at the same time. This is why you shouldn't mix a weak battery with a strong one in parallel: the strong one wastes energy pushing current into the weak one.

**Callout (tip):** In every position, $I_1 + I_2 = I_3$ still holds. The laws don't care which way the currents go; the signs take care of it.

**Changes:** `− loop labels` · `+ slider for the right battery's emf` · `~ currents update; I₂ reverses below 4.8 V`

**Metrics:** I1 = 2 A · I2 = 1 A · I3 = 3 A (live: 0 V → 2.86, −1.14, 1.71 A; 3 V → 2.57, −0.43, 2.14 A; 6 V → 2.29, 0.29, 2.57 A; 12 V → 1.71, 1.71, 3.43 A)

**Interaction:** `slider`: right battery's emf, 0 to 12 V in steps of 1 (starts at 9 V). The battery label, the three currents and their arrows, the caption, the panel and the metrics update live.

### Step 7 · Check with energy · insight

**Title:** The energy books balance

**Scene:** The slider goes; the right battery is back at 9 V with $I_1 = 2$ A, $I_2 = 1$ A, $I_3 = 3$ A. Beside each resistor its heating power (tone `error`): "12 W", "3 W", "18 W"; beside each battery the power it gives (tone `teal`): "24 W", "9 W". The panel is retitled "Energy each second": "Batteries: $24 + 9 = 33$ W", "Left 3 Ω: $2^2 \times 3 = 12$ W", "Right 3 Ω: $1^2 \times 3 = 3$ W", "Lamp: $3^2 \times 2 = 18$ W", "$12 + 3 + 18 = 33$ W" (last line highlighted).

**Body:**

Check the answer with energy. A battery gives power $\varepsilon I$: the left one gives $12 \times 2 = 24$ W and the right one $9 \times 1 = 9$ W, <b>33 W in all</b>.

Each resistor turns power $I^2R$ into heat: 12 W, 3 W and 18 W, also 33 W in all. Every joule the batteries give out each second is turned to heat. The currents are right.

**Callout (insight):** Engineers solve circuits with thousands of parts the same way. A computer writes one junction equation and one loop equation at a time, then solves them all together.

**Changes:** `− slider` · `+ power of each battery and resistor` · `~ panel: energy each second`

**Metrics:** I1 = 2 A · I2 = 1 A · I3 = 3 A

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The power labels go. The solved circuit stays on the left with its three currents. The panel becomes the rules: "Junction: $\sum I_\text{in} = \sum I_\text{out}$", "Loop: $\sum \varepsilon = \sum IR$", "Guess each direction", "Minus means reversed", "Solve them together".

**Body:**

- <b>Junction rule</b> (conservation of charge): the total current into a junction equals the total current out.
- <b>Loop rule</b> (conservation of energy): round any closed loop, the emfs add up to the $IR$ drops. Batteries facing opposite ways get opposite signs.
- Guess a direction for each current; a negative answer means it flows the other way.
- Write enough junction and loop equations, then solve them as simultaneous equations.
- A battery with current forced in at its + terminal is being charged.

**Callout (next):** Next: four resistors in a diamond with a meter across the middle. Kirchhoff's laws show when the meter reads zero, and that lets you measure an unknown resistance very accurately.

**Changes:** `− power labels` · `~ panel: the two laws`

**Metrics:** I1 = 2 A · I2 = 1 A · I3 = 3 A

## Recap

- Junction rule: current in = current out (charge is conserved).
- Loop rule: round any loop, $\sum \varepsilon = \sum IR$ (energy is conserved).
- Through a battery − to +: $+\varepsilon$; through a resistor along the current: $-IR$.
- A negative current flows opposite to the arrow you guessed.
- Two unknown currents need two independent equations; solve them together.

## Practice

1. At a junction, 4 A and 1.5 A flow in. Two wires carry current out; one carries 2 A. What does the other carry? — **Answer:** 3.5 A — _Why:_ in = out: $4 + 1.5 = 5.5$ A, so the other wire carries $5.5 - 2 = 3.5$ A.
2. A 9 V battery is in a loop with a 1 Ω and a 2 Ω resistor. Use the loop rule to find the current and the voltage across each resistor. — **Answer:** 3 A; 3 V and 6 V — _Why:_ $9 - 1 \times I - 2 \times I = 0$, so $I = 3$ A; drops $3 \times 1 = 3$ V and $3 \times 2 = 6$ V, which add to 9 V.
3. A 12 V battery drives 2 A round a loop through a 4 Ω resistor and an unknown resistor X. Find X. — **Answer:** 2 Ω — _Why:_ $12 - 2 \times 4 - 2X = 0$, so $2X = 4$ and $X = 2$ Ω.
4. A 9 V and a 3 V battery are joined in a loop with their + terminals facing each other, with 4 Ω of resistance in all. Find the current, and say which battery is being charged. — **Answer:** 1.5 A; the 3 V battery — _Why:_ $9 - 3 - 4I = 0$, so $I = 1.5$ A. It flows out of the 9 V battery's + terminal and into the 3 V battery's + terminal, charging it.
5. A 12 V battery with 4 Ω beside it and a 6 V battery with 1 Ω beside it are both joined, + to the top, to a 1 Ω lamp in the middle, as in this lesson. Find the current through each battery and through the lamp. — **Answer:** 2 A, 2 A and 4 A — _Why:_ loop 1: $12 - 4I_1 - 1(I_1 + I_2) = 0$, so $5I_1 + I_2 = 12$; loop 2: $6 - 1I_2 - 1(I_1 + I_2) = 0$, so $I_1 + 2I_2 = 6$. Solving: $I_1 = 2$ A, $I_2 = 2$ A, $I_3 = 4$ A.

## Visuals needed

- `circuit` (planned for `physics-2d`), drawn from math-2d pieces as in `series-and-parallel`: wires are `segment`s broken at each symbol; a cell on a vertical wire is two horizontal plates (long thin + on top, short thick −); a resistor is an outline `rect`, upright on a vertical wire; junctions are `counter` dots.
- Current arrows: short `segment`s with arrowheads beside the wire, labelled with KaTeX `$I_1$`; an arrow turns round (its ends swap) when the current is negative.
- `panel`: junction rule, loop walk, the three equations, energy check, recap.

## Next up

`wheatstone-and-potentiometer`: put Kirchhoff's laws to work on two famous measuring circuits that find an unknown resistance or emf by balancing to zero current.
