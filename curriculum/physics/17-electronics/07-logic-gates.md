---
id: logic-gates
module: 17-electronics
title: Logic gates: AND, OR, NOT
summary: A motorbike won't start with its side stand down. Tiny transistor circuits called gates make that decision, and every decision inside a phone.
level: advanced
minutes: 10
requires: [transistors]
curricula: [CBSE 12, ISC 12, TN 12]
---

# Logic gates: AND, OR, NOT

## Why this matters

Many motorbikes refuse to start while the side stand is down. Nobody is checking; a tiny circuit decides. Every phone and computer is built from billions of these deciding circuits, called logic gates, and each one is a few of the transistor switches from the last lesson.

## Goals

1. Read voltages in a digital circuit as 1 and 0 (ticks at step 2)
2. Build a NOT gate from one transistor and read its truth table (ticks at step 3)
3. Explain AND and OR gates with switches in series and in parallel (ticks at step 5)
4. Join gates into a circuit that makes a decision (ticks at step 7)

## Misconceptions this lesson fixes

- **"Or" means one or the other, not both** → an OR gate gives 1 when both inputs are 1 (step 5).
- **A 1 means 1 volt (or one of something)** → 1 and 0 are two labels for high and low voltage (step 2).
- **A digital circuit needs the exact voltage** → anything above about 2 V reads as 1, anything below about 0.8 V as 0 (step 2).
- **1 + 1 must be 2** → in logic, + means OR, and $1 + 1 = 1$ (step 6).

## Metrics (HUD)

| key | label    | meaning                   |
| --- | -------- | ------------------------- |
| a   | Input A  | the first input, 0 or 1   |
| b   | Input B  | the second input, 0 or 1  |
| y   | Output Y | the gate's output, 0 or 1 |

Constants and checks (python): 5 V logic. Input thresholds as for common 5 V (TTL) chips: high above 2.0 V, low below 0.8 V; so 4.3 V reads 1 and 0.4 V reads 0. NOT gate: with the transistor on, Y ≈ 0.2 V ("nearly 0 V"); with it off, no current through the resistor, so no voltage across it and Y = 5 V. Truth tables: NOT 0→1, 1→0; AND 00→0, 01→0, 10→0, 11→1; OR 00→0, 01→1, 10→1, 11→1. Two inputs give $2 \times 2 = 4$ cases; three give $2^3 = 8$. Bike: $Y = A \cdot \overline{B}$ is 1 only for A = 1, B = 0. Practice 5: $Y = L \cdot (S + T)$ is 1 for LST = 101, 110, 111: 3 of the 8 rows.

## Storyboard

### Step 1 · The side stand · problem

**Title:** How does a bike decide?

**Scene:** Left: two `card`s, "Key: ?" (110, 150) and "Side stand: ?" (110, 290), tone `unknown`. Wires (`segment`s) run from them to a box (`rect`, x 330–470, y 180–260, tone `unknown`) with a big "?" inside and "decider" above. A wire from the box to a `card` "Engine: ?" (650, 220). Below: `text` "How can a circuit make a decision?" (tone `unknown`).

**Body:**

Many motorbikes have a safety switch: the engine starts only if the key is turned on <b>and</b> the side stand is up. Ride off with the stand down and it would scrape the road on the first turn.

Nobody sits inside the bike checking. A small circuit makes the decision every time. <b>How can a circuit make a decision?</b>

**Callout (concept):** A circuit that takes yes-or-no inputs and gives a yes-or-no output is called a logic gate.

**Changes:** `+ two inputs: key and side stand` · `+ a box that decides` · `+ the engine`

**Metrics:** a = ? · b = ? · y = ?

### Step 2 · Only 1 and 0 · insight

**Title:** Two voltages, two meanings

**Scene:** The bike's boxes go. A voltage axis (`segment` with arrow, x 140, 0 V at y 380 to 5 V at y 80, 60 units per volt, ticks "0 V" to "5 V"). Beside it three bands (`rect`s, x 150–320): 2–5 V tone `result` "reads as 1"; 0.8–2 V dashed, muted, "in between: avoided"; 0–0.8 V tone `blue` "reads as 0". Two dots (`counter`s) at 4.3 V "4.3 V arrives → 1" and 0.4 V "0.4 V arrives → 0". Right: `panel` "In a 5 V circuit": "1 = high, near 5 V", "0 = low, near 0 V", "above about 2 V → 1", "below about 0.8 V → 0".

**Body:**

Inside a digital circuit, every wire carries one of two voltages. High, near 5 V, means <b>1</b> (yes, on, true). Low, near 0 V, means <b>0</b> (no, off, false).

A gate doesn't need the exact voltage. Anything above about 2 V counts as 1, and anything below about 0.8 V counts as 0. So a 1 that sags to 4.3 V on a long wire is still read as 1.

**Callout (warn):** 1 and 0 here are not amounts of anything. They are two labels, like yes and no: a 1 does not mean 1 volt.

**Changes:** `− the bike's boxes` · `+ voltage scale with the 1 and 0 bands` · `+ panel`

**Metrics:** a = ? · b = ? · y = ?

### Step 3 · The NOT gate · explore

**Title:** A transistor that says the opposite

**Scene:** Bands go. A transistor circuit: "+5 V" at the top (300, 48), a resistor (`rect`, vertical, y 95–155) down to an output junction (300, 205), then the transistor (`circle` r 30 at (290, 275) with a base bar, a collector line and an emitter `segment` with an arrow) and an earth symbol (three short `segment`s) labelled "0 V". The input `card` "A = 0" (90, 275) joins the base through a base resistor (`rect`). From the junction a wire runs right to a `card` "Y = 1" (495, 205), with the output voltage ("5 V" or "≈ 0 V") under it. Beside the resistor: "no current" or "current flows" (blue; the wires carrying current turn blue). Right: `table` "truth table" (A | Y: 0 | 1, 1 | 0) with the current row highlighted, and under it the NOT gate symbol (`polygon` triangle with a small `circle` bubble, inputs A, output Y).

**Body:**

Here is the transistor switch from the last lesson, wired a new way. The output Y is taken from the top of the transistor, just below a resistor joined to +5 V.

Switch input A. When A is 0, the transistor is off, no current flows, and Y sits at 5 V: <b>1</b>. When A is 1, the transistor turns on and pulls Y down to nearly 0 V: <b>0</b>. The output is always the <b>opposite</b> of the input.

**Callout (concept):** This is a NOT gate, or inverter: $Y = \overline{A}$, read "not A". Its truth table lists the output for every input.

**Changes:** `− voltage scale` · `+ transistor circuit with input A and output Y` · `+ truth table` · `+ input switch`

**Metrics:** a = 0 · b = — · y = 1 (A = 1: a = 1 · y = 0)

**Interaction:** `toggle`: "A = 0", "A = 1" (starts on A = 0). The input card, the current, the output card and voltage, the highlighted row and the metrics update.

### Step 4 · The AND gate · explore

**Title:** Both, or nothing

**Scene:** The transistor circuit goes. "+5 V" (70, 140) and a wire along y 140 through switch A (centre x 210) and switch B (centre x 360) to x 520, then down through a lamp (`circle` with a cross, glow when lit) at (520, 230) to an earth symbol. Each switch is two contact dots (`counter`s) and a lever (`segment`): flat when closed, tilted up when open. "switch A", "switch B" above, "A = 1", "B = 0" below; "lamp: Y = 0" beside the lamp. Caption under the circuit: "Current needs a path through A and then B". Right: the `table` grows to A | B | Y with 4 rows (current row highlighted); under it the AND gate symbol (D-shaped `polygon`, inputs A and B, output Y). Wires turn blue when current flows.

**Body:**

Put two transistor switches one after the other, in series. Current reaches the lamp only if it can pass through A <b>and</b> then through B.

Try all four cases. The lamp lights (Y = 1) only when A = 1 <b>and</b> B = 1. This is an <b>AND gate</b>: $Y = A \cdot B$. With two inputs there are $2 \times 2 = 4$ cases, so its truth table has 4 rows.

**Callout (tip):** Switches in series always make an AND: a lift moves only if its door is shut and a floor button is pressed.

**Changes:** `− transistor circuit` · `+ two switches in series with a lamp` · `~ truth table: 4 rows`

**Metrics:** a = 1 · b = 0 · y = 0 (live: y = 1 only for A = 1, B = 1)

**Interaction:** `toggle`: "A = 0, B = 0", "A = 0, B = 1", "A = 1, B = 0", "A = 1, B = 1" (starts on A = 1, B = 0). The switches, the lamp, the highlighted row and the metrics update.

### Step 5 · The OR gate · predict

**Title:** Either one, or both?

**Scene:** The switches move into two parallel branches (y 110 and y 200, switches at x 260, both closed), joined at x 140 and x 380, then a wire to the lamp (500, 240) and earth. Labels "switch A = 1", "switch B = 1"; beside the lamp "lamp: Y = ?" (tone `unknown`). Caption "Two paths: through A or through B". Right: the OR truth table (00→0, 01→1, 10→1, 11→?) with row 11 highlighted, and the OR gate symbol (curved `polygon`). After the reveal the lamp glows, the wires turn blue, the label reads "lamp on: Y = 1" and the table shows 1.

**Body:**

Now put the two switches side by side, in parallel. Current has two paths to the lamp: through A or through B. With only A closed, the lamp lights. With only B closed, it lights too.

Both switches are closed. Does the lamp light?

After the reveal:

<b>Yes, Y = 1.</b> Current flows through both paths, and the lamp is on. An <b>OR gate</b> gives 1 when A is 1, or B is 1, <b>or both</b>: $Y = A + B$.

**Callout (warn):** In logic, OR includes both. "Tea or coffee?" usually means pick one; an OR gate is happy with both.

**Changes:** `~ the switches now sit side by side, in parallel` · `~ truth table: the OR gate` · `~ (after you answer) the lamp lights`

**Metrics:** a = 1 · b = 1 · y = ? (after the answer: y = 1)

**Interaction:** `predict`: "A = 1 and B = 1. The output Y is…" Choices: (a) "0: "or" means one or the other, not both" (b) "1: at least one path is closed" ✔ (c) "2: two paths give twice the output". Hint for (a): "In everyday speech "or" often means only one. But look at the circuit: closing B as well doesn't break the path through A." Hint for (c): "A gate's output is only ever 0 or 1. The lamp is on or off; it can't be "twice on"."

### Step 6 · Gates as sets · derive

**Title:** AND overlaps, OR combines

**Scene:** Switches and lamp go. Left: a `venn` (centre (220, 235), r 100) inside a rectangle "all four cases": circle "A = 1" holds 10, the overlap 11, circle "B = 1" holds 01, and 00 sits outside. Under it: "cases written as AB: 10 means A = 1, B = 0". AND shades the overlap; OR shades both circles. Right: `panel`:

- **AND** ("AND: like multiplying"): "$Y = A \cdot B$", "$0 \cdot 0 = 0$", "$0 \cdot 1 = 0$", "$1 \cdot 0 = 0$", "$1 \cdot 1 = 1$", "Y = 1 only in the overlap".
- **OR** ("OR: like adding, capped at 1"): "$Y = A + B$", "$0 + 0 = 0$", "$0 + 1 = 1$", "$1 + 0 = 1$", "$1 + 1 = 1$ (not 2!)", "Y = 1 anywhere in A or B".

**Body:**

Write each case as two digits, A then B: 10 means A = 1, B = 0. Circle the cases where A is 1, and the cases where B is 1. Case 11 sits in both circles; case 00 sits outside them.

An AND gate gives 1 only in the <b>overlap</b> (the intersection). That is like multiplying: one 0 makes the whole product 0. An OR gate gives 1 anywhere in <b>either</b> circle (the union). That is like adding, except that 1 + 1 still gives 1.

**Callout (concept):** $1 + 1 = 1$ looks wrong as arithmetic, but here + means OR, and the answer can only be 0 or 1.

**Changes:** `− switches and lamp` · `+ the four cases in two sets` · `+ AND / OR switch`

**Metrics:** a = 1 · b = 0 · y = 0 (OR: y = 1), for case 10

**Interaction:** `toggle`: "AND", "OR" (starts on AND). The shading, the panel and the metrics update.

### Step 7 · The bike's circuit · technique

**Title:** Joining gates together

**Scene:** Sets go. Left: input `card`s "Key on: A = 1" (95, 140) and "Stand down: B = 1" (95, 300). B's wire enters a NOT gate (triangle and bubble at x 230, "NOT" under it); A's wire and the NOT gate's output enter an AND gate (D shape at x 420–490, y 220, "AND" under it), whose output runs to a `card` "Engine won't start" / "Engine starts" (660, 220). Each wire shows its value, 1 (tone `result`, wire blue) or 0 (tone `blue`, wire grey). Bottom: `text` "$Y = A \cdot \overline{B}$".

**Body:**

Now the bike. The key gives A = 1 when it is turned on. The side-stand switch gives B = 1 when the stand is <b>down</b>. The engine should start when A is 1 and the stand is <b>not</b> down.

So B goes through a NOT gate first, then into an AND gate with A: $Y = A \cdot \overline{B}$. Try all four cases: only "key on, stand up" starts the engine.

**Callout (tip):** Real chips are built mostly from NAND gates (an AND followed by a NOT). Enough of them can make every other gate, and then adders and memory.

**Changes:** `− sets` · `+ the bike's circuit: a NOT gate and an AND gate` · `+ input switch`

**Metrics:** a = 1 · b = 1 · y = 0 (live: y = 1 only for A = 1, B = 0)

**Interaction:** `toggle`: "A = 0, B = 0", "A = 0, B = 1", "A = 1, B = 0", "A = 1, B = 1" (starts on A = 1, B = 1). The cards, the wire values and colours, and the metrics update.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Left: the three gate symbols stacked (NOT, AND, OR), each with its name and "output is the opposite", "1 only if all inputs are 1", "1 if any input is 1". Right: a `panel` "Rules": "High voltage = 1, low = 0", "NOT: $Y = \overline{A}$ (one transistor)", "AND: $Y = A \cdot B$ (switches in series)", "OR: $Y = A + B$ (switches in parallel)", "OR includes both: $1 + 1 = 1$", "Bike: $Y = A \cdot \overline{B}$".

**Body:**

- Digital circuits use two voltages: high means <b>1</b>, low means <b>0</b>.
- <b>NOT</b>: the output is the opposite of the input, $Y = \overline{A}$. One transistor makes it.
- <b>AND</b>: 1 only if every input is 1, $Y = A \cdot B$ (switches in series).
- <b>OR</b>: 1 if any input is 1, including both, $Y = A + B$ (switches in parallel).
- Gates join into circuits that decide, like $Y = A \cdot \overline{B}$ for the bike.

**Callout (next):** Next: send 1s and 0s, voices and music across a whole country on radio waves. That is communication.

**Changes:** `− the bike's circuit` · `+ the three gate symbols` · `+ recap card`

**Metrics:** a = 1 · b = 0 · y = 1

## Recap

- High voltage = 1, low voltage = 0.
- NOT flips its input: $Y = \overline{A}$.
- AND gives 1 only when all inputs are 1: $Y = A \cdot B$.
- OR gives 1 when any input is 1, including both: $Y = A + B$.
- Gates combine into decisions, such as $Y = A \cdot \overline{B}$.

## Practice

1. A NOT gate has input 1. What is its output? — **Answer:** 0 — _Why:_ a NOT gate always gives the opposite of its input.
2. An AND gate has inputs A = 1 and B = 0. What is its output? — **Answer:** 0 — _Why:_ AND needs every input to be 1; $1 \cdot 0 = 0$.
3. An OR gate has inputs A = 1 and B = 1. What is its output? — **Answer:** 1 — _Why:_ OR gives 1 if any input is 1, including both; $1 + 1 = 1$ in logic.
4. A NAND gate is an AND gate followed by a NOT gate. Write its output for the inputs 00, 01, 10 and 11. — **Answer:** 1, 1, 1, 0 — _Why:_ the AND outputs are 0, 0, 0, 1, and the NOT flips each one.
5. A water pump should run when the tank is low (L = 1) and either the manual switch is on (S = 1) or the timer says so (T = 1): $Y = L \cdot (S + T)$. How many rows does the truth table have, and in how many does the pump run? — **Answer:** 8 rows; it runs in 3 — _Why:_ three inputs give $2 \times 2 \times 2 = 8$ cases. Y = 1 needs L = 1 and S, T not both 0: LST = 101, 110, 111.

## Visuals needed

- `circuit` (planned for `physics-2d`): wires, resistors, a lamp, switches (contact dots and a lever) and an earth symbol from `segment`, `rect`, `circle` and `counter`.
- `transistor` (new, for `physics-2d`): a circle with a base bar, a collector line and an emitter arrow. Until it exists: `circle` and `segment`s.
- `logicGate` (new, for `physics-2d`): NOT (triangle and bubble), AND (D shape) and OR (curved shield) symbols with input and output leads. Until it exists: `polygon`s and a small `circle`.
- `table`: truth tables with the current row highlighted.
- `venn`: the four input cases with AND and OR shading.
- `card`s for inputs and outputs; `panel`s for the voltage rules, the AND/OR arithmetic and the recap.

## Next up

`communication-systems`: signals made of 1s and 0s, and smooth signals like your voice, are sent across the country by riding them on radio waves.
