---
id: exothermic-and-endothermic
module: 04-reactions-and-equations
title: Reactions that heat up and cool down
summary: Quicklime and water get hot enough to burn you; citric acid and baking soda get cold. Find out where the heat goes, and why making bonds is what gives energy out.
level: beginner
minutes: 8
requires: [signs-of-a-reaction]
curricula: [CBSE 10, ICSE 9, TN 10, IGCSE]
---

# Reactions that heat up and cool down

## Why this matters

Pour water on quicklime and it gets hot enough to burn. Stir citric acid and baking soda into water and it turns cold. Every reaction moves energy, either out to its surroundings or in from them. That is why a gas stove cooks, why your body stays warm, and why plants need sunlight.

## Goals

1. Explain that a cold reaction takes heat in from its surroundings (ticks at step 2)
2. Name exothermic and endothermic reactions from a temperature change (ticks at step 3)
3. Explain that breaking bonds takes energy in and making bonds gives it out (ticks at step 4)
4. Read an energy diagram for each type (ticks at step 5)
5. Sort everyday reactions into exothermic and endothermic (ticks at step 6)

## Misconceptions this lesson fixes

- **Cold flows into a cold reaction** → only heat moves; it flows out of the water into the chemicals (step 2).
- **Energy is destroyed when something cools** → it is stored in the new substances (step 2).
- **Breaking bonds releases energy** → breaking always takes energy in; the heat of a flame comes from making new bonds (step 4).

## Metrics (HUD)

| key  | label              | meaning                                 |
| ---- | ------------------ | --------------------------------------- |
| temp | Temperature change | how much the mixture warms or cools     |
| heat | Heat moves         | out to the surroundings or in from them |
| type | Type               | exothermic or endothermic               |

Checked (python3). Average bond energies as in the bond-enthalpy lesson (kJ, for one mole of methane, 12.0 + 4 × 1.0 = 16.0 g): broken 4 × C–H 410 + 2 × O=O 496 = 1640 + 992 = 2632; made 2 × C=O 805 + 4 × O–H 460 = 1610 + 1840 = 3450; 3450 − 2632 = 818 out (measured 802 kJ with steam). Bars drawn at 0.07 units per kJ: 184 and 242. Typical school temperatures: quicklime + water 25 → 50 °C (+25), magnesium + dilute hydrochloric acid 25 → 33 °C (+8), citric acid + baking soda 25 → 17 °C (−8), vinegar + baking soda 25 → 21 °C (−4). Equations balance: $\ce{CaO + H2O -> Ca(OH)2}$; $\ce{Mg + 2HCl -> MgCl2 + H2}$ (Mg 1, H 2, Cl 2); $\ce{CH4 + 2O2 -> CO2 + 2H2O}$ (C 1, H 4, O 4); practice $\ce{C6H12O6 + 6O2 -> 6CO2 + 6H2O}$ (C 6, H 12, O 18).

## Storyboard

### Step 1 · Hot and cold · problem

**Title:** Why does one get hot and the other cold?

**Scene:** Two `glass` beakers (base y 370, w 130, h 150), each with a thermometer (a `rect` tube, a red `rect` column and a `circle` bulb; 0 °C at y 310, 60 °C at y 150) dipping in. Left (x 190): milky "quicklime + water", reading 50 °C, `text` "25 °C → 50 °C" above (red). Right (x 560): fizzing "citric acid + baking soda", reading 17 °C, `text` "25 °C → 17 °C" (blue).

**Body:**

Pour water onto quicklime (chuna) and it hisses and gets hot: from 25 °C to 50 °C. Stir citric acid (nimbu sat) and baking soda into water and it fizzes and gets <b>cold</b>: down to 17 °C.

Both are chemical reactions. Nothing was heated or put in a fridge. Where does the heat come from in one, and where does it go in the other?

**Callout (tip):** Use small amounts and goggles. Quicklime with water can spit and burn skin; the citric acid fizz is safe to touch.

**Changes:** `+ two beakers with thermometers` · `+ the two temperature changes`

**Metrics:** temp = +25 °C, −8 °C · heat = ? · type = ?

### Step 2 · Where did heat go? · predict

**Title:** Where did the heat go?

**Scene:** The hot beaker goes; the cold beaker moves left (x 200). Right: "Where did the heat go?" (tone `unknown`). After the reveal: four blue arrows (`segment`s) point from outside into the beaker, and a `panel` (x 430, y 130, w 340) titled "Where the heat went": "Heat flows from the water", "into the reacting chemicals" (highlighted), "and is stored in the products".

**Body:**

The citric acid mixture fell from 25 °C to 17 °C, with nothing cold added. What happened to the heat?

After the reveal:

The reaction <b>took heat in</b> from the water around it. That energy is now stored in the new substances, so the water is left colder.

A reaction that takes in heat from its surroundings is called <b>endothermic</b> (“endo” means in).

**Callout (warn):** Cold is not a thing that flows in. Only heat moves, always from warmer to cooler. Something gets cold when heat leaves it.

**Changes:** `− the hot beaker` · `~ (after you answer) heat arrows point into the mixture`

**Metrics:** temp = −8 °C · heat = ? (after: in from the surroundings) · type = ? (after: endothermic)

**Interaction:** `predict`: "The citric acid mixture cooled from 25 °C to 17 °C. Where did the heat go?" Choices: (a) "Into the reacting chemicals, stored in the new substances" ✔ (b) "The bubbles carried cold into the water" (c) "The heat was destroyed by the reaction" (d) "Nowhere: dissolving always feels cold". Hint for (b): "Cold is not a substance that can be carried. Something must have taken heat out of the water." Hint for (c): "Energy can’t be destroyed. It moved somewhere: into the chemicals." Hint for (d): "Sugar dissolves without a big chill. Here a reaction is happening, and it is taking in heat."

### Step 3 · Out or in · explore

**Title:** Exothermic and endothermic

**Scene:** The panel goes. The beaker (x 200) with its thermometer and four heat arrows: red pointing out for a warming reaction, blue pointing in for a cooling one. Right: the type in big `text` (x 560, y 150: "EXOTHERMIC" red or "ENDOTHERMIC" blue), a line under it ("gives out heat: the mixture warms up" / "takes in heat: the mixture cools"), and the equation (y 300). A `toggle` picks the reaction:

- **Quicklime:** 25 → 50 °C; $\ce{CaO + H2O -> Ca(OH)2}$.
- **Magnesium:** magnesium in dilute acid, fizzing, 25 → 33 °C; $\ce{Mg + 2HCl -> MgCl2 + H2}$.
- **Citric acid:** 25 → 17 °C; "citric acid + baking soda → salt + water + carbon dioxide".
- **Vinegar:** vinegar and baking soda, fizzing, 25 → 21 °C; "vinegar + baking soda → salt + water + carbon dioxide".

**Body:**

Switch between four reactions and watch the thermometer. When the mixture warms up, the reaction is giving heat out to its surroundings: it is <b>exothermic</b> (“exo” means out).

When the mixture cools down, the reaction is taking heat in: it is <b>endothermic</b>.

**Callout (concept):** The surroundings are everything around the reaction: the water it happens in, the beaker, the air, your hand.

**Changes:** `− the question` · `+ thermometer, heat arrows and type for each reaction` · `+ toggle: four reactions`

**Metrics:** temp = +25 °C (live: +8 °C, −8 °C, −4 °C) · heat = out to the surroundings (live: in from the surroundings for the cooling ones) · type = exothermic (live: endothermic for citric acid and vinegar)

**Interaction:** `toggle`: quicklime | magnesium | citric acid | vinegar (starts at quicklime). Beaker, thermometer, arrows, type, equation and metrics update.

### Step 4 · Bonds in, bonds out · derive

**Title:** Breaking costs energy; making pays it back

**Scene:** The beaker goes. Left: one ball-and-stick `molecule` (x 330, y 180) holding C, 4 H and 4 O. Right: two bars (`rect`s from x 470): "breaking bonds: 2632 kJ in" (red, y 130) and "making bonds: 3450 kJ out" (green, y 220), with "for 16 g of methane" (y 340, tone `muted`). A `slider` sets the stage:

- **0:** one methane and two oxygen molecules; caption "methane + oxygen"; both bars empty and faint.
- **1:** every bond fades and the atoms drift apart; caption "every bond broken: energy in" (red); the red bar grows to 184.
- **2:** the atoms slide into one carbon dioxide and two water molecules as their bonds fade in; caption "new bonds made: energy out" (green); the green bar grows to 242, and "more out than in: 818 kJ out" appears (y 300).

**Body:**

In a reaction, bonds break and new ones form. Atoms in a bond pull on each other, so pulling them apart <b>takes energy in</b>. When atoms join, energy is <b>given out</b>. Move the slider through methane burning.

Breaking every bond takes about 2632 kJ for 16 g of methane; making the new bonds gives out about 3450 kJ. More comes out than went in, so the flame is exothermic. If breaking took more, it would be endothermic.

**Callout (warn):** Breaking a bond never gives out energy. The heat of a flame comes from making new, stronger bonds.

**Changes:** `− beaker and thermometer` · `+ methane and oxygen molecules` · `+ energy-in and energy-out bars` · `+ slider: stage`

**Metrics:** temp = — · heat = ? (live: 2632 kJ in; 2632 in, 3450 out) · type = ? (live: exothermic at stage 2)

**Interaction:** `slider`: stage 0–2 (starts at 0). Atoms, bonds, caption, bars and metrics update.

### Step 5 · Energy diagrams · insight

**Title:** Products lower or higher

**Scene:** The molecules and bars go. An `energyProfile` (x 90, y 80, w 400, h 290) with axes "energy" and "progress of reaction", a hump, and a ΔH arrow. Top right: a `panel` (x 560, y 40, w 210). A `toggle`:

- **Exothermic:** reactants high (100), products low (40), red curve, arrow "energy given out"; panel "Exothermic": "products lower", "energy out" (highlighted), "surroundings warm".
- **Endothermic:** reactants low (40), products high (100), blue curve, arrow "energy taken in"; panel "Endothermic": "products higher", "energy in" (highlighted), "surroundings cool".

**Body:**

An energy diagram shows the chemicals’ stored energy as the reaction goes. In an <b>exothermic</b> reaction the products end lower: the difference has gone out as heat.

In an <b>endothermic</b> reaction the products end higher: the extra energy was taken in from the surroundings. The hump is the push every reaction needs to get started, like the match that lights a stove.

**Callout (insight):** Energy is never made or lost in a reaction. It only moves between the chemicals and their surroundings.

**Changes:** `− molecules and bars` · `+ energy diagram` · `+ toggle: exothermic | endothermic`

**Metrics:** temp = rises (live: falls) · heat = out to the surroundings (live: in from the surroundings) · type = exothermic (live: endothermic)

**Interaction:** `toggle`: exothermic | endothermic (starts at exothermic). The curve, arrow, panel and metrics update.

### Step 6 · Sort them · explore

**Title:** Which of these take energy in?

**Scene:** The diagram goes. Six `card`s (w 230) in a 3 × 2 grid (x 150, 400, 650; y 120, 250): "LPG burning on a stove", "photosynthesis in a leaf", "respiration in your cells", "heating limestone", "quicklime + water", "citric acid + baking soda". Bottom: "Does it give out heat, or need heat or light to keep going?" (y 390, tone `muted`). After the answer: exothermic cards turn red and endothermic ones blue, each with a note under it.

**Body:**

Tap every reaction that is <b>endothermic</b>: it takes in heat or light, and stops when the supply stops.

After the reveal:

Photosynthesis takes in sunlight, limestone only splits while it is heated, and the citric acid fizz cools its water. Burning, respiration and quicklime with water all give heat out.

**Callout (tip):** Respiration is why you are warm: your cells release energy from food in a slow, controlled exothermic reaction.

**Changes:** `− energy diagram` · `+ six everyday reactions` · `~ (after you answer) red for exothermic, blue for endothermic`

**Metrics:** temp = — · heat = ? (after: 3 in, 3 out) · type = ? (after: 3 endothermic)

**Interaction:** `tap` (many), answer: photosynthesis, heating limestone, citric acid + baking soda. Hint for LPG: "A gas flame heats your pan: it gives heat out." Hint for respiration: "Respiration keeps your body at about 37 °C: it gives heat out." Hint for quicklime: "Quicklime and water get hot by themselves: exothermic."

### Step 7 · Recap · recap

**Title:** Recap

**Scene:** The cards go. The two beakers return with their thermometers: left labelled "exothermic" with red arrows pointing out, right (x 590) "endothermic" with blue arrows pointing in. Top: "Exo: heat out. Endo: heat in." (y 90, tone `accent`).

**Body:**

- <b>Exothermic</b>: gives heat out; the surroundings warm up.
- <b>Endothermic</b>: takes heat in; the surroundings cool down.
- Cold doesn’t flow in: heat flows out of the surroundings into the chemicals.
- Breaking bonds takes energy in; making bonds gives energy out.
- Burning and respiration are exothermic; photosynthesis is endothermic.

**Callout (next):** Next module: acids and bases, starting with the sour and soapy substances in your kitchen.

**Changes:** `− the six cards` · `+ both thermometers with their heat arrows`

**Metrics:** temp = up or down · heat = out or in · type = exothermic, endothermic

## Recap

- Exothermic reactions give heat out: the surroundings get warmer.
- Endothermic reactions take heat in: the surroundings get colder.
- Breaking bonds takes energy in; making bonds gives energy out; the bigger one decides.
- On an energy diagram, exothermic products sit lower and endothermic products higher.

## Practice

1. A hand warmer gets hot when you squeeze it. Exothermic or endothermic? — **Answer:** exothermic — _Why:_ it gives heat out to your hand.
2. A beaker of reacting chemicals goes from 22 °C to 15 °C. Exothermic or endothermic, and by how much did it cool? — **Answer:** endothermic, 7 °C — _Why:_ 22 − 15 = 7; the reaction took heat from the water.
3. Respiration is $\ce{C6H12O6 + 6O2 -> 6CO2 + 6H2O}$. Is it exothermic or endothermic? — **Answer:** exothermic — _Why:_ it releases energy from food and keeps you warm.
4. Photosynthesis is the reverse of respiration. Is it exothermic or endothermic, and where does its energy come from? — **Answer:** endothermic; from sunlight — _Why:_ the reverse of a reaction swaps energy out for energy in.
5. In a reaction, breaking bonds takes in 500 kJ and making the new bonds gives out 400 kJ. Is it exothermic or endothermic, and how much energy moves? — **Answer:** endothermic, 100 kJ taken in — _Why:_ more goes in than comes out: 500 − 400 = 100 kJ.

## Visuals needed

- `glass` beakers with thermometers built from math-2d (`rect` tube and red column, `circle` bulb), as in signs-of-a-reaction.
- Heat arrows: four `segment`s around a beaker, red pointing out or blue pointing in.
- `molecule`: one entity with C, H×4, O×4 that slides from $\ce{CH4 + 2O2}$ to loose atoms to $\ce{CO2 + 2H2O}$ (union bond list; orders tween).
- `rect` bars for energy in and out.
- `energyProfile`: exothermic and endothermic, with the ΔH arrow labelled in words.
- `card`: six everyday reactions to tap.

## Next up

`acids-and-bases-around-us`: the next module begins with acids and bases in the kitchen, where neutralisation will turn out to be another exothermic reaction.
