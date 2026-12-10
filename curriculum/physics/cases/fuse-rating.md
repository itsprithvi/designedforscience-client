---
id: fuse-rating
module: cases
category: home
uses: [electrical-power, current]
title: Why a heater needs a thicker wire
summary: A 2000 W room heater keeps tripping the bedroom’s 6 A circuit. Work out the current it draws, which fuse or circuit breaker it needs, and why its circuit has thicker wires.
level: beginner
minutes: 6
requires: []
---

# Why a heater needs a thicker wire

## Why this matters

Plugging the wrong appliance into the wrong socket trips switches, and swapping in a bigger fuse to stop it can start a fire inside a wall. One line, current = power ÷ voltage, tells you what each appliance needs; heat in a wire, $I^2R$, tells you why.

## Metrics (HUD)

| key | label      | meaning                                   |
| --- | ---------- | ----------------------------------------- |
| P   | Power      | the power plugged into the circuit        |
| I   | Current    | the current it draws from the 230 V mains |
| mcb | MCB needed | the smallest common MCB rating that holds |

## Storyboard

Model for the whole case: mains 230 V (Indian homes), appliances at their full rated power, MCB ratings 6 A, 10 A, 16 A and 32 A. The MCB board is a `rect` holding one MCB (a `rect` with a lever `rect`, up when on, down when tripped); the socket is a `rect` with `counter` holes; the heater is a `rect` with a zigzag element (open `polygon`, as in the electrical-power lesson), tone `error` when on and `muted` when off; wires are `segment`s. The current bar is drawn as in the electrical-power lesson, 30 scene units per ampere, with dashed limits at 6, 10 and 16 A.

### Step 1 · It keeps tripping · problem

**Title:** Why does the heater trip the switch?

**Scene:** Left: “MCB board” with a “6 A MCB”, lever down, “tripped: OFF” (tone `error`). A wire to the socket, a cable to the heater (element grey), “room heater: 2000 W, 230 V”, “current: ? A” (tone `unknown`). Bottom: “Which MCB does the heater need?”.

**Body:**

On a cold night, Meera plugs a <b>2000 W</b> room heater into a bedroom socket. A minute later the lights go out: the <b>6 A</b> circuit breaker on the board has tripped.

A circuit breaker, or MCB (miniature circuit breaker), switches off when the current is more than its rating. Which one would let the heater run?

**Callout (concept):** An MCB does the job of an old fuse, a thin wire that melts when the current is too big. An MCB can be switched back on.

**Changes:** `+ MCB board, 6 A, tripped` · `+ socket and heater` · `+ current: ? A`

**Metrics:** P = 2000 W · I = ? · mcb = ?

### Step 2 · Your guess · predict

**Title:** Which MCB?

**Scene:** As step 1.

**Body:**

The mains in Indian homes is <b>230 V</b>. MCBs for homes come in sizes such as 6 A, 10 A, 16 A and 32 A.

**Interaction:** `predict`

- Question: "What is the smallest MCB that lets the heater run?"
- "3 A: the smaller, the safer" — hint: "An MCB smaller than the current trips at once. Safe means matched to the wire, not as small as possible."
- "6 A: a heater is only one appliance" — hint: "One heater can pull more current than all the lights and fans together. Work out $I = P \div V$."
- "10 A" ✓
- "32 A: the bigger, the safer" — hint: "It would let the heater run, but it is far from the smallest. A big MCB on a thin wire lets the wire overheat before it trips."

**After the reveal:** "<b>10 A.</b> The heater draws about 8.7 A: more than 6 A, so the 6 A MCB trips, but less than 10 A. The next step works it out." The board shows a “10 A MCB”, lever up, “ON”; the element glows; “current: 8.7 A”; bottom “a 10 A MCB: the heater runs”.

**Changes:** `~ (after you answer) a 10 A MCB, heater on`

**Metrics:** P = 2000 W · I = ? · mcb = ? (after the reveal: 8.7 A · 10 A or more)

### Step 3 · Work it out · derive

**Title:** Current = power ÷ voltage

**Scene:** − the board and heater. Left: `panel` “The heater’s current”: “$I = \dfrac{P}{V} = \dfrac{2000}{230} \approx 8.7$ A”, “units: W ÷ V = (J/s) ÷ (J/C) = C/s = A”, “8.7 A > 6 A: trips”, “8.7 A < 10 A: holds”. Right: `table` “MCB | with 8.7 A”: 6 A trips; 10 A holds; 16 A holds. Bottom: “pick an MCB just above the current”.

**Body:**

Power = voltage × current, so current = power ÷ voltage: $I = 2000 \div 230 \approx 8.7$ A. Every second, 8.7 coulombs of charge flow through the heater.

8.7 A is more than 6 A, so the 6 A MCB trips. A <b>10 A</b> MCB is the smallest that holds; a 16 A power circuit works too.

**Changes:** `− the board and heater` · `+ the working` · `+ table of MCBs`

**Metrics:** P = 2000 W · I = 8.7 A · mcb = 10 A or more

### Step 4 · Add more · explore

**Title:** Drag the power

**Scene:** “plugged in: … W” and “$I = P \div V = … \div 230 \approx …$ A” at the top. The current bar (0–20 A) with dashed limits “6 A”, “10 A”, “16 A”. Below: “6 A MCB: trips/holds”, “10 A MCB: …”, “16 A MCB: …” (tone `error` for trips, `result` for holds).

**Body:**

Everything on one circuit adds up. Drag the total power plugged in, from a 500 W mixer up to a heater and a 2000 W kettle together.

Each 1000 W adds about 4.3 A. Above about 1380 W a 6 A circuit trips; above about 2300 W a 10 A one does; 16 A lasts until about 3680 W.

**Interaction:** `slider` power plugged in, 500 to 4000 W, step 500, start 2000. Bar, working, verdicts and metrics update.

| W   | 500 | 1000 | 1500 | 2000 | 2500 | 3000 | 3500 | 4000 |
| --- | --- | ---- | ---- | ---- | ---- | ---- | ---- | ---- |
| A   | 2.2 | 4.3  | 6.5  | 8.7  | 10.9 | 13.0 | 15.2 | 17.4 |

**Changes:** `− the working` · `+ current bar with three MCB limits` · `+ power slider`

**Metrics:** P = live · I = live · mcb = live (“more than 16 A” at 4000 W)

### Step 5 · A thicker wire · insight

**Title:** The MCB protects the wire

**Scene:** − the bar and slider. Left: a thin wire (`rect` 8 tall, tone `error`) “thin wire, made for 6 A”, “at 8.7 A: 2.1 times the heat”; a thick wire (`rect` 24 tall, tone `accent`) “thicker wire, made for 16 A”, “less resistance: stays cool”. Right: `panel` “Heat in the wire”: “heat in a wire: $P = I^2 R$”, “at 6 A: $6^2 R = 36R$”, “at 8.7 A: $8.7^2 R = 75.7R$”, “$75.7 \div 36 = 2.1$ times the heat”, “thicker wire: smaller $R$”.

**Body:**

Every wire has a little resistance, so a current heats it: $P = I^2 R$. The 6 A circuit has thin wire, chosen to stay cool at 6 A. At 8.7 A it would make <b>2.1 times the heat</b>.

A thicker wire has less resistance, so it stays cool with a bigger current. That is why heater, geyser and kettle sockets are on circuits with <b>thicker wires</b> and bigger MCBs.

**Callout (warn):** Never fit a bigger fuse or MCB to stop it tripping. Its rating is matched to the wire: a bigger one would let a thin wire overheat inside the wall before it switched off.

**Changes:** `− the bar and slider` · `+ thin and thick wires` · `+ heat in the wire`

**Metrics:** P = 2000 W · I = 8.7 A · mcb = 10 A or more

### Step 6 · Recap · recap

**Title:** Recap

**Scene:** The heater running on its 10 A circuit, as after the reveal in step 2.

**Body:**

- Current = power ÷ voltage: a 2000 W heater on 230 V draws about 8.7 A.
- An MCB or fuse switches off when the current is more than its rating: 6 A trips, 10 A holds.
- Appliances on one circuit add up their currents.
- Heat in a wire is $I^2 R$, so big currents need thicker wires, and the MCB is matched to the wire.
- Physics used: electrical power; current.

**Callout (insight):** Before plugging in a heater, iron or kettle, read its power and work out $P \div 230$. Anything over about 6 A belongs on a power socket.

**Changes:** `− the wires` · `+ the heater on its 10 A circuit`

**Metrics:** P = 2000 W · I = 8.7 A · mcb = 10 A or more

## Visuals needed

- MCB board, socket, heater and wires from math-2d `rect`, `counter`, `polygon` and `segment`; the current bar as in the electrical-power lesson.

## Numbers (checked with python3)

- $2000 / 230 = 8.70$ A. Limits: $6 \times 230 = 1380$ W, $10 \times 230 = 2300$ W, $16 \times 230 = 3680$ W.
- Slider: $P / 230$ for 500–4000 W as in the table; 1000 W adds 4.35 A.
- Heat ratio $(8.70 / 6)^2 = 2.10$; $8.7^2 = 75.7$, $75.7 / 36 = 2.1$.
