---
id: voltage
module: 06-electricity-and-magnetism
title: 'Voltage: energy for each charge'
summary: A torch cell says 1.5 V and a wall socket gives 230 V. Find out what the volts measure, why cells add up, and why voltage is always across two points.
level: beginner
minutes: 8
requires: [current, what-is-energy]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# Voltage: energy for each charge

## Why this matters

An AA cell says 1.5 V on its side. A smoke-alarm battery says 9 V. A wall socket in India gives 230 V. You can touch both ends of an AA cell with your fingers and feel nothing, but the socket can kill. This lesson finds out what the number of volts measures.

## Goals

1. Explain that a cell gives energy to each coulomb, and a bulb takes it (ticks at step 2)
2. Use voltage = energy ÷ charge, $V = E \div Q$, in volts (ticks at step 3)
3. Add the voltages of cells joined + to − (ticks at step 4)
4. Say that a voltmeter measures across two points, and that a plain wire has almost no voltage across it (ticks at step 5)
5. Use $E = V \times Q$ to compare the energy delivered by different voltages (ticks at step 7)

## Misconceptions this lesson fixes

- **Voltage is the same thing as current** → current is how much charge passes each second; voltage is how much energy each coulomb gains or loses (steps 2 and 3).
- **Voltage flows round the circuit, so it is the same everywhere** → a voltmeter across a plain wire reads about 0 V, while across the bulb it reads 3 V (step 5).
- **The bulb uses up charge** → the same coulombs go round; they lose energy, not charge, in the bulb (step 2).
- **Cells always add up, whichever way round they go** → cells add only when joined + to −; turn one round and it takes energy back (step 4).

## Metrics (HUD)

| key | label     | meaning                                                 |
| --- | --------- | ------------------------------------------------------- |
| e   | Energy E  | energy given to or taken from the charge, in joules (J) |
| q   | Charge Q  | the charge that carries it, in coulombs (C)             |
| v   | Voltage V | energy for each coulomb, in volts (V)                   |

Checked values (python3). Derive: $3\ \text{J} \div 2\ \text{C} = 1.5$ V. Cells in series: $n \times 1.5$ V → 1.5, 3, 4.5, 6 V; a 9 V battery is $9 \div 1.5 = 6$ cells. Socket vs AA cell: $230 \div 1.5 = 153.3$, "over 150 times". $E = V \times Q$ for 10 C: $1.5 \times 10 = 15$ J, $230 \times 10 = 2300$ J. Practice: $12 \div 4 = 3$ V; $9 \times 2 = 18$ J; $3 \times 1.5 = 4.5$ V; $Q = 100 \times 2 = 200$ C, $E = 12 \times 200 = 2400$ J. Energy bar (step 4): 500 units = 6 J. Socket bar (step 7): 500 units = 230 J, so 1.5 J is 3.3 units (drawn 4).

## Storyboard

### Step 1 · Volts on the label · problem

**Title:** What do the volts on a cell measure?

**Scene:** Three objects side by side: an AA cell (`rect` body, small `rect` nub, "1.5 V" on it, name "AA cell" below), a 9 V battery (`rect` body with two snaps, "9 V", name "9 V battery") and a wall socket (`rect` plate with three holes, "230 V", name "wall socket"). At the top: "1.5 V is safe to touch. 230 V can kill. What do volts measure?" (tone `unknown`).

**Body:**

An AA cell says <b>1.5 V</b> on its side. A smoke-alarm battery says 9 V. A wall socket in India gives 230 V.

Hold both ends of an AA cell and you feel nothing. Touch the wires inside a socket and it can kill you. All three make a current flow, so what is different? What does the number of volts measure?

**Callout (concept):** V stands for volt, the unit of voltage. Voltage is also called potential difference, or p.d.

**Changes:** `+ AA cell, 9 V battery and wall socket` · `+ the question`

**Metrics:** e = ? · q = ? · v = ?

### Step 2 · Charges carry energy · explore

**Title:** The cell gives energy; the bulb takes it

**Scene:** The objects go. A circuit (`segment` wires, x 110–470, y 130–350): a cell on the bottom wire (long thin + line on the left, short thick − line on the right, label "cell: 1.5 V"), a lit bulb on the top wire (`circle` with a cross, amber glow), label "bulb". Eight charge packets (`counter`, r 13, tone `blue`) spaced round the wire; at the top a key: "each blue dot: 1 coulomb of charge". Each has an energy tag (`text`): the packets on the way from the + end to the bulb (bottom left, left side, top left) say "1.5 J" (tone `accent`); the packets after the bulb (top right, right side, bottom right) say "0 J" (tone `muted`). Inside the loop: "in the cell: each coulomb gains 1.5 J" and "in the bulb: it gives the 1.5 J away".

**Body:**

The last lesson showed that current is not used up: the same coulombs go round and round. What changes is their <b>energy</b>. In the cell, chemicals give each coulomb some energy. In the bulb, each coulomb gives that energy away as light and heat, then goes back to the cell for more.

A 1.5 V cell gives <b>1.5 joules to every coulomb</b> that passes through it.

**Callout (insight):** Think of the charges as delivery bikes. The same bikes go round, picking up energy at the cell and dropping it off at the bulb.

**Changes:** `− the three objects` · `+ circuit with cell and bulb` · `+ coulombs tagged with their energy`

**Metrics:** e = 1.5 J · q = 1 C · v = ?

### Step 3 · Energy per coulomb · derive

**Title:** Voltage is energy per coulomb

**Scene:** The circuit goes. A big cell (`rect` body x 130–330, y 175–255, labelled "cell", with a "+" nub on the right). On its left, two charge packets going in, tagged "0 J"; on its right, the same two packets coming out, tagged "1.5 J" each. Under the cell an arrow: "each coulomb gains energy". On the right a `panel` titled "Inside the cell": "3 J shared by 2 C", "$V = E \div Q$", "$= 3\ \text{J} \div 2\ \text{C}$", "$= 1.5\ \text{J/C} = 1.5$ V" (last line highlighted).

**Body:**

Say the cell gives <b>3 J</b> of energy to 2 C of charge. Each coulomb gets $3 \div 2 = 1.5$ J.

<b>Voltage = energy ÷ charge</b>, written $V = E \div Q$. Its unit is the <b>volt</b> (V): 1 V means 1 joule for every coulomb. Joules ÷ coulombs gives J/C, which is the volt.

**Callout (concept):** The letter V does two jobs: the quantity (voltage) and its unit (volts). "$V = 1.5$ V" reads "the voltage is 1.5 volts".

**Changes:** `− the circuit` · `+ a big cell with coulombs going in and out` · `+ the calculation`

**Metrics:** e = 3 J · q = 2 C · v = 1.5 V

### Step 4 · Cells in a row · explore

**Title:** Cells joined + to − add up

**Scene:** The big cell goes. A row of 1–4 cells (`rect` bodies 100 wide, each with a "+" nub on the right, "1.5 V" on each), touching + to −, centred on x 400. Above: "cells joined + to −". Below: "total: 4.5 V" (tone `result`). Under that an energy bar (`rect` outline x 150–650, filled `rect` in proportion, 500 units = 6 J) labelled "energy each coulomb picks up", with "4.5 J for every coulomb" under it. A slider sets the number of cells.

**Body:**

Join cells in a row, + to −, and a coulomb passes through them one after another. It picks up 1.5 J in each. Two cells give it 3 J, so together they make 3 V.

Cells joined this way <b>add their voltages</b>. That is why a torch takes two or three cells. A 9 V battery is six small 1.5 V cells packed in one case.

**Callout (tip):** Turn one cell round and it takes 1.5 J back from each coulomb instead of giving it. Two cells facing opposite ways give 0 V.

**Changes:** `− the big cell` · `+ a row of cells` · `+ energy bar` · `+ slider for the number of cells`

**Metrics:** e = 4.5 J · q = 1 C · v = 4.5 V (live: 1 cell → 1.5 J, 1.5 V; 2 → 3 J, 3 V; 4 → 6 J, 6 V)

**Interaction:** `slider`: number of cells, 1–4 (starts at 3). The row of cells, the total, the bar and the metrics update live.

### Step 5 · Across a wire · predict

**Title:** What does a voltmeter read across a wire?

**Scene:** The row goes. The circuit returns with two cells on the bottom wire (labelled "+" and "−") and the lit bulb. A voltmeter (`circle` r 18 with "V") below the cells, its two leads touching the wire either side of them; beside it "3 V". A second voltmeter outside the left side, its leads touching the top and bottom of the plain left wire; beside it "? V" (tone `unknown`). After the reveal: "? V" becomes "0 V" (tone `result`), and inside the loop "wire: 0 V · bulb: 3 V".

**Body:**

A <b>voltmeter</b> measures voltage. It doesn't go in the loop: its two leads touch two points, and it shows how much energy each coulomb gains or loses between them. Across the two cells it reads 3 V.

Now touch its leads to the two ends of a plain connecting wire. What does it read?

After the reveal:

About <b>0 V</b>. A coulomb loses almost no energy moving along a good wire, so there is almost no voltage across it. Across the bulb you would read 3 V: that is where each coulomb hands over its 3 J.

**Callout (warn):** Voltage doesn't flow through anything. It is always measured across two points: the energy each coulomb gains or loses between them. Current flows through; voltage is across.

**Changes:** `+ two cells and two voltmeters` · `~ (after you answer) the wire's voltmeter shows its reading`

**Metrics:** e = 3 J for each coulomb · q = 1 C · v = cells 3 V, wire ? (after the reveal: wire 0 V)

**Interaction:** `predict`: "The voltmeter across the wire reads…" Choices: (a) "3 V: the voltage is the same everywhere in the circuit" (b) "1.5 V: half the voltage is used up by the middle" (c) "about 0 V" ✔. Hint for (a): "Voltage isn't spread through the circuit like current. It measures energy gained or lost between two points. What does a coulomb lose along a plain wire?" Hint for (b): "These coulombs are on their way to the bulb and haven't reached it yet. A plain wire takes almost none of their energy."

### Step 6 · Up and down · insight

**Title:** Up in the cells, down in the bulb

**Scene:** The circuit goes. An energy picture: a vertical axis "energy of one coulomb" with marks "0 J" and "3 J", and a horizontal axis "once round the loop →". A line (`polygon`, open, tone `accent`) rises from 0 J to 3 J over "cell", stays flat at 3 J over "wire", drops to 0 J over "bulb", and stays flat at 0 J over the second "wire". Notes beside it: "cells: up 3 V", "bulb: down 3 V", "wire: 0 V" (twice).

**Body:**

Follow one coulomb round the loop and track its energy. The cells lift it from 0 J to 3 J, like a lift carrying you up a building. Along the wire it stays at 3 J. In the bulb it drops back to 0 J, like walking down the stairs. Then the cells lift it again.

What the cells give, the bulb takes: <b>3 V up, 3 V down</b>. No energy is made or lost; it only moves, from the chemical store in the cells to light and heat.

**Callout (insight):** That is why voltage is also called potential difference: it is the difference in energy for each coulomb between two points, like the difference in height between two floors.

**Changes:** `− the circuit and voltmeters` · `+ energy of one coulomb, once round the loop`

**Metrics:** e = 3 J in, 3 J out · q = 1 C · v = 3 V up, 3 V down

### Step 7 · Why 230 V kills · technique

**Title:** Energy = voltage × charge

**Scene:** The energy picture goes. Two bars, "energy carried by each coulomb": "AA cell" (a sliver, 4 units, "1.5 J") and "socket" (500 units, "230 J"). Below them a `panel`: "$E = V \times Q$", "AA cell, 10 C: $1.5 \times 10 = 15$ J", "socket, 10 C: $230 \times 10 = 2300$ J" (last line highlighted).

**Body:**

Rearranged, the rule says <b>energy = voltage × charge</b>: $E = V \times Q$. Send 10 C through an AA cell and it hands over $1.5 \times 10 = 15$ J. The same 10 C from a 230 V socket hand over $230 \times 10 = 2300$ J.

Each coulomb from the socket carries over 150 times as much energy. A bigger voltage also pushes a bigger current through your body, as the next lesson shows. Together, that is why the mains is deadly and a torch cell is not.

**Callout (tip):** Never touch or poke anything into a mains socket. A current as small as 0.05 A through the chest can stop the heart.

**Changes:** `− the energy picture` · `+ energy per coulomb: AA cell and socket` · `+ $E = V \times Q$ worked twice`

**Metrics:** e = 15 J and 2300 J · q = 10 C · v = 1.5 V and 230 V

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The bars go. The two-cell circuit with both voltmeters ("3 V" across the cells, "0 V" across the wire). On the right a `panel`: "$V = E \div Q$", "1 V = 1 J/C", "$E = V \times Q$", "voltage is across".

**Body:**

- A cell gives <b>energy</b> to each coulomb that passes through it. A bulb takes that energy; the charge itself goes round again.
- <b>Voltage = energy ÷ charge</b>: $V = E \div Q$, in volts. 1 V is 1 joule for each coulomb, and $E = V \times Q$.
- Cells joined + to − add their voltages.
- A voltmeter goes across two points. Current flows through; <b>voltage is across</b>.
- Round a loop, what the cells give, the bulb takes: 3 V up, 3 V down.

**Callout (next):** Next: what decides how big the current is? The same 3 V can push a big current or a tiny one. That is resistance.

**Changes:** `− the bars` · `+ the circuit with both voltmeters` · `+ the rules`

**Metrics:** e = V × Q · q = — · v = E ÷ Q

## Recap

- A cell gives energy to the charges; components such as bulbs take it. Charge is not used up; energy is passed on.
- Voltage (potential difference) is energy per coulomb: $V = E \div Q$; 1 V = 1 J/C.
- $E = V \times Q$.
- Cells in series, + to −, add their voltages.
- A voltmeter is connected across two points; a good wire has almost no voltage across it.
- Round a simple loop, the voltage across the bulb equals the voltage of the cells.

## Practice

1. A cell gives 12 J of energy to 4 C of charge. What is its voltage? — **Answer:** 3 V — _Why:_ $V = E \div Q = 12\ \text{J} \div 4\ \text{C} = 3$ V.
2. 2 C of charge flows through a 9 V battery. How much energy does the battery give it? — **Answer:** 18 J — _Why:_ $E = V \times Q = 9 \times 2 = 18$ J.
3. A torch holds three 1.5 V cells joined + to −. What is the total voltage? — **Answer:** 4.5 V — _Why:_ cells in a row add up: $3 \times 1.5 = 4.5$ V.
4. In that torch, what does a voltmeter read across a connecting wire, and across the bulb? — **Answer:** about 0 V across the wire; 4.5 V across the bulb — _Why:_ the wire takes almost no energy; the bulb takes all 4.5 J from each coulomb.
5. A car's starter motor runs from a 12 V battery and takes a current of 100 A for 2 s. How much charge flows, and how much energy does the battery hand over? — **Answer:** 200 C and 2400 J — _Why:_ $Q = I \times t = 100 \times 2 = 200$ C; $E = V \times Q = 12 \times 200 = 2400$ J.

## Visuals needed

- `circuit` (planned for `physics-2d`): wires, one or two cells, bulb, voltmeters with leads. Until the kit exists: `segment` wires broken around each part; cell = long thin + short thick `segment`; bulb = `circle` with a cross and amber glow; voltmeter = `circle` with "V" and `segment` leads ending in small dots on the wire.
- Charge packets: blue `counter`s (1 C each, with a key) and a `text` energy tag.
- Cells as objects: `rect` body and nub with the voltage written on it.
- Energy of one coulomb round the loop: an open `polygon` on hand-drawn axes (`segment`s with arrows).
- Energy bars: outline and filled `rect`s.

## Next up

`resistance-and-ohms-law`: the voltage gives each coulomb its energy; resistance decides how much current that voltage can push through a component.
