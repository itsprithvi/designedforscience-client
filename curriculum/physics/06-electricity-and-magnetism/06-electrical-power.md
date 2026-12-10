---
id: electrical-power
module: 06-electricity-and-magnetism
title: Electrical power, units and your bill
summary: A geyser's label says 230 V and 2000 W. From those two numbers, work out the current in its cable, why its cord must be thick, and what it adds to the monthly bill.
level: beginner
minutes: 10
requires: [resistance-and-ohms-law, power]
curricula: [CBSE 10, ICSE 10, TN 10, IGCSE]
---

# Electrical power, units and your bill

## Why this matters

Every appliance has a label with two numbers: a voltage (230 V in India) and a power in watts. Those two numbers tell you how much current it pulls through the wires, how hot those wires get, and what it costs to run each month. This lesson links volts, amperes and watts, and turns them into rupees.

## Goals

1. Work out electrical power with $P = V \times I$, and see why it is true (ticks at step 2)
2. Find the current an appliance draws from the 230 V mains, $I = P \div V$ (ticks at step 3)
3. Use $P = I^2 R$ and $P = V^2 \div R$, and explain why bigger currents heat wires much more (ticks at step 6)
4. Work out a month's units (kWh) and the bill in rupees from a list of appliances (ticks at step 8)

## Misconceptions this lesson fixes

- **An appliance uses up current** → 2 A flows in and 2 A flows out; what the bulb takes is energy, 6 J from each coulomb (step 2).
- **A more powerful appliance has more resistance** → on the same 230 V the 2000 W geyser has about 26 Ω and the 1000 W iron about 53 Ω (step 4).
- **Twice the current makes twice the heat in a wire** → heating goes as $I^2$: 8 A heats the cord four times as much as 4 A (step 6).
- **Lights and fans run up the bill** → over a month the AC, the geyser and other heating or cooling appliances use far more units (step 8).

## Metrics (HUD)

| key   | label       | meaning                                  |
| ----- | ----------- | ---------------------------------------- |
| P     | Power       | energy moved each second, W              |
| I     | Current     | current through the appliance or wire, A |
| units | Units (kWh) | energy used, in kilowatt-hours ("units") |
| cost  | Cost        | money for those units at ₹8 a unit       |

Checked values (python3). Bulb: $6\ \text{V} \times 2\ \text{A} = 12$ W. Mains 230 V; $I = P \div 230$: LED 10 W → 0.0435 A (≈ 0.043 A), fan 75 W → 0.326 A (≈ 0.33 A), iron 1000 W → 4.35 A (≈ 4.3 A), geyser 2000 W → 8.70 A (≈ 8.7 A); geyser ÷ LED = 200. Resistance: $230 \div 8.7 = 26.4$ (≈ 26 Ω); $230 \div 4.3 = 53.5$ (≈ 53 Ω); exactly $V^2 \div P$: $52\,900 \div 2000 = 26.45$ Ω and $52\,900 \div 1000 = 52.9$ Ω. Cord 0.2 Ω, $P = 0.2 I^2$: 2 A → 0.8 W, 4 A → 3.2 W, 6 A → 7.2 W, 8 A → 12.8 W, 10 A → 20 W, 12 A → 28.8 W, 14 A → 39.2 W, 16 A → 51.2 W. Geyser + iron: $8.70 + 4.35 = 13.04$ A (≈ 13 A), $0.2 \times 13.04^2 = 34.0$ W. Day: LEDs $0.06 \times 5 = 0.3$, fans $0.15 \times 8 = 1.2$, fridge $0.15 \times 8 = 1.2$, TV $0.1 \times 4 = 0.4$, geyser $2 \times 0.5 = 1.0$; total 4.1 kWh; month $4.1 \times 30 = 123$ units; $123 \times 8 = $ ₹984. Geyser alone 30 units, ₹240. AC 1.5 kW for h hours a day adds $45h$ units: 0 h → 123 units ₹984; 2 h → 213, ₹1704; 4 h → 303, ₹2424; 6 h → 393, ₹3144; 8 h → 483, ₹3864. AC 1 h = 1.5 kWh = 10 W LED for 150 h. Monthly units: LEDs 9, fans 36, fridge 36, TV 12, geyser 30, AC 180 at 4 h. Practice: $3 \times 0.5 = 1.5$ W; $1000 \div 230 = 4.35$ A; $230 \div 46 = 5$ A, $230 \times 5 = 1150$ W; $4^2 \times 0.5 = 8$ W, $8^2 \times 0.5 = 32$ W; $1.5 \times 6 \times 30 = 270$ units, $270 \times 8 = $ ₹2160.

## Storyboard

### Step 1 · The geyser · problem

**Title:** What does a geyser cost to run?

**Scene:** Left: a wall socket (`rect` plate x 60–180, y 160–320, three holes as `counter`s, a switch `rect`), labelled "230 V socket". A cable (open `polygon`) runs to a geyser (tall `rect` tank x 300–440, y 90–320, with two pipes underneath), labelled "geyser". Right: a `panel` titled "Rating plate": "Water heater (geyser)", "230 V ~ 50 Hz", "2000 W". Under it, in tone `unknown`: "Current: ? A" and "30 minutes a day for a month: ₹ ?". At the top: "How much current, and how much money?".

**Body:**

Ananya's family heats bath water with a <b>geyser</b>, an electric water heater. Its rating plate says <b>230 V, 2000 W</b>. It runs for 30 minutes every morning.

How much current flows through its cable? And what does it add to the electricity bill each month?

**Callout (concept):** The mains supply in Indian homes is 230 V. The "~" means alternating current, which goes back and forth 50 times a second (50 Hz). A later lesson explains it; for power, 230 V works like any other voltage.

**Changes:** `+ wall socket and cable` · `+ geyser with its rating plate` · `+ the two questions`

**Metrics:** P = 2000 W · I = ? · units = ? · cost = ?

### Step 2 · Volts times amps · derive

**Title:** Power = voltage × current

**Scene:** The socket and geyser go. Left: a circuit (x 80–420, y 150–340): a 6 V cell on the bottom wire ("6 V"), a glowing bulb on the top wire, an ammeter on the right wire reading "2 A" (tone `blue`). Right: a `panel` (x 490, w 280) titled "Each second": "Current 2 A: 2 C pass", "Voltage 6 V: 6 J from each C", "Energy: $2 \times 6 = 12$ J", "$P = V \times I = 12$ W", "$\tfrac{\text{J}}{\text{C}} \times \tfrac{\text{C}}{\text{s}} = \tfrac{\text{J}}{\text{s}} = \text{W}$" (the $P = V \times I$ line highlighted).

**Body:**

Start small: a bulb on a 6 V cell, with 2 A flowing. <b>Voltage</b> is the energy each coulomb carries: 6 V means 6 J for every coulomb. <b>Current</b> is how many coulombs pass each second: 2 A means 2 C every second.

So every second, 2 coulombs each give the bulb 6 J: $2 \times 6 = 12$ J every second, which is 12 W. That is the rule: <b>power = voltage × current</b>, $P = V \times I$.

**Callout (warn):** The bulb doesn't use up current: 2 A flows in and 2 A flows out. What it takes is energy, 6 J from each coulomb that passes.

**Changes:** `− socket and geyser` · `+ 6 V cell, bulb and ammeter` · `+ panel: energy each second`

**Metrics:** P = 12 W (bulb) · I = 2 A (bulb) · units = ? · cost = ?

### Step 3 · Current from the mains · explore

**Title:** Which appliances pull big currents?

**Scene:** The circuit and panel go. At the top, the appliance and its power in big `text` ("Geyser: 2000 W"), and under it the working: "$I = P \div V = 2000 \div 230 \approx 8.7$ A". In the middle, a current bar (outline `rect` x 100–700, y 270–304, 60 units per ampere; filled `rect` in tone `accent`), "current" at its left above, ticks "0 A" to "10 A" under it, and a dashed line at 6 A labelled "6 A socket". A caption at the bottom. A `toggle` picks the appliance:

- **LED bulb, 10 W:** $10 \div 230 \approx 0.043$ A. Caption: "A tiny current".
- **Ceiling fan, 75 W:** $75 \div 230 \approx 0.33$ A. Caption: "Still well under 1 A".
- **Iron, 1000 W:** $1000 \div 230 \approx 4.3$ A. Caption: "A heater: several amperes".
- **Geyser, 2000 W:** $2000 \div 230 \approx 8.7$ A. Caption: "Over 6 A: it needs the 16 A power socket".

**Body:**

Turn $P = V \times I$ round to find the current: $I = P \div V$. Every appliance at home gets the same 230 V, so <b>the more power, the more current</b>.

Try each one. The geyser draws $2000 \div 230 \approx 8.7$ A, which answers the first question. That is 200 times the LED bulb's current.

**Callout (tip):** Heaters such as geysers, irons and room heaters pull the biggest currents. They plug into the big 16 A power socket, with thicker wires; the small 6 A socket is for lamps, fans and chargers. (Older sockets are marked 15 A and 5 A.)

**Changes:** `− circuit and panel` · `+ appliance, its power and its current` · `+ current bar with the 6 A mark` · `+ switch between four appliances`

**Metrics:** P = 10 W · I = 0.043 A · units = ? · cost = ? (fan: 75 W, 0.33 A; iron: 1000 W, 4.3 A; geyser: 2000 W, 8.7 A)

**Interaction:** `toggle`: "LED bulb", "Fan", "Iron", "Geyser" (starts on LED bulb). The name, the working, the bar, the caption and the metrics update.

### Step 4 · Geyser or iron? · predict

**Title:** Which has the bigger resistance?

**Scene:** The bar goes. Two heating elements (zigzag open `polygon`s, tone `error`) side by side, centred at x 220 and x 580, y 200, with lead wires. Above each: "Geyser element" / "Iron element" and "2000 W on 230 V" / "1000 W on 230 V". Under each: "8.7 A" / "4.3 A" (tone `blue`) and "R = ?" (tone `unknown`). After the reveal: "R ≈ 26 Ω" and "R ≈ 53 Ω" (tone `result`), and under them the working "$230 \div 8.7 \approx 26\ \Omega$" and "$230 \div 4.3 \approx 53\ \Omega$".

**Body:**

The geyser's heating element turns 2000 W into heat; the iron's turns 1000 W. Both run on 230 V. Which element has the bigger resistance?

After the reveal:

<b>The iron's element has the bigger resistance.</b> Ohm's law, $R = V \div I$, gives $230 \div 8.7 \approx 26$ Ω for the geyser and $230 \div 4.3 \approx 53$ Ω for the iron.

On a fixed voltage, a smaller resistance lets more current through, and more current means more power. So the more powerful heater has the smaller resistance.

**Changes:** `− current bar` · `+ geyser and iron heating elements` · `~ (after you answer) R ≈ 26 Ω and R ≈ 53 Ω`

**Metrics:** P = 2000 W and 1000 W · I = 8.7 A and 4.3 A · units = ? · cost = ?

**Interaction:** `predict`: "Which heating element has the bigger resistance?" Choices: (a) "The geyser's: more power needs more resistance" (b) "The iron's" ✔ (c) "They are the same: both run on 230 V". Hint for (a): "On the same 230 V, a bigger resistance lets less current through, and less current means less power." Hint for (c): "The voltage is the same, but the currents are not: 8.7 A and 4.3 A. Ohm's law says $R = V \div I$."

### Step 5 · Heat in a resistance · derive

**Title:** Two more ways to write power

**Scene:** The two elements go. Left: a `panel` (x 30, y 90, w 420) titled "Power and resistance": "$P = V \times I$ and $V = I \times R$", "$P = (I \times R) \times I = I^2 R$", "$P = V \times \dfrac{V}{R} = \dfrac{V^2}{R}$", "Geyser: $R = \dfrac{V^2}{P} = \dfrac{52\,900}{2000} \approx 26\ \Omega$". Right: the geyser element (zigzag, tone `error`, centre (620, 230)) with three wavy heat lines rising above it, "26 Ω" above and "8.7 A" (tone `blue`) beside its lead; under it "heat each second: $I^2 R$".

**Body:**

Mix $P = V \times I$ with Ohm's law, $V = I \times R$. Put $I \times R$ in place of $V$ and you get $P = I^2 R$. Put $V \div R$ in place of $I$ and you get $P = V^2 \div R$.

All three give the same power, so use the one that fits what you know. $P = I^2 R$ is <b>the heat made each second</b> in any resistance carrying a current. In a geyser element you want that heat; in a cable it is wasted.

**Callout (concept):** Current heating a resistance is called the heating effect of current (or Joule heating). It is what warms geysers, irons, toasters and the filament of an old bulb.

**Changes:** `− the two elements` · `+ panel: $P = I^2 R$ and $P = V^2 \div R$` · `+ glowing geyser element`

**Metrics:** P = 2000 W · I = 8.7 A · units = ? · cost = ?

### Step 6 · A hot cord · explore

**Title:** Double the current, four times the heat

**Scene:** The panel and element go. Left: an extension board (`rect` with three sockets) and its cord (thick open `polygon`) to a wall plug; the cord's colour warms from grey (under 5 W) to orange (under 20 W) to red. Under it: "cord: 0.2 Ω" and the working "$P = I^2 R = 4^2 \times 0.2 = 3.2$ W". Right: `axes` (x 470–760, y 70–350): current 0–16 A, heat in cord 0–60 W, with the `plot` of $P = 0.2 I^2$ and a `point` at the chosen current.

**Body:**

An extension cord has a small resistance, about 0.2 Ω for its two wires together. Drag the current up. The heat in the cord is $P = I^2 R$, so <b>doubling the current makes four times the heat</b>: 4 A gives 3.2 W, 8 A gives 12.8 W, 16 A gives 51.2 W.

Fifty watts spread along a thin, coiled-up cord is enough to make it hot and soften its plastic.

**Callout (warn):** Don't plug a geyser and an iron into one extension board. Their currents add, $8.7 + 4.3 \approx 13$ A, and the heat in the cord jumps to about 34 W. Fuses and MCBs (miniature circuit breakers) cut off the supply when the current gets too big.

**Changes:** `− panel and element` · `+ extension board and cord` · `+ graph of heat against current` · `+ current slider`

**Metrics:** P = 3.2 W (heat in cord) · I = 4 A · units = ? · cost = ? (live: 8 A → 12.8 W; 16 A → 51.2 W)

**Interaction:** `slider`: current, 2 to 16 A in steps of 2 (starts at 4 A). The point on the graph, the working, the cord's colour, P and I update live.

### Step 7 · A month of units · technique

**Title:** Adding up a month's electricity

**Scene:** The board and graph go. Left: a `table` (x 30, y 80): "Appliance | Power | Hours a day | kWh a day"; "6 LED bulbs | 60 W | 5 h | 0.3"; "2 fans | 150 W | 8 h | 1.2"; "Fridge | 150 W | 8 h | 1.2"; "TV | 100 W | 4 h | 0.4"; "Geyser | 2000 W | 0.5 h | 1.0"; "Total | | | 4.1" (geyser row highlighted). Right: a `panel` (x 500, w 278) titled "This month": "Each day: 4.1 kWh", "Month: $4.1 \times 30 = 123$ kWh", "Rate: ₹8 a unit", "Bill: 123 × ₹8 = ₹984" (last line highlighted). Under the table: "geyser alone: 30 units, ₹240 a month" (tone `result`).

**Body:**

The meter counts <b>units</b>: kilowatt-hours. For each appliance, energy = power in kW × hours. The geyser: $2\ \text{kW} \times 0.5\ \text{h} = 1$ kWh a day. In 30 days that is 30 units, so at ₹8 a unit it adds <b>₹240 a month</b>, the answer to the second question.

Do the same for every row and add: 4.1 kWh a day, $4.1 \times 30 = 123$ units in a month. The bill is $123 \times 8 = $ <b>₹984</b>.

**Callout (tip):** Real bills often charge more per unit as you use more (called slabs), and add a fixed charge. Look at your own bill. Here one rate, ₹8 a unit, keeps the sums clear.

**Changes:** `− board and graph` · `+ table of appliances and their daily units` · `+ panel: the month's bill`

**Metrics:** P = 2000 W (geyser) · I = 8.7 A (geyser) · units = 123 kWh · cost = ₹984

### Step 8 · Add an AC · explore

**Title:** What one air conditioner does to the bill

**Scene:** The table and panel go. Six horizontal bars of units in a month (`rect`s from x 185, 300 units long = 360 units), with names at the left and values at the right: "6 LED bulbs 9", "2 fans 36", "Fridge 36", "TV 12", "Geyser 30" (tone `teal`), "AC 180" (tone `error`). Right: "Units: 303" and "Bill: ₹2424" (tone `result`), and "AC alone: 180 units". At the bottom: "Heating and cooling use the most energy".

**Body:**

Summer comes and the family runs a 1.5 kW air conditioner. Drag the hours it runs each day. Each hour a day adds $1.5 \times 30 = 45$ units a month.

At 4 hours a day the AC uses 180 units, more than everything else put together. <b>Appliances that heat or cool</b> (ACs, geysers, irons) use the most energy; lights and fans cost little.

**Callout (insight):** Running a 1.5 kW AC for one hour uses as much energy as a 10 W LED bulb left on for 150 hours. To cut a bill, look at power × hours.

**Changes:** `− table and panel` · `+ bars of each appliance's units` · `+ an AC with an hours slider`

**Metrics:** P = 1500 W (AC) · I = 6.5 A (AC) · units = 303 kWh · cost = ₹2424 (live: 0 h → 123 kWh, ₹984; 8 h → 483 kWh, ₹3864)

**Interaction:** `slider`: AC hours a day, 0 to 8 in steps of 1 (starts at 4). The AC bar, its value, the totals, units and cost update live.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The bars go. A `panel` of rules in the middle (x 160, w 480): "$P = V \times I$", "Current from the mains: $I = P \div V$", "$P = I^2 R = \dfrac{V^2}{R}$", "Units (kWh) = kW × hours", "Bill = units × rate". Under the panel: "Geyser: 8.7 A, ₹240 a month" (tone `result`).

**Body:**

- Electrical power is voltage × current: $P = V \times I$ (1 V × 1 A = 1 W).
- On the 230 V mains, an appliance draws $I = P \div V$: heaters draw several amperes.
- With Ohm's law, $P = I^2 R = V^2 \div R$. Double the current and a wire heats four times as much, so fuses and MCBs guard against overloads.
- The bill counts units (kWh) = power in kW × hours. Heating and cooling appliances use the most.

**Callout (next):** Next: a new kind of force. Magnets push and pull across a gap too, and electric currents turn out to make them.

**Changes:** `− bars` · `+ recap card`

**Metrics:** P = V × I · I = P ÷ V · units = kW × hours · cost = units × rate

## Recap

- $P = V \times I$, because volts are joules per coulomb and amperes are coulombs per second.
- An appliance on 230 V draws $I = P \div V$.
- $P = I^2 R = V^2 \div R$: heating grows with the square of the current.
- Units (kWh) = kW × hours; bill = units × price per unit.

## Practice

1. A torch bulb works on 3 V and takes 0.5 A. What is its power? — **Answer:** 1.5 W — _Why:_ $P = V \times I = 3 \times 0.5 = 1.5$ W.
2. A 1000 W iron runs on 230 V. What current does it draw? — **Answer:** about 4.3 A — _Why:_ $I = P \div V = 1000 \div 230 \approx 4.35$ A.
3. A room heater's element has a resistance of 46 Ω and runs on 230 V. Find the current and the power. — **Answer:** 5 A; 1150 W — _Why:_ $I = V \div R = 230 \div 46 = 5$ A; $P = V \times I = 230 \times 5 = 1150$ W (or $V^2 \div R = 52\,900 \div 46 = 1150$ W).
4. A wire of resistance 0.5 Ω carries 4 A. How much heat does it make each second? What if the current doubles to 8 A? — **Answer:** 8 W; 32 W — _Why:_ $P = I^2 R = 4^2 \times 0.5 = 8$ W; $8^2 \times 0.5 = 32$ W, four times as much.
5. A 1.5 kW AC runs 6 hours a day for 30 days. How many units does it use, and what does that cost at ₹8 a unit? — **Answer:** 270 units; ₹2160 — _Why:_ $1.5\ \text{kW} \times 6\ \text{h} = 9$ kWh a day; $9 \times 30 = 270$ units; $270 \times 8 = $ ₹2160.

## Visuals needed

- Wall socket and extension board (new, small): `rect` plates with `counter` holes; cord as a thick open `polygon` whose tone changes with heat.
- Geyser (new, small): a tall `rect` tank with two pipe `segment`s.
- `circuit` (planned for `physics-2d`): cell, bulb and ammeter as in `series-and-parallel`.
- Heating element (new, small): a zigzag open `polygon` with lead `segment`s and wavy heat lines.
- Current bar on a fixed scale with a dashed limit line: outline + filled `rect`, tick `text`.
- `axes` + `plot` + `point`: heat in the cord against current.
- `table` and `panel`: the month's appliances and bill; horizontal bars of units per appliance as `rect`s.

## Next up

`magnets-and-fields`: electricity is not the only force that acts across a gap. Magnets push and pull too, and soon you will see that currents make magnets.
