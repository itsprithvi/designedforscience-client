---
id: series-and-parallel
module: 06-electricity-and-magnetism
title: Series and parallel circuits
summary: One broken bulb turns off a whole string of Diwali lights, yet a blown bulb at home leaves every other light on. The difference is how they are wired.
level: beginner
minutes: 9
requires: [resistance-and-ohms-law]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# Series and parallel circuits

## Why this matters

When one bulb in an old string of Diwali lights breaks, the whole string goes dark. But when a bulb blows in your bedroom, the fan, the TV and the kitchen light carry on. Both are bulbs on wires. The difference is the way they are joined, and it decides how current, voltage and resistance behave.

## Goals

1. Tell series (one path) from parallel (separate branches), and say what happens when one part breaks (ticks at step 2)
2. In series: the current is the same everywhere, resistances add, and the voltages share out (ticks at step 4)
3. In parallel: every branch gets the full voltage, branch currents add, and the total resistance falls (ticks at step 6)
4. Explain why homes are wired in parallel (ticks at step 7)

## Misconceptions this lesson fixes

- **The first bulb uses up some of the current** → every ammeter in a series loop reads the same 1 A (step 3).
- **The bigger resistor gets the smaller share of the voltage** → in series the 6 Ω resistor gets 6 V and the 3 Ω one gets 3 V (step 4).
- **A second bulb in parallel makes both bulbs dimmer** → each branch still gets the full voltage, so each bulb is as bright as one alone (step 5).
- **Adding a resistor always adds resistance** → 3 Ω and 6 Ω in parallel make 2 Ω, less than either (step 6).

## Metrics (HUD)

| key   | label                 | meaning                                    |
| ----- | --------------------- | ------------------------------------------ |
| paths | Paths for the current | how many separate loops the current has    |
| I     | Supply current        | current through the cell or battery, in A  |
| R     | Total resistance      | the one resistor that could replace all, Ω |

Checked values (python3). Cell 9 V. Series, 3 Ω and 6 Ω: $R = 9$ Ω, $I = 9 \div 9 = 1$ A, $V_1 = 1 \times 3 = 3$ V, $V_2 = 1 \times 6 = 6$ V, $3 + 6 = 9$ V. Slider (second resistor 3–15 Ω in steps of 3, first stays 3 Ω): 3 Ω → 6 Ω, 1.5 A, 4.5 V + 4.5 V; 6 Ω → 9 Ω, 1 A, 3 V + 6 V; 9 Ω → 12 Ω, 0.75 A, 2.25 V + 6.75 V; 12 Ω → 15 Ω, 0.6 A, 1.8 V + 7.2 V; 15 Ω → 18 Ω, 0.5 A, 1.5 V + 7.5 V. Every pair adds to 9 V. Parallel, 3 Ω and 6 Ω: $9 \div 3 = 3$ A, $9 \div 6 = 1.5$ A, total 4.5 A; $R = 9 \div 4.5 = 2$ Ω; $\tfrac13 + \tfrac16 = \tfrac12$, so 2 Ω. Fairy lights: 230 V shared by 50 identical bulbs is $230 \div 50 = 4.6$ V each. Practice: $2 + 5 = 7$ Ω; $12 \div (4 + 8) = 1$ A, 4 V and 8 V; $\tfrac1{10} + \tfrac1{10} = \tfrac15$, 5 Ω; $6 \div 2 = 3$ A, $6 \div 3 = 2$ A, 5 A, $6 \div 5 = 1.2$ Ω; $230 \div 40 = 5.75$ V.

## Storyboard

### Step 1 · Lights out · problem

**Title:** Why does one bulb turn off the whole string?

**Scene:** Left: a string of Diwali lights: a wavy wire (open `polygon`) from x 40 to x 360 around y 200, with 8 small bulbs (`counter`, r 11) on it, all dark (tone `muted`), the fifth one crossed out. Under it: "one bulb broken: all 8 go dark". Right: a house (`polygon` walls x 450–760, y 160–390, with a roof up to y 90) split into two rooms. In each room a bulb hangs from the ceiling on a cord: the left one crossed out and dark, the right one glowing (a `counter` glow in tone `given` behind it). Under it: "one bulb blown: the other stays on". At the top: "Why does one bulb turn off the whole string?" (tone `unknown`).

**Body:**

Plug in a string of Diwali lights. If one tiny bulb breaks, <b>every bulb on the string goes dark</b>.

At home, a bulb blows in one room. The light in the next room stays on, and so do the fan and the TV. They are all bulbs and wires. What is different?

**Changes:** `+ a dark string of lights with one broken bulb` · `+ a house with one blown bulb and one lit` · `+ the question`

**Metrics:** paths = ? · I = ? · R = ?

### Step 2 · Two ways to join · explore

**Title:** One path, or one path each

**Scene:** The lights and house go. A circuit diagram in the middle: a cell (long and short plates) on the bottom wire at x 400, y 330, labelled "cell". A `toggle` picks the wiring:

- **Series:** one loop (x 200–600, y 130–330). Two bulb symbols (`circle` r 16 with a cross) on the top wire at x 330 and x 470, both glowing. The whole loop is drawn in tone `blue` (current flowing). Caption: "Series: one path through both bulbs".
- **Series, one out:** as series, but the right bulb is removed, leaving a gap in the wire. The other bulb goes dark and the whole loop turns grey. Caption: "Break the one path and everything stops".
- **Parallel:** two branches between the side wires, at y 110 and y 220, each with a bulb at x 400; the cell on the bottom wire. Both bulbs glow; all wires blue. Caption: "Parallel: each bulb has its own branch".
- **Parallel, one out:** the bottom branch's bulb is removed (gap, branch grey); the top bulb still glows and its loop stays blue. Caption: "The other branch is still a complete loop".

**Body:**

There are two ways to join two bulbs to a cell. In <b>series</b>, they sit one after the other on a single loop, so the current has only one path. In <b>parallel</b>, each bulb sits on its own branch, so the current has a separate path through each.

Take a bulb out of each and watch. A circuit only works if there is an unbroken loop.

**Callout (concept):** A circuit diagram uses symbols: two plates for a cell (the long plate is +), a circle with a cross for a bulb, a box for a resistor, and a circle with A for an ammeter.

**Changes:** `− lights and house` · `+ circuit diagram with two bulbs` · `+ switch: series or parallel, with or without one bulb`

**Metrics:** paths = 1 · I = ? · R = ? (series, one out: paths = 0, the loop is broken; parallel: paths = 2; parallel, one out: paths = 1)

**Interaction:** `toggle`: "Series", "Series, one out", "Parallel", "Parallel, one out". The bulbs, the wires, the caption and the paths metric update.

### Step 3 · Series: one current · derive

**Title:** In series, the current is the same everywhere

**Scene:** The toggle goes. A series circuit on the left (x 100–460, y 150–350): a 9 V battery on the bottom wire at x 280 ("9 V" under it), resistors (`rect` boxes, 64 × 26) on the top wire at x 210 ("3 Ω") and x 350 ("6 Ω"). Three ammeters (`circle`, r 15, with "A" `text`): on the left wire at y 250, on the top wire between the resistors at x 280, and on the right wire at y 250. Each reads "1 A" (tone `blue`). On the right, a `panel` (x 520, y 110, w 250) titled "Series": "One path: same current", "$R = R_1 + R_2$", "$R = 3 + 6 = 9\ \Omega$", "$I = V \div R = 9 \div 9 = 1$ A".

**Body:**

From here on, each bulb is replaced by a resistor of fixed size. A 9 V battery drives current through 3 Ω and 6 Ω in series. Ammeters measure the current at three places. <b>All three read 1 A.</b> Charge can't pile up or vanish, and there is only one path, so the same current passes every point.

Each charge has to push through both resistors, one after the other. So the resistances add: $R = R_1 + R_2 = 9$ Ω. Then Ohm's law gives the current: $I = 9 \div 9 = 1$ A.

**Callout (warn):** The first resistor doesn't use up current. What it takes from each charge is energy, not charge. The current after it is the same as before it.

**Changes:** `− toggle` · `+ 9 V battery with 3 Ω and 6 Ω in series` · `+ three ammeters, all 1 A` · `+ panel: R adds up`

**Metrics:** paths = 1 · I = 1 A · R = 9 Ω

### Step 4 · Sharing the voltage · explore

**Title:** In series, the battery's voltage is shared out

**Scene:** The ammeters on the sides go (the middle one stays). Under each resistor, inside the loop, its voltage in tone `accent`: "3 V" and "6 V". The second resistor's label changes with the slider. The panel is retitled "Sharing 9 V" and shows: "$R = 3 + 6 = 9\ \Omega$", "$I = 9 \div 9 = 1$ A", "$V_1 = I \times 3 = 3$ V", "$V_2 = I \times 6 = 6$ V", "$3 + 6 = 9$ V" (last line highlighted).

**Body:**

Voltage is the energy each coulomb of charge gives out. Every coulomb gets 9 J from the battery and <b>gives it all out</b> on the way round, some in each resistor. So the two voltages add up to the battery's 9 V.

Drag the slider to change the second resistor. The bigger resistor always takes the bigger share, because $V = I \times R$ and both have the same current.

**Callout (tip):** This is how one cell can run two parts that each need less than its full voltage: put them in series and they share it.

**Changes:** `− two side ammeters` · `+ the voltage across each resistor` · `+ slider for the second resistor`

**Metrics:** paths = 1 · I = 1 A · R = 9 Ω (live: 3 Ω → 1.5 A, 6 Ω; 9 Ω → 0.75 A, 12 Ω; 15 Ω → 0.5 A, 18 Ω)

**Interaction:** `slider`: second resistor, 3 to 15 Ω in steps of 3 (starts at 6 Ω). Its label, both voltages, the panel, I and R update live.

### Step 5 · Add a bulb · predict

**Title:** Does a second bulb in parallel dim the first?

**Scene:** The resistors and panel go. Left: one bulb on a cell (loop x 60–330, y 150–330, bulb at x 195 on top, cell at x 195 on the bottom), glowing; under it "one bulb". Right: the same cell with two identical bulbs in parallel (branches at y 120 and y 220 between x 450 and 740, bulbs at x 595; cell at x 595 on the bottom wire, y 330), unlit, each with a "?" (tone `unknown`); under it "add a second bulb in parallel". After the reveal: both right-hand bulbs glow as brightly as the single bulb; caption "each bulb as bright as one alone".

**Body:**

One bulb glows on a cell. You add an identical bulb on its own branch, in parallel. What happens to the brightness of each bulb?

After the reveal:

<b>Each bulb is as bright as the single bulb was.</b> Each branch is connected straight across the cell, so each bulb gets the full cell voltage, and the same current flows through it as before.

The cell now sends out current for two bulbs: twice as much as before. So it runs down twice as fast.

**Changes:** `+ one bulb on a cell` · `+ the same cell with two bulbs in parallel` · `~ (after you answer) both bulbs glow fully`

**Metrics:** paths = 2 · I = ? · R = ? (after the reveal: I = twice one bulb's · R = half one bulb's)

**Interaction:** `predict`: "With two bulbs in parallel, each bulb is…" Choices: (a) "half as bright: the current from the cell is shared between them" (b) "as bright as one bulb alone" ✔ (c) "brighter: two bulbs together make more light each". Hint for (a): "The cell isn't a fixed supply of current. Each branch is joined straight across the cell, so each bulb gets the full voltage." Hint for (c): "Each bulb has the same voltage across it as before and the same resistance, so the same current flows through it."

### Step 6 · Parallel: currents add · derive

**Title:** In parallel, currents add and resistance falls

**Scene:** The bulbs go. A parallel circuit on the left: side wires at x 100 and x 460, branches at y 130 ("3 Ω" resistor at x 280) and y 240 ("6 Ω" resistor at x 280), junction dots where the lower branch meets the side wires, the 9 V battery on the bottom wire (y 350) at x 280. Ammeters: one on each branch at x 400, reading "3 A" and "1.5 A"; one on the bottom wire at x 160, reading "4.5 A". On the right, a `panel` (x 520, w 250) titled "Parallel": "Each branch: 9 V", "$I_1 = 9 \div 3 = 3$ A", "$I_2 = 9 \div 6 = 1.5$ A", "$I = 3 + 1.5 = 4.5$ A", "$R = 9 \div 4.5 = 2\ \Omega$".

**Body:**

Each branch gets the full 9 V. Ohm's law gives each branch's current: 3 A through 3 Ω and 1.5 A through 6 Ω. At the junction the two streams join, so the battery's current is <b>3 + 1.5 = 4.5 A</b>.

The resistor that would draw 4.5 A from 9 V is $9 \div 4.5 = 2$ Ω. Two resistors in parallel make <b>less resistance than either one</b>: each new branch is an extra path, like the pencil leads laid side by side in the last lesson.

**Callout (warn):** Adding a resistor in parallel lowers the total resistance. A second road beside a busy road lets more traffic through, not less. In general $\dfrac{1}{R} = \dfrac{1}{R_1} + \dfrac{1}{R_2}$: here $\tfrac13 + \tfrac16 = \tfrac12$, so $R = 2$ Ω.

**Changes:** `− bulbs` · `+ 3 Ω and 6 Ω in parallel on the 9 V battery` · `+ three ammeters: 3 A, 1.5 A, 4.5 A` · `+ panel: currents add`

**Metrics:** paths = 2 · I = 4.5 A · R = 2 Ω

### Step 7 · Wiring a home · insight

**Title:** Why your home is wired in parallel

**Scene:** The circuit and panel go. The mains supply (`circle` with "~", at (90, 240)) labelled "mains 230 V", with two long wires (y 110 and y 370) running right to x 720. Three branches between them at x 280, 460 and 640, each with a switch (two contact dots and a lever `segment`, closed) and an appliance: a glowing bulb, a fan (`circle` with "M", a motor), and a TV (`rect` "TV"). Beside each branch: "230 V". At the bottom: "Every appliance: full 230 V, its own switch".

**Body:**

The wiring in your home is <b>parallel</b>. Every appliance sits on its own branch across the mains, so each one gets the full 230 V. Each has its own switch, and when one breaks, the others still have a complete loop.

Old Diwali light strings are wired in series. Fifty tiny bulbs share 230 V, about 4.6 V each. Cheap, but break one and the single path is gone.

**Callout (tip):** Each appliance you switch on adds another branch current to the main wires. A later lesson shows how much current each one draws.

**Changes:** `− parallel circuit` · `+ mains with three appliances in parallel`

**Metrics:** paths = 3 · I = sum of all three branches · R = falls with each branch

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** Two small circuits side by side: series (left, two resistors on one loop) and parallel (right, two branches), each with a cell. Under each, three rules in a `panel`. Series: "One path", "Same current everywhere", "$R = R_1 + R_2$", "Voltages add up to the supply's". Parallel: "One path per branch", "Same voltage on each branch", "Branch currents add", "$R$ less than the smallest".

**Body:**

- <b>Series:</b> one path. The current is the same everywhere; resistances add, $R = R_1 + R_2$; the supply's voltage is shared, the bigger resistor taking more.
- <b>Parallel:</b> a path for each branch. Every branch gets the full voltage; branch currents add; the total resistance is smaller than any one branch.
- Break a series circuit anywhere and everything stops. Break one parallel branch and the rest carry on.
- Homes are wired in parallel.

**Callout (next):** Next: every appliance has a power in watts. How do watts, volts and amperes fit together, and what does running them cost?

**Changes:** `− home wiring` · `+ series and parallel side by side, with their rules`

**Metrics:** paths = 1 or more · I = series: same everywhere; parallel: adds · R = series: adds; parallel: falls

## Recap

- Series: one path; same current everywhere; $R = R_1 + R_2$; voltages add up to the supply voltage.
- Parallel: separate branches; same voltage across each; currents add; $\dfrac1R = \dfrac1{R_1} + \dfrac1{R_2}$, so $R$ is less than the smallest.
- A break in series stops everything; a break in one parallel branch leaves the others working.
- Homes are wired in parallel so every appliance gets the full mains voltage and its own switch.

## Practice

1. A 2 Ω and a 5 Ω resistor are joined in series. What is the total resistance? — **Answer:** 7 Ω — _Why:_ in series resistances add: $2 + 5 = 7$ Ω.
2. A 12 V battery drives current through 4 Ω and 8 Ω in series. Find the current and the voltage across each resistor. — **Answer:** 1 A; 4 V and 8 V — _Why:_ $R = 12$ Ω, $I = 12 \div 12 = 1$ A; $V = 1 \times 4 = 4$ V and $1 \times 8 = 8$ V, which add to 12 V.
3. Two 10 Ω resistors are joined in parallel. What is the total resistance? — **Answer:** 5 Ω — _Why:_ $\tfrac1{10} + \tfrac1{10} = \tfrac2{10} = \tfrac15$, so $R = 5$ Ω. Two equal paths halve the resistance.
4. A 6 V battery is connected across 2 Ω and 3 Ω in parallel. Find each branch current, the total current and the total resistance. — **Answer:** 3 A and 2 A; 5 A; 1.2 Ω — _Why:_ each branch gets 6 V: $6 \div 2 = 3$ A, $6 \div 3 = 2$ A; total $3 + 2 = 5$ A; $R = 6 \div 5 = 1.2$ Ω.
5. A string of 40 identical bulbs in series is plugged into the 230 V mains. What voltage does each bulb get? Why does the whole string go out when one bulb breaks? — **Answer:** 5.75 V; there is only one path — _Why:_ in series the 230 V is shared equally: $230 \div 40 = 5.75$ V. A broken bulb breaks the only loop, so no current flows anywhere.

## Visuals needed

- `circuit` (planned for `physics-2d`): cell, bulb, resistor, ammeter, switch, AC supply and wires on a grid. Until the kit exists: wires are `segment`s that stop at each symbol; a cell is two `segment` plates (long thin +, short thick −); a bulb is a `circle` with two crossing `segment`s and, when lit, a filled amber `circle` glow (tone `given`) behind it; a resistor is an outline `rect`; an ammeter is a `circle` with "A" `text`, as in `current`; a switch is two contact `counter`s and a lever `segment`; the mains supply is a `circle` with "~".
- Current flowing: wires that carry current drawn in tone `blue`, dead wires in `muted`.
- Diwali light string and a two-room house: open `polygon` wire with small `counter` bulbs; `polygon` house; hanging bulbs on `segment` cords.
- `panel`: series and parallel working; recap rules.

## Next up

`electrical-power`: now that you know how current and voltage behave in a circuit, multiply them together to get the power, and work out what your appliances cost to run.
