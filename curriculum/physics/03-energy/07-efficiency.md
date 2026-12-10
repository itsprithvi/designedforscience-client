---
id: efficiency
module: 03-energy
title: 'Efficiency: where the wasted energy goes'
summary: An old 60 W bulb and a 10 W LED give the same light. Follow the energy through each with a Sankey diagram and find out why no machine ever reaches 100%.
level: beginner
minutes: 9
requires: [conservation-of-energy, power]
curricula: [CBSE 9, ICSE 10, TN 10, IGCSE]
---

# Efficiency: where the wasted energy goes

## Why this matters

An old filament bulb marked 60 W and an LED bulb marked 10 W light a room equally well. The old bulb takes six times as much energy every second, and you pay for all of it. Where does the extra go? Efficiency tells you how much of the energy you put into a machine comes out as the thing you wanted, and why that is never all of it.

## Goals

1. Draw and read a Sankey diagram (ticks at step 2)
2. Work out efficiency as a percentage (ticks at step 3)
3. Compare the efficiency of real machines (ticks at step 5)
4. Explain why no machine is 100% efficient (ticks at step 6)

## Misconceptions this lesson fixes

- **Wasted energy is destroyed** → in the filament bulb, the 57 J that isn't light is in thermal stores: 3 J + 57 J = 60 J (step 2).
- **The same light means the same efficiency** → both bulbs give 3 J of light each second, but from 60 J and from 10 J: 5% and 30% (step 4).
- **LEDs waste nothing** → an LED still turns 7 J of every 10 J into heating; it is warm, not hot (step 4).
- **A good enough machine could be 100% efficient, or more** → anything that moves rubs, and every current warms its wires; more than 100% would mean making energy (step 6).

## Metrics (HUD)

| key    | label      | meaning                                        |
| ------ | ---------- | ---------------------------------------------- |
| input  | Energy in  | energy put in each second (total input), in J  |
| useful | Useful out | energy that comes out as what we want, in J    |
| wasted | Wasted     | energy that goes somewhere we don't want, in J |
| eff    | Efficiency | useful out ÷ energy in, as a percentage        |

Checked numbers (python3), per second. Filament bulb: 60 J in, 3 J light, 57 J heating; $3 \div 60 = 0.05 = 5\%$. LED bulb: 10 J in, 3 J light, 7 J heating; $3 \div 10 = 0.3 = 30\%$ (wrong choices: $57 \div 60$ is not offered; 70% is the wasted share $7 \div 10$). Electric motor: 100 J in, 85 J kinetic, 15 J heating and sound: 85%. Car engine: 100 J chemical in, 25 J kinetic, 75 J heating and sound: 25%. Scooter motor: 800 W in, 600 W kinetic, 200 W wasted; $600 \div 800 = 0.75 = 75\%$ (hints: $800 \div 600 = 133\%$, wasted 200, wasted share 25%, 0.75 not as a percentage). Sankey scale: the input band is 120 units wide in every diagram, so widths show shares: filament 6 + 114, LED 36 + 84, motor 102 + 18, car 30 + 90, scooter 90 + 30. Practice: $150 \div 200 = 75\%$; $0.8 \times 2000 = 1600$ J; $100 - 20 - 15 = 65$ J and $35 \div 100 = 35\%$; bulbs 5 h a day for 30 days = 150 h: $60\ \text{W} \times 150\ \text{h} = 9$ kWh, $10\ \text{W} \times 150\ \text{h} = 1.5$ kWh, saving 7.5 kWh × ₹8 = ₹60.

## Storyboard

### Step 1 · Two bulbs · problem

**Title:** Same light, six times the energy?

**Scene:** Two bulbs side by side (each a `circle` globe on a `rect` base): on the left an old filament bulb (zigzag `polygon` filament inside) with `text` "Filament bulb" and "60 W" under it, and a red "hot!" (tone `error`) beside it; in the middle an LED bulb (small `rect` chip inside) with "LED bulb" and "10 W". Between them: "same light". On the right: `text` "Where do the other" / "50 J each second go?" and a big "?" (tone `unknown`).

**Body:**

An old filament bulb is marked 60 W. A modern LED bulb is marked 10 W. Put them side by side and they light the room equally well.

So the old bulb takes in 60 J every second, and the LED takes in 10 J, to give the same light. Where do the other 50 J go? Touch the old bulb (carefully) and you'll have a clue.

**Changes:** `+ filament bulb, 60 W` · `+ LED bulb, 10 W` · `+ the question`

**Metrics:** input = ? · useful = ? · wasted = ? · eff = ?

### Step 2 · Follow the energy · insight

**Title:** A picture of where energy goes

**Scene:** The bulbs and question go. Left: a Sankey diagram for the filament bulb (built from `polygon`s): an input band (tone `blue`, 120 units wide, x 40–200) labelled "Electrical: 60 J" above it and "Filament bulb, each second" above that; it splits into a thin useful arrow (tone `result`, 6 units wide) carrying on to the right, labelled "Light: 3 J", and a wide wasted arrow (tone `error`, 114 units) bending down, labelled "Heating: 57 J". Right: `text` "3 J + 57 J = 60 J" (tone `result`) and under it "Nothing is lost: it is all accounted for."

**Body:**

This is a <b>Sankey diagram</b>. The arrow's width shows how much energy flows. In from the left: 60 J of electrical energy each second. Out to the right: only 3 J as light. The other <b>57 J heats</b> the bulb and the air around it.

Energy is never made or destroyed, so the outputs must add up to the input: $3\ \text{J} + 57\ \text{J} = 60\ \text{J}$. The heating isn't what we bought the bulb for, so we call it <b>wasted energy</b>.

**Callout (tip):** In a Sankey diagram the useful output goes straight on, and the wasted output bends away, usually downwards. The widths always add up.

**Changes:** `− bulbs` · `+ Sankey diagram for the filament bulb` · `+ the outputs add up`

**Metrics:** input = 60 J · useful = 3 J · wasted = 57 J · eff = ?

### Step 3 · Useful out ÷ in · derive

**Title:** Efficiency: how much is useful

**Scene:** The Sankey stays. The right side is replaced by a `panel` titled "Efficiency": "useful out ÷ total in", "$\dfrac{3\ \text{J}}{60\ \text{J}} = 0.05$", "$0.05 \times 100\% = 5\%$", "J ÷ J: no unit". Under it: `text` "Filament bulb: 5%" (tone `result`).

**Body:**

<b>Efficiency</b> is the share of the input energy that comes out as something useful:

$\text{efficiency} = \dfrac{\text{useful energy out}}{\text{total energy in}} \times 100\%$

For the filament bulb: $3 \div 60 = 0.05$, and $0.05 \times 100\% = $ <b>5%</b>. Only 5 joules in every 100 become light. Joules ÷ joules: the units cancel, so efficiency is a pure number, written as a percentage.

**Changes:** `− "3 J + 57 J = 60 J"` · `+ efficiency worked out`

**Metrics:** input = 60 J · useful = 3 J · wasted = 57 J · eff = 5%

### Step 4 · The LED · predict

**Title:** How efficient is the LED?

**Scene:** The panel goes and the Sankey redraws for the LED bulb: input "Electrical: 10 J" (still 120 units wide), useful "Light: 3 J" (36 units), wasted "Heating: ? J" (84 units, label in tone `unknown`); title "LED bulb, each second". Right: `text` "Efficiency = ?" (tone `unknown`). After the answer: "Heating: 7 J" and "Efficiency = 30%" (tone `result`).

**Body:**

The LED gives the same 3 J of light each second, but takes in only 10 J. What is its efficiency?

After the reveal:

<b>30%.</b> $3 \div 10 = 0.3$, and $0.3 \times 100\% = 30\%$. The other 7 J still heats the LED, which is why it feels warm, not hot.

Same light, but from one sixth of the energy. That is why an LED costs so much less to run.

**Changes:** `− panel` · `~ Sankey redrawn for the LED` · `~ (after you answer) heating 7 J, efficiency 30%`

**Metrics:** input = 10 J · useful = 3 J · wasted = ? · eff = ? (after the answer: wasted = 7 J · eff = 30%)

**Interaction:** `predict`: "The LED's efficiency is…" Choices: (a) "5%: same light as the old bulb, so the same efficiency" (b) "30%" ✔ (c) "70%" (d) "100%: LEDs don't waste any energy". Hint for (a): "Efficiency compares the light with the energy put in. The LED puts in 10 J, not 60 J." Hint for (c): "70% is the share that is wasted: 7 J of the 10 J. Efficiency is the useful share." Hint for (d): "An LED does get warm. Some of its 10 J heats it, so not all of it becomes light."

### Step 5 · Real machines · explore

**Title:** How efficient are real machines?

**Scene:** The Sankey redraws for the chosen machine (input band always 120 units wide). Right: a `panel` titled with the machine: "In: …", "Useful: …", "Wasted: …", "Efficiency: …". A `toggle` picks the machine:

- **Filament bulb:** electrical 60 J → light 3 J, heating 57 J: 5%.
- **LED bulb:** electrical 10 J → light 3 J, heating 7 J: 30%.
- **Electric motor:** electrical 100 J → kinetic 85 J, heating and sound 15 J: 85%.
- **Car engine:** chemical (petrol) 100 J → kinetic 25 J, heating and sound 75 J: 25%.

**Body:**

Switch between machines and compare the arrows. A good electric motor turns 85% of its input into movement. A petrol car engine turns only about 25% of the fuel's energy into movement; the rest heats the engine, the exhaust and the air.

Whatever the machine, the useful and wasted arrows always add up to the input.

**Callout (concept):** The wasted energy nearly always ends up in the same place: the thermal stores of the surroundings, spread out so thinly that it is hard to use again.

**Changes:** `~ Sankey for any machine` · `+ panel for the chosen machine` · `+ choice of machine`

**Metrics:** input = 100 J · useful = 85 J · wasted = 15 J · eff = 85% (live: filament 60 / 3 / 57 / 5%; LED 10 / 3 / 7 / 30%; car 100 / 25 / 75 / 25%)

**Interaction:** `toggle`: "Filament bulb", "LED bulb", "Electric motor" (starts here), "Car engine". The Sankey, its labels, the panel and the metrics update.

### Step 6 · Never 100% · insight

**Title:** Why no machine is 100% efficient

**Scene:** The Sankey and panel go. Left: a bar `chart` "Efficiency (%)" from 0 to 100 with the four machines: Filament 5, LED 30, Motor 85, Car 25 (Filament and Car in tone `error`, LED and Motor in tone `result`). Right: a `panel` titled "Where the waste comes from": "Parts rub: friction heats them", "Currents warm the wires", "Moving parts make sound", "All of it ends up as heat".

**Body:**

Every real machine has moving parts that rub, or currents that warm wires, or both. Rubbing (friction) heats the parts; sound shakes the air and ends up warming it. A little energy always slips away into the thermal stores of the surroundings.

You can make that share smaller, with oil, smooth bearings or thick wires, but never zero. So <b>every real machine is less than 100% efficient</b>.

**Callout (warn):** Wasted energy is not destroyed; it is still there, spread out as heat. And no machine can be more than 100% efficient: getting out more energy than you put in would mean making energy from nothing.

**Changes:** `− Sankey and panel` · `+ chart of efficiencies` · `+ where the waste comes from`

**Metrics:** input = 100 J · useful = 85 J · wasted = 15 J · eff = 85%

### Step 7 · With power · technique

**Title:** Efficiency from power

**Scene:** The chart and panel go. A Sankey for an electric scooter: input "Electrical: 800 W", useful "Kinetic: 600 W" (90 units), wasted "Heating and sound: 200 W" (30 units); title "Scooter motor". Right: `text` "Efficiency = ?" (tone `unknown`). After the answer: "Efficiency = 75%" (tone `result`).

**Body:**

Power is energy per second, so efficiency works with power too: useful power out ÷ total power in.

An electric scooter's motor takes in 800 W from the battery. 600 W of that goes into moving the scooter. What is its efficiency, as a percentage?

After the reveal:

<b>75%.</b> $\dfrac{600\ \text{W}}{800\ \text{W}} = 0.75$, and $0.75 \times 100\% = 75\%$. Each second, 800 J go in, 600 J move the scooter, and 200 J heat the motor and make it hum.

**Changes:** `− chart and panel` · `+ Sankey for a scooter, in watts` · `~ (after you answer) efficiency 75%`

**Metrics:** input = 800 J · useful = 600 J · wasted = 200 J · eff = ? (after the answer: 75%)

**Interaction:** `input`: "Efficiency: … %". Answer 75, tolerance 0.5. Hint for 133: "You divided the input by the output. Put the useful power on top: 600 ÷ 800." Hint for 200: "200 W is the wasted power. Efficiency is useful ÷ input, as a percentage." Hint for 25: "25% is the wasted share. What share is useful?" Hint for 0.75: "Right fraction! Now turn it into a percentage: × 100." Any other answer: "Divide the useful power by the input power, 600 ÷ 800, then multiply by 100."

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The filament bulb's Sankey diagram again, as in step 2, beside a `panel` of rules.

**Body:**

- A <b>Sankey diagram</b> shows where energy goes; arrow widths show how much.
- Useful out + wasted out = total in: no energy is lost.
- <b>Efficiency</b> $= \dfrac{\text{useful out}}{\text{total in}} \times 100\%$, for energy or for power.
- An LED (30%) beats a filament bulb (5%) for the same light.
- No real machine is 100% efficient: some energy always ends up as heat.

**Callout (next):** Next: levers and pulleys let a small force lift a big load. Do they give you free energy? Efficiency says no.

**Changes:** `− scooter` · `+ filament bulb's Sankey` · `+ recap card`

**Metrics:** input = 60 J · useful = 3 J · wasted = 57 J · eff = 5%

## Recap

- Sankey diagram: arrow width = amount of energy; useful goes on, wasted bends away.
- Total in = useful out + wasted out.
- Efficiency = useful out ÷ total in × 100% (energy or power; no unit).
- Wasted energy ends up as heat in the surroundings; no machine reaches 100%.

## Practice

1. A motor takes in 200 J and gives out 150 J of useful kinetic energy. What is its efficiency? — **Answer:** 75% — _Why:_ $150 \div 200 = 0.75 = 75\%$.
2. A 2000 W kettle is 80% efficient. How much energy goes into the water each second, and how much is wasted? — **Answer:** 1600 J into the water, 400 J wasted — _Why:_ $0.8 \times 2000 = 1600$ J; $2000 - 1600 = 400$ J.
3. A TV takes in 100 J each second: 20 J as light, 15 J as sound, the rest heats it. How much heating, and what is its efficiency if light and sound are useful? — **Answer:** 65 J; 35% — _Why:_ $100 - 20 - 15 = 65$ J; $(20 + 15) \div 100 = 35\%$.
4. An advert claims a motor is 110% efficient. Why must it be wrong? — **Answer:** it would give out more energy than it takes in — _Why:_ energy can't be made from nothing, so useful out can never be more than total in.
5. A 60 W filament bulb and a 10 W LED are each on for 5 hours a day for 30 days. How much energy does each use, and how much does the LED save at ₹8 per unit? — **Answer:** 9 kWh and 1.5 kWh; it saves ₹60 — _Why:_ 150 hours: $0.06\ \text{kW} \times 150\ \text{h} = 9$ kWh, $0.01\ \text{kW} \times 150\ \text{h} = 1.5$ kWh; $7.5 \times 8 = 60$.

## Visuals needed

- Sankey diagram (new, would suit the future kit `physics-2d`): an input band that splits into a straight useful arrow and a wasted arrow that bends down, widths in proportion, each with a label. Until then: three `polygon`s (input rectangle, useful band with arrowhead, curved wasted band with arrowhead) + `text`.
- Bulbs (new, small): `circle` globe and `rect` base, with a zigzag `polygon` filament or a `rect` LED chip inside.
- `panel`: efficiency worked out; the chosen machine; where the waste comes from; recap.
- `chart`: bar chart of the four efficiencies, 0–100%.

## Next up

`simple-machines`: levers and pulleys trade force for distance, and efficiency explains why they never give back more work than you put in.
