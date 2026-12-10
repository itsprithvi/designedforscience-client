---
id: specific-heat
module: 04-heat-and-matter
title: 'Specific heat capacity: why sand heats fast'
summary: At noon the beach sand burns your feet while the sea stays cool, under the same Sun. Find the number that explains it, and use it to time your kettle.
level: beginner
minutes: 9
requires: [internal-energy-and-heat]
curricula: [ICSE 10, CBSE 11, TN 9, IGCSE]
---

# Specific heat capacity: why sand heats fast

## Why this matters

Walk on the beach at noon and the sand is too hot to stand on, yet the sea is pleasantly cool. Both get the same sunshine. The difference is one number for each material: how much energy it takes to warm it up. That number also tells you how long your kettle takes, and why a cool breeze blows in from the sea every afternoon.

## Goals

1. Say what specific heat capacity means, using water's 4200 J/(kg·°C) (ticks at step 2)
2. Work out the energy to warm something with $Q = mc\Delta T$ (ticks at step 4)
3. Explain why sand warms and cools faster than the sea, and how that makes sea breezes (ticks at step 7)

## Misconceptions this lesson fixes

- **The same energy warms everything by the same amount** → 4200 J warms 1 kg of water by 1 °C but 1 kg of sand by about 5 °C (step 3).
- **The sand is hotter because it gets more sunshine** → both get the same sunshine; sand needs only 830 J per kg for each degree, water needs 4200 J (steps 1 and 6).
- **Put the final temperature into the formula** → use the change: from 25 °C to 100 °C is $\Delta T = 75$ °C (step 4).
- **A full kettle takes as long as a cup's worth** → twice the water needs twice the energy, so twice the time (step 5).

## Metrics (HUD)

| key | label         | meaning                                      |
| --- | ------------- | -------------------------------------------- |
| c   | Specific heat | energy to warm 1 kg by 1 °C, in J/(kg·°C)    |
| m   | Mass          | mass being warmed, in kg                     |
| dT  | Warms by      | the change in temperature, $\Delta T$, in °C |
| Q   | Energy        | energy given to it, in J                     |

Checked values (python3). Specific heat capacities in J/(kg·°C): water 4200, cooking oil about 2000, aluminium 900, dry sand 830, iron 450, copper 385. 4200 J into 1 kg of sand: $4200 \div 830 = 5.06$ °C (about 5 °C), so 20 °C → 25 °C. Grid: 2 kg by 10 °C = 20 squares of 4200 J = $2 \times 4200 \times 10 = 84\,000$ J. Kettle, water from 25 °C to 100 °C ($\Delta T = 75$ °C), 2000 W: $Q = m \times 4200 \times 75 = 315\,000\,m$ J; time $= Q \div 2000$: 0.1 kg → 31 500 J, 15.75 s (≈ 15.8 s); 0.2 kg (one cup) → 63 000 J, 31.5 s; 0.5 kg → 157 500 J, 78.75 s (≈ 78.8 s); 1.0 kg → 315 000 J, 157.5 s; 1.5 kg (full) → 472 500 J, 236.25 s (≈ 236.3 s, about 4 minutes). Graph, 1 kg each: at 21 000 J water warms $21\,000 \div 4200 = 5$ °C, sand $21\,000 \div 830 = 25.3$ °C. Beach temperatures in step 1 (sand 45 °C, sea 28 °C) are typical noon values, for illustration.

## Storyboard

### Step 1 · Hot sand, cool sea · problem

**Title:** Same Sun. Why is the sand so much hotter?

**Scene:** A beach: sand (`rect`, x 40–390, y 320–380, tone `accent`) and sea (`rect`, x 390–760, y 330–380, tone `blue`) with a wavy surface line. The Sun (`circle`, filled, tone `accent`, with eight short ray `segment`s) at top left with "noon" under it. A thermometer (tube `rect`, column `segment`, bulb `counter`; 0–100 °C) pushed into the sand at x 210 reads "45 °C" (red); one in the sea at x 590 reads "28 °C" (blue). Labels "sand" and "sea" underneath. Top right: `text` "Same Sun. Why is the sand" / "so much hotter than the sea?" (tone `unknown`).

**Body:**

It's noon on Marina Beach in Chennai. The dry sand is at about 45 °C, too hot for bare feet. A few steps away, the sea is about 28 °C.

The Sun shines just as hard on both. So <b>why does the sand get so much hotter?</b>

**Changes:** `+ beach: sand and sea` · `+ the Sun` · `+ two thermometers` · `+ the question`

**Metrics:** c = ? · m = ? · dT = ? · Q = ?

### Step 2 · 4200 J per degree · insight

**Title:** It takes 4200 J to warm 1 kg of water by 1 °C

**Scene:** The beach goes. Left: a beaker (`polygon`, open top, x 80–260, y 160–360) of water (blue), labelled "1 kg water" and "4200 J per °C" above, standing on a heater (`rect`, tone `error`, x 70–270, y 362–392) labelled "4200 J: 20 °C → 21 °C" below. A thermometer in the water at x 225 reads "21 °C". Right: a `table` (x 390, y 80): "Material | c, J/(kg·°C)"; "Water | 4200" (highlighted); "Cooking oil | about 2000"; "Aluminium | 900"; "Sand | 830"; "Iron | 450"; "Copper | 385".

**Body:**

Put 1 kg of water (1 litre) on a heater, and measure. It takes <b>4200 J</b> of heat to warm it by 1 °C.

That amount is called the <b>specific heat capacity</b>, $c$: the energy needed to warm 1 kg of a material by 1 °C. For water, $c = 4200$ J/(kg·°C), read "joules per kilogram per degree". Every material has its own value, found by measuring.

**Callout (concept):** "Specific" means "for each kilogram". "Capacity" is how much energy it takes in for each degree.

**Changes:** `− beach` · `+ 1 kg of water on a heater, 20 °C → 21 °C` · `+ table of specific heat capacities`

**Metrics:** c = 4200 J/(kg·°C) · m = 1 kg · dT = 1 °C · Q = 4200 J

### Step 3 · Now the sand · predict

**Title:** Give 1 kg of sand the same 4200 J

**Scene:** The table goes. The beaker of water stays, with "+1 °C" (tone `result`) beside it. Right: the same beaker shape (x 460–640) full of sand (tone `accent`), labelled "1 kg sand" and "830 J per °C" above, on its own heater labelled "4200 J: 20 °C → ?". The sand's thermometer (x 605) shows "? °C" and the label beside it reads "+? °C" (tone `unknown`). After the reveal: the sand thermometer rises to "25 °C", the labels become "4200 J: 20 °C → 25 °C" and "+5 °C" (tone `result`), and `text` "$4200 \div 830 \approx 5$" appears between the beakers.

**Body:**

Now give 1 kg of sand, at 20 °C, the same 4200 J. Sand's specific heat capacity is 830 J/(kg·°C). How much does the sand warm up?

After the reveal:

<b>About 5 °C.</b> Each degree costs the sand only 830 J, so 4200 J buys $4200 \div 830 \approx 5$ degrees. The sand ends at about 25 °C.

The same energy warms the sand <b>5 times as much</b> as the water. That is why the beach sand gets so hot.

**Changes:** `− table` · `+ 1 kg of sand on a heater` · `~ (after you answer) sand thermometer → 25 °C, "+5 °C"`

**Metrics:** c = 830 J/(kg·°C) · m = 1 kg · dT = ? · Q = 4200 J (after the reveal: dT = ≈ 5 °C)

**Interaction:** `predict`: "4200 J goes into 1 kg of sand. It warms by…" Choices: (a) "1 °C, the same as the water" (b) "about 5 °C" ✔ (c) "about 0.2 °C" (d) "4200 °C". Hint for (a): "Same energy, but each degree costs sand only 830 J, not 4200 J. How many degrees can 4200 J buy?" Hint for (c): "That would mean sand needs more energy per degree than water. But 830 J is less than 4200 J." Hint for (d): "4200 is the energy in joules, not a temperature. Each degree costs the sand 830 J."

### Step 4 · Q = mcΔT · derive

**Title:** More mass, more degrees, more energy

**Scene:** The beakers go. Left: a `grid` of 2 rows × 10 columns (cell 30, at (120, 140)), every cell shaded; above it `text` "10 °C warmer →", left of the rows "1st kg" and "2nd kg". Under it: "Each square: 1 kg warmed" / "by 1 °C = 4200 J" and "20 squares: 84 000 J" (tone `result`). Right: a `panel` (x 440, w 330) titled "Water: c = 4200 J/(kg·°C)": "1 kg by 1 °C: 4200 J", "2 kg by 1 °C: $2 \times 4200$ J", "2 kg by 10 °C: $2 \times 4200 \times 10$ J", "$Q = m \times c \times \Delta T$" (highlighted), "kg × J/(kg·°C) × °C = J".

**Body:**

Each square is 1 kg of water warmed by 1 °C: 4200 J. Warm 2 kg and you need twice as many squares. Warm them by 10 °C and you need ten times as many: $2 \times 10 = 20$ squares, $2 \times 4200 \times 10 = 84\,000$ J.

So the energy is <b>mass × specific heat capacity × temperature change</b>: $Q = mc\Delta T$. Here $Q$ is the energy in J, $m$ the mass in kg, and $\Delta T$ ("delta T") the change in temperature in °C. The units cancel to joules.

**Callout (warn):** $\Delta T$ is the change, not the final temperature. Water warmed from 25 °C to 100 °C has $\Delta T = 100 - 25 = 75$ °C. Using 100 would give too big an answer.

**Changes:** `− beakers` · `+ 2 × 10 grid of 4200 J squares` · `+ panel building up $Q = mc\Delta T$`

**Metrics:** c = 4200 J/(kg·°C) · m = 2 kg · dT = 10 °C · Q = 84 000 J

### Step 5 · A kettle for chai · explore

**Title:** How much energy does your kettle need?

**Scene:** The grid and panel go. Left: an electric kettle (`polygon` body, lid, spout and handle) on its base (`rect`), with water inside (blue) whose level rises with the mass; `text` "25 °C → 100 °C" above and "2000 W kettle" below. Right: a `panel` (x 400, y 70, w 370) titled "Energy to boil": "$Q = m \times c \times \Delta T$", "$= 0.2 \times 4200 \times 75$", "$= 63\,000$ J" (highlighted), "At 2000 W: $63\,000 \div 2000 = 31.5$ s". Under it, muted `text` "1 cup of chai ≈ 200 g of water" and "Model: ignores the energy" / "that warms the kettle itself". A slider sets the mass of water.

**Body:**

Tap water at 25 °C goes into a 2000 W kettle. To boil it, the water must warm to 100 °C, so $\Delta T = 75$ °C. Drag the slider to choose how much water.

One cup, 0.2 kg, needs $0.2 \times 4200 \times 75 = 63\,000$ J. A 2000 W kettle gives 2000 J every second (Module 03's power), so that takes 31.5 s. <b>Double the water and you double the energy and the time.</b>

**Callout (tip):** Boil only the water you need. A full 1.5 kg kettle needs 472 500 J, seven and a half times as much as one cup.

**Changes:** `− grid and panel` · `+ kettle at 25 °C → 100 °C` · `+ energy and time worked out` · `+ mass slider`

**Metrics:** c = 4200 J/(kg·°C) · m = 0.2 kg · dT = 75 °C · Q = 63 000 J (live: 0.1 kg → 31 500 J, ≈ 15.8 s; 1.0 kg → 315 000 J, 157.5 s; 1.5 kg → 472 500 J, ≈ 236.3 s)

**Interaction:** `slider`: "Water in the kettle (kg)", 0.1 to 1.5 in steps of 0.1, starts at 0.2. The water level, the panel's working, the time and the metrics update.

### Step 6 · Back to the beach · insight

**Title:** Low $c$: quick to warm, quick to cool

**Scene:** The kettle and panel go. Left: a graph (`axes`, x 90–430, y 70–350; energy given 0–21 kJ, temperature rise 0–30 °C) with two straight lines from the origin (`plot`): sand (tone `accent`) to 25.3 °C at 21 kJ, labelled "sand"; water (tone `blue`) to 5 °C, labelled "water". Right: a `panel` (x 510, w 265) titled "1 kg each, same energy": "Water: +5 °C", "Sand: +25 °C", "Low $c$: warms up fast", "High $c$: warms up slowly".

**Body:**

Give 1 kg of sand and 1 kg of water the same energy, bit by bit. The sand's temperature climbs <b>about 5 times as fast</b>. At noon the beach sand races ahead, while the sea's temperature hardly moves.

It works the other way at night. Every 830 J that 1 kg of sand gives out cools it by a whole degree. The same 830 J would cool 1 kg of water by only 0.2 °C, so the sea stays nearly as warm.

**Callout (insight):** The sea has two more ways to stay cool: waves mix the warm surface water with cooler water below, and some water evaporates. But even 1 kg of still water warms 5 times more slowly than sand.

**Changes:** `− kettle` · `+ graph: temperature rise against energy, sand and water` · `+ panel: what low and high $c$ mean`

**Metrics:** c = sand 830, water 4200 · m = 1 kg each · dT = sand ≈ 5 × water · Q = same for both

### Step 7 · Sea breeze · explore

**Title:** Why a cool breeze blows in from the sea

**Scene:** The graph and panel go. Land (`rect` sand, x 40–400, y 330–380) and sea (`rect`, x 400–760, y 340–380). Four arrows (`segment`) make a loop of moving air over them. A `toggle` picks the time:

- **Day:** Sun (`circle`, filled, with rays) top left. Air rises over the land (arrow up at x 220, "warm air rises"), flows out over the sea up high, sinks over the sea, and flows back to the land along the ground, labelled "sea breeze". Labels underneath: "land: hotter" (red), "sea: cooler" (blue).
- **Night:** a Moon (`circle`, outline) top left. The loop turns the other way: air rises over the sea, sinks over the land, and flows out to sea along the ground, labelled "land breeze". Labels: "land: cooler" (blue), "sea: warmer" (red).

**Body:**

By day, the sand warms fast and heats the air above it. Warm air is less dense, so it rises. Cooler air from over the sea flows in to take its place: a <b>sea breeze</b>. Switch to night.

At night, the sand cools fast and the sea stays warm, so the loop turns round: air flows from the land out to sea, a <b>land breeze</b>. Fishing boats with sails used this: out on the early-morning land breeze, home on the afternoon sea breeze.

**Changes:** `− graph and panel` · `+ land and sea` · `+ loop of moving air` · `+ switch: day, night`

**Metrics:** c = sand 830, water 4200 · m = 1 kg each · dT = sand ≈ 5 × water · Q = same for both

**Interaction:** `toggle`: "Day", "Night" (starts at Day). The Sun or Moon, the direction of the four arrows, the breeze label and the land and sea labels change.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The beach goes. At the top, a big `text` "$Q = mc\Delta T$". Under it a `panel` (x 170, y 140, w 460) titled "Rules": "$c$: energy to warm 1 kg by 1 °C", "Water: $c$ = 4200 J/(kg·°C)", "Sand: $c$ = 830 J/(kg·°C)", "Low $c$: warms and cools fast", "$\Delta T$: the change in temperature".

**Body:**

- <b>Specific heat capacity</b> $c$ is the energy needed to warm 1 kg of a material by 1 °C, in J/(kg·°C).
- Water's is high: 4200 J/(kg·°C). Sand's is low: 830 J/(kg·°C).
- Energy to warm something: $Q = mc\Delta T$, where $\Delta T$ is the change in temperature.
- Twice the mass or twice the temperature change needs twice the energy.
- Low $c$ warms and cools fast (sand); high $c$ warms and cools slowly (sea). That drives sea and land breezes.

**Callout (next):** Next: keep heating the boiling water and its temperature stops rising at 100 °C. Where does the energy go?

**Changes:** `− land, sea and air` · `+ formula` · `+ rules panel`

**Metrics:** c = 4200 J/(kg·°C) · m = 0.2 kg · dT = 75 °C · Q = 63 000 J

## Recap

- Specific heat capacity $c$: energy to warm 1 kg of a material by 1 °C, in J/(kg·°C).
- Water 4200 J/(kg·°C), sand 830 J/(kg·°C): the same energy warms sand about 5 times as much.
- $Q = mc\Delta T$, with $\Delta T$ the change in temperature.
- Energy grows in step with mass and with temperature change.
- Sand warms and cools fast, the sea slowly: that is why sea breezes blow by day and land breezes by night.

## Practice

1. How much energy warms 1 kg of water by 10 °C? — **Answer:** 42 000 J — _Why:_ $Q = 1 \times 4200 \times 10 = 42\,000$ J.
2. How much energy warms 2 kg of sand by 5 °C? ($c$ = 830 J/(kg·°C)) — **Answer:** 8300 J — _Why:_ $Q = 2 \times 830 \times 5 = 8300$ J.
3. A pan holds 0.5 kg of water at 20 °C. How much energy does it take to warm it to 60 °C? — **Answer:** 84 000 J — _Why:_ $\Delta T = 60 - 20 = 40$ °C, so $Q = 0.5 \times 4200 \times 40 = 84\,000$ J.
4. An empty iron pan of mass 0.5 kg takes in 9000 J of heat. By how much does its temperature rise? ($c$ = 450 J/(kg·°C)) — **Answer:** 40 °C — _Why:_ each degree costs $0.5 \times 450 = 225$ J, and $9000 \div 225 = 40$ °C.
5. A 1500 W kettle heats 1 kg of water from 25 °C to 100 °C. How much energy does the water need, and how long does it take? (Ignore the energy that warms the kettle.) — **Answer:** 315 000 J, 210 s (3.5 minutes) — _Why:_ $Q = 1 \times 4200 \times 75 = 315\,000$ J; at 1500 J each second, $315\,000 \div 1500 = 210$ s.

## Visuals needed

- `thermometer` (planned for `physics-2d`): tube, bulb and column on a 0–100 °C scale with the reading above. Until the kit exists: `rect`, `segment`, `counter`, `text`.
- Beach (would suit the kit as `surface`): sand and sea bands with a wavy sea surface. Until then: `rect`s and an open `polygon`.
- Beaker on a heater, kettle with a water level (would suit the kit as `vessel`): `polygon`s, with the water fill computed from the mass.
- `table`: specific heat capacities. `grid`: 2 × 10 squares of 4200 J.
- `axes` + `plot`: temperature rise against energy for 1 kg of sand and 1 kg of water.
- Air-flow loop: four `segment` arrows whose directions flip between day and night; Sun and Moon as `circle`s.
- `panel`: the $Q = mc\Delta T$ build-up, the kettle working, the rules.

## Next up

`latent-heat`: $Q = mc\Delta T$ works while the temperature changes; next you see what happens to the energy when ice melts and water boils and the temperature stops rising.
