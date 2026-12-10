---
id: hand-warmer
module: cases
category: home
uses: [exothermic-and-endothermic, enthalpy-change]
title: A hand warmer that runs on rust
summary: Tear open a hand warmer and it stays warm for hours, with no battery and no flame. Inside, 20 g of iron is rusting on purpose. Work out how much heat it gives.
level: intermediate
minutes: 6
requires: []
---

# A hand warmer that runs on rust

## Why this matters

Skiers, soldiers and people in cold winters slip small packets into their gloves. Open one and it warms up within minutes and stays warm for hours. There is no battery inside: the heat comes from iron turning into rust, the same reaction that slowly eats an iron gate.

## Metrics (HUD)

| key   | label       | meaning                                     |
| ----- | ----------- | ------------------------------------------- |
| iron  | Iron        | mass of iron powder in the packet           |
| n     | Moles of Fe | amount of iron, in moles                    |
| heat  | Heat out    | total heat the packet gives out             |
| power | Heat rate   | heat given out each second (watts, W = J/s) |

## Storyboard

Model for the whole case: a typical small packet holds about 20 g of iron powder (kit mass Fe = 55.8 g/mol), with salt, water held in vermiculite (a light, spongy mineral) and charcoal. We use the simple rusting equation from the rusting lesson, $\ce{4Fe + 3O2 -> 2Fe2O3}$, with ΔH = −1648 kJ for the equation as written (2 × −824 kJ, the enthalpy change of formation of iron(III) oxide). A typical packet stays warm for about 8 hours.

### Step 1 · Warm gloves · problem

**Title:** How much heat is inside one small packet?

**Scene:** Left: the packet, a rounded `rect` labelled “hand warmer”, with small dots for air holes and a curly heat arrow above it. Right: `panel` “Inside the packet”: “iron powder: about 20 g”, “salt and water (in vermiculite)”, “charcoal”, “air gets in through tiny holes”, “heat out: ? kJ” (highlighted).

**Body:**

A hand warmer comes sealed in an airtight wrapper. Tear the wrapper, shake the packet, and within minutes it is warm. A typical one stays warm for <b>about 8 hours</b>.

Inside is about <b>20 g of iron powder</b>, with a little salt, water and charcoal. No battery, no flame. How much heat can 20 g of iron give out?

**Changes:** `+ a hand warmer packet` · `+ what is inside` · `+ the question`

**Metrics:** iron = 20 g · n = ? · heat = ? · power = ?

### Step 2 · Your guess · predict

**Title:** Where does the heat come from?

**Scene:** The packet on the left, with “?” beside its heat arrow (tone `unknown`).

**Body:**

The packet only warms up once air can reach it. Before you read on, make a guess.

**Interaction:** `predict`

- Question: "Where does a hand warmer's heat come from?"
- "Your hand warms it; the packet only keeps the heat in" — hint: "It warms up in your pocket, and even on a cold table. Something inside must be making heat."
- "The iron is rusting: a reaction that gives out heat" ✓
- "The salt dissolving in the water" — hint: "Dissolving salt barely changes the temperature of water; if anything it cools it a tiny bit. And the packet needs air, not just water."
- "Heat stored in the packet at the factory" — hint: "It sits cold on a shelf for months and still works. The heat is made when air gets in, by a reaction."

**After the reveal:** "<b>The iron is rusting.</b> Iron + oxygen from the air → iron oxide, and the reaction gives out heat: it is <b>exothermic</b>. The airtight wrapper keeps oxygen out until you want the heat." The scene shows “$\ce{4Fe + 3O2 -> 2Fe2O3}$ + heat” and “exothermic: heat out to the surroundings” (tone `result`).

**Changes:** `− the panel` · `~ (after you answer) the rusting equation appears`

**Metrics:** iron = 20 g · n = ? · heat = ? · power = ?

### Step 3 · Rust on fast-forward · insight

**Title:** Why this iron rusts in minutes, not months

**Scene:** − the equation. Left: a nail (thin `rect`) labelled “iron nail: rusts over months”. Right: a cluster of small grey `circle`s labelled “iron powder: rusts over hours”. Right: `panel` “Speeding it up”: “powder: more surface”, “water and oxygen: both”, “salt: speeds rusting”, “tiny holes: steady air”.

**Body:**

From the rusting lesson: iron rusts only when it has <b>both water and oxygen</b>, and salt speeds it up. The packet gives the iron all three, on purpose.

The iron is a fine <b>powder</b>, so far more of it touches the air than in a solid nail. The tiny holes let air in slowly, so the iron rusts over hours, not all at once.

**Callout (concept):** Vermiculite is a light, spongy mineral that holds the water. The charcoal holds water and air close to the iron.

**Changes:** `− the equation` · `+ nail and powder side by side` · `+ what speeds it up`

**Metrics:** iron = 20 g · n = ? · heat = ? · power = ?

### Step 4 · The enthalpy change · derive

**Title:** ΔH = −1648 kJ for the whole equation

**Scene:** An enthalpy diagram: a vertical axis “Enthalpy, H”; a high level “$\ce{4Fe + 3O2}$” and a lower level “$\ce{2Fe2O3}$”; a downward arrow “ΔH = −1648 kJ”; “heat out to the surroundings”. Right: `panel` “Per mole of iron”: “equation: 4 mol Fe”, “ΔH = −1648 kJ”, “per mol Fe: 1648 ÷ 4”, “= 412 kJ out”.

**Body:**

The products, iron oxide, sit <b>lower</b> in enthalpy than the iron and oxygen. The difference leaves as heat, so ΔH is <b>negative</b>: −1648 kJ when 4 mol of iron rusts.

The packet does not hold 4 mol of iron, so find the heat for one mole: 1648 ÷ 4 = <b>412 kJ</b> for every mole of iron.

**Callout (warn):** ΔH belongs to the equation exactly as written: here 4 mol of iron. Using 1648 kJ for each mole of iron would give four times too much heat. Divide by the number in front of the substance first.

**Changes:** `− nail and powder` · `+ enthalpy diagram` · `+ heat per mole of iron`

**Metrics:** iron = 20 g · n = ? · heat = ? · power = ?

### Step 5 · 20 g of iron · derive

**Title:** From grams of iron to kilojoules of heat

**Scene:** Top: three `card`s joined by arrows: “20 g Fe” → (÷ 55.8) → “0.358 mol Fe” → (× 412) → “148 kJ” (tone `result`). Below: `panel` “Working”: “$n = 20 \div 55.8 = 0.358$ mol”, “heat $= 0.358 \times 412 = 148$ kJ”, “oxygen from the air: $0.358 \times 3 \div 4 \times 32.0 = 8.6$ g”, “so the used packet is heavier: about 28.6 g of iron oxide”.

**Body:**

Moles of iron: $20 \div 55.8 = $ <b>0.358 mol</b>. Each mole gives out 412 kJ, so the packet gives $0.358 \times 412 \approx$ <b>148 kJ</b> in all.

The rust takes 8.6 g of oxygen out of the air, so a used packet ends up a little <b>heavier</b>, just like a rusty gate.

**Callout (concept):** 148 kJ is about enough to heat 1 litre of water from 20 °C to 55 °C, a warm bath for your hands.

**Changes:** `− the enthalpy diagram` · `+ grams → moles → heat` · `+ the working`

**Metrics:** iron = 20 g · n = 0.358 mol · heat = 148 kJ · power = ?

### Step 6 · Fast or slow · explore

**Title:** The same heat, spread over more or fewer hours

**Scene:** A heat “rectangle” on axes: across, time in hours (0 to 12); up, heat rate in watts. Its width is the time the packet lasts and its height is the heat rate, so its area is always 148 kJ (label inside or above). Right of it: `panel` “Heat rate”: “148 kJ”, “÷ (8 × 3600 s)”, “= 5.1 W”.

**Body:**

Drag the time the packet lasts. The total heat is always 148 kJ, but the <b>heat rate</b>, in watts (joules each second), changes a lot.

Spread over 8 hours it is about <b>5 W</b>: gently warm. Release it all in 1 hour and it is 41 W, too hot to hold. That is why the holes are tiny.

**Interaction:** `slider` hours, 1 to 12, step 1, start 8. The rectangle's width and height, the working and the heat-rate metric update.

| hours | 1   | 2   | 3   | 4   | 5   | 6   | 7   | 8   | 9   | 10  | 11  | 12  |
| ----- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| W     | 41  | 21  | 14  | 10  | 8.2 | 6.9 | 5.9 | 5.1 | 4.6 | 4.1 | 3.7 | 3.4 |

**Callout (insight):** An iron gate gives out the same 412 kJ for every mole of iron that rusts. It just takes years, so the heat slips away and you never feel it.

**Changes:** `− the cards and working` · `+ hours slider` · `+ the heat rectangle`

**Metrics:** iron = 20 g · n = 0.358 mol · heat = 148 kJ · power = live

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The packet with its heat arrow and `panel` “Rules”: “rusting is exothermic: ΔH < 0”, “ΔH = −1648 kJ per 4 mol Fe”, “20 g Fe = 0.358 mol → 148 kJ”, “speed decides the heat rate, not the total”.

**Body:**

- A hand warmer is iron rusting on purpose: $\ce{4Fe + 3O2 -> 2Fe2O3}$ is <b>exothermic</b>, so heat flows out to your hands.
- ΔH = −1648 kJ for 4 mol of iron, which is 412 kJ for each mole.
- 20 g of iron is 0.358 mol, so the packet gives out about 148 kJ.
- Powder, salt and water make it fast; tiny air holes keep it slow enough: about 5 W for 8 hours.
- Chemistry used: exothermic and endothermic reactions; enthalpy change.

**Callout (tip):** A used packet is safe to throw away with household rubbish. Never open one and eat or rub the powder; keep packets away from small children.

**Changes:** `− the slider and rectangle` · `+ the packet and the rules`

**Metrics:** iron = 20 g · n = 0.358 mol · heat = 148 kJ · power = about 5 W

## Visuals needed

- Packet from `rect`s and `circle`s; heat arrows as curved `segment`-like `jump`s or plain arrow `segment`s; nail from `rect`; powder from small `circle`s.
- Enthalpy diagram from `segment`s and `text`, as in the enthalpy-change lesson.
- Heat rectangle from `rect` and axis `segment`s (4 scene units per W, 40 per hour).

## Numbers (checked with python3)

- Kit masses Fe 55.8, O 16.0. $20 \div 55.8 = 0.3584$ mol; $1648 \div 4 = 412$ kJ/mol Fe; $0.3584 \times 412 = 147.7 \approx 148$ kJ.
- ΔH: 2 × (−824.2) = −1648.4 kJ ≈ −1648 kJ. Equation balances: Fe 4 = 4, O 6 = 6.
- Oxygen: $0.3584 \times 3/4 = 0.2688$ mol × 32.0 = 8.60 g; iron oxide $20 + 8.6 = 28.6$ g (= 0.1792 mol × 159.6).
- Heat rate $148\,000 \div (h \times 3600)$: 41.1, 20.6, 13.7, 10.3, 8.22, 6.85, 5.87, 5.14, 4.57, 4.11, 3.74, 3.43 W for 1 … 12 h.
- Water: $148\,000 \div (1000 \times 4.18) = 35.4$ °C rise, so 20 → 55 °C for 1 kg.
