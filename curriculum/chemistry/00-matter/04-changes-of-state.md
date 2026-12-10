---
id: changes-of-state
module: 00-matter
title: Melting, boiling, condensing, freezing
summary: Keep a flame under melting ice and the thermometer sits stuck at 0 °C. Where is all that heat going?
level: beginner
minutes: 9
requires: [solids-liquids-gases]
curricula: [CBSE 9, ICSE 7, TN 7, IGCSE]
---

# Melting, boiling, condensing, freezing

## Why this matters

Put a pan of ice on a flame with a thermometer in it. The temperature climbs to 0 °C, then stops, for minutes, while the flame keeps burning. Later it stops again at 100 °C. The heat is not lost: it is doing a hidden job on the particles, and that job explains why steam burns so badly and why wet clothes dry.

## Goals

1. Explain where the heat goes while ice melts at a steady 0 °C (ticks at step 2)
2. Read a heating curve from ice to steam (ticks at step 3)
3. Work out how much heat melting and boiling take compared with warming (ticks at step 4)
4. Name the four changes of state and what the particles do in each (ticks at step 5)
5. Tell evaporation from boiling (ticks at step 6)

## Misconceptions this lesson fixes

- **Heat and temperature are the same thing** → heat goes in while the temperature stays at 0 °C (steps 2 and 3).
- **While ice melts, the flame's heat is wasted** → it frees particles from their fixed places (step 2).
- **Water only turns into a gas at 100 °C** → the fastest particles escape from the surface at any temperature: evaporation (step 6).
- **Particles get bigger when they are heated** → they move faster and farther apart; their size doesn't change (step 5).

## Metrics (HUD)

| key   | label       | meaning                                                       |
| ----- | ----------- | ------------------------------------------------------------- |
| temp  | Temperature | the thermometer reading, °C                                   |
| state | State       | solid, melting, liquid, boiling or gas                        |
| heat  | Heat added  | heat put into 1 g, starting from ice at −10 °C, in joules (J) |

Checked values (python3), for 1 g: warm ice −10 → 0 °C: 2.1 J/(g °C) × 10 = 21 J; melt: 334 J (total 355 J); warm water 0 → 100 °C: 4.18 × 100 = 418 J (total 773 J); boil: 2260 J (total 3033 J); warm steam 100 → 110 °C: 2.0 × 10 = 20 J (total 3053 J). 334 ÷ 4.18 = 79.9 ≈ 80; 2260 ÷ 4.18 = 540.7 ≈ 540. Steam on skin: condensing 2260 J + cooling 100 → 37 °C 4.18 × 63 = 263 J = 2523 J, versus 263 J for boiling water: 9.6 ≈ 10 times. Practice: 5 × 334 = 1670 J; 10 × 4.18 × 20 = 836 J.

## Storyboard

### Step 1 · Stuck at 0 °C · problem

**Title:** The flame is on. Why doesn't it get hotter?

**Scene:** Left: a `burner` (Bunsen, base (180, 420), low blue flame) under a gauze `segment`, with a `glass` beaker (base (180, 282)) holding three ice cubes (`rect`) in a little water. A thermometer (`rect` tube, `circle` bulb, red `rect` level) dips into the beaker; above it, `text` "0 °C". Right: `text` lines "Flame on for 5 minutes…" and "the thermometer still reads 0 °C" and a big "?" (tone `unknown`).

**Body:**

Put some ice from the freezer in a beaker and heat it. The thermometer climbs to 0 °C and then stops. Five minutes later, with the flame still on, it <b>still reads 0 °C</b>.

The flame is pouring heat in. Why isn't the temperature going up?

**Callout (tip):** Safe to try with an adult: use a small flame, stand the beaker on a gauze, and handle hot glass with tongs.

**Changes:** `+ ice in a beaker on a flame` · `+ thermometer at 0 °C` · `+ the question`

**Metrics:** temp = ? · state = ? · heat = ?

### Step 2 · Where does heat go? · predict

**Title:** Where does the heat go while ice melts?

**Scene:** The beaker and flame go. Middle: a `particleBox` (x 220–580, y 100–360, 30 blue particles, r 12) half melted (heat 0.5). Under it, three short flame arrows (`segment`, accent) pointing up into the box, and `text` "heat in" beside them. After the reveal: the box melts fully (heat 1) and `text` "heat frees particles from their fixed places" appears above it.

**Body:**

The ice is melting at 0 °C, with heat flowing in from the flame. What is that heat doing?

After the reveal:

The heat is <b>breaking particles free</b> from their fixed places. Each particle in the ice is held by the pull of its neighbours; it takes energy to pull it loose so it can slide.

The temperature measures how fast particles jiggle on average. While the heat is busy freeing particles, they don't speed up, so the temperature stays at 0 °C until the last bit of ice has melted.

**Changes:** `− beaker, flame and thermometer` · `+ half-melted ice as particles` · `+ heat arrows` · `~ (after you answer) the ice melts and the label appears`

**Metrics:** temp = 0 °C · state = melting · heat = ? (after the reveal: heat = frees particles)

**Interaction:** `predict`: "While ice melts at 0 °C, the heat from the flame…" Choices: (a) "is lost into the air" (b) "breaks particles free from their fixed places" ✔ (c) "can't get in until the ice has melted" (d) "makes the particles bigger". Hint for (a): "If the heat were lost, the ice wouldn't melt. Something is using it." Hint for (c): "The ice is melting the whole time, and melting needs heat. So heat is getting in." Hint for (d): "Particles never change size. Think about what holds them in their places."

### Step 3 · Heating curve · explore

**Title:** From ice to steam: two flat steps

**Scene:** The arrows go; the box shrinks to the right (x 520–760, y 90–290). Left: a graph drawn with `segment`s (frame x 80–460, y 70–330): temperature (°C, −20 to 120) up the side with ticks −20, 0, 50, 100; "heat added to 1 g (J)" along the bottom with ticks 0, 1000, 2000, 3000. The heating curve (accent `polygon`, open) through (0 J, −10 °C), (21, 0), (355, 0), (773, 100), (3033, 100), (3053, 110). Labels "melting" under the first flat part and "boiling at 100 °C" above the second. A dot (`counter`) rides the curve. Under the box: `text` with the state. A slider sets the heat added, 0–3050 J.

**Body:**

Drag the slider to keep heating 1 g of ice from the freezer, at −10 °C. The temperature rises, then <b>stays flat</b> at 0 °C while the ice melts, rises again, and stays flat at 100 °C while the water boils.

On each flat part, heat is pulling particles apart instead of speeding them up. Watch the particle box: it melts on the first flat part and boils on the second.

**Callout (warn):** Heat and temperature are not the same. Heat is energy flowing in. Temperature tells you how fast the particles jiggle. On the flat parts, heat goes in but the temperature doesn't change.

**Changes:** `− heat arrows` · `+ heating curve with a moving dot` · `+ slider: heat added`

**Metrics:** temp = −10 °C · state = solid (ice) · heat = 0 J (live: the reading on the curve; state "melting" from 21 to 355 J, "liquid (water)" to 773 J, "boiling" to 3033 J, then "gas (steam)")

**Interaction:** `slider`: "Heat added (J)", 0–3050 in steps of 50 (starts at 0). The dot rides the curve; the particle box tweens from heat 0 through 1 to 2; the state text and the metrics update.

### Step 4 · Hidden heat · derive

**Title:** Melting takes as much heat as warming by 80 °C

**Scene:** The graph and box go. Left: three horizontal bars (`rect`, 0.12 units per J) from x 60: "melt 1 g of ice: 334 J" (40 units), "warm 1 g of water from 0 to 100 °C: 418 J" (50 units), "boil 1 g of water: 2260 J" (271 units), each with its label above. Right: a `panel` (x 430, w 340) titled "Compare": "Warm 1 g of water by 1 °C: 4.18 J", "Melt 1 g of ice: 334 J", "334 ÷ 4.18 ≈ 80", "Boil 1 g of water: 2260 J", "2260 ÷ 4.18 ≈ 540" (highlighted).

**Body:**

Warming 1 g of water by 1 °C takes 4.18 joules (J) of heat. Melting 1 g of ice takes 334 J. Since 334 ÷ 4.18 ≈ 80, <b>melting ice takes as much heat as warming the water by 80 °C</b>.

Boiling is even hungrier: 2260 J for 1 g, the same as warming it by about 540 °C. In a gas the particles must be pulled completely away from each other, not only loosened.

**Callout (insight):** That heat comes back out when steam condenses. 1 g of steam on your skin gives out about 10 times as much heat as 1 g of boiling water. That is why steam from a pressure cooker burns so badly.

**Changes:** `− graph and particle box` · `+ three heat bars` · `+ comparison panel`

**Metrics:** temp = 0 °C and 100 °C · state = melting, boiling · heat = 334 J, 2260 J

### Step 5 · Four changes · explore

**Title:** Melting, boiling, condensing, freezing

**Scene:** The bars and panel go. Three small `particleBox`es in a row (x 60, 300, 540; y 190–330; 200 × 140) labelled "Solid", "Liquid", "Gas". Top row: arrows (`segment`) pointing right with `card`s "Melting" (280, 130) and "Boiling" (520, 130). Bottom row: arrows pointing left with `card`s "Freezing" (280, 380) and "Condensing" (520, 380). Top: two lines of `text` explaining the card you tapped (at first: "Tap a change to see what the particles do."). The tapped card lights up (tone `accent`).

**Body:**

Tap each change. Heating goes left to right: <b>melting</b> (solid to liquid) and <b>boiling</b> (liquid to gas). Cooling goes right to left: <b>condensing</b> (gas to liquid) and <b>freezing</b> (liquid to solid).

For water, melting and freezing both happen at 0 °C, and boiling and condensing at 100 °C. Freezing gives back the heat melting took; condensing gives back the heat boiling took.

**Callout (warn):** Particles don't grow when they are heated, or shrink when cooled. Only their speed and spacing change.

**Changes:** `− bars and panel` · `+ solid, liquid and gas boxes` · `+ four change cards to tap`

**Metrics:** temp = 0 °C and 100 °C · state = all four changes · heat = 334 J, 2260 J

**Interaction:** `tap` (one): the four cards. Tapping one lights it and shows its two lines: Melting: "Melting: solid → liquid. Heat breaks particles" / "out of their fixed places. Ice melts at 0 °C." Boiling: "Boiling: liquid → gas. Particles escape the" / "liquid completely. Water boils at 100 °C." Freezing: "Freezing: liquid → solid. Cooled particles" / "settle into fixed places: 0 °C for water." Condensing: "Condensing: gas → liquid. Cooled particles" / "cling together, like steam on a cold lid."

### Step 6 · Drying clothes · predict

**Title:** How do wet clothes dry at 30 °C?

**Scene:** The cycle goes. Left: `text` lines "Wet shirt on a line" / "30 °C, dry by evening". Right: a `particleBox` (x 330–730, y 170–370, 40 blue particles, liquid) showing the water in the cloth. After the reveal: four particles (`counter`s) fly up from the surface, each with an up arrow, and `text` "the fastest particles escape from the surface" above them.

**Body:**

A wet shirt on a line dries in a few hours at 30 °C. But water boils at 100 °C. How did the water turn into a gas?

After the reveal:

Particles in a liquid don't all move at the same speed. At the surface, a few of the <b>fastest particles</b> break free and fly off into the air. This is <b>evaporation</b>, and it happens at any temperature.

Boiling is different: at 100 °C, bubbles of gas form all through the liquid. Evaporation only happens at the surface, slowly; warmth, wind and spreading the shirt out speed it up.

**Changes:** `− the cycle` · `+ water in a wet shirt, as particles` · `~ (after you answer) fast particles escape from the surface`

**Metrics:** temp = 30 °C · state = evaporating · heat = ?

**Interaction:** `predict`: "The water in the shirt turns into a gas at 30 °C because…" Choices: (a) "the sun heats the shirt to 100 °C" (b) "the fastest particles escape from the surface" ✔ (c) "the cloth soaks the water up and hides it" (d) "air particles carry the water particles away in pieces". Hint for (a): "A shirt in the sun feels warm, not boiling. It even dries in the shade." Hint for (c): "Weigh the shirt: it gets lighter as it dries. The water has really left." Hint for (d): "Water particles don't break into pieces. They leave whole, as a gas."

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The shirt water goes. The cycle from step 5 returns (three boxes, four cards, all plain), with `text` at the top "Water: melts and freezes at 0 °C, boils and condenses at 100 °C".

**Body:**

- Heating: <b>melting</b> (solid → liquid) and <b>boiling</b> (liquid → gas). Cooling: <b>condensing</b> and <b>freezing</b>.
- While a substance melts or boils, heat frees particles instead of speeding them up, so the temperature stays flat.
- Melting 1 g of ice takes 334 J; boiling 1 g of water takes 2260 J. Cooling gives that heat back.
- <b>Evaporation</b> happens at any temperature: the fastest particles escape from the surface.

**Callout (next):** Next: why can you smell food cooking from another room? Particles on the move: diffusion.

**Changes:** `− shirt water` · `+ the four changes of state, with water's temperatures`

**Metrics:** temp = 0 °C and 100 °C · state = all four changes · heat = 334 J, 2260 J

## Recap

- Melting: solid → liquid; freezing: liquid → solid (0 °C for water).
- Boiling: liquid → gas; condensing: gas → liquid (100 °C for water).
- During melting and boiling, heat frees particles and the temperature stays flat.
- Heat and temperature are different: heat is energy flowing in; temperature measures how fast particles move.
- Evaporation happens at any temperature, from the surface only.

## Practice

1. Water is cooled to 0 °C and loses more heat. What happens? — **Answer:** it freezes into ice, staying at 0 °C until it has all frozen — _Why:_ the heat given out comes from particles settling into fixed places, so the temperature doesn’t drop until all the water has frozen.
2. How much heat does it take to melt 5 g of ice at 0 °C? — **Answer:** 1670 J — _Why:_ each gram takes 334 J: 5 × 334 = 1670 J.
3. How much heat warms 10 g of water by 20 °C? — **Answer:** 836 J — _Why:_ 4.18 J per gram per °C: 10 × 4.18 × 20 = 836 J.
4. Why do you feel cold when you step out of a bath, even on a warm day? — **Answer:** water evaporating from your skin takes heat from you — _Why:_ the fastest particles escape, carrying energy away and leaving the rest cooler.
5. Why does 1 g of steam at 100 °C burn much worse than 1 g of water at 100 °C? — **Answer:** the steam gives out about 10 times as much heat — _Why:_ condensing gives out 2260 J and cooling to body temperature another 263 J (2523 J in all), against 263 J for the hot water alone: 2523 ÷ 263 ≈ 10.

## Visuals needed

- `burner` + `glass`: ice in a beaker on a low flame; a thermometer built from `rect`s and a `circle`.
- `particleBox`: melting (heat 0 → 1) and boiling (1 → 2) driven by the heat slider; small boxes for solid, liquid and gas in the cycle.
- Heating curve: `segment` axes with `text` ticks, an open `polygon` for the curve and a `counter` dot (the math `axes` would draw its x-axis at 0 °C, across the middle).
- `rect`: heat bars; `panel`: comparison; `card`: tap targets for the four changes; `counter` + `segment`: escaping particles.

## Next up

`diffusion`: particles never stop moving, so they spread out on their own: why smells cross a room.
