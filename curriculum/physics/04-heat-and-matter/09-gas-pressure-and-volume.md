---
id: gas-pressure-and-volume
module: 04-heat-and-matter
title: 'Squeezing a gas: pressure, volume, temperature'
summary: Seal a syringe and push the plunger to half way. How hard does the air push back? And why do tyres gain pressure on a hot day?
level: beginner
minutes: 9
requires: [particle-model, pressure, temperature]
curricula: [ICSE 9, IGCSE, CBSE 11, ISC 11]
---

# Squeezing a gas: pressure, volume, temperature

## Why this matters

Put your finger over the tip of a syringe full of air and push: the harder you push, the harder the air pushes back. Car tyres gain pressure on a hot road, and a pressure cooker builds up enough pressure to cook dal faster. All of it comes from tiny particles hitting walls.

## Goals

1. Explain gas pressure as particles hitting the walls of their container (ticks at step 2)
2. Use Boyle's law, $p_1 V_1 = p_2 V_2$, at a fixed temperature (ticks at step 5)
3. Explain why pressure rises with temperature at a fixed volume, and convert °C to kelvin (ticks at step 7)
4. Use these ideas for tyres and pressure cookers (ticks at step 8)

## Misconceptions this lesson fixes

- **Squashing a gas to half its volume halves its pressure** → the same particles hit each bit of wall twice as often, so the pressure doubles (step 3).
- **Pressure and volume change by the same amount in the same direction** → their product stays fixed: one goes up as the other goes down (steps 4 and 5).
- **Double the temperature in °C, double the pressure** → 10 °C to 20 °C is 283 K to 293 K, only about 3.5 % more pressure; gas laws need kelvin (step 7).

## Metrics (HUD)

| key  | label       | meaning                             |
| ---- | ----------- | ----------------------------------- |
| p    | Pressure    | pressure of the gas, in kPa         |
| V    | Volume      | volume of the gas, in mL            |
| T    | Temperature | temperature of the gas, in K and °C |
| rule | Rule        | what stays the same                 |

Checked values (python3): 100 kPa × 60 mL = 6000 kPa·mL; 6000 ÷ V for V = 60, 50, 40, 30, 20, 15, 12, 10 mL gives 100, 120, 150, 200, 300, 400, 500, 600 kPa. 100 kPa on 1 cm² (0.0001 m²): 100 000 × 0.0001 = 10 N, the weight of about 1 kg (10 ÷ 9.8 = 1.02 kg). Hits on a wall in air at 20 °C: n = p ÷ kT = 101 325 ÷ (1.38 × 10⁻²³ × 293) = 2.5 × 10²⁵ per m³, mean speed about 470 m/s, flux n v̄ ÷ 4 = 2.9 × 10²⁷ per m² per s = 2.9 × 10²³ per cm² per s (about 3 × 10²³). Fixed volume, p = 100 kPa × T ÷ 300 K: 270 K (−3 °C) 90 kPa, 300 K (27 °C) 100 kPa, 330 K (57 °C) 110 kPa, 360 K (87 °C) 120 kPa, 390 K (117 °C) 130 kPa; p ÷ T = 0.333 kPa/K. 10 °C = 283 K, 20 °C = 293 K: 293 ÷ 283 = 1.035, a rise of 3.5 %. On the same line, 0 °C (273 K) gives 91 kPa and 100 °C (373 K) gives 124 kPa. Tyre 300 kPa at 300 K → 330 K: 300 × 330 ÷ 300 = 330 kPa (gauge, 100 kPa less: 200 → 230 kPa). Water boils at about 120 °C at 200 kPa (steam tables: 120.2 °C at 198.5 kPa).

## Storyboard

### Step 1 · Seal and squeeze · problem

**Title:** Squeeze the air to half: how hard does it push back?

**Scene:** A syringe drawn sideways (barrel `rect` x 230–530, y 155–225, 5 units per mL, so 60 mL = 300 units; plunger head, rod `segment` and thumb pad on the right; a push arrow (tone `accent`) pointing left at the thumb pad; a scale 10–60 mL under the barrel). The plunger sits at 30 mL; a faint dashed outline of the head at 60 mL shows where it started. On the left, the nozzle runs into a pressure gauge: a dial (`circle`, r 60, centre (120, 190)) with ticks 0 to 600 kPa and a needle (`segment`); a big "?" (tone `unknown`) in its middle. Labels: "Start: 60 mL at 100 kPa" above the barrel, "Now: 30 mL" under it. At the bottom: `text` "Half the space. How much pressure?" (tone `unknown`).

**Body:**

A syringe holds 60 mL of air at 100 kPa, the pressure of the air around you. You seal its tip onto a pressure gauge and push the plunger in to 30 mL.

The farther you push, the harder the air pushes back on the plunger. What does the gauge read at 30 mL? And why does a squeezed gas push back at all?

**Callout (concept):** Pressure is the force on each square metre, $P = F \div A$, measured in pascals (Pa). 1 kPa = 1000 Pa.

**Changes:** `+ syringe sealed onto a gauge` · `+ plunger pushed from 60 mL to 30 mL` · `+ the question`

**Metrics:** p = ? · V = 30 mL · T = room temperature · rule = ?

### Step 2 · Billions of hits · explore

**Title:** Pressure is particles hitting the walls

**Scene:** The syringe and gauge go. Left: a big box (x 70–390, y 80–400) holding 16 gas particles (`counter`, r 11, tone `muted`) spread out, each with a short motion arrow (as in the particle model). Six particles touch a wall, each with a small burst mark (three short `segment`s, tone `accent`) where it hits. Right: a `panel` (x 430, w 340) titled "Air around you": "Pressure about 100 kPa", "= 100 000 N on each m²", "= 10 N on each cm²", "about $3 \times 10^{23}$ hits", "on each cm² every second".

**Body:**

Air particles fly about at around 500 m/s. Each time one hits a wall, it gives the wall a tiny push. About $3 \times 10^{23}$ hits on every square centimetre each second add up to a steady push: the gas <b>pressure</b>.

The air around you presses with about 100 kPa: 10 N on every square centimetre, like a 1 kg bag sitting on your fingernail. You don't feel it because air presses on you from all sides, and from inside you too.

**Callout (concept):** The particles hit every wall the same way, so a gas pushes equally on all the walls of its container: up, down and sideways.

**Changes:** `− syringe and gauge` · `+ box of gas particles hitting the walls` · `+ the size of air pressure`

**Metrics:** p = 100 kPa · V = ? · T = room temperature · rule = ?

### Step 3 · Half the space · predict

**Title:** Half the volume: what happens to the pressure?

**Scene:** The box and panel go. Two boxes, same height (y 120–360): left box x 60–360 labelled "60 mL: 100 kPa", right box x 460–610 (half as wide) labelled "30 mL: ? kPa" (the "?" in tone `unknown`). Both hold the same 12 particles (`counter`, r 10, tone `muted`), the right ones crowded closer. Left box: 4 burst marks on its walls. After the reveal: the right box shows 8 burst marks, its label becomes "30 mL: 200 kPa" (tone `result`), and `text` under the boxes "same particles, same speed, twice the hits on each cm²".

**Body:**

You push the same air from 60 mL into 30 mL, keeping its temperature the same. What happens to the pressure?

After the reveal:

The same particles, at the same speed, now share half the space. Each one gets back to a wall twice as often, so every square centimetre of wall gets <b>twice as many hits</b> each second.

The pressure doubles: 100 kPa becomes 200 kPa. That is the gauge reading in the syringe.

**Changes:** `− box and panel` · `+ 60 mL box and 30 mL box with the same particles` · `~ (after you answer) twice the hits; 200 kPa`

**Metrics:** p = ? · V = 30 mL · T = room temperature · rule = ? (after the reveal: p = 200 kPa)

**Interaction:** `predict`: "The same air goes from 60 mL to 30 mL at the same temperature. Its pressure…" Choices: (a) "halves to 50 kPa" (b) "stays at 100 kPa" (c) "doubles to 200 kPa" ✔ (d) "goes up four times, to 400 kPa". Hint for (a): "With less room, particles reach the walls more often, not less." Hint for (b): "The particles move as fast as before, but each one now hits the walls more often." Hint for (d): "Halving the space makes each particle hit the walls twice as often, not four times."

### Step 4 · Slide the plunger · explore

**Title:** Push in, pull out, watch the gauge

**Scene:** The two boxes go. The syringe and gauge from step 1 return (no dashed outline, no "?"), now with 10 particles (`counter`, r 8, tone `muted`) spread through the air inside; the gauge needle points at the pressure and its middle shows the number. Label above the barrel: "Air: V mL". Below: a `panel` (x 230, y 300, w 340) "p × V", with one line "p kPa × V mL = 6000" (highlighted). A slider moves the plunger: 10, 12, 15, 20, 30, 40, 50 or 60 mL. The particles crowd closer as the space shrinks.

**Body:**

Slide the plunger in and out. Watch the gauge and the card.

Push to 30 mL and the pressure doubles to 200 kPa. Push to 20 mL, a third of the space, and it triples to 300 kPa. Pull back to 60 mL and it falls to 100 kPa again. Whatever you do, <b>pressure × volume stays 6000</b>.

**Callout (insight):** As the volume goes down, the pressure goes up, and by the same factor: half the volume, twice the pressure; a sixth of the volume, six times the pressure.

**Changes:** `− the two boxes` · `+ syringe and gauge with particles` · `+ slider for the plunger` · `+ p × V card`

**Metrics:** p = 100 kPa · V = 60 mL · T = room temperature · rule = pV = 6000 (live: 50 mL → 120 kPa; 40 → 150; 30 → 200; 20 → 300; 15 → 400; 12 → 500; 10 → 600)

**Interaction:** `slider`: volume, snaps to 10, 12, 15, 20, 30, 40, 50, 60 mL (starts at 60 mL). The plunger, particles, gauge, label, card and metrics update live.

### Step 5 · Boyle's law · derive

**Title:** Pressure × volume stays the same

**Scene:** The syringe goes. Left: `axes` (x 80–410, y 60–360) with volume V from 0 to 70 mL across and pressure p from 0 to 700 kPa up. The `plot` of $p = 6000 \div V$ from 8 to 70 mL, with dots at (60, 100), (30, 200), (20, 300) and (10, 600). Right: a `panel` (x 450, w 320) titled "Boyle's law": "$p_1 V_1 = p_2 V_2$", "$100 \times 60 = p_2 \times 30$", "$6000 = p_2 \times 30$", "$p_2 = 6000 \div 30 = 200$ kPa" (highlighted).

**Body:**

Why must p × V stay the same? Squash the gas into a third of the space and each particle hits the walls 3 times as often, so the pressure is 3 times as big. The volume is divided by 3 and the pressure multiplied by 3: their product does not change.

This is <b>Boyle's law</b>: for a fixed amount of gas at a fixed temperature, pressure × volume stays the same. Pressure is inversely proportional to volume, so the graph is a curve that falls steeply, then levels off.

**Callout (tip):** Any units work in $p_1 V_1 = p_2 V_2$, as long as both sides use the same ones: kPa and mL here.

**Changes:** `− the syringe` · `+ graph of p against V` · `+ Boyle's law working`

**Metrics:** p = 200 kPa · V = 30 mL · T = room temperature · rule = pV stays the same

### Step 6 · Heat it up · explore

**Title:** Hotter gas pushes harder

**Scene:** The graph and panel go. Left: a sealed steel can (`rect`, x 90–330, y 110–330, thick outline, labelled "sealed steel can") holding 12 particles (`counter`, r 10, tone `muted`) with motion arrows whose length grows with temperature; a flame (three `polygon`s, tone `error`) under it, bigger when hotter. Middle: a thermometer (`rect` tube and `counter` bulb, tone `error` liquid) whose column rises with temperature, labelled with "T K" and "(t °C)". Right: the gauge (centre (650, 150), r 70, ticks 0 to 150 kPa, reading under it) and below it a `panel` (x 530, w 240): "T = 300 K", "p = 100 kPa", "p ÷ T = 0.33 kPa per K". A slider sets the temperature: 270, 300, 330, 360 or 390 K.

**Body:**

Now keep the volume fixed: air sealed in a rigid steel can. Heat it and its particles move faster. They hit the walls more often and harder, so the pressure rises.

Slide the temperature. From 300 K to 330 K, the temperature goes up by a tenth, and so does the pressure: 100 kPa to 110 kPa. At a fixed volume, <b>pressure is proportional to temperature in kelvin</b>: p ÷ T stays the same.

**Callout (concept):** Kelvin (K) is the temperature scale for gases. To change °C into kelvin, add 273: 27 °C is 300 K.

**Changes:** `− graph and panel` · `+ a sealed can on a flame, a thermometer and a gauge` · `+ slider for the temperature`

**Metrics:** p = 100 kPa · V = fixed · T = 300 K (27 °C) · rule = p ÷ T stays the same (live: 270 K (−3 °C) → 90 kPa; 330 K (57 °C) → 110 kPa; 360 K (87 °C) → 120 kPa; 390 K (117 °C) → 130 kPa)

**Interaction:** `slider`: temperature, 270–390 K in steps of 30 K (starts at 300 K). The particle arrows, flame, thermometer, gauge, panel and metrics update live.

### Step 7 · Why kelvin? · predict

**Title:** Double the °C, double the pressure?

**Scene:** The can goes. `axes` (x 80–520, y 60–380) with temperature from −300 to 100 °C across and pressure from 0 to 140 kPa up. A solid `plot` line from 0 °C (91 kPa) to 100 °C (124 kPa), with dots at 10 °C and 20 °C. A `panel` on the right (x 550, w 220) "10 °C → 20 °C" with the line "pressure × ?". After the reveal: the line continues dashed down to the axis at −273 °C, marked with a dot and `text` "absolute zero: −273 °C = 0 K"; the panel shows "283 K → 293 K", "$293 \div 283 = 1.035$", "about 3.5 % more" (highlighted).

**Body:**

Air in a sealed can is warmed from 10 °C to 20 °C. The temperature in °C has doubled. What happens to the pressure?

After the reveal:

In kelvin, 10 °C is 283 K and 20 °C is 293 K. That is only a small step up: $293 \div 283 = 1.035$, so the pressure rises by <b>about 3.5 %</b>.

Follow the line down: the pressure would reach zero at −273 °C. This is <b>absolute zero</b>, the coldest anything can be, where particles have the least motion possible. The kelvin scale starts there: 0 K = −273 °C.

**Callout (warn):** Never put °C into a gas law. 0 °C is only the temperature where water freezes, not where particles stop. Change to kelvin first by adding 273.

**Changes:** `− can and flame` · `+ graph of pressure against temperature in °C` · `~ (after you answer) the line runs down to absolute zero`

**Metrics:** p = ? · V = fixed · T = 10 °C → 20 °C · rule = p ÷ T stays the same (after the reveal: p = 3.5 % more · T = 283 K → 293 K)

**Interaction:** `predict`: "Air in a sealed can goes from 10 °C to 20 °C. Its pressure…" Choices: (a) "doubles" (b) "goes up by about 3.5 %" ✔ (c) "stays the same" (d) "halves". Hint for (a): "0 °C is not where particles stop moving. Turn the temperatures into kelvin first: add 273." Hint for (c): "Warmer particles move faster and hit the walls harder, so the pressure must rise." Hint for (d): "Heating makes particles faster, so they push harder, not less."

### Step 8 · Tyres and cookers · insight

**Title:** Hot tyres and pressure cookers

**Scene:** The graph goes. A `toggle` picks the picture; a `panel` on the right (x 450, w 320) explains it.

- **Tyre:** a tyre (`circle`, r 110, filled, tone `ink`, with an inner `circle` and a hub) at (240, 230) on a road (`segment`, y 342, tone `muted`), with a sun (`circle`, filled, tone `accent`) top-left. Panel "Hot day": "Morning: 27 °C = 300 K, 300 kPa", "Hot road: 57 °C = 330 K", "$300 \times 330 \div 300 = 330$ kPa" (highlighted).
- **Pressure cooker:** a pot (`polygon`, tone `muted`) with a locked lid and a whistle weight on top, on a flame; steam particles (`counter`, r 8) crowded inside above the water (`rect`, tone `blue`). Panel "Pressure cooker": "Lid sealed: steam trapped", "Pressure about 200 kPa", "Water boils at about 120 °C", "Food cooks faster" (highlighted).

**Body:**

On a hot day, a tyre warms from 27 °C to 57 °C. Its volume hardly changes, so its pressure rises from 300 kPa to 330 kPa. That is why you check tyre pressures when the tyres are cold.

A pressure cooker's sealed lid traps the steam, so the pressure inside climbs to about 200 kPa. At that pressure water boils at about 120 °C instead of 100 °C, so dal and rice cook faster. The whistle lifts to let steam out when the pressure gets too high.

**Callout (tip):** A tyre gauge shows how much more than the outside air the tyre pushes: 300 kPa inside reads as 200 kPa, and 330 kPa reads as 230 kPa.

**Changes:** `− the graph` · `+ switch: tyre or pressure cooker`

**Metrics:** p = 330 kPa · V = fixed · T = 330 K (57 °C) · rule = p ÷ T stays the same (pressure cooker: p = about 200 kPa · V = fixed · T = about 393 K (120 °C) · rule = more pressure, higher boiling point)

**Interaction:** `toggle`: "Tyre" (starts here), "Pressure cooker". The picture, panel and metrics change.

### Step 9 · Recap · recap

**Title:** Recap

**Scene:** The tyre and cooker go. Left: the box of gas particles from step 2 (smaller, x 40–280, y 80–320) with burst marks. Right: two `panel`s (x 340, w 420, at y 90 and y 225): "Fixed temperature": "$p_1 V_1 = p_2 V_2$", "half the volume, twice the pressure"; below it "Fixed volume": "p ÷ T stays the same", "T in kelvin: add 273 to °C". At the bottom: `text` "Pressure = particles hitting the walls".

**Body:**

- Gas <b>pressure</b> comes from particles hitting the walls of their container.
- <b>Boyle's law:</b> at a fixed temperature, pressure × volume stays the same. Half the volume, twice the pressure.
- At a fixed volume, pressure is proportional to temperature in <b>kelvin</b>. Hotter particles hit harder and more often.
- Always use kelvin in gas laws: K = °C + 273. Absolute zero is 0 K = −273 °C.

**Callout (next):** Next: waves. Sound is a wave of squeezed and stretched air, and waves carry energy without carrying the stuff along.

**Changes:** `− tyre and cooker` · `+ gas box and the two rules`

**Metrics:** p = particles hitting walls · V = pV fixed at fixed T · T = in kelvin · rule = p ÷ T fixed at fixed V

## Recap

- Gas pressure comes from particles hitting the walls of their container.
- Boyle's law: for a fixed amount of gas at a fixed temperature, $p_1 V_1 = p_2 V_2$.
- At a fixed volume, pressure is proportional to temperature in kelvin.
- Kelvin = °C + 273; absolute zero, 0 K, is −273 °C. Never use °C in a gas law.

## Practice

1. A sealed syringe holds 50 mL of air at 100 kPa. You push the plunger in to 25 mL without changing the temperature. What is the new pressure? — **Answer:** 200 kPa — _Why:_ $100 \times 50 = p_2 \times 25$, so $p_2 = 5000 \div 25 = 200$ kPa.
2. A bubble of gas has a volume of 40 mL at 150 kPa. It rises until the pressure is 100 kPa, at the same temperature. What is its volume now? — **Answer:** 60 mL — _Why:_ $150 \times 40 = 100 \times V_2$, so $V_2 = 6000 \div 100 = 60$ mL.
3. Change 27 °C and −73 °C into kelvin. — **Answer:** 300 K and 200 K — _Why:_ add 273: 27 + 273 = 300 and −73 + 273 = 200.
4. Air in a rigid can is at 100 kPa and 300 K. It is heated to 450 K. What is the pressure now? — **Answer:** 150 kPa — _Why:_ the temperature in kelvin is multiplied by $450 \div 300 = 1.5$, so the pressure is too: 100 × 1.5 = 150 kPa.
5. A scooter tyre is at 240 kPa (total pressure inside) at 17 °C. After a ride it is at 46 °C, with the same volume. What is its pressure now? — **Answer:** 264 kPa — _Why:_ 17 °C = 290 K and 46 °C = 319 K; $240 \times 319 \div 290 = 264$ kPa.

## Visuals needed

- `syringe` (as in `particle-model`, for `physics-2d`): a sideways barrel with a plunger at a given volume, particles inside, and the nozzle sealed onto a gauge. Until then: `rect`, `segment`, `counter`.
- `gauge` (new, for `physics-2d`): a round dial with ticks over a range, a needle at a value and the number in the middle. Until then: `circle`, `segment` ticks and needle, `text`.
- `thermometer` (planned for `physics-2d`): a tube with a liquid column whose height follows the temperature. Until then: `rect` and `counter`.
- `particles`: a box of gas particles with motion arrows and burst marks where they hit a wall. Until then: `counter`, `segment`.
- `axes` + `plot`: p against V (a curve) and p against temperature in °C (a straight line running down to −273 °C).
- `panel`: the working, the tyre and pressure-cooker facts, the rules.

## Next up

`what-is-a-wave`: the next module starts with waves, which carry energy from place to place; sound turns out to be squeezed and stretched air, the same particles you met here.
