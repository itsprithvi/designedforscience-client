---
id: gas-laws
module: 10-states-and-solutions
title: Boyle, Charles and the gas laws
summary: A mole of gas fills 24 dm³ at RTP but only 22.4 dm³ at STP. Squeeze a syringe and warm a piston to find the rules behind both numbers.
level: intermediate
minutes: 10
requires: [molar-gas-volume]
curricula: [CBSE 11, ISC 11, TN HSC 1, A Level 9701]
---

# Boyle, Charles and the gas laws

## Why this matters

You learned that one mole of any gas fills 24 dm³ at room temperature and pressure (RTP). Textbooks also give 22.4 dm³ at STP. Same particles, two volumes: a gas's volume depends on how hot it is and how hard it is squeezed. Four short rules, the gas laws, tell you exactly how.

## Goals

1. Explain gas pressure as particles hitting the walls of their container (ticks at step 2)
2. Use Boyle's law, $p_1 V_1 = p_2 V_2$, at a fixed temperature (ticks at step 5)
3. Use Charles's law, $V_1 \div T_1 = V_2 \div T_2$, with temperatures in kelvin (ticks at step 8)
4. Use the pressure law for a sealed container, and know which law keeps what fixed (ticks at step 9)

## Misconceptions this lesson fixes

- **Squashing a gas into half the space halves its pressure** → the same particles hit each bit of wall twice as often, so the pressure doubles (step 3).
- **Pressure and volume rise and fall together** → their product stays the same: one goes up as the other goes down (steps 4 and 5).
- **Warming a gas from 20 °C to 40 °C doubles its volume** → 293 K to 313 K is only about 7 % more; gas laws need kelvin (step 7).

## Metrics (HUD)

| key  | label       | meaning                |
| ---- | ----------- | ---------------------- |
| p    | Pressure    | pressure of the gas    |
| V    | Volume      | volume of the gas      |
| T    | Temperature | temperature of the gas |
| rule | Rule        | what stays the same    |

Checked values (python3): 1 mol at RTP: 24.0 dm³ at 293 K; at 273 K, $24.0 \times 273 \div 293 = 22.36$, so 22.4 dm³. Boyle: 100 kPa × 100 cm³ = 10 000; 10 000 ÷ V for V = 100, 80, 50, 40, 25, 20 cm³ gives 100, 125, 200, 250, 400, 500 kPa. Charles at 1 atm: $V = 22.4 \times T \div 273$; 0, 20, 40, 60, 80, 100 °C (273, 293, 313, 333, 353, 373 K) give 22.4, 24.0, 25.7, 27.3, 29.0, 30.6 dm³. 20 °C → 40 °C: $313 \div 293 = 1.068$; $24.0 \times 1.068 = 25.6$ dm³ (about 7 % more). Aerosol can 300 kPa at 20 °C (293 K) → 50 °C (323 K): $300 \times 323 \div 293 = 330.7$, about 331 kPa. Practice: 300 kPa; 6.0 cm³; 300 K and 200 K; $3.0 \times 250 \div 300 = 2.5$ dm³; $300 \times 333 \div 293 = 341$ kPa.

## Storyboard

### Step 1 · One mole, two sizes · problem

**Title:** One mole of gas: 24 dm³ or 22.4 dm³?

**Scene:** Two gas boxes (`particleBox`, heat 2 (gas), 14 particles, r 9, with motion lines and a lid), both 240 tall: left x 60–300, y 100–340, titled "1 mol at RTP" above and "20 °C, 1 atm: 24.0 dm³" below; right x 420–644 (narrower, 22.4/24 of the width), titled "1 mol at STP" and "0 °C, 1 atm: 22.4 dm³". A "?" (tone `unknown`) beside the right box. At the bottom: `text` "Same particles. Why less space when colder?" (tone `unknown`).

**Body:**

In the molar gas volume lesson you used a handy rule: one mole of any gas fills 24.0 dm³ at room temperature and pressure (RTP, 20 °C and 1 atm). Many textbooks also give 22.4 dm³ at STP, which is 0 °C and 1 atm.

Both boxes hold the same $6.02 \times 10^{23}$ particles. So why does the colder gas take less space? And what would happen if you squeezed it instead?

**Callout (concept):** 1 dm³ is 1 litre, or 1000 cm³. 1 atm is the usual pressure of the air at sea level, about 101 kPa.

**Changes:** `+ one mole of gas at RTP` · `+ one mole of gas at STP` · `+ the question`

**Metrics:** p = 1 atm · V = 24.0 dm³ → 22.4 dm³ · T = 20 °C → 0 °C · rule = ?

### Step 2 · Hits on the walls · explore

**Title:** Pressure is particles hitting the walls

**Scene:** The STP box and its labels go; the RTP box grows (x 60–360, y 90–390, 16 particles). Small burst marks (three short `segment`s, tone `accent`) on its walls show hits. Right: a `panel` (x 410, w 360) titled "Gas pressure": "pressure = force ÷ area", "1 Pa = 1 N on each m²", "1 kPa = 1000 Pa", "1 atm ≈ 101 kPa", "1 bar = 100 kPa".

**Body:**

Gas particles fly in straight lines at hundreds of metres per second. Each time one hits a wall, it gives the wall a tiny push. Billions of hits every second add up to a steady push on each square metre: the gas <b>pressure</b>.

Pressure is measured in pascals (Pa): 1 Pa is a force of 1 newton on each square metre. The air around you pushes with about 101 kPa. Some books use atm or bar instead.

**Callout (concept):** The particles move in every direction, so a gas pushes equally on every wall of its container: up, down and sideways.

**Changes:** `− the STP box` · `~ the gas box grows` · `+ hits on the walls` · `+ pressure units card`

**Metrics:** p = 101 kPa · V = ? · T = ? · rule = ?

### Step 3 · Half the space · predict

**Title:** Half the volume: what happens to the pressure?

**Scene:** The box and panel go. Two boxes the same height (y 120–360): left x 60–360 labelled "100 cm³: 100 kPa", right x 460–610 (half as wide) labelled "50 cm³: ? kPa" (the "?" in tone `unknown`). Both hold the same 12 particles (`counter`, r 10, tone `blue`), the right ones closer together. The left box has 4 burst marks. After the reveal: the right box shows 8 burst marks, its label becomes "50 cm³: 200 kPa" (tone `result`), and `text` underneath "same particles, same speed, twice the hits on each cm²".

**Body:**

A sealed gas syringe holds 100 cm³ of air at 100 kPa. You push the plunger in to 50 cm³, keeping the temperature the same. What happens to the pressure?

After the reveal:

The same particles, at the same speed, now share half the space. Each one gets back to a wall twice as often, so every square centimetre of wall gets <b>twice as many hits</b> each second.

The pressure doubles: 100 kPa becomes 200 kPa.

**Changes:** `− gas box and card` · `+ 100 cm³ box and 50 cm³ box with the same particles` · `~ (after you answer) twice the hits; 200 kPa`

**Metrics:** p = ? · V = 50 cm³ · T = fixed · rule = ? (after the reveal: p = 200 kPa)

**Interaction:** `predict`: "The same air goes from 100 cm³ to 50 cm³ at the same temperature. Its pressure…" Choices: (a) "halves to 50 kPa" (b) "stays at 100 kPa" (c) "doubles to 200 kPa" ✔ (d) "goes up four times, to 400 kPa". Hint for (a): "With less room, particles reach the walls more often, not less." Hint for (b): "The particles move as fast as before, but each one now hits the walls more often." Hint for (d): "Halving the space makes each particle hit the walls twice as often, not four times."

### Step 4 · Squeeze the syringe · explore

**Title:** Push in, pull out, watch the gauge

**Scene:** The two boxes go. A gas syringe lies sideways: barrel (`rect`, x 230–530, y 155–225, 3 units per cm³, so 100 cm³ = 300 units) with a scale 20–100 cm³ under it; plunger head, rod and thumb pad on the right; a push arrow (tone `accent`). The air inside is a `particleBox` (10 particles, r 7, no outline) that fills the space left of the plunger. On the left, the tip runs into a pressure gauge (`circle`, r 60, centre (120, 190), ticks 0–500 kPa, a needle and the reading under it). Label above the barrel: "Air: V cm³". Below: a `panel` (x 230, y 300, w 340) titled "p × V": "p kPa × V cm³ = 10 000" (highlighted). A slider moves the plunger: 20, 25, 40, 50, 80 or 100 cm³.

**Body:**

Slide the plunger in and out. Watch the gauge and the card.

Push to 50 cm³ and the pressure doubles to 200 kPa. Push to 25 cm³, a quarter of the space, and it rises four times, to 400 kPa. Pull back to 100 cm³ and it falls to 100 kPa again. Whatever you do, <b>pressure × volume stays 10 000</b>.

**Callout (insight):** When the volume goes down, the pressure goes up by the same factor: half the volume, twice the pressure; a fifth of the volume, five times the pressure.

**Changes:** `− the two boxes` · `+ gas syringe and gauge` · `+ slider for the plunger` · `+ p × V card`

**Metrics:** p = 100 kPa · V = 100 cm³ · T = fixed · rule = pV = 10 000 (live: 80 cm³ → 125 kPa; 50 → 200; 40 → 250; 25 → 400; 20 → 500)

**Interaction:** `slider`: volume, snaps to 20, 25, 40, 50, 80, 100 cm³ (starts at 100 cm³). The plunger, particles, gauge, label, card and metrics update live.

### Step 5 · Boyle's law · derive

**Title:** Pressure × volume stays the same

**Scene:** The syringe goes. Left: `axes` (x 80–410, y 60–360) with volume V from 0 to 120 cm³ across and pressure p from 0 to 600 kPa up. The `plot` of $p = 10\,000 \div V$ from 17 to 120 cm³, with dots at (100, 100), (50, 200), (40, 250) and (20, 500). Right: a `panel` (x 450, w 320) titled "Boyle's law": "$p_1 V_1 = p_2 V_2$", "$100 \times 100 = p_2 \times 40$", "$10\,000 = p_2 \times 40$", "$p_2 = 10\,000 \div 40 = 250$ kPa" (highlighted).

**Body:**

Why must p × V stay the same? Squash the gas into a quarter of the space and each particle hits the walls 4 times as often, so the pressure is 4 times as big. The volume is divided by 4 and the pressure multiplied by 4: their product does not change.

This is <b>Boyle's law</b>: for a fixed amount of gas at a fixed temperature, pressure × volume stays the same. Pressure is inversely proportional to volume, so the graph is a curve that falls steeply, then levels off.

**Callout (tip):** Any units work in $p_1 V_1 = p_2 V_2$, as long as both sides use the same ones: kPa and cm³ here.

**Changes:** `− the syringe` · `+ graph of p against V` · `+ Boyle's law working`

**Metrics:** p = 250 kPa · V = 40 cm³ · T = fixed · rule = pV stays the same

### Step 6 · Warm the piston · explore

**Title:** Heat a gas and it pushes its lid up

**Scene:** The graph and panel go. Left: a tall cylinder (`rect` walls, x 80–280, floor at y 400) holding one mole of gas (`particleBox`, 14 particles, r 9, motion lines, no outline) under a sliding piston (`rect`, tone `ink`) with a label "1 atm pushes down" above it. The piston's height follows the volume, 10 units per dm³ (22.4 dm³ = 224 units). Beside it: "t °C = T K" and "V = … dm³". Right: `axes` (x 450–760, y 70–370) with temperature from 0 to 100 °C across and volume from 0 to 35 dm³ up, showing a dot at each temperature tried so far on a straight line (tone `accent`), the current one larger. A slider sets the temperature: 0, 20, 40, 60, 80 or 100 °C.

**Body:**

Now keep the pressure fixed. One mole of gas sits in a cylinder under a piston that slides freely, so the gas is always at 1 atm. Warm it and its particles move faster and hit harder, so they push the piston up until the pressure is back to 1 atm.

Slide the temperature. At 0 °C the gas fills 22.4 dm³; at 20 °C, 24.0 dm³; at 100 °C, 30.6 dm³. The points lie on a <b>straight line</b>: each 20 °C adds the same 1.6 dm³ or so.

**Callout (concept):** This is why the molar gas volume always comes with a label. 24.0 dm³ is the volume at 20 °C and 1 atm only.

**Changes:** `− graph of p against V` · `+ cylinder with a sliding piston` · `+ graph of V against temperature` · `+ slider for the temperature`

**Metrics:** p = 1 atm · V = 22.4 dm³ · T = 0 °C (273 K) · rule = ? (live: 20 °C → 24.0 dm³; 40 → 25.7; 60 → 27.3; 80 → 29.0; 100 → 30.6)

**Interaction:** `slider`: temperature, 0–100 °C in steps of 20 (starts at 0 °C). The piston, particles, labels, graph dots and metrics update live.

### Step 7 · Double the °C? · predict

**Title:** Double the °C, double the volume?

**Scene:** The cylinder goes. `axes` (x 80–520, y 60–380) with temperature from −300 to 100 °C across and volume from 0 to 35 dm³ up. The solid line from step 6 (0 °C to 100 °C), with dots at 20 °C and 40 °C. A `panel` on the right (x 550, w 220) titled "20 °C → 40 °C" with the line "volume × ?". After the reveal: the line continues dashed down to the axis at −273 °C, marked with a dot and `text` "absolute zero: −273 °C = 0 K"; the panel shows "293 K → 313 K", "$313 \div 293 = 1.07$", "24.0 → 25.6 dm³" (highlighted).

**Body:**

The mole of gas at 1 atm is warmed from 20 °C to 40 °C. The temperature in °C has doubled. What happens to the volume?

After the reveal:

Follow the line down: the volume would reach zero at −273 °C. This is <b>absolute zero</b>, the coldest anything can be. The kelvin scale starts there, so 0 K = −273 °C and K = °C + 273.

In kelvin, 20 °C is 293 K and 40 °C is 313 K, only a small step up: $313 \div 293 = 1.07$. The volume grows by <b>about 7 %</b>, from 24.0 to 25.6 dm³. Volume is proportional to the kelvin temperature, not the °C one.

**Callout (warn):** Never put °C into a gas law. 0 °C is only where water freezes, not where the gas would vanish. Change to kelvin first by adding 273.

**Changes:** `− the cylinder` · `+ graph of volume against temperature in °C` · `~ (after you answer) the line runs down to absolute zero`

**Metrics:** p = 1 atm · V = ? · T = 20 °C → 40 °C · rule = ? (after the reveal: V = 25.6 dm³ · T = 293 K → 313 K · rule = V ÷ T stays the same)

**Interaction:** `predict`: "One mole of gas at 1 atm goes from 20 °C to 40 °C. Its volume…" Choices: (a) "doubles, to 48.0 dm³" (b) "grows by about 7 %, to 25.6 dm³" ✔ (c) "stays at 24.0 dm³" (d) "halves, to 12.0 dm³". Hint for (a): "0 °C is not where the gas would vanish. Turn both temperatures into kelvin first: add 273." Hint for (c): "Warmer particles hit the piston harder, so they push it up." Hint for (d): "Heating makes particles move faster, so the gas takes more room, not less."

### Step 8 · Charles's law · technique

**Title:** From 24.0 dm³ to 22.4 dm³

**Scene:** The graph goes. The two gas boxes from step 1 return, a little narrower to make room (left x 40–240, right x 310–497, both y 100–340, widths still in the ratio 24.0 : 22.4), titled "1 mol at RTP" and "1 mol at STP" and now labelled "293 K: 24.0 dm³" and "273 K: 22.4 dm³" (tone `result`). Between them an arrow (`segment`, tone `accent`) under the label "−20 K". Right: a `panel` (x 530, y 110, w 240) titled "Charles's law": "$V_1 \div T_1 = V_2 \div T_2$", "$V_2 = 24.0 \times 273 \div 293$", "$V_2 = 22.4$ dm³" (highlighted).

**Body:**

At a fixed pressure, the volume of a fixed amount of gas is proportional to its temperature in kelvin, so V ÷ T stays the same. This is <b>Charles's law</b>: $V_1 \div T_1 = V_2 \div T_2$.

Now the opening puzzle. Cooling from 20 °C to 0 °C is going from 293 K to 273 K, so the volume shrinks by the same factor: $24.0 \times 273 \div 293 = 22.4$ dm³. That is where STP's 22.4 dm³ comes from.

**Callout (tip):** To use Charles's law, multiply the old volume by new temperature ÷ old temperature, both in kelvin. A bigger T gives a bigger V.

**Changes:** `− the graph` · `+ the two moles from step 1, now in kelvin` · `+ Charles's law working`

**Metrics:** p = 1 atm · V = 24.0 dm³ → 22.4 dm³ · T = 293 K → 273 K · rule = V ÷ T stays the same

### Step 9 · Sealed and heated · insight

**Title:** A sealed can on a hot day

**Scene:** The boxes and panel go. Left: a deodorant can (a `rect` body x 150–270, y 150–390, with a dome `polygon` and a nozzle `rect` on top) holding a `particleBox` of gas (14 particles, motion lines, no outline), and a sun (`circle`, filled, tone `accent`) top-left at (70, 70). Right: a `panel` (x 340, y 90, w 430) titled "Fixed volume": "20 °C = 293 K: 300 kPa", "50 °C = 323 K: ?", "$300 \times 323 \div 293 = 331$ kPa" (highlighted), "p ÷ T stays the same". Under it, `text` "Label: keep below 50 °C. Do not burn." (tone `error`).

**Body:**

A sealed can cannot grow, so heating it raises the pressure instead: the faster particles hit the walls harder and more often. At a fixed volume, <b>p ÷ T stays the same</b>, with T in kelvin. This is the pressure law (Gay-Lussac's law).

A can at 300 kPa left in a car at 50 °C goes from 293 K to 323 K, so its pressure rises to about 331 kPa. Hotter still and it could burst. That is why the label warns you to keep it cool.

**Callout (insight):** One more law you already know: at a fixed temperature and pressure, the volume is proportional to the number of moles (Avogadro's law). That is why every gas has the same molar volume.

**Changes:** `− the two boxes` · `+ a sealed can in the sun` · `+ pressure-law working`

**Metrics:** p = 300 kPa → 331 kPa · V = fixed · T = 293 K → 323 K · rule = p ÷ T stays the same

### Step 10 · Recap · recap

**Title:** Recap

**Scene:** The can goes. A `table` (x 70, y 70, columns 210, 200, 280) of the gas laws: header "Law · Kept fixed · Rule"; rows "Boyle · amount, T · p × V same", "Charles · amount, p · V ÷ T same", "Pressure law · amount, V · p ÷ T same", "Avogadro · p, T · V ÷ n same". Under it: `text` "T in kelvin: K = °C + 273" (tone `result`).

**Body:**

- Gas <b>pressure</b> comes from particles hitting the walls of their container.
- <b>Boyle's law:</b> at a fixed temperature, pressure × volume stays the same.
- <b>Charles's law:</b> at a fixed pressure, volume ÷ kelvin temperature stays the same.
- <b>Pressure law:</b> in a sealed, rigid container, pressure ÷ kelvin temperature stays the same.
- Always use kelvin: K = °C + 273. Absolute zero is 0 K = −273 °C.

**Callout (next):** Next: one equation, $pV = nRT$, that holds all four laws at once and lets you count moles of gas.

**Changes:** `− the can` · `+ table of the four gas laws`

**Metrics:** p = particles hitting walls · V = pV fixed at fixed T · T = in kelvin · rule = four gas laws

## Recap

- Gas pressure comes from particles hitting the walls of their container.
- Boyle's law: for a fixed amount of gas at a fixed temperature, $p_1 V_1 = p_2 V_2$.
- Charles's law: at a fixed pressure, $V_1 \div T_1 = V_2 \div T_2$.
- Pressure law: at a fixed volume, $p_1 \div T_1 = p_2 \div T_2$.
- Kelvin = °C + 273; absolute zero, 0 K, is −273 °C. Never use °C in a gas law.

## Practice

1. A sealed syringe holds 60 cm³ of gas at 100 kPa. You push the plunger in to 20 cm³ at the same temperature. What is the new pressure? — **Answer:** 300 kPa — _Why:_ $100 \times 60 = p_2 \times 20$, so $p_2 = 6000 \div 20 = 300$ kPa.
2. A 2.0 cm³ bubble leaves the bottom of a lake, where the pressure is 300 kPa, and rises to the surface at 100 kPa. The temperature stays the same. What is its volume at the top? — **Answer:** 6.0 cm³ — _Why:_ $300 \times 2.0 = 100 \times V_2$, so $V_2 = 600 \div 100 = 6.0$ cm³.
3. Change 27 °C and −73 °C into kelvin. — **Answer:** 300 K and 200 K — _Why:_ add 273: 27 + 273 = 300 and −73 + 273 = 200.
4. A balloon holds 3.0 dm³ of air at 27 °C. It is put in a freezer at −23 °C, at the same pressure. What is its volume now? — **Answer:** 2.5 dm³ — _Why:_ 300 K → 250 K, so $V_2 = 3.0 \times 250 \div 300 = 2.5$ dm³.
5. A sealed deodorant can is at 300 kPa at 20 °C. It is left in a car where it warms to 60 °C. What is the pressure inside now? — **Answer:** about 341 kPa — _Why:_ 293 K → 333 K at a fixed volume, so $p_2 = 300 \times 333 \div 293 = 341$ kPa.

## Visuals needed

- `particleBox`: gas boxes (heat 2, motion lines, lid), and gas filling a syringe, a piston cylinder and a can (no outline).
- `syringe` and `gauge` (built from `rect`, `segment`, `circle`, `text`, as in physics `gas-pressure-and-volume`): a sideways gas syringe with a plunger at a given volume, sealed onto a round gauge.
- `piston` (built from `rect`): a cylinder whose piston height follows the volume.
- `axes` + `plot`: p against V (a curve); V against temperature in °C (a straight line running down to −273 °C).
- `panel`, `table`: the working and the four laws.

## Next up

`ideal-gas-equation`: the four gas laws join into one equation, $pV = nRT$, which counts the moles in any sample of gas and finds a gas's molar mass.
