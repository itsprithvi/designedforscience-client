---
id: power
module: 03-energy
title: 'Power: how fast energy moves'
summary: Two friends climb the same stairs, one walking and one running. They do exactly the same work, so why is one of them far more out of breath?
level: beginner
minutes: 9
requires: [work]
curricula: [CBSE 9, ICSE 10, TN 9, IGCSE, CBSE 11]
---

# Power: how fast energy moves

## Why this matters

Running up the stairs leaves you out of breath; walking up the same stairs doesn't. You lifted yourself the same height both times, so the work was the same. What changed is how fast you did it. That rate is called power, and it is the number printed on every bulb, fan, kettle and car engine, and the reason your electricity bill counts "units".

## Goals

1. Explain why the same climb takes the same work, fast or slow (ticks at step 2)
2. Work out power with $P = \dfrac{E}{t}$, in watts (ticks at step 3)
3. Use kilowatts, and know what horsepower means (ticks at step 5)
4. Work out energy in kilowatt-hours from power and time (ticks at step 6)

## Misconceptions this lesson fixes

- **Doing it faster means doing more work** → walking and running up the same stairs both take 3000 J; only the time changes (step 2).
- **Taking longer means doing more work** → Meera spends 20 s on the stairs, but her work is still 3000 J (step 2).
- **Power and energy are the same thing** → a 2000 W kettle for 3 minutes and a 10 W bulb for 10 hours move the same energy, 0.1 kWh (step 7).
- **kW and kWh are the same** → kW is a power (how fast), kWh is an energy (how much) (step 6).

## Metrics (HUD)

| key  | label         | meaning                                    |
| ---- | ------------- | ------------------------------------------ |
| work | Work (each)   | energy each climber moves up the stairs, J |
| pM   | Meera's power | joules Meera moves each second, in W       |
| pK   | Kabir's power | joules Kabir moves each second, in W       |

Checked numbers (python3). Each climber weighs 500 N; the stairs rise 6 m. Work $= 500 \times 6 = 3000$ J each. Meera walks, 20 s: $3000 \div 20 = 150$ W. Kabir runs, 6 s: $3000 \div 6 = 500$ W. Slider (time 4 to 30 s): 4 s → 750 W, 10 s → 300 W, 30 s → 100 W, 7 s → 428.6 W (shown as ≈ 429 W). Horsepower: 1 hp = 745.7 W, about 750 W; $75\,000 \div 745.7 = 100.6$, so 75 kW ≈ 100 hp. 1 kWh $= 1000 \times 3600 = 3\,600\,000$ J. Bill: 120 units × ₹8 = ₹960. Kettle: $2000 \times 180 = 360\,000$ J $= 2\ \text{kW} \times 0.05\ \text{h} = 0.1$ kWh. LED bulb: $10 \times 36\,000 = 360\,000$ J $= 0.01\ \text{kW} \times 10\ \text{h} = 0.1$ kWh. Each costs $0.1 \times 8 = $ ₹0.80. Scene scale: stairs 12 steps of 20 units (0.5 m each), 40 units per metre; ground at y 400, top landing at y 160.

## Storyboard

### Step 1 · Up the stairs · problem

**Title:** Same stairs, two speeds

**Scene:** Left: a staircase (`polygon`, 12 steps, x 110–326, from the ground at y 400 up to a landing at y 160 that runs to x 420), a ground line (`segment`) and a height marker (`segment` with arrows at both ends, x 435, y 160–400) with "6 m" beside it. Two climbers (`counter`, style `person`) stand on the ground at the foot of the stairs: Meera (tone `teal`) and Kabir (tone `accent`), with their names under them. Right: a `table`: "| Meera | Kabir", "Weight | 500 N | 500 N", "Climb | 6 m | 6 m", "Time | 20 s | 6 s", "Work | ? | ?", "Power | ? | ?" (the question marks in tone `unknown`).

**Body:**

Meera and Kabir weigh the same, 500 N each. They climb the same stairs, 6 m up to the second floor. Meera walks up in 20 s. Kabir races up in 6 s.

At the top, Kabir is puffing hard and Meera isn't. Did Kabir do more work? And if not, what was different?

**Changes:** `+ staircase, 6 m high` · `+ Meera and Kabir at the bottom` · `+ table of their climbs`

**Metrics:** work = ? · pM = ? · pK = ?

### Step 2 · Who works harder? · predict

**Title:** Who did more work?

**Scene:** As step 1. After the answer: both climbers slide up to the top landing, and the "Work" row fills in: "3000 J", "3000 J" (tone `result`).

**Body:**

Remember: <b>work</b> is force × distance, the energy a force moves. To climb, each of them pushes up with a force equal to their weight, 500 N, through 6 m. Who did more work?

After the reveal:

<b>They did the same work:</b> $500\ \text{N} \times 6\ \text{m} = 3000\ \text{J}$ each. Work depends on the force and the distance, and the clock isn't in the formula.

Each of them moved 3000 J into their gravitational store. Kabir moved it much faster. That difference is what made him puff.

**Changes:** `~ (after you answer) climbers move to the top` · `~ (after you answer) work row: 3000 J each`

**Metrics:** work = ? · pM = ? · pK = ? (after the answer: work = 3000 J)

**Interaction:** `predict`: "Who did more work climbing the stairs?" Choices: (a) "Kabir: running is harder work" (b) "Meera: she spent longer on the stairs" (c) "They did the same work" ✔ (d) "Neither: they ended up standing still". Hint for (a): "Running feels harder, but work is force × distance. Both pushed with 500 N through 6 m." Hint for (b): "Time isn't part of work. Work is force × distance, and both used the same force over the same distance." Hint for (d): "Work depends on the force and how far it moves, not on how fast you go at the end. Both rose 6 m."

### Step 3 · Joules per second · derive

**Title:** Power is energy per second

**Scene:** Both climbers at the top. The table is replaced by a `panel` titled "Joules each second": "Meera: $3000\ \text{J} \div 20\ \text{s} = 150$ J/s", "Kabir: $3000\ \text{J} \div 6\ \text{s} = 500$ J/s", "$P = \dfrac{E}{t}$", "1 J/s = 1 watt (W)". Under the panel: `text` "150 W" (tone `teal`) and "500 W" (tone `accent`) side by side.

**Body:**

Share each climb out over its seconds. Meera moved 3000 J in 20 s: $3000 \div 20 = 150$ J every second. Kabir moved 3000 J in 6 s: <b>500 J every second</b>.

The energy moved each second is called <b>power</b>: $P = \dfrac{E}{t}$, where $E$ is the energy moved (or work done) and $t$ is the time. Joules ÷ seconds gives joules per second, called <b>watts</b> (W). Meera's power was 150 W; Kabir's was 500 W.

**Callout (tip):** Many books write $P = \dfrac{W}{t}$, with $W$ for work done. Work done is energy moved, so it is the same rule. Don't confuse that letter $W$ with the unit W (watt).

**Changes:** `− table` · `+ power worked out for each`

**Metrics:** work = 3000 J · pM = 150 W · pK = 500 W

### Step 4 · Faster or slower · explore

**Title:** Change the time, change the power

**Scene:** Meera goes; Kabir stays at the top. The panel is replaced by a readout `text` "$P = 3000\ \text{J} \div 10\ \text{s} = 300\ \text{W}$" and two bars (outline `rect` 280 wide, x 490–770, with a filled `rect` inside): "Time" (tone `blue`, 280 units = 30 s) and "Power" (tone `accent`, 280 units = 800 W), each with its value at the right end. A slider sets Kabir's time.

**Body:**

Kabir climbs again, and you choose his time. Drag the slider. The work stays 3000 J every time.

<b>Less time means more power.</b> Halve the time and the power doubles: 10 s gives 300 W, 5 s gives 600 W. Take 30 s and he needs only 100 W.

**Changes:** `− Meera` · `− panel` · `+ time slider and two bars`

**Metrics:** work = 3000 J · pM = 150 W · pK = 300 W (live: 4 s → 750 W; 30 s → 100 W)

**Interaction:** `slider`: "Kabir's time (s)", 4 to 30 in steps of 1, starts at 10. The readout, both bars and pK update live (rounded to the nearest watt, with "≈" when not exact).

### Step 5 · Watts around you · insight

**Title:** Watts all around you

**Scene:** The stairs, Kabir and the bars go. In the middle a `table`: "Thing | Power | Each second", "LED bulb | 10 W | 10 J", "Ceiling fan | 75 W | 75 J", "Meera walking up | 150 W | 150 J", "Kabir running up | 500 W | 500 J", "Electric kettle | 2 kW | 2000 J". Under it: `text` "1 kW = 1000 W".

**Body:**

Every electrical thing has its power printed on it. A watt is small: one joule every second. So big powers use the <b>kilowatt</b> (kW): 1 kW = 1000 W.

A kettle at 2 kW moves 2000 J into the water every second, four times Kabir's sprint. A 10 W LED bulb moves 10 J each second.

**Callout (concept):** Engines are often rated in horsepower (hp). 1 hp is about 750 W. James Watt chose it to compare his steam engines with the horses they replaced. A small car engine of 75 kW is about 100 hp.

**Changes:** `− stairs and bars` · `+ table of everyday powers`

**Metrics:** work = 3000 J · pM = 150 W · pK = 500 W

### Step 6 · Your electricity bill · derive

**Title:** What your electricity bill counts

**Scene:** The table goes. Left: a `panel` titled "Electricity bill": "Units used: 120 kWh", "Rate: ₹8 per unit", "To pay: ₹960". Right: a `panel` titled "One kilowatt-hour": "$P = \dfrac{E}{t}$, so $E = P \times t$", "1 kW for 1 hour = 1 kWh", "$= 1000\ \text{W} \times 3600\ \text{s}$", "$= 3\,600\,000\ \text{J}$".

**Body:**

The electricity company sells you energy, not power. If power is energy ÷ time, then <b>energy = power × time</b>: $E = P \times t$.

Joules are tiny, so the bill uses a bigger unit: the <b>kilowatt-hour</b> (kWh), often called a "unit". It is the energy a 1 kW appliance moves in 1 hour: $1000\ \text{W} \times 3600\ \text{s} = 3\,600\,000$ J.

This home used 120 units. At ₹8 per unit, the bill is $120 \times 8 = $ ₹960.

**Callout (warn):** A kilowatt (kW) is a power: how fast energy moves. A kilowatt-hour (kWh) is an energy: how much moved. They are different things, and the bill charges for kWh.

**Changes:** `− table` · `+ electricity bill` · `+ what one kWh is`

**Metrics:** work = 3000 J · pM = 150 W · pK = 500 W

### Step 7 · Kettle or bulb? · predict

**Title:** Which uses more energy?

**Scene:** The panels go. Left: a kettle (`polygon` body, spout and handle, tone `teal`) with `text` "Kettle: 2000 W" and "on for 3 minutes". Right: an LED bulb (`circle` globe, `rect` base and chip) with "LED bulb: 10 W" and "on for 10 hours". After the answer: under each, "0.1 kWh" (tone `result`), and between them "=".

**Body:**

You boil a 2000 W kettle for 3 minutes. Your neighbour leaves a 10 W LED bulb on for 10 hours. Which uses more energy?

After the reveal:

<b>They use the same.</b> Kettle: $2\ \text{kW} \times 0.05\ \text{h} = 0.1$ kWh (3 minutes is 0.05 hours). Bulb: $0.01\ \text{kW} \times 10\ \text{h} = 0.1$ kWh.

The kettle moves energy 200 times as fast, but for one two-hundredth of the time. At ₹8 per unit, each costs 80 paise.

**Changes:** `− bill` · `+ kettle and bulb` · `~ (after you answer) + 0.1 kWh under each`

**Metrics:** work = 3000 J · pM = 150 W · pK = 500 W

**Interaction:** `predict`: "Which uses more energy?" Choices: (a) "The kettle: it has much more power" (b) "The bulb: it is on for much longer" (c) "Both use the same energy" ✔. Hint for (a): "Power is how fast, not how much. The kettle is fast but only runs for 3 minutes. Work out power × time for each." Hint for (b): "Time matters, but so does power: the kettle is 200 times as powerful. Work out power × time for each."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The kettle and bulb go. The stairs come back with Meera and Kabir at the top, beside a `panel` of rules.

**Body:**

- <b>Power</b> is how fast energy moves: $P = \dfrac{E}{t}$.
- It is measured in <b>watts</b>: 1 W = 1 J every second. 1 kW = 1000 W.
- The same job done faster takes the <b>same work</b> but more power.
- Energy = power × time. A bill counts <b>kilowatt-hours</b>: 1 kWh = 3 600 000 J.
- 1 horsepower is about 750 W.

**Callout (next):** Next: an old 60 W bulb gives no more light than a 10 W LED. Where do the other 50 watts go? That is efficiency.

**Changes:** `− kettle and bulb` · `+ stairs and climbers` · `+ recap card`

**Metrics:** work = 3000 J · pM = 150 W · pK = 500 W

## Recap

- Power = energy moved ÷ time taken: $P = \dfrac{E}{t}$ (or $\dfrac{W}{t}$ with $W$ = work done).
- 1 watt = 1 joule per second; 1 kW = 1000 W; 1 hp ≈ 750 W.
- Same work done faster = more power.
- Energy = power × time; 1 kWh = 3 600 000 J, the "unit" on a bill.

## Practice

1. A motor does 600 J of work in 3 s. What is its power? — **Answer:** 200 W — _Why:_ $P = 600\ \text{J} \div 3\ \text{s} = 200$ W.
2. A 100 W bulb is on for 10 s. How much energy does it move? — **Answer:** 1000 J — _Why:_ $E = P \times t = 100\ \text{W} \times 10\ \text{s} = 1000$ J.
3. An electric iron is rated 2.5 kW. What is that in watts, and how many joules does it move each second? — **Answer:** 2500 W; 2500 J each second — _Why:_ 1 kW = 1000 W, and 1 W = 1 J each second.
4. A 1.5 kW air conditioner runs for 4 hours. How many units (kWh) does it use, and what does that cost at ₹8 per unit? — **Answer:** 6 kWh, ₹48 — _Why:_ $1.5\ \text{kW} \times 4\ \text{h} = 6$ kWh; $6 \times 8 = 48$.
5. Priya weighs 600 N and climbs a 4 m rope in 8 s. Her friend weighs 400 N and climbs the same rope in 5 s. Who has more power? — **Answer:** the friend: 320 W against Priya's 300 W — _Why:_ Priya: $600 \times 4 = 2400$ J, $2400 \div 8 = 300$ W. Friend: $400 \times 4 = 1600$ J, $1600 \div 5 = 320$ W. Priya does more work, but her friend does it faster.

## Visuals needed

- `surface` / staircase (future kit `physics-2d`): 12 steps from the ground to a landing; until then a stepped `polygon`, a ground `segment` and a height marker `segment`.
- `body` (future kit): climbers as `counter` style `person`, sliding from the bottom to the top landing between steps (stable ids).
- Bars for time and power on fixed scales: outline + filled `rect` + `text`, as in the energy bars of `what-is-energy`.
- `table`: the two climbs; everyday powers.
- `panel`: power worked out; electricity bill; one kilowatt-hour; recap.
- Kettle (new, small): `polygon` body, spout and handle. Bulb (new, small): `circle` globe, `rect` base, and a `rect` LED chip inside.

## Next up

`efficiency`: power tells you how fast energy goes in; efficiency tells you how much of it comes out as something useful.
