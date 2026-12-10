---
id: current
module: 06-electricity-and-magnetism
title: 'Current: charge on the move'
summary: Switch on a torch and the bulb lights at once. Find out what flows round the wire, how to measure it in amperes, and why the bulb never uses any of it up.
level: beginner
minutes: 8
requires: [electric-charge]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# Current: charge on the move

## Why this matters

Press the switch on a torch and the bulb lights the same instant. Something has started moving through the metal, all the way round. That flow is an electric current, and every phone charger, fan and fridge depends on it. This lesson finds out what flows, how to measure it, and whether the bulb uses any of it up.

## Goals

1. Say that a current is a flow of charge, which needs a complete loop (ticks at step 2)
2. Use current = charge ÷ time, $I = Q \div t$, in amperes (ticks at step 3)
3. Use $Q = I \times t$ to find the charge that flows (ticks at step 4)
4. Explain why the current is the same all round a single loop: it is not used up (ticks at step 5)
5. Tell conventional current (+ to −) from electron flow (− to +) on a circuit diagram (ticks at step 7)

## Misconceptions this lesson fixes

- **A bulb uses up current, so less comes out than goes in** → two ammeters either side of the bulb read the same 0.3 A (step 5).
- **The cell makes the electrons, and they race from the cell to the bulb** → the electrons were in the wire all along; they drift less than 1 mm each second and all start moving at once, like a bicycle chain (steps 2 and 6).
- **Opening a switch only stops the current near the switch** → a gap anywhere stops the flow everywhere in the loop (step 2).
- **Current flows from + to − because that is the way electrons go** → conventional current was chosen before electrons were known; electrons drift the other way (step 7).

## Metrics (HUD)

| key | label     | meaning                                     |
| --- | --------- | ------------------------------------------- |
| q   | Charge Q  | charge that passes a point, in coulombs (C) |
| t   | Time t    | how long it takes, in seconds               |
| i   | Current I | charge passing each second, in amperes (A)  |

Checked values (python3). One electron carries $-1.6 \times 10^{-19}$ C (as in `electric-charge`), so 1 C is $1 \div 1.6 \times 10^{-19} = 6.25 \times 10^{18}$ electrons, and 2 A is $1.25 \times 10^{19}$ electrons each second ("over ten billion billion"). Gate: $10\ \text{C} \div 5\ \text{s} = 2$ A. Slider $Q = I \times t$: 1–3 A × 1–5 s → 1 to 15 C; 2 A × 3 s = 6 C. Drift speed for 1 A in a copper wire 1 mm² across (about $8.5 \times 10^{28}$ free electrons per m³): $1 \div (8.5 \times 10^{28} \times 10^{-6} \times 1.6 \times 10^{-19}) = 7.4 \times 10^{-5}$ m/s, about 0.07 mm/s, so "less than a millimetre each second" holds for everyday circuits. Practice: $6 \div 3 = 2$ A; $0.5 \times 60 = 30$ C; $2 \times 1800 = 3600$ C; $0.8 \div 1.6 \times 10^{-19} = 5 \times 10^{18}$.

## Storyboard

### Step 1 · Switch on · problem

**Title:** What flows when you switch on a torch?

**Scene:** A torch circuit drawn as a rectangle of wire (`segment`s, x 110–470, y 130–350). On the bottom wire a cell (`segment`s: a long thin line labelled "+" and a short thick line labelled "−", label "cell" below). On the top wire a bulb (`circle` r 22 with a cross), lit: an amber glow (`circle`, tone `given`) and six short rays; label "bulb" below it inside the loop. On the right wire a switch (two contact dots and a lever, closed), label "switch". At the top: "What flows round the wire? Does the bulb use it up?" (tone `unknown`).

**Body:**

Press the switch on a torch and the bulb lights <b>at once</b>. Inside, a cell, a bulb and a switch are joined by metal wire in one loop.

Something moves through the metal when you switch on. What is it? How do we measure it? And does the bulb use some of it up?

**Callout (concept):** A cell is what most people call a battery. Strictly, a battery is two or more cells joined together.

**Changes:** `+ torch circuit: cell, switch, bulb` · `+ the question`

**Metrics:** q = ? · t = ? · i = ?

### Step 2 · A complete loop · explore

**Title:** Charge flows only round a complete loop

**Scene:** As step 1, with 14 electrons (`counter`, r 7, tone `blue`) spaced along the wires. A `toggle` sets the switch:

- **Closed:** small blue arrows beside the wires show the electrons drifting anticlockwise (out of the cell's − end, back into its + end); the bulb glows. Caption inside the loop: "electrons drift round the loop".
- **Open:** the lever lifts away from the top contact, leaving a gap; no arrows anywhere; the bulb is dark. Caption: "a gap: no flow anywhere".

**Body:**

Metal wires are full of <b>electrons</b> that are free to move: the same negative charges you met with the balloon. Close the switch and they all start drifting round the loop together. A flow of charge is an <b>electric current</b>.

Open the switch and the loop has a gap. Electrons can't cross it, so they stop <b>everywhere</b> at once, not only near the switch. A current needs a complete loop, called a <b>circuit</b>.

**Callout (tip):** The cell doesn't make the electrons. They were in the wire all along; the cell only pushes them round.

**Changes:** `+ electrons in the wire` · `+ switch: closed or open` · `+ drift arrows when closed`

**Metrics:** q = ? · t = ? · i = flowing (open: none)

**Interaction:** `toggle`: "Closed", "Open". The lever, the arrows, the glow, the caption and the current metric update.

### Step 3 · Charge per second · derive

**Title:** Current is charge per second

**Scene:** The circuit goes. A close-up of a wire: a long tube (`rect`, x 50–490, y 170–250, label "wire (close-up)") holding 12 electrons (`counter`, r 10, text "−", tone `blue`). A dashed vertical "counting gate" (`segment`) crosses it at x 270, labelled above. Under the tube, an arrow "electrons drift this way". On the right a `panel` titled "At the gate": "10 C pass in 5 s", "$I = Q \div t$", "$= 10\ \text{C} \div 5\ \text{s}$", "$= 2\ \text{C/s} = 2$ A" (last line highlighted).

**Body:**

To measure a current, watch one point in the wire and count how much charge goes past it. Say <b>10 coulombs</b> pass in 5 seconds. That is 2 coulombs every second.

<b>Current = charge ÷ time</b>, written $I = Q \div t$. Its unit is the <b>ampere</b> (A), or amp. 1 A means 1 coulomb passing every second: coulombs ÷ seconds gives C/s, which is the ampere.

**Callout (concept):** 1 C is the charge of $6.25 \times 10^{18}$ electrons, because $1 \div 1.6 \times 10^{-19} = 6.25 \times 10^{18}$. So 2 A means over ten billion billion electrons passing every second.

**Changes:** `− the circuit` · `+ close-up of a wire with a counting gate` · `+ the calculation`

**Metrics:** q = 10 C · t = 5 s · i = 2 A

### Step 4 · Current × time · explore

**Title:** Charge = current × time

**Scene:** The tube and gate go. On the left, rows of charge dots (`counter`, r 20, tone `blue`, each standing for 1 C): one row for each second ("second 1", "second 2", …, labels on the left), with as many dots in a row as the current in amperes. Under them: "each dot: 1 coulomb past the gate". On the right a `panel`: "$Q = I \times t$", "$= 2\ \text{A} \times 3\ \text{s}$", "$= 6$ C". Two sliders set the current and the time.

**Body:**

Turn the current up, or leave it on for longer. Each row is one second, and each dot is 1 coulomb going past the gate. A current of 2 A for 3 s moves $2 \times 3 = 6$ C.

So <b>charge = current × time</b>: $Q = I \times t$. It is the same rule as $I = Q \div t$, rearranged.

**Callout (tip):** Amps × seconds gives coulombs: 1 A for 1 s moves 1 C.

**Changes:** `− the wire close-up` · `+ one row of dots for each second` · `+ current and time sliders`

**Metrics:** q = 6 C · t = 3 s · i = 2 A (live: e.g. 3 A for 5 s → 15 C; 1 A for 1 s → 1 C)

**Interaction:** `slider`: current $I$, 1–3 A in steps of 1 A (starts at 2 A); time $t$, 1–5 s in steps of 1 s (starts at 3 s). The dots, the panel and the metrics update live.

### Step 5 · Both sides of the bulb · predict

**Title:** Does the bulb use up current?

**Scene:** The dots go. The torch circuit returns, switch closed, bulb lit. Two ammeters (`circle` r 20 with "A") sit on the top wire, one each side of the bulb (x 190 and 390). Above the left one: "0.3 A"; above the right one: "?" (tone `unknown`). After the reveal the "?" becomes "0.3 A" (tone `result`).

**Body:**

An <b>ammeter</b> measures current. It goes in the loop, so the current flows through it. Put one on each side of the bulb. The left one reads 0.3 A. What does the right one read?

After the reveal:

Exactly <b>0.3 A</b>, the same. Every coulomb that goes into the bulb comes out of the other side. Charge can't pile up inside the bulb or vanish, so the current is the same all round the loop.

**Callout (warn):** Current is not used up. A bulb doesn't eat electrons: as many leave it each second as enter it. What the bulb takes is energy that the charges carry, as the next lesson shows.

**Changes:** `+ two ammeters, one each side of the bulb` · `~ (after you answer) the right ammeter shows its reading`

**Metrics:** q = ? · t = 1 s · i = 0.3 A and ? (after the reveal: q = 0.3 C each second · i = 0.3 A both sides)

**Interaction:** `predict`: "The right-hand ammeter reads…" Choices: (a) "less than 0.3 A: the bulb used some current to make light" (b) "0.3 A" ✔ (c) "0 A: the bulb uses it all". Hint for (a): "If the bulb kept some charge, more would pile up inside it every second. That doesn't happen: whatever flows in must flow out." Hint for (c): "Then no charge would get back to the cell, and the flow would stop as if the switch were open. The bulb stays lit, so charge keeps flowing all the way round."

### Step 6 · Like a bike chain · insight

**Title:** Why the bulb lights at once

**Scene:** The circuit goes. A bicycle chain: a big front gear (`gear`, centre (210, 230), r 80) labelled "pedals: like the cell" and a small back gear (`gear`, centre (560, 230), r 45) labelled "back wheel: like the bulb", joined by a loop of 28 chain links (`counter`, r 6, tone `blue`). Arrows above and below the chain show it moving (top run to the right, bottom run to the left). At the top: "electrons drift less than 1 mm each second". At the bottom: "every link moves at once, and none is used up".

**Body:**

Electrons drift slowly, less than a millimetre each second. So how does the bulb light the instant you switch on? Because the wire is <b>already full</b> of electrons. When the cell pushes, they all start moving at once, all round the loop.

A bicycle chain works the same way. Push the pedals and every link moves together, so the back wheel turns at once. No link is used up; the chain only <b>carries the push</b> round.

**Callout (insight):** The same number of links pass every point of the chain each second. That is why the current is the same everywhere in a single loop.

**Changes:** `− the circuit and ammeters` · `+ bicycle chain between two gears` · `+ arrows: the whole chain moves`

**Metrics:** q = — · t = — · i = same all round

### Step 7 · Which way? · technique

**Title:** Conventional current and electron flow

**Scene:** The chain goes. The torch circuit returns with one ammeter (x 190, "0.3 A"). On the right, a symbol key: a cell, a bulb, a switch and an ammeter, each drawn small with its name ("cell", "bulb", "switch", "ammeter"). Four arrows inside the loop, one on each side. A `toggle` picks the direction:

- **Conventional current:** orange arrows clockwise, out of the + end of the cell; caption "current: from + to −".
- **Electron flow:** blue arrows anticlockwise, out of the − end; caption "electrons: from − to +".

**Body:**

Scientists chose a direction for current in the 1700s, long before anyone knew about electrons. They said it flows out of the cell's <b>+ end</b>, round the loop and back into the − end. This is <b>conventional current</b>, and every circuit diagram still uses it.

Electrons really drift the other way, from − to +. Both arrows describe the same current. Switch between them.

**Callout (tip):** On a cell symbol, the long thin line is the + end and the short thick line is the − end.

**Changes:** `− the bicycle chain` · `+ circuit diagram with a symbol key` · `+ direction arrows: conventional or electron`

**Metrics:** q = — · t = — · i = 0.3 A (both directions)

**Interaction:** `toggle`: "Conventional current", "Electron flow". The arrows, their colour and the caption update.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The key goes. The circuit with both ammeters reading 0.3 A and the conventional-current arrows. On the right a `panel`: "$I = Q \div t$", "1 A = 1 C/s", "$Q = I \times t$", "current not used up".

**Body:**

- An <b>electric current</b> is a flow of charge. In metal wires, the charges that move are electrons.
- Current flows only round a <b>complete loop</b>. A gap anywhere stops it everywhere.
- <b>Current = charge ÷ time</b>: $I = Q \div t$, in amperes (A). 1 A is 1 coulomb each second, and $Q = I \times t$.
- An ammeter goes in the loop. In a single loop it reads the same everywhere: <b>current is not used up</b>.
- Conventional current flows from + to −; electrons drift from − to +.

**Callout (next):** Next: if the bulb doesn't use up charge, what does it use? Energy, and the cell's voltage says how much each coulomb carries.

**Changes:** `− symbol key` · `+ both ammeters and the rules`

**Metrics:** q = I × t · t = — · i = Q ÷ t

## Recap

- Electric current is a flow of charge; in metals the moving charges are electrons.
- A current needs a complete loop (a circuit).
- $I = Q \div t$, measured in amperes: 1 A = 1 C/s. Rearranged: $Q = I \times t$.
- An ammeter goes in series in the loop; in a single loop the current is the same everywhere.
- Conventional current goes from + to −; electrons drift from − to +.

## Practice

1. 6 C of charge passes a point in a wire in 3 s. What is the current? — **Answer:** 2 A — _Why:_ $I = Q \div t = 6\ \text{C} \div 3\ \text{s} = 2$ A.
2. A current of 0.5 A flows for one minute. How much charge passes? — **Answer:** 30 C — _Why:_ one minute is 60 s, and $Q = I \times t = 0.5 \times 60 = 30$ C.
3. In a torch, the ammeter between the cell and the bulb reads 0.2 A. What does an ammeter on the other side of the bulb read? — **Answer:** 0.2 A — _Why:_ current is not used up; in a single loop it is the same everywhere.
4. A phone charger gives a current of 2 A for half an hour. How much charge flows into the phone? — **Answer:** 3600 C — _Why:_ half an hour is $30 \times 60 = 1800$ s, and $Q = 2 \times 1800 = 3600$ C.
5. A current of 0.8 A flows in a wire. How many electrons pass a point each second? (One electron carries $1.6 \times 10^{-19}$ C.) — **Answer:** $5 \times 10^{18}$ — _Why:_ 0.8 A means 0.8 C each second, and $0.8 \div 1.6 \times 10^{-19} = 5 \times 10^{18}$ electrons.

## Visuals needed

- `circuit` (planned for `physics-2d`): wires, cell, bulb, switch and ammeter on a rectangle. Until the kit exists: `segment` wires broken around each part; cell = long thin + short thick `segment`; bulb = `circle` with a cross, glow = amber `circle` and ray `segment`s; switch = two contact `counter`s and a lever `segment`; ammeter = `circle` with "A" `text`.
- Electrons: small blue `counter`s that keep their ids; drift arrows are short arrowed `segment`s.
- Charge-per-second array: blue `counter`s (1 C each) in rows (one per second).
- Bicycle chain: two `gear`s and a loop of small `counter` links.

## Next up

`voltage`: the charges are not used up, so what does the bulb use? Each coulomb carries energy from the cell, and the voltage says how much.
