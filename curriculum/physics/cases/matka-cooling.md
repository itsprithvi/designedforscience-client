---
id: matka-cooling
module: cases
category: home
uses: [latent-heat, specific-heat]
title: How a clay pot cools water with no power
summary: On a 40 °C summer day, water from a clay matka tastes cool, with no fridge and no electricity. A few grams of water leaving through the clay take the heat with them.
level: beginner
minutes: 6
requires: []
---

# How a clay pot cools water with no power

## Why this matters

Across India, families keep drinking water in a clay pot, a matka (or surahi), and it comes out cool on the hottest days. No electricity is involved. Two ideas from the course explain it: evaporating water takes latent heat, and water's specific heat capacity says how much that cools what is left.

## Metrics (HUD)

| key | label             | meaning                                     |
| --- | ----------------- | ------------------------------------------- |
| Q   | Energy taken      | the latent heat the evaporating water takes |
| dT  | Cooling           | how much cooler the water inside gets       |
| T   | Water temperature | the water inside, starting at 40 °C         |

## Storyboard

Pictures: a matka `polygon` (tone `accent`) with a `rect` rim and a blue `polygon` of water inside ("1 kg of water"), small blue `counter` drops on its outside and dashed `segment` arrows for vapour leaving. A thermometer to its right: a `rect` tube, `counter` bulb and `rect` column (tone `error`), 10 scene units per °C, ticks at 30, 35 and 40 °C, its reading above it. "air: 40 °C" (tone `error`) top left. Model: no heat flows in from the air while the 10 g evaporates (the real pot is discussed in step 6).

### Step 1 · A clay matka · problem

**Title:** How does a clay pot cool water?

**Scene:** Left: the matka with drops and vapour; the thermometer reads "? °C" (tone `unknown`). Right: `panel` (title "The matka"): "air: 40 °C", "water: 1 kg, at 40 °C", "10 g evaporates outside"; below it "water: ? °C" (tone `unknown`).

**Body:**

It is a 40 °C summer day. A clay pot, a <b>matka</b>, holds 1 kg of water, as warm as the air. Its outside feels damp: water slowly seeps through the clay and evaporates.

Say 10 g of water evaporates from the outside. How much cooler does the water inside get?

**Changes:** `+ matka with 1 kg of water` · `+ thermometer: ? °C` · `+ the question`

**Metrics:** Q = ? · dT = ? · T = 40 °C

### Step 2 · Through the clay · insight

**Title:** Water leaks out, and takes energy with it

**Scene:** Left: the matka with a dashed `circle` on its wall and a dashed line to a close-up (right): water inside (blue `rect`, `counter` particles), the clay wall (`rect`, tone `accent`) with three water-filled pores, and outside three fast particles flying off with arrows ("fast ones escape"). Two `error` arrows from the water into the clay: "energy from inside". Labels "water inside", "clay", "air".

**Body:**

Baked clay is full of tiny holes, called <b>pores</b>. Water creeps through them to the outside, where it evaporates, as sweat does on your skin.

Only the fastest particles break free into the air, and each one takes energy to escape: the <b>latent heat</b>. That energy comes from the water left behind, through the clay. So the water inside cools.

**Changes:** `− the panel` · `+ close-up of the clay wall` · `+ fast particles escaping`

**Metrics:** Q = ? · dT = ? · T = 40 °C

### Step 3 · Your guess · predict

**Title:** How much can 10 g cool 1 kg?

**Scene:** The matka and thermometer at "? °C".

**Body:**

10 g is only one hundredth of the water in the pot. Make a guess before you work it out.

**Interaction:** `predict`

- Question: "When 10 g of water evaporates from the outside, the 1 kg inside cools by about…"
- "0.1 °C: 10 g is tiny next to 1 kg" — hint: "Mass is not the whole story. Evaporating 1 g takes about 2260 J, but cooling 1 g by 1 °C gives only 4.2 J."
- "About 5 °C" ✓
- "Not at all: water only evaporates at 100 °C" — hint: "Water boils at 100 °C, but it evaporates at any temperature, from its surface. Wet clothes dry on a line."
- "It doesn’t need to: clay is a cold material" — hint: "Clay left in the sun is as warm as the air. The cooling comes from the water leaving it."

**After the reveal:** "<b>About 5 °C.</b> The water drops from 40 °C to about 34.6 °C. Evaporating a gram of water takes far more energy than warming or cooling it by a degree." The thermometer falls to "34.6 °C" (tone `result`).

**Changes:** `~ (after you answer) the thermometer`

**Metrics:** Q = ? · dT = ? · T = 40 °C (after the reveal: dT = 5.4 °C · T = 34.6 °C)

### Step 4 · Follow the energy · derive

**Title:** Energy out of the water = energy to evaporate

**Scene:** The matka, thermometer at 34.6 °C. `panel` (title "Follow the energy"): "evaporate: $Q = mL$", "$= 0.010 \times 2\,260\,000$", "$= 22\,600$ J", "cool: $\Delta T = \dfrac{Q}{mc}$", "$= \dfrac{22\,600}{1 \times 4200} = 5.4$ °C".

**Body:**

Evaporating 10 g takes $Q = mL = 0.010 \times 2\,260\,000 = 22\,600$ J (latent heat). All of it comes out of the 1 kg of water inside.

Losing 22 600 J cools the water by $\Delta T = Q \div (mc) = 22\,600 \div (1 \times 4200) = 5.4$ °C (specific heat capacity). So it ends at <b>about 34.6 °C</b>. The units: J ÷ (kg × J/(kg·°C)) leaves °C.

**Callout (tip):** We used water’s latent heat at 100 °C. Evaporating at room temperature takes a little more, about 2 400 000 J/kg, so the real cooling is a little bigger: about 5.7 °C.

**Changes:** `+ the working: energy out = energy in` · `~ thermometer at 34.6 °C`

**Metrics:** Q = 22 600 J · dT = 5.4 °C · T = 34.6 °C

### Step 5 · More or less water · explore

**Title:** More water evaporates, more cooling

**Scene:** The matka and thermometer; `panel` (title "… g evaporates"): "$Q = … \times 2\,260\,000$", "$= …$ J", "$\Delta T = … \div 4200 = …$ °C", "water: … °C".

**Body:**

Drag the slider to change how much water evaporates from the outside. Each gram carries away 2260 J, and every 4200 J it takes cools the 1 kg inside by 1 °C.

So each gram cools the water by about 0.54 °C. Twice as much evaporating gives <b>twice the cooling</b>.

**Interaction:** `slider` water evaporated, 0 to 20 g, step 1, start 10. The thermometer, the panel and the metrics update. Values: 5 g → 2.7 °C cooler, 10 g → 5.4 °C, 15 g → 8.1 °C, 20 g → 10.8 °C (29.2 °C).

**Changes:** `~ grams evaporated follow the slider` · `~ the thermometer and the working`

**Metrics:** Q = live · dT = live · T = live

### Step 6 · Dry air, bare clay · insight

**Title:** When a matka works well, and when it doesn’t

**Scene:** Left: the bare clay matka with drops and vapour, "bare clay: cools" (tone `result`). Right: the same pot painted (tone `teal`, no drops), "painted: stays at 40 °C" (tone `error`).

**Body:**

Water evaporates fastest into <b>warm, dry, moving air</b>. On a hot, dry, breezy day, a matka cools well. On a humid day the air already holds a lot of water vapour, less evaporates, and the water barely cools.

The warm air also keeps heating the pot. The water settles where the heat flowing in matches the heat carried away: usually several degrees below the air.

**Callout (warn):** The clay is not cold by itself. Paint or glaze a matka and its pores are sealed: no water gets out, nothing evaporates, and the water stays as warm as the air.

**Changes:** `− the slider` · `+ a painted pot beside the clay one`

**Metrics:** Q = 22 600 J · dT = 5.4 °C · T = 34.6 °C

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The matka, thermometer at 34.6 °C; `panel` (title "Rules"): "evaporate: $Q = mL$", "cool: $\Delta T = Q \div (mc)$", "10 g out: 1 kg cools 5.4 °C".

**Body:**

- Water seeps through the clay’s pores and <b>evaporates</b> from the outside.
- Evaporating takes latent heat: $Q = mL$, 22 600 J for 10 g.
- That energy leaves the water inside: $\Delta T = Q \div (mc)$, about 5.4 °C for 1 kg.
- It works best in hot, dry, breezy air, and only if the clay is bare.
- Physics used: latent heat; specific heat capacity.

**Callout (insight):** Your body uses the same trick: sweat evaporating from your skin carries away more than 2000 J for every gram.

**Changes:** `− the painted pot` · `+ rules`

**Metrics:** Q = 22 600 J · dT = 5.4 °C · T = 34.6 °C

## Visuals needed

- Matka: `polygon` pot and water, `rect` rim, `counter` drops, dashed `segment` vapour arrows; a painted copy in tone `teal`.
- Thermometer: `rect` tube, `counter` bulb, `rect` column, tick `segment`s.
- Wall close-up: `rect`s for water, clay and pores; `counter` particles; arrow `segment`s.
