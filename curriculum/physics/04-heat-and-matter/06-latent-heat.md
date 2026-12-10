---
id: latent-heat
module: 04-heat-and-matter
title: 'Melting and boiling: latent heat'
summary: Heat a pan of ice on a steady flame and the thermometer gets stuck at 0 °C for minutes. Where is all that energy going?
level: beginner
minutes: 9
requires: [specific-heat]
curricula: [CBSE 9, ICSE 10, TN 9, IGCSE, CBSE 11]
---

# Melting and boiling: latent heat

## Why this matters

Put ice cubes in a pan on the stove and watch a thermometer. The flame never stops heating, yet the reading sits at 0 °C until the last bit of ice has gone, and later sits at 100 °C while the water boils. The same hidden energy explains why steam burns worse than boiling water and why sweating cools you down.

## Goals

1. Describe the heating curve of ice: it rises, stays flat while it melts, rises, and stays flat while it boils (ticks at step 3)
2. Explain that on the flat parts the energy pulls particles apart instead of speeding them up (ticks at step 4)
3. Work out the energy to melt or boil with $Q = mL$ (ticks at step 5)
4. Explain why steam burns worse than boiling water and why sweating cools you (ticks at step 7)

## Misconceptions this lesson fixes

- **Heating something always makes it hotter** → while the ice melts, the flame keeps heating but the thermometer stays at 0 °C (step 2).
- **The energy on the flat parts is lost or wasted** → it goes into pulling the particles apart, and comes back out when the water freezes or the steam condenses (step 4).
- **Melting and boiling take about the same energy as heating** → boiling 100 g of water away takes 226 000 J, more than 5 times the 42 000 J to heat it from 0 °C to 100 °C (step 5).
- **Water and steam at 100 °C are equally dangerous** → 10 g of steam gives your skin about 9.5 times as much energy as 10 g of boiling water (step 6).

## Metrics (HUD)

| key    | label           | meaning                                     |
| ------ | --------------- | ------------------------------------------- |
| temp   | Temperature     | the thermometer reading, °C                 |
| energy | Energy supplied | energy the flame has given the 100 g, in kJ |
| state  | State           | ice, melting, water, boiling or all steam   |

Checked numbers (python3). 100 g = 0.1 kg of ice from the freezer at −20 °C. Ice $c = 2100$ J/(kg·°C), water $c = 4200$ J/(kg·°C), $L$(melting) $= 334\,000$ J/kg, $L$(boiling) $= 2\,260\,000$ J/kg. Warm the ice −20 → 0 °C: $0.1 \times 2100 \times 20 = 4200$ J (4.2 kJ). Melt: $0.1 \times 334\,000 = 33\,400$ J (running total 37.6 kJ). Warm the water 0 → 100 °C: $0.1 \times 4200 \times 100 = 42\,000$ J (total 79.6 kJ). Boil away: $0.1 \times 2\,260\,000 = 226\,000$ J (total 305.6 kJ). Boiling ÷ warming the water $= 226\,000 \div 42\,000 = 5.38$. Melt 200 g: $66\,800$ J. Slider readings: 2 kJ → −10.5 °C; 4 kJ → −1.0 °C; 6–36 kJ → 0 °C; 40 kJ → 5.7 °C; 60 kJ → 53.3 °C; 80–304 kJ → 100 °C; 306 kJ → all steam, 100 °C. Burn (skin at 37 °C): 10 g of water cooling 100 → 37 °C gives $0.01 \times 4200 \times 63 = 2646$ J; 10 g of steam first condenses, giving $0.01 \times 2\,260\,000 = 22\,600$ J, then cools: total $25\,246$ J; $25\,246 \div 2646 = 9.54$. Each gram of sweat that evaporates takes more than 2000 J (about 2260 J at 100 °C, a little more at skin temperature). Scene: graph frame x 90–490 (0–320 kJ), y 60–350 (120 °C to −40 °C).

## Storyboard

### Step 1 · Ice on the stove · problem

**Title:** Heat ice on a steady flame. What does the thermometer do?

**Scene:** Left: graph axes drawn from `segment`s and `text` ticks (frame x 90–490, y 60–350; energy supplied 0–320 kJ in 40s, temperature −40 to 120 °C in 20s, faint grid lines), labelled "temperature (°C)" and "energy supplied (kJ)". One `point` at (0 kJ, −20 °C) and a big "?" (tone `unknown`) in the middle of the graph. Right: a pan (open `polygon`, handle `segment`) on a flame (two `polygon` flames, tones `accent` and `error`), holding four ice cubes (`rect`, tone `blue`), with a thermometer (tube `rect`, column `segment`, bulb `counter`) standing in it, reading −20 °C. Above the pan: `text` "100 g of ice".

**Body:**

Take 100 g of ice from the freezer, at −20 °C, and heat it in a pan on a <b>steady flame</b>. The flame gives it the same energy every second, so the energy supplied grows steadily.

You watch the thermometer as the ice warms, melts, and the water heats and boils. What will the graph of temperature against energy look like?

**Changes:** `+ empty temperature–energy graph` · `+ pan of ice on a flame` · `+ thermometer at −20 °C`

**Metrics:** temp = −20 °C · energy = 0 kJ · state = ice

### Step 2 · Stuck at zero · predict

**Title:** What happens while the ice melts?

**Scene:** As step 1, but the curve (`plot`, tone `blue`) now rises steeply from (0, −20) to (4.2, 0) and the point sits at (4.2 kJ, 0 °C); the thermometer reads 0 °C; `text` "ice starts to melt" beside the point. The "?" moves right of the point. After the reveal: the "?" goes, the curve runs flat along 0 °C to 37.6 kJ with "melting" above it; the ice cubes go and the pan holds water (`polygon`, tone `blue`); the thermometer still reads 0 °C.

**Body:**

The ice warmed fast, from −20 °C to 0 °C, using only 4.2 kJ. Now it starts to melt. The flame keeps heating at the same rate. What does the thermometer do while the ice melts?

After the reveal:

The thermometer <b>stays at 0 °C</b> until the very last piece of ice has melted. That takes another 33.4 kJ, about eight times as much as warming the ice did.

The flame never stopped. All that energy went in, and the temperature didn't move.

**Callout (warn):** Heating does not always make something hotter. While a substance melts or boils, the energy it takes in changes its state, and its temperature stays the same.

**Changes:** `+ curve from −20 °C to 0 °C` · `~ thermometer: 0 °C` · `~ (after you answer) + flat line at 0 °C: melting` · `~ (after you answer) ice → water`

**Metrics:** temp = 0 °C · energy = 4.2 kJ · state = melting (after the reveal: energy = 37.6 kJ · state = water)

**Interaction:** `predict`: "While the ice melts, the thermometer…" Choices: (a) "keeps rising at the same rate" (b) "stays at 0 °C until all the ice has melted" ✔ (c) "drops below 0 °C, because melting ice takes in cold" (d) "jumps quickly to 100 °C". Hint for (a): "The energy keeps coming in, but watch the ice: some of the energy must go into melting it. The thermometer stays put." Hint for (c): "There is no such thing as 'cold' flowing. Energy only flows into the ice from the flame, and the reading stays at 0 °C." Hint for (d): "Water can't boil while there is still ice in it. The mix stays at 0 °C until the ice is gone."

### Step 3 · The heating curve · explore

**Title:** Two flat parts: melting and boiling

**Scene:** The pan, flame and thermometer go. The graph stays and now shows the whole curve (`plot`, tone `blue`): up to (4.2, 0), flat to (37.6, 0), up to (79.6, 100), flat to (305.6, 100). Labels "melting" above the first flat part and "boiling" above the second. A `point` (tone `accent`) rides along the curve at the slider's energy. Right: `text` with the state name above a particle box (`rect` x 560–760, y 190–350) holding 16 particles (`counter`, r 11) that keep their ids: a 4 × 4 block for ice; while melting, the block loses one column at a time from the right and those particles pool beside it on the floor in touching rows; water: two touching rows across the floor; while boiling, particles leave the rows and spread through the box with motion arrows; all steam: all 16 spread out.

**Body:**

Drag the slider to feed the ice more energy. Watch the point and the particles.

On the <b>slopes</b>, the temperature rises: first the ice warms, then the water. On the <b>flat parts</b>, the temperature stays put: at 0 °C while the ice melts, and at 100 °C while the water boils.

Boiling is by far the longest part. Turning 100 g of water at 100 °C into steam takes 226 kJ.

**Changes:** `− pan, flame and thermometer` · `+ whole heating curve` · `+ particle box` · `+ energy slider`

**Metrics:** temp = 0 °C · energy = 20 kJ · state = melting (live: 2 kJ → −10.5 °C, ice; 60 kJ → 53.3 °C, water; 200 kJ → 100 °C, boiling; 306 kJ → 100 °C, all steam)

**Interaction:** `slider`: "Energy supplied (kJ)", 0 to 306 in steps of 2, starts at 20. The point, the state name, the particles and all three metrics update live. While melting or boiling, the share of particles that have changed state follows the energy (for example 100 kJ: 1 of the 16 has escaped).

### Step 4 · Where does it go? · insight

**Title:** On the flat parts, energy pulls particles apart

**Scene:** The graph and slider go. Two particle boxes side by side (`rect` x 60–360 and x 440–740, y 110–290). Left, titled "On a slope": 9 particles in a 3 × 3 block, each with a long arrow (they move faster); caption "particles speed up" and "temperature rises". Right, titled "On a flat part": 9 particles, five still in a block and four broken away from it, each with a short arrow (they move no faster); caption "particles break free" and "temperature stays the same". At the bottom: `text` "Latent heat: hidden energy that breaks particles free".

**Body:**

Temperature measures how fast the particles move. On a slope, the energy makes them <b>move faster</b>, so the temperature rises.

On a flat part, the energy does a different job. The particles are held to their neighbours, and pulling them apart takes energy. So the energy <b>breaks particles free</b> and their speed stays the same, and so does the temperature.

This energy is called <b>latent heat</b>. Latent means hidden: it goes in, but no thermometer shows it.

**Callout (insight):** The energy isn't lost. When the water freezes again, or the steam condenses back into water, the particles pull back together and give out exactly the same energy.

**Changes:** `− graph and slider` · `+ two particle pictures: slope and flat part`

**Metrics:** temp = 100 °C · energy = 305.6 kJ · state = all steam

### Step 5 · Q = mL · derive

**Title:** Latent heat: energy per kilogram

**Scene:** The particle boxes go. The graph returns (left) with the whole curve. Under the two flat parts: width markers (`segment`, arrows at both ends, tone `accent`) labelled "33.4 kJ" and "226 kJ". Right: a `panel` (x 510, w 268) titled "Melting ice at 0 °C": "100 g: 33 400 J", "200 g: 66 800 J", "1 kg: 334 000 J", "$Q = mL$" (highlighted), "$L$ in J/kg".

**Body:**

The width of each flat part is the energy needed to change the state. Melting 100 g of ice took 33 400 J. Twice the ice takes twice the energy, 66 800 J, and 1 kg takes 334 000 J.

The energy to change the state of 1 kg is called the <b>specific latent heat</b>, $L$. For any mass, $Q = mL$: energy (J) = mass (kg) × latent heat (J/kg). For ice melting, $L = 334\,000$ J/kg. For water boiling, $L = 2\,260\,000$ J/kg.

Check the boiling flat: $Q = 0.1\ \text{kg} \times 2\,260\,000\ \text{J/kg} = 226\,000$ J. That is more than 5 times the 42 000 J it took to heat the water from 0 °C to 100 °C.

**Callout (tip):** Use $Q = mc\Delta T$ on the slopes, where the temperature changes. Use $Q = mL$ on the flat parts, where the state changes and the temperature doesn't.

**Changes:** `− particle boxes` · `+ heating curve with the flat parts measured` · `+ Q = mL working`

**Metrics:** temp = 100 °C · energy = 305.6 kJ · state = all steam

### Step 6 · Steam burns · predict

**Title:** Steam or boiling water: which burns worse?

**Scene:** The graph and panel go. Two rows. Top row: a kettle spout (`polygon`, tone `teal`) with a puff of steam (faint `counter`s, tone `muted`), then the title "10 g of steam at 100 °C" and an empty energy bar (outline `rect`, x 220–760; 540 units = 26 000 J). Bottom row: a cup of boiling water (open `polygon` with a water `polygon`, tone `blue`), the title "10 g of water at 100 °C" and its empty bar. At the right end above each bar: "? J". At the bottom: muted `text` "Each one cools to 37 °C on your skin". After the reveal: the water bar fills to 2646 J (tone `blue`, label "2646 J"); the steam bar fills with 22 600 J labelled "condensing: 22 600 J" (tone `accent`) followed by 2646 J (tone `blue`), labelled "25 246 J" in all; the bottom text becomes "Blue: cooling from 100 °C to 37 °C".

**Body:**

10 g of steam and 10 g of water, both at 100 °C, touch your skin. Each cools to your body temperature, 37 °C. Which gives your skin more energy?

After the reveal:

The water cools from 100 °C to 37 °C and gives $0.01 \times 4200 \times 63 = 2646$ J.

The steam first <b>condenses</b> into water on your skin, giving out its latent heat: $0.01 \times 2\,260\,000 = 22\,600$ J. Then that water cools like the other, giving another 2646 J. In total, 25 246 J: about <b>9.5 times as much</b>. That is why a pressure cooker's whistle of steam is so dangerous.

**Changes:** `− graph and panel` · `+ steam and boiling water, 10 g each` · `~ (after you answer) energy bars fill`

**Metrics:** temp = 100 °C · energy = 305.6 kJ · state = all steam

**Interaction:** `predict`: "Which gives your skin more energy?" Choices: (a) "The same: both are at 100 °C" (b) "The boiling water: water holds heat better than a gas" (c) "The steam" ✔. Hint for (a): "Same temperature doesn't mean same energy to give. Steam must turn back into water first, and that gives out its latent heat." Hint for (b): "Water does hold a lot of heat, but the steam is water too, plus 2260 J of latent heat in every gram, given out as it condenses."

### Step 7 · Sweat cools you · insight

**Title:** Why sweating cools you down

**Scene:** The kettle, cup and bars go. A close-up of skin: a thick band along the bottom (`rect`, tone `accent`, faint, y 330–380) labelled "skin". On it, a layer of sweat particles (`counter`s, tone `blue`) with short arrows; three faster particles leave the layer upwards with long arrows, labelled "the fastest particles escape". Energy arrows (`segment`, tone `error`) rise from the skin into the sweat, labelled "energy from your skin". Right: a clay pot (matka, `polygon`, tone `accent`) with small drops on its outside and `text` "A matka cools" / "water the same way" above it.

**Body:**

Sweat is water on your skin. Its particles move at different speeds, and the fastest ones escape into the air: the water <b>evaporates</b>. To break free, each one takes energy, and it takes it from your skin.

Every gram of sweat that evaporates carries away more than 2000 J. Your skin loses that energy, so <b>you cool down</b>.

A clay matka works the same way. Water seeps through tiny holes and evaporates from the outside, taking energy from the water inside and keeping it cool.

**Callout (concept):** Boiling happens at 100 °C, with bubbles all through the water. Evaporation happens at any temperature, only from the surface.

**Changes:** `− kettle, cup and bars` · `+ sweat on skin, fast particles escaping` · `+ matka`

**Metrics:** temp = 100 °C · energy = 305.6 kJ · state = all steam

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The skin and matka go. The heating curve returns on the left with "melting" and "boiling" labels. Right: a `panel` (x 520, w 250) titled "Latent heat": "Flat: state changes", "Slope: temperature changes", "$Q = mL$", "Ice: 334 000 J/kg", "Water: 2 260 000 J/kg".

**Body:**

- While a substance <b>melts or boils</b>, its temperature stays the same, even though it takes in energy.
- That energy, the <b>latent heat</b>, pulls particles apart instead of speeding them up.
- $Q = mL$. Ice melting: $L = 334\,000$ J/kg. Water boiling: $L = 2\,260\,000$ J/kg.
- Freezing and condensing give the same energy back. That is why steam burns worse than boiling water.
- Evaporation takes energy from what is left behind, so sweat cools you.

**Callout (next):** Next: pour hot water into cold. Where does the energy go, and what temperature do you end up with?

**Changes:** `− skin and matka` · `+ heating curve` · `+ recap card`

**Metrics:** temp = 100 °C · energy = 305.6 kJ · state = all steam

## Recap

- On a heating curve, the temperature stays flat while a substance melts (0 °C for ice) or boils (100 °C for water).
- The energy taken in on the flat parts, the latent heat, separates the particles; it does not raise the temperature.
- $Q = mL$, with $L$ in J/kg: 334 000 J/kg to melt ice, 2 260 000 J/kg to boil water.
- Freezing and condensing give the latent heat back; evaporation takes it from whatever is left behind.

## Practice

1. How much energy does it take to melt 2 kg of ice that is already at 0 °C? — **Answer:** 668 000 J — _Why:_ $Q = mL = 2\ \text{kg} \times 334\,000\ \text{J/kg} = 668\,000$ J.
2. Water is boiling in a pan and the gas is turned up. What happens to the temperature of the water? — **Answer:** it stays at 100 °C; the water boils away faster — _Why:_ while water boils, the extra energy turns more water into steam instead of raising the temperature.
3. How much energy does it take to boil away 500 g of water that is already at 100 °C? — **Answer:** 1 130 000 J — _Why:_ $Q = 0.5\ \text{kg} \times 2\,260\,000\ \text{J/kg} = 1\,130\,000$ J.
4. A 2000 W kettle has 100 g of water boiling in it. How long does it take to boil all of it away, ignoring any losses? — **Answer:** 113 s — _Why:_ $Q = 0.1 \times 2\,260\,000 = 226\,000$ J; time = energy ÷ power $= 226\,000 \div 2000 = 113$ s.
5. How much energy turns 50 g of ice at 0 °C into water at 20 °C? — **Answer:** 20 900 J — _Why:_ melt it: $0.05 \times 334\,000 = 16\,700$ J; then warm the water: $0.05 \times 4200 \times 20 = 4200$ J; total 20 900 J.

## Visuals needed

- Heating curve on hand-made axes: `segment`s for the axes and faint grid lines, `text` for ticks (the kit's `axes` always puts the x-axis through 0, which would run along the melting line); `plot` for the curve; `point` riding on it.
- Pan on a flame (new, small): open `polygon` pan, `segment` handle, two `polygon` flames, `rect` ice cubes, water `polygon`.
- `thermometer` (planned for `physics-2d`): tube `rect`, column `segment`, bulb `counter`, reading `text`, as in `thermal-equilibrium`.
- `particles` (planned for `physics-2d`): 16 counters with fixed ids moving between block, floor layer and spread-out gas positions; motion arrows from `segment`s.
- Energy bars: outline and filled `rect`s with `text`, as in `what-is-energy`.
- Kettle spout and steam, cup of water, skin band, matka: `polygon`, `rect`, `counter`, `segment`.

## Next up

`calorimetry`: when hot and cold things touch, the energy one loses is the energy the other gains, and latent heat lets you work out what ice does to a drink.
