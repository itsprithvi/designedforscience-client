---
id: temperature
module: 04-heat-and-matter
title: Temperature and thermometers
summary: Your two hands can disagree about the same bowl of water. Find out what temperature really measures, and how a thermometer reads it.
level: beginner
minutes: 8
requires: [particle-model]
curricula: [CBSE 7, ICSE 7, TN 7, CBSE 11, IGCSE]
---

# Temperature and thermometers

## Why this matters

Put one hand in icy water and the other in hot water, then put both into the same bowl of tap water. One hand says warm, the other says cold. Skin is a poor judge. A thermometer gives the same answer every time, and the particle model explains what that answer means.

## Goals

1. Say that temperature measures how fast particles jiggle on average (ticks at step 2)
2. Explain how the Celsius scale is made from two fixed points (ticks at step 4)
3. Explain why the liquid in a thermometer climbs the tube (ticks at step 5)
4. Read a clinical thermometer to 0.1 °C (ticks at step 6)
5. Change degrees Celsius to kelvin (ticks at step 7)

## Misconceptions this lesson fixes

- **Your hand can tell you the temperature** → two hands give two answers for the same bowl (step 1).
- **More water means a higher temperature** → a big pot and a small pan both boil at 100 °C (step 3).
- **Temperature and heat are the same thing** → the big pot holds far more energy at the same temperature (step 3).
- **The liquid in a thermometer rises because its particles get bigger** → they jiggle harder and push a little farther apart (step 5).

## Metrics (HUD)

| key    | label                  | meaning                                             |
| ------ | ---------------------- | --------------------------------------------------- |
| temp   | Temperature            | the reading in degrees Celsius                      |
| speed  | Typical particle speed | how fast a water particle moves at that temperature |
| kelvin | In kelvin              | the same temperature on the kelvin scale            |

Checked values (python3): typical (root-mean-square) speed of a water particle, $\sqrt{3RT/M}$ with $R = 8.314$ J/(mol·K), $M = 0.018015$ kg/mol: 0 °C → 615 m/s, 20 °C → 637 m/s, 30 °C → 648 m/s, 37 °C → 655 m/s, 38.4 °C → 657 m/s, 100 °C → 719 m/s. A passenger jet cruises at about 900 km/h = 250 m/s, and 615 ÷ 250 = 2.5. Thermometer: bulb 200 mm³ of alcohol growing about $\tfrac{1}{1000}$ of its volume per °C → 0.2 mm³ per °C; tube hole 0.08 mm² (about 0.32 mm wide) → 0.2 ÷ 0.08 = 2.5 mm per °C, so 0–100 °C spans 250 mm. Clinical scale 35–42 °C over 600 scene units = 85.7 units per °C. Kelvin: 37 + 273 = 310, 100 + 273 = 373, −273 + 273 = 0; 27 °C = 300 K; 77 K = −196 °C.

## Storyboard

### Step 1 · Two hands · problem

**Title:** Is the middle bowl warm or cold?

**Scene:** Three bowls (`polygon`, trapezoids 180 wide at the top, y 250–330) at x 150, 400 and 650, each with water (`polygon`, blue, teal, red tints). Labels above them (y 225): "Icy water", "Tap water", "Hot water". Readings under them (y 360): "10 °C", "? °C" (tone `unknown`), "45 °C". Two arrows (`segment`) at y 175 point from the outer bowls towards the middle one, labelled "left hand" and "right hand". Above them `text` "Left hand says warm. Right hand says cold." At the bottom: "How warm is the tap water, really?"

**Body:**

Put your left hand in icy water and your right hand in hot water for a minute. Then put both hands into one bowl of tap water.

Your left hand says the tap water is <b>warm</b>. Your right hand says it is <b>cold</b>. It can't be both. To measure how hot something is, you need something better than skin.

**Callout (concept):** Temperature is how hot or cold something is. We measure it in degrees Celsius, written °C.

**Changes:** `+ three bowls of water` · `+ your two hands' answers` · `+ the question`

**Metrics:** temp = ? · speed = ? · kelvin = ?

### Step 2 · Faster particles · explore

**Title:** Temperature is how fast the particles jiggle

**Scene:** The bowls go. Left: a box (x 60–360, y 90–390) labelled "Water at 20 °C" above, holding 9 blue particles (`counter`, r 14) spread in a loose 3 × 3 pattern, each with a motion arrow (`segment`) whose length grows with speed. Muted `text` under the box: "Gaps not to scale". Right: a `panel` (x 420, w 340) "Water particles": "Temperature: 20 °C", "Typical speed: 637 m/s", "A passenger jet: 250 m/s". Under it a speed bar (outline `rect` x 420–760, filled `rect` to the speed) on a 0–800 m/s scale with tick labels 0, 200, 400, 600, 800, titled "Typical speed (m/s)". A slider sets the temperature.

**Body:**

Zoom in on water and its particles are always moving, bumping into each other. Drag the slider to warm the water up.

The hotter the water, the <b>faster its particles jiggle</b>. Temperature measures how fast the particles move on average: at any moment some are a little faster and some a little slower.

**Callout (insight):** Even at 0 °C, water particles move at about 615 m/s, more than twice as fast as a passenger jet. They never get far before bumping into a neighbour.

**Changes:** `− bowls` · `+ zoomed-in water particles with motion arrows` · `+ slider for the temperature`

**Metrics:** temp = 20 °C · speed = 637 m/s · kelvin = ? (live: 0 °C → 615 m/s; 50 °C → 669 m/s; 100 °C → 719 m/s)

**Interaction:** `slider`: temperature, 0–100 °C in steps of 10 (starts at 20 °C). The box label, the arrow lengths, the panel, the speed bar and the metrics update live.

### Step 3 · Pot or pan · predict

**Title:** Big pot or small pan: which is hotter?

**Scene:** The box and bar go. A stove top (`rect`, y 380–400) with two flames (`polygon` triangles, tone `error`). On the left flame a big pot (`polygon`, x 90–350, y 220–370) of water labelled "Big pot: 5 kg of water"; on the right a small pan (x 520–680, y 310–370) labelled "Small pan: 0.5 kg". Each has a thermometer standing in it (tube `rect`, column `segment`, bulb `counter`) with the reading "?" above. Small bubbles (`circle`) in both. After the reveal: both readings show "100 °C"; 10 particles appear in the pot and 1 in the pan, all with the same arrow length; `text` "same speed for each particle" at the bottom.

**Body:**

A big pot and a small pan of water are both boiling hard on the stove. Which one has the higher temperature?

After the reveal:

Both read <b>100 °C</b>. Each particle in the pot jiggles just as fast, on average, as each particle in the pan.

The pot has ten times as many particles, so it holds far more energy in total. Temperature doesn't count the particles. It tells you how fast each one moves on average.

**Callout (warn):** Temperature is not the same as heat. A bathtub of warm water holds much more energy than a cup of boiling tea, but the tea has the higher temperature.

**Changes:** `+ boiling pot and pan, each with a thermometer` · `~ (after you answer) both read 100 °C` · `~ (after you answer) particles appear, all equally fast`

**Metrics:** temp = ? · speed = ? · kelvin = ? (after the reveal: temp = 100 °C · speed = 719 m/s)

**Interaction:** `predict`: "Which has the higher temperature?" Choices: (a) "The big pot: it has more water" (b) "The small pan: the heat is packed into less water" (c) "They are at the same temperature" ✔ (d) "The pot, because it has been heating for longer". Hint for (a): "More water means more particles, not faster ones. The particles in both are jiggling equally fast." Hint for (b): "Boiling water at normal air pressure is at 100 °C, however much of it there is." Hint for (d): "Once water boils, more heating boils it away faster. It doesn't push the temperature above 100 °C."

### Step 4 · Two fixed points · derive

**Title:** Making a scale from ice and boiling water

**Scene:** The stove goes. Left: a beaker (`polygon`, x 150–350, y 300–390) with a blank thermometer standing in it (tube x 243–257 from y 75; bulb at (250, 370)); its column top sits 2.5 units higher for each °C, with 0 °C at y 345 and 100 °C at y 95. A `panel` on the right (x 440, w 320) titled "The Celsius scale" reveals one more line per option. A `toggle` picks:

- **Melting ice:** ice cubes (`rect`, blue) in water; column at 0 °C; a tick and label "0 °C" at y 345. Panel shows "Melting ice: mark 0 °C".
- **Boiling water:** bubbles in the water and a flame under the beaker; column at 100 °C; ticks "0 °C" and "100 °C". Panel adds "Boiling water: mark 100 °C".
- **100 equal steps:** the beaker empties; the column sits at 0 °C; small ticks every 10 °C, labels 0, 50 and 100 °C. Panel adds "Split into 100 equal steps", "Each step is 1 °C", "Gap 250 mm → 2.5 mm per °C" (highlighted).

**Body:**

A thermometer needs a scale. The Celsius scale uses two temperatures that never change.

Stand the thermometer in melting ice and mark where the liquid stops: <b>0 °C</b>. Stand it in boiling water and mark again: <b>100 °C</b>. Then split the gap into 100 equal steps. Each step is <b>one degree Celsius</b>.

**Callout (concept):** These are called fixed points. Pure ice always melts at 0 °C, and pure water at normal air pressure always boils at 100 °C. High in the mountains, where the air pressure is lower, water boils below 100 °C.

**Changes:** `− stove, pot and pan` · `+ beaker with a blank thermometer` · `+ switch: melting ice, boiling water, 100 equal steps`

**Metrics:** temp = 0 °C · speed = 615 m/s · kelvin = ? (boiling: 100 °C · 719 m/s; steps: 0 to 100 °C · 615 to 719 m/s)

**Interaction:** `toggle`: "Melting ice", "Boiling water", "100 equal steps". The beaker contents, the column, the marks, the panel and the metrics change as above.

### Step 5 · Why the thread climbs · derive

**Title:** A big bulb and a thin tube

**Scene:** The same beaker and thermometer, now with marks every 10 °C (labels 0, 50, 100 °C) and tap water in the beaker; the column (tone `error`) stops at the water's temperature, with the reading above the tube ("30 °C"). Right: a `panel` (x 440, w 330) titled "One degree warmer": "Bulb: 200 mm³ of alcohol", "Grows $\tfrac{1}{1000}$ per °C: 0.2 mm³", "Hole in the tube: 0.08 mm²", "Rise: 0.2 ÷ 0.08 = 2.5 mm" (highlighted). Under it: `text` "Thread: 75 mm above the 0 °C mark" (live). A slider sets the water's temperature.

**Body:**

Here is the tap water from step 1 with a thermometer in it: <b>30 °C</b>, whatever your hands said. Drag the slider to change the water's temperature.

The bulb holds a liquid, coloured alcohol or mercury. As it warms, its particles jiggle harder and push a little farther apart, so the liquid <b>expands</b>. The only way out is up the thin tube.

The swelling is tiny, but the hole in the tube is even tinier, so it makes a long thread: 2.5 mm for every degree.

**Callout (warn):** The liquid's particles don't get bigger as it warms. The same particles take up more room because they jiggle harder.

**Changes:** `− beaker contents and the three options` · `+ tap water and a full scale` · `+ slider for the water's temperature` · `+ why the thread climbs`

**Metrics:** temp = 30 °C · speed = 648 m/s · kelvin = ? (live: 0 °C → 615 m/s; 100 °C → 719 m/s)

**Interaction:** `slider`: water temperature, 0–100 °C in steps of 10 (starts at 30 °C). The column, the reading, the thread text and the metrics update live.

### Step 6 · Clinical thermometer · technique

**Title:** Reading a doctor's thermometer

**Scene:** The beaker and panel go. A clinical thermometer lies across the stage: bulb (`counter`, r 16) at (70, 200), tube (`rect`, x 86–760, y 188–212) with a narrow kink (`polygon`) near the bulb at x 100. Scale from 35 °C at x 120 to 42 °C at x 720 (85.7 units per °C): small ticks every 0.1 °C, longer ticks every 0.5 °C, labels 35 … 42 under the tube, and "°C" at the end. A small arrow at 37 °C labelled "normal". The thread (`segment`, tone `error`) runs from the bulb to 38.4 °C (x 411). A `segment` arrow from `text` "kink: stops the thread falling back" points up at the kink. After the reveal: `text` "38.4 °C: a fever" above the end of the thread.

**Body:**

A doctor's thermometer, a <b>clinical thermometer</b>, only covers the temperatures a living body can have: <b>35 °C to 42 °C</b>. With only 7 degrees to fit in, each degree is long, so you can read it to 0.1 °C.

A kink in the tube near the bulb stops the thread sliding back when you take the thermometer out of your mouth, so you can read it calmly. Shake it to send the thread back down.

After the reveal:

It reads <b>38.4 °C</b>. Normal body temperature is about 37 °C, so this person has a fever.

**Callout (warn):** Never put a clinical thermometer in hot tea or boiling water. Its scale stops at 42 °C, so the liquid runs out of room and the glass can crack.

**Changes:** `− beaker and panel` · `+ clinical thermometer, 35–42 °C` · `~ (after you answer) the reading is labelled`

**Metrics:** temp = ? · speed = ? · kelvin = ? (after the reveal: temp = 38.4 °C · speed = 657 m/s)

**Interaction:** `input`: "What temperature does this thermometer show, in °C?" Answer 38.4 (tolerance 0.04). Hint for 38: "Count the small marks after the 38. Each one is 0.1 °C." Hint for 37.4 or 39.4: "Find the last big number the thread passes. That is the whole degrees." Other answers: "Each small mark is 0.1 °C. Find the last big number before the end of the thread, then count the small marks."

### Step 7 · Kelvin · insight

**Title:** Kelvin: a scale that starts at the very bottom

**Scene:** The clinical thermometer goes. Two vertical scales: Celsius line (`segment`, x 180, y 70–380) and kelvin line (x 460), headed "Celsius" and "Kelvin" (y 45). Same marks on both, at 0.831 units per degree from −273 °C at y 380: absolute zero (y 380), ice melts (y 153), body (y 122), water boils (y 70). Left labels: "−273 °C", "0 °C", "37 °C", "100 °C"; right labels: "0 K", "273 K", "310 K", "373 K"; names in the middle ("absolute zero", "ice melts", "body", "water boils") with short dashed links to each line. Right: a `panel` (x 560, w 210): "$K = {}^\circ\text{C} + 273$", "0 °C → 273 K", "37 °C → 310 K", "100 °C → 373 K" (highlighted).

**Body:**

Scientists often use a second scale, the <b>kelvin</b> scale. Its steps are the same size as Celsius degrees, but it starts at the coldest temperature there can be.

That bottom is <b>absolute zero</b>, −273 °C. There, particles jiggle as little as they possibly can, so nothing can ever be colder. To change °C to kelvin, add 273.

**Callout (tip):** Write kelvins with a K and no degree sign: 310 K, not 310 °K. (More exactly, 0 °C is 273.15 K.)

**Changes:** `− clinical thermometer` · `+ Celsius and kelvin scales side by side` · `+ the rule: add 273`

**Metrics:** temp = 37 °C · speed = 655 m/s · kelvin = 310 K

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The two scales go. Left: the thermometer from step 4 (no beaker) with marks 0, 50, 100 °C and its column at 37 °C. Right: a `panel` (x 300, w 460) titled "Temperature": "Hotter = particles jiggle faster", "Ice melts at 0 °C", "Water boils at 100 °C", "Body: about 37 °C (clinical: 35–42 °C)", "$K = {}^\circ\text{C} + 273$".

**Body:**

- <b>Temperature</b> measures how fast a thing's particles jiggle on average. It doesn't depend on how much stuff there is.
- The Celsius scale has two fixed points: ice melts at <b>0 °C</b> and water boils at <b>100 °C</b>, with 100 equal steps between.
- A liquid thermometer works because the liquid expands as it warms and climbs a thin tube.
- A clinical thermometer reads 35–42 °C to 0.1 °C. Normal body temperature is about 37 °C.
- Kelvin starts at absolute zero: K = °C + 273.

**Callout (next):** Next: the liquid in a thermometer grows as it warms. So do steel rails and bridges, and that is why they need gaps.

**Changes:** `− the two scales` · `+ thermometer and summary card`

**Metrics:** temp = 0 °C, 37 °C, 100 °C · speed = 615 → 719 m/s · kelvin = 273, 310, 373 K

## Recap

- Temperature measures how fast particles jiggle on average, not how much energy something holds.
- Celsius: ice melts at 0 °C, water boils at 100 °C (at normal air pressure), 100 equal steps between.
- A liquid thermometer works because the liquid expands into a thin tube; a big bulb and thin tube make each degree long.
- A clinical thermometer covers 35–42 °C in steps of 0.1 °C and has a kink to hold the reading.
- Kelvin: K = °C + 273; absolute zero, 0 K, is the coldest possible temperature.

## Practice

1. On the Celsius scale, at what temperatures does pure ice melt and pure water boil? — **Answer:** 0 °C and 100 °C — _Why:_ these are the two fixed points the scale is built on (boiling at normal air pressure).
2. A cup of tea is at 80 °C and a bucket of water is at 40 °C. In which do the particles move faster on average? — **Answer:** the tea — _Why:_ higher temperature means faster average jiggle; the amount of water doesn't matter.
3. Change 27 °C to kelvin. — **Answer:** 300 K — _Why:_ add 273: 27 + 273 = 300.
4. On a lab thermometer the 0 °C and 100 °C marks are 20 cm apart. How far apart are the 1 °C marks, and how far above the 0 °C mark is 35 °C? — **Answer:** 2 mm; 70 mm — _Why:_ 200 mm ÷ 100 = 2 mm per °C, and 35 × 2 mm = 70 mm.
5. Liquid nitrogen boils at 77 K. What is that in °C, and could a clinical thermometer measure it? — **Answer:** −196 °C; no — _Why:_ subtract 273: 77 − 273 = −196 °C, far below the clinical scale, which only runs from 35 °C to 42 °C.

## Visuals needed

- `thermometer` (planned for `physics-2d`): vertical or horizontal tube with a bulb, a liquid column set by a temperature, optional marks and labels, a kink for the clinical type. Until the kit exists: `rect` (tube), `segment` (column, ticks), `counter` (bulb), `polygon` (kink), `text` (labels).
- `particles` (planned): water particles with motion arrows whose length follows the speed. Until then: `counter` + `segment`.
- Bowls, beaker, pot, pan, flames, ice cubes and bubbles: `polygon`, `rect`, `circle`.
- Speed bar: two `rect`s and `text` ticks.
- `panel`: the Celsius scale, the thermometer working, the kelvin rule, the recap card.

## Next up

`thermal-expansion`: the thermometer liquid expands as it warms; next you see that solids do too, and why rails and bridges need gaps.
