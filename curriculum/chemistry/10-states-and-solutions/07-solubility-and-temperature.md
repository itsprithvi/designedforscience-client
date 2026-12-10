---
id: solubility-and-temperature
module: 10-states-and-solutions
title: Solubility curves
summary: Dissolve 110 g of potassium nitrate in 100 g of hot water, let it cool, and crystals grow. One graph tells you exactly how many grams will appear.
level: intermediate
minutes: 9
requires: [solutions-and-solubility, intermolecular-forces]
curricula: [CBSE 12, ISC 12, TN HSC 1, A Level 9701]
---

# Solubility curves

## Why this matters

Hot tea dissolves more sugar than iced tea, and mishri (rock sugar) is grown by letting a hot, thick sugar syrup cool slowly. Chemists use the same idea to make pure crystals. A solubility curve shows how much of a solid dissolves at each temperature, so you can predict how many grams of crystals will grow as a solution cools.

## Goals

1. Explain what a saturated solution is and define solubility (ticks at step 2)
2. Read a solubility curve at any temperature (ticks at step 3)
3. Explain, with particles, why temperature changes solubility, for solids and for gases (ticks at step 5)
4. Work out the mass of crystals that form when a saturated solution cools (ticks at step 6)

## Misconceptions this lesson fixes

- **If you keep stirring, any amount will dissolve** → at each temperature 100 g of water holds only so much; the rest stays at the bottom (step 2).
- **A saturated solution has stopped changing** → particles keep leaving and rejoining the crystal at the same rate (step 4).
- **Everything dissolves better in hot water** → gases such as oxygen dissolve less as water warms (step 5).
- **Every solid's solubility rises steeply with temperature** → salt's barely changes, which is why salt is made by evaporating sea water, not by cooling it (step 7).

## Metrics (HUD)

| key | label       | meaning                                        |
| --- | ----------- | ---------------------------------------------- |
| T   | Temperature | temperature of the water                       |
| S   | Solubility  | grams that saturate 100 g of water             |
| out | Crystals    | grams that come out of the solution on cooling |

Checked values (python3), solubility in g per 100 g of water. Potassium nitrate: 0 °C 13.3, 10 °C 20.9, 20 °C 31.6, 30 °C 45.8, 40 °C 63.9, 50 °C 85.5, 60 °C 110, 70 °C 138, 80 °C 169, 90 °C 202, 100 °C 246. Sodium chloride: 35.7, 35.8, 36.0, 36.3, 36.6, 37.0, 37.3, 37.8, 38.4, 39.0, 39.2. Oxygen from air dissolved in water: 10 °C 11.3 mg/L, 30 °C 7.6 mg/L. Cooling 60 → 20 °C: $110 - 31.6 = 78.4$ g; in 50 g of water $78.4 \div 2 = 39.2$ g. Mixture of 100 g potassium nitrate and 10 g salt: $100 - 31.6 = 68.4$ g of crystals; $10 < 36.0$, so the salt stays dissolved. Practice: 63.9; $169 - 45.8 = 123.2$; $110 \div 2 = 55$; $39.2 - 36.0 = 3.2$.

## Storyboard

### Step 1 · Crystals overnight · problem

**Title:** How many grams of crystals will grow?

**Scene:** Left: a beaker (`glass`, beaker, base (130, 330), w 130, h 150, clear liquid) labelled "60 °C: 110 g dissolved in 100 g water". An arrow (`segment`, tone `accent`) labelled "cool" points right to a second beaker (base (390, 330)) with grey-white crystals at the bottom (`solid`), labelled "20 °C: crystals". Right: a `panel` (x 490, y 110, w 280) titled "Potassium nitrate": "dissolved at 60 °C: 110 g", "dissolved at 20 °C: ?", "crystals: ? g".

**Body:**

In a school lab, 110 g of potassium nitrate (a white salt used in fertilisers) dissolves completely in 100 g of water at 60 °C. The beaker is left to cool overnight.

By morning, at 20 °C, <b>white crystals</b> line the bottom. How many grams of crystals grew, and how could you have predicted it?

**Callout (tip):** This is safe with goggles on and the hot beaker on a heatproof mat; potassium nitrate is kept away from flames.

**Changes:** `+ a hot solution` · `+ the same solution cooled, with crystals` · `+ the question`

**Metrics:** T = 60 → 20 °C · S = ? · out = ?

### Step 2 · Saturated · explore

**Title:** Stir in salt until no more dissolves

**Scene:** The beakers and panel go. Left: one beaker (`glass`, beaker, base (230, 380), w 180, h 200, liquid `blue`) at 20 °C; undissolved salt (`solid`, white) appears at the bottom once more than 36.0 g has been added. Right: a `panel` (x 450, y 110, w 320) titled "100 g of water at 20 °C": "salt added: … g", "dissolved: … g", "left at the bottom: … g", and "not saturated yet" or "saturated" (highlighted). A slider sets the grams of salt added.

**Body:**

Stir salt (sodium chloride) into 100 g of water at 20 °C. The first 36.0 g all dissolves. After that, extra salt sits at the bottom however long you stir. The solution is now <b>saturated</b>: it holds as much solute as it can at that temperature.

The <b>solubility</b> of a substance is the mass that saturates 100 g of water at a stated temperature. For salt at 20 °C it is 36.0 g per 100 g of water.

**Callout (concept):** Solubility always comes with a temperature. "36.0 g per 100 g of water at 20 °C" is a complete answer; "36.0 g" alone is not.

**Changes:** `− the two beakers` · `+ one beaker of water` · `+ slider for the salt added`

**Metrics:** T = 20 °C · S = ? · out = 0 g (live: from 36 g, S = 36.0 g; out shows the salt left at the bottom: 40 g → 4.0 g, 50 g → 14.0 g)

**Interaction:** `slider`: salt added, 0 to 50 g (stops at 0, 10, 20, 30, 36, 40, 50; starts at 20). The solid at the bottom, the card and the metrics update live.

### Step 3 · The curve · explore

**Title:** Solubility changes with temperature

**Scene:** The beaker goes. Left: `axes` (x 90–450: temperature 0–100 °C; y 70–360: 0–250 g per 100 g water) with two curves (`plot`): potassium nitrate (tone `accent`, rising steeply) and sodium chloride (tone `teal`, nearly flat), each labelled. A dashed line (`segment`) marks the chosen temperature, with a dot on each curve. Right: a `panel` (x 480, y 110, w 290) titled "At … °C": "potassium nitrate: … g", "sodium chloride: … g", "(in 100 g of water)". A slider sets the temperature.

**Body:**

Measure the solubility at many temperatures and plot it: that is a <b>solubility curve</b>. Slide the temperature. Potassium nitrate goes from 13.3 g at 0 °C to 246 g at 100 °C, more than 18 times as much.

Salt hardly changes: 35.7 g at 0 °C and 39.2 g at 100 °C. Each solid has its own curve, so you look up the one you need.

**Callout (tip):** Any point on a curve is a saturated solution. Below the curve the solution could dissolve more; above it, the extra comes out as solid.

**Changes:** `− the beaker` · `+ solubility curves for two solids` · `+ slider for the temperature`

**Metrics:** T = 20 °C · S = 31.6 g (potassium nitrate) · out = ? (live: the potassium nitrate value at each temperature, 0 to 100 °C in steps of 10)

**Interaction:** `slider`: temperature, 0 to 100 °C in steps of 10 (starts at 20). The dashed line, the dots, the card and the metrics update live.

### Step 4 · A busy balance · derive

**Title:** Why heat helps a solid dissolve

**Scene:** The graph goes. Left: a close-up box (`rect`, x 60–420, y 80–400, tone `blue`, faint fill) of a saturated solution: at the bottom a crystal of alternating ions (`counter`s, tones `accent` and `teal`) in two rows; above it loose ions scattered in the water. Arrows (`segment`): one up from the crystal labelled "dissolving" (tone `accent`), one down to it labelled "crystallising" (tone `blue`). Right: a `panel` (x 450, y 90, w 320) titled "Saturated = balanced": "ions leave the crystal", "ions rejoin the crystal", "same rate: amounts stay fixed", "leaving needs energy", "hotter: leaving speeds up more" (highlighted).

**Body:**

In a saturated solution nothing seems to happen, but the particles are busy. Water molecules pull ions out of the crystal (their δ− and δ+ ends attract the ions), while dissolved ions bump into the crystal and stick. The two happen at <b>the same rate</b>, so the amounts stay fixed.

Pulling an ion free takes energy. Heating gives more particles that energy, so for potassium nitrate leaving speeds up more than rejoining, and more dissolves. For salt the energy needed is small, so its curve is nearly flat.

**Callout (concept):** A balance where two opposite changes go on at the same rate is called a dynamic equilibrium. You will meet many more.

**Changes:** `− the curves` · `+ a close-up of a saturated solution` · `+ arrows for dissolving and crystallising`

**Metrics:** T = any · S = leaving = rejoining · out = ?

### Step 5 · Warm water, less gas · predict

**Title:** Does warm water hold more oxygen?

**Scene:** The close-up goes. Two beakers of pond water (`glass`, beaker, bases (200, 360) and (480, 360), w 160, h 180, liquid `blue`) labelled "10 °C" and "30 °C". Above each: "oxygen dissolved: ? mg/L" (tone `unknown`). After the reveal: "11.3 mg/L" over the cold beaker and "7.6 mg/L" over the warm one (tone `result`), and bubbles rise in the warm beaker.

**Body:**

Fish breathe the oxygen dissolved in water. A pond is 10 °C on a winter morning and 30 °C on a summer afternoon. Which water holds more dissolved oxygen?

After the reveal:

The cold water holds more: 11.3 mg per litre at 10 °C against 7.6 mg/L at 30 °C. Gas molecules are held in water only by weak forces, with no crystal to break up. Warming gives them <b>energy to escape</b>, so a gas dissolves less as the water warms.

That is why fish crowd near the surface on hot days, and why a warm cold drink goes flat faster.

**Callout (warn):** Not everything dissolves better in hot water. Most solids do; gases such as oxygen and carbon dioxide dissolve less.

**Changes:** `− the close-up` · `+ cold and warm pond water` · `~ (after you answer) oxygen values and escaping bubbles`

**Metrics:** T = 10 and 30 °C · S = ? · out = ? (after the reveal: S = 11.3 and 7.6 mg/L)

**Interaction:** `predict`: "Which holds more dissolved oxygen: pond water at 10 °C or at 30 °C?" Choices: (a) "30 °C: everything dissolves better when hot" (b) "10 °C" ✔ (c) "Both the same: air has the same oxygen above both". Hint for (a): "That is true for most solids. A gas has no crystal to break; heat helps its molecules escape from the water." Hint for (c): "The air is the same, but how much gas the water can hold depends on its temperature."

### Step 6 · Reading off crystals · technique

**Title:** Crystals = what dissolved − what still fits

**Scene:** The beakers go. The axes and potassium nitrate curve return (sodium chloride faint). Dots at (60 °C, 110 g) and (20 °C, 31.6 g) (`point`, tone `result`); a dashed line from the first dot left to 20 °C, and a bracket (`segment`, tone `accent`, arrows) at 20 °C from 110 g down to 31.6 g labelled "78.4 g of crystals". Right: a `panel` (x 480, y 110, w 290) titled "Cooling 60 → 20 °C": "dissolved at 60 °C: 110 g", "fits at 20 °C: 31.6 g", "crystals: $110 - 31.6 = 78.4$ g" (highlighted).

**Body:**

Back to the beaker. At 60 °C the 100 g of water held 110 g, a saturated solution on the curve. As it cools, the curve drops, and at 20 °C only 31.6 g fits.

The rest has nowhere to go but out: $110 - 31.6 = $ <b>78.4 g of crystals</b>. Read two values off the curve and subtract.

**Callout (tip):** Curves are drawn for 100 g of water. For 50 g of water, halve every mass: the same cooling gives 39.2 g of crystals.

**Changes:** `− the pond water` · `+ the curve with two readings` · `+ the crystal working`

**Metrics:** T = 60 → 20 °C · S = 110 → 31.6 g · out = 78.4 g

### Step 7 · Pure crystals · insight

**Title:** Cooling separates a mixture

**Scene:** The bracket and dots change. Both curves in full. A dot at (60 °C, 100 g) moves to (20 °C, 31.6 g) on the potassium nitrate curve; a dot at 10 g (tone `teal`) sits well below the salt curve, labelled "salt: 10 g, stays dissolved". Right: a `panel` (x 480, y 110, w 290) titled "100 g nitrate + 10 g salt": "nitrate: $100 - 31.6 = 68.4$ g", "salt: 10 g, under 36.0 g", "so the salt stays dissolved", "filter: pure nitrate crystals" (highlighted).

**Body:**

Suppose the potassium nitrate has 10 g of salt mixed in. Dissolve both in 100 g of hot water and cool to 20 °C. The nitrate is far above what fits, so 68.4 g of it crystallises. The salt, 10 g, is well below its 36.0 g limit and <b>stays dissolved</b>. Filter, and the crystals are pure.

This is recrystallisation. Salt works the other way round: its curve is so flat that cooling gives almost nothing, so salt pans in Gujarat and Tamil Nadu let the sun evaporate the water instead.

**Callout (concept):** Mishri is made the same way: a hot, thick sugar syrup cools slowly, and pure sugar crystals grow on threads hung in it.

**Changes:** `− the crystal bracket` · `+ a mixture of nitrate and salt on the curves` · `+ the separation working`

**Metrics:** T = 60 → 20 °C · S = 31.6 and 36.0 g · out = 68.4 g

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The working goes. Both curves stay on the left. Right: a `panel` (x 480, y 90, w 290): "solubility: g per 100 g water", "saturated: leaving = rejoining", "most solids: more when hot", "gases: less when hot", "crystals = S(hot) − S(cold)".

**Body:**

- A <b>saturated</b> solution holds as much solute as it can at that temperature.
- <b>Solubility</b> is the mass that saturates 100 g of water at a stated temperature.
- In a saturated solution particles leave and rejoin the solid at the same rate.
- Most solids dissolve more when hot; gases dissolve less.
- Crystals on cooling = solubility when hot − solubility when cold.

**Callout (next):** Next in this module: vapour pressure, the push of molecules escaping from a liquid, and how a dissolved solid changes it.

**Changes:** `− the mixture working` · `+ the rules`

**Metrics:** T = any · S = g per 100 g water · out = S(hot) − S(cold)

## Recap

- A saturated solution holds as much solute as it can at that temperature.
- Solubility: grams of solute that saturate 100 g of water at a stated temperature.
- A solubility curve plots solubility against temperature; each substance has its own.
- Most solids dissolve more as temperature rises; gases dissolve less.
- Mass of crystals on cooling = solubility at the high temperature − solubility at the low temperature.

## Practice

1. Use the potassium nitrate values: what is its solubility at 40 °C? — **Answer:** 63.9 g per 100 g of water — _Why:_ read the curve at 40 °C.
2. A saturated solution of potassium nitrate in 100 g of water is cooled from 80 °C to 30 °C. What mass of crystals forms? — **Answer:** 123.2 g — _Why:_ $169 - 45.8 = 123.2$ g.
3. What is the most potassium nitrate that 50 g of water can dissolve at 60 °C? — **Answer:** 55 g — _Why:_ 110 g per 100 g of water, so half for 50 g: $110 \div 2 = 55$ g.
4. Why does a bottle of soda keep its fizz longer in the fridge than on a warm table? — **Answer:** carbon dioxide is more soluble in cold water — _Why:_ warming gives the gas molecules energy to escape, so less stays dissolved.
5. A saturated salt solution in 100 g of water is cooled from 100 °C to 20 °C. How much salt crystallises, and what does that tell salt makers? — **Answer:** 3.2 g; cooling is a poor way to get salt, so they evaporate the water — _Why:_ $39.2 - 36.0 = 3.2$ g, because salt's curve is nearly flat.

## Visuals needed

- `glass` beakers with `solid` crystals at the bottom; liquid; `bubbles` in warm water.
- `axes` + `plot`: solubility curves of potassium nitrate and sodium chloride (0–100 °C, 0–250 g); a dashed `segment` marking the temperature; `point`s for readings; an arrowed `segment` bracket.
- `rect` close-up + `counter` ions + arrow `segment`s for the dynamic balance.
- `panel`: the question, salt added, values at a temperature, crystal and mixture working.

## Next up

`vapour-pressure`: from particles leaving a crystal to molecules leaving a liquid, and the pressure they build up.
