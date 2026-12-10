---
id: crude-oil-and-fuels
module: 06-metals-carbon-planet
title: Crude oil, fractions and fuels
summary: LPG, petrol, diesel and road tar all come out of the same black, sticky liquid. See how one tall tower sorts it by boiling point.
level: beginner
minutes: 8
requires: [hydrocarbons, separating-mixtures]
curricula: [CBSE 8, ICSE 10, TN 8, IGCSE]
---

# Crude oil, fractions and fuels

## Why this matters

The LPG in your kitchen cylinder, the petrol in a scooter, the diesel in a bus and the black tar on the road all come from crude oil, a thick black liquid pumped up from deep rock. It comes out of the ground as one sticky mixture. A refinery splits it into useful fuels with nothing more than heat and a very tall tower.

## Goals

1. Describe crude oil as a mixture of hydrocarbons with chains of many lengths (ticks at step 2)
2. See that longer alkane chains boil at higher temperatures (ticks at step 4)
3. Explain why longer chains boil higher (ticks at step 5)
4. Explain how a fractionating column separates crude oil, and name the fractions and their uses (ticks at step 7)

## Misconceptions this lesson fixes

- **Small molecules are harder to boil** → propane boils at −42 °C, hexadecane at 287 °C: longer chains boil higher (step 3).
- **Boiling breaks the bonds inside the molecules** → boiling only pulls whole molecules apart; the C–C and C–H bonds stay (step 5).
- **Petrol is one pure compound** → each fraction is still a mixture of hydrocarbons with similar boiling points (step 7).

## Metrics (HUD)

| key      | label         | meaning                                 |
| -------- | ------------- | --------------------------------------- |
| carbons  | Carbons       | carbon atoms per molecule               |
| boils    | Boiling point | temperature at which the compound boils |
| fraction | Fraction      | which part of crude oil it ends up in   |

Checked values: boiling points of straight-chain alkanes (data book, rounded to whole °C), n = 1…20: −162, −89, −42, −1, 36, 69, 98, 126, 151, 174, 196, 216, 235, 254, 271, 287, 302, 316, 330, 343. Formulas $\mathrm{C}_n\mathrm{H}_{2n+2}$: $\ce{C8H18}$, $\ce{C12H26}$, $\ce{C16H34}$ (2 × 16 + 2 = 34). Fractions used in this lesson (cut by those boiling points, python3 check): refinery gas C1–C4, below 25 °C; petrol C5–C10, 25–175 °C; kerosene C11–C14, 175–255 °C; diesel C15–C20, 255–345 °C; fuel oil and bitumen, more than 20 carbons, above 345 °C. Crude oil is heated to about 400 °C. Practice: decane 174 °C > pentane 36 °C; 216 °C lies in 175–255 → kerosene; butane −1 °C < 20 °C → gas.

## Storyboard

### Step 1 · One black liquid · problem

**Title:** How does one liquid become all these fuels?

**Scene:** Left: a barrel (`rect` x 60–180, y 150–300, tone ink, fill 0.85) labelled "crude oil". Five arrows (`segment`s) fan out to five `card`s on the right (x 560, y 70, 145, 220, 295, 370; 200 × 52): "LPG", "petrol", "kerosene", "diesel", "road tar". Under the arrows: `text` "?" (tone unknown).

**Body:**

<b>Crude oil</b>, also called petroleum, is a thick black liquid pumped up from deep under the ground or the sea bed.

The LPG in a kitchen cylinder, the petrol in a scooter, the diesel in a bus and the tar on the road all come from it. But it comes out as one sticky mixture. How does a refinery split it into all these?

**Callout (concept):** Crude oil formed from tiny sea creatures buried under mud for millions of years. It is a fossil fuel: once we use it up, it will not form again in our lifetimes, so it is non-renewable.

**Changes:** `+ a barrel of crude oil` · `+ five fuels, each with a question mark`

**Metrics:** carbons = ? · boils = ? · fraction = ?

### Step 2 · A mix of chains · insight

**Title:** Crude oil is a mixture of many hydrocarbons

**Scene:** The barrel, arrows and cards go. A big oil patch (`rect` x 60–740, y 70–350, tone accent, fill 0.12). Inside: eight carbon zigzags (`molecule`, skeletal mode) of 3, 6, 10, 4, 16, 8, 24 and 5 carbons in three rows, each with a small `text` under it ("C3", "C6" …). Bottom: `text` "hundreds of different hydrocarbons: mixed, not joined".

**Body:**

Crude oil is a <b>mixture</b> of hundreds of different hydrocarbons, mostly the alkanes you met in the last lesson. Their chains run from 1 carbon to more than 40.

The molecules are mixed together, not bonded to each other. So, like salt and sand, they can be separated by a physical method, without any chemical reaction.

**Callout (tip):** In these skeletal drawings, every corner and end of a zigzag is a carbon atom; the hydrogens are not drawn.

**Changes:** `− barrel, arrows and cards` · `+ an oil patch full of carbon chains of different lengths`

**Metrics:** carbons = 1 to 40+ · boils = ? · fraction = ?

### Step 3 · Short or long? · predict

**Title:** Which boils at a higher temperature?

**Scene:** The oil patch goes. Left: a 3-carbon zigzag (`molecule`, skeletal, x 160, y 200, spread 1.6), labelled "propane, $\ce{C3H8}$". Right: a 16-carbon zigzag (x 380, y 200), labelled "hexadecane, $\ce{C16H34}$". Under each: `text` "boils at ? °C" (tone unknown). After the reveal: "−42 °C: a gas (in LPG)" and "287 °C: a liquid (in diesel)" (tone result).

**Body:**

To separate the compounds, you need some difference between them. Here are two alkanes from crude oil: one with 3 carbons, one with 16. Which one boils at the higher temperature?

After the reveal:

Propane boils at <b>−42 °C</b>, so at room temperature it is a gas. Hexadecane boils at <b>287 °C</b>. The longer the chain, the higher the boiling point.

**Changes:** `− the oil patch` · `+ propane and hexadecane` · `~ (after you answer) their boiling points`

**Metrics:** carbons = 3 and 16 · boils = ? (after the reveal: −42 °C and 287 °C) · fraction = ?

**Interaction:** `predict`: "Which boils at a higher temperature: propane (3 carbons) or hexadecane (16 carbons)?" Choices: (a) "Propane: small molecules are harder to boil" (b) "Hexadecane" ✔ (c) "Both the same: they are both alkanes" (d) "Neither: hydrocarbons only burn, they never boil". Hint for (a): "Think of a gas cylinder: propane is already a gas at room temperature." Hint for (c): "Same family and same kinds of bond, but look at how big each molecule is." Hint for (d): "Heated without a flame, they do boil. Petrol even evaporates at room temperature."

### Step 4 · Boiling point climbs · explore

**Title:** Longer chain, higher boiling point

**Scene:** The molecules go. `axes` (frame x 90, y 70, w 460, h 300; carbons 0–20, boiling point −200 to 400 °C; xstep 5, ystep 100). Twenty faint `point`s, one per alkane (1–20 carbons), and the chosen one large (tone result). A dashed `segment` at 25 °C labelled "room temperature". Right (x 600): `text` lines: name, formula, "boils at … °C", "gas", "liquid" or (18 carbons and more) "waxy solid at room temperature". A slider sets the carbons, 1 to 20 (starts at 8).

**Body:**

Drag the slider along the alkanes. Each extra carbon raises the boiling point: by a lot for the small ones, and a little less as the chain grows.

Alkanes with 1 to 4 carbons boil below room temperature: they are <b>gases</b>. From 5 carbons on they are <b>liquids</b>, and the very long ones are waxy solids, like candle wax.

**Callout (insight):** This steady climb is what a refinery uses: if every compound boils at a different temperature, you can sort them by temperature.

**Changes:** `− the two molecules` · `+ graph of boiling point against carbons` · `+ slider: number of carbons`

**Metrics:** carbons = 8 · boils = 126 °C · fraction = ? (live from the data list: 1 → −162 °C … 20 → 343 °C)

**Interaction:** `slider`: carbons, 1–20 (starts at 8). The big point, the name, formula, boiling point, state and the metrics update.

### Step 5 · Why longer boils higher · derive

**Title:** Long molecules hold on to each other more

**Scene:** The graph goes. Two boxes (`rect`s, x 60–360 and 440–740, y 60–230). Left: three short zigzags (3 carbons, skeletal) far apart with one short dashed `segment` between two of them, labelled "C3: few contacts, boils at −42 °C". Right: three long zigzags (12 carbons) lying close and side by side, with eight dashed `segment`s between them (the pulls), labelled "C12: many contacts, boils at 216 °C". Bottom: a `panel` (x 120, y 285, w 560): "Longer chain → more length touching its neighbours", "→ stronger forces between the molecules", "→ more energy needed to pull them apart", "→ higher boiling point" (highlighted).

**Body:**

Molecules pull weakly on the molecules next to them. A short molecule touches its neighbours only a little. A long chain lies alongside its neighbours, touching all along its length, so the <b>pull between molecules</b> is much stronger.

To boil a liquid, you must pull its molecules apart from each other. Stronger pulls need more energy, so a higher temperature. That is why the boiling point climbs with chain length.

**Callout (warn):** Boiling does not break the C–C or C–H bonds inside a molecule. It only pulls whole molecules away from each other. Petrol vapour is still made of the same molecules as liquid petrol.

**Changes:** `− the graph` · `+ short chains and long chains side by side, with the pulls between them` · `+ the reasoning panel`

**Metrics:** carbons = 3 and 12 · boils = −42 °C and 216 °C · fraction = ?

### Step 6 · The tall tower · technique

**Title:** Fractional distillation: sorting by boiling point

**Scene:** The boxes go. Centre: a fractionating column (`rect` x 320–440, y 60–390) split into five zones by trays (`segment`s at y 110, 170, 230, 290); a pool of hot liquid at the bottom (`rect`, tone ink, fill 0.6). Left bottom: a heater (`rect` x 130–260, y 340–390) with `text` "heater: 400 °C"; an arrow "crude oil" leads in from the left and on into the column. A dashed `segment` arrow rises up the middle (tone accent, "vapour rises"). An arrow on the left of the column points up, labelled "cooler". `text` "top: about 25 °C" above the column. Five pipes (`segment` arrows) come out on the right at y 85, 140, 200, 260 and 370, labelled "refinery gas", "petrol", "kerosene", "diesel", "fuel oil and bitumen".

**Body:**

The crude oil is heated to about <b>400 °C</b>, and most of it turns to vapour. The vapour rises up a tall tower, the <b>fractionating column</b>, which is hottest at the bottom and coolest at the top.

Each compound rises until it reaches a level cooler than its boiling point. There it condenses back to a liquid and is piped off. Long chains condense low down; short chains rise to the top. This is <b>fractional distillation</b>: distillation that collects many liquids at once.

**Callout (insight):** The longest chains, in bitumen, don't boil even at 400 °C. They stay liquid and run out at the bottom of the column.

**Changes:** `− the two boxes` · `+ the fractionating column, heater and five pipes`

**Metrics:** carbons = 1 to 40+ · boils = below 25 °C to above 345 °C · fraction = 5 fractions

### Step 7 · Tap a fraction · explore

**Title:** Five fractions, five jobs

**Scene:** Same column. The five fraction labels can be tapped; the tapped one turns tone result. Left (x 30, y 60, w 250): a `panel` with the fraction's name, chain lengths, boiling range and uses (before any tap: "Tap a fraction on the right"):

- **refinery gas:** C1 to C4 · below 25 °C · LPG for cooking
- **petrol:** C5 to C10 · 25 to 175 °C · cars, scooters
- **kerosene:** C11 to C14 · 175 to 255 °C · jet fuel, stoves
- **diesel:** C15 to C20 · 255 to 345 °C · buses, trucks, trains
- **fuel oil and bitumen:** more than 20 · above 345 °C · ships, roads

**Body:**

Tap each fraction to see its chain lengths, its boiling range and what it is used for.

Small molecules near the top are runny, catch fire easily and burn with a clean flame: good fuels for engines. Down the column the molecules get longer, so the liquids get thicker and harder to light, until bitumen, thick enough to hold road stones together.

**Callout (warn):** A fraction is not one pure compound. Petrol is still a mixture of many hydrocarbons, all with boiling points between about 25 °C and 175 °C.

**Changes:** `+ tap any fraction` · `+ a panel with its chains, boiling range and uses`

**Metrics:** carbons = ? · boils = ? · fraction = ? (after a tap: e.g. petrol → carbons = 5 to 10 · boils = 25 to 175 °C · fraction = petrol)

**Interaction:** `tap`: the five fraction labels, one at a time. The label, the panel and the metrics update.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The panel goes; the column stays with its five labels. Bottom: `text` "short chains: low boiling point, top · long chains: high boiling point, bottom" (tone result).

**Body:**

- Crude oil is a <b>mixture</b> of hundreds of hydrocarbons, mostly alkanes, with chains of 1 to more than 40 carbons.
- The <b>longer the chain</b>, the stronger the pull between molecules and the <b>higher the boiling point</b>.
- In <b>fractional distillation</b>, hot vapour rises up a column and each compound condenses where it is cooler than its boiling point.
- The fractions, top to bottom: refinery gas, petrol, kerosene, diesel, fuel oil and bitumen. Each is still a mixture.
- Crude oil is a fossil fuel: non-renewable.

**Callout (next):** Next: what happens when these fuels burn, with plenty of air and with too little.

**Changes:** `− the panel` · `+ the one-line summary`

**Metrics:** carbons = 1 to 40+ · boils = rises with chain length · fraction = 5 fractions

## Recap

- Crude oil is a fossil fuel and a mixture of many hydrocarbons, mostly alkanes.
- Longer chains have stronger forces between molecules, so higher boiling points.
- Boiling separates whole molecules; it doesn't break the bonds inside them.
- A fractionating column is hot at the bottom and cool at the top; each fraction condenses at its own level.
- Short-chain fractions (gas, petrol) are runny, easy-to-light fuels; long-chain fractions are thick and used for ships and roads.

## Practice

1. Why can the compounds in crude oil be separated by fractional distillation? — **Answer:** they are a mixture of compounds with different boiling points — _Why:_ each condenses at a different level of the column; no chemical reaction is needed.
2. Which has the higher boiling point, pentane ($\ce{C5H12}$) or decane ($\ce{C10H22}$)? — **Answer:** decane — _Why:_ its chain is longer, so the pull between molecules is stronger: 174 °C against 36 °C.
3. An alkane boils at 216 °C. Which fraction does it end up in? — **Answer:** kerosene — _Why:_ 216 °C is between 175 °C and 255 °C.
4. Butane boils at −1 °C. Is it a gas or a liquid in a room at 20 °C? — **Answer:** a gas — _Why:_ 20 °C is above its boiling point. (In an LPG cylinder it is a liquid only because it is squeezed under pressure.)
5. Petrol is piped off higher up the column than diesel. Explain why. — **Answer:** petrol molecules are shorter, so they boil at lower temperatures and rise further before they condense — _Why:_ the column gets cooler towards the top, and each compound condenses where the column is cooler than its boiling point.

## Visuals needed

- `rect`, `segment`, `card`: barrel, arrows and fuel cards.
- `molecule` (skeletal mode): zigzag chains of 3–24 carbons built as custom specs.
- `axes`, `point`, `segment`: boiling point against carbons with a room-temperature line.
- `panel`: why long chains boil higher; the tapped fraction's facts.
- Fractionating column (new, built from `rect` and `segment`s): tower with trays, heater, vapour arrow, five pipes with labels; the labels are tap targets.

## Next up

`combustion`: the fractions are fuels; next you see what burning does to their atoms, and why a yellow flame is a warning.
