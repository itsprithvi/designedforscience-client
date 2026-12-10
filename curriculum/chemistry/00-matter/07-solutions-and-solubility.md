---
id: solutions-and-solubility
module: 00-matter
title: 'Dissolving: solute, solvent, solution'
summary: Stir salt into a glass of water and it vanishes, until about the twelfth teaspoon sits stubbornly at the bottom. What is dissolving, and why does it stop?
level: beginner
minutes: 8
requires: [pure-substances-and-mixtures, diffusion]
curricula: [CBSE 9, ICSE 8, TN 8, IGCSE]
---

# Dissolving: solute, solvent, solution

## Why this matters

Stir teaspoons of salt into a glass of water. The first few vanish. Then, at about the twelfth, the salt stops vanishing and sits at the bottom however hard you stir. The particle picture explains where the salt went, why the glass is no lighter, and why there is a limit you can work out in advance.

## Goals

1. Describe dissolving as solvent particles knocking solute particles loose, and name the solute, solvent and solution (ticks at step 2)
2. Show that no mass is lost when something dissolves (ticks at step 3)
3. Tell dissolving apart from melting (ticks at step 4)
4. Say what a saturated solution and solubility are (ticks at step 5)
5. Use a solubility to work out how much will dissolve in any amount of water (ticks at step 6)
6. Compare solubilities and say how hot water changes them (ticks at step 7)

## Misconceptions this lesson fixes

- **Dissolved salt has disappeared, or weighs nothing** → 100 g of water and 10 g of salt make 110 g of salt water (step 3).
- **Dissolving is the same as melting** → salt dissolves in cool water but melts only at 801 °C; dissolving needs two substances, melting needs only one and lots of heat (step 4).
- **You can dissolve as much as you like if you stir long enough** → 100 g of water at 20 °C holds at most about 36 g of salt; the rest stays at the bottom (step 5).
- **Hot water dissolves more of everything, a lot more** → hot water dissolves more than twice as much sugar, but only a little more salt (step 7).

## Metrics (HUD)

| key   | label               | meaning                                        |
| ----- | ------------------- | ---------------------------------------------- |
| parts | Solute + solvent    | what dissolves in what                         |
| mass  | Mass of solution    | what the salt water weighs                     |
| limit | Salt in 100 g water | the most salt that dissolves in 100 g of water |

Checked values (python3): solubility of salt (sodium chloride) in water: 35.9 g per 100 g at 20 °C → "about 36 g"; 39.2 g at 100 °C → "about 39 g". Sugar (sucrose): about 202 g per 100 g at 20 °C → "about 200 g"; 487 g at 100 °C → "about 490 g". Salt melts at 801 °C. 100 g + 10 g = 110 g. A glass of 200 g of water: 2 × 36 = 72 g; a teaspoon of salt is about 6 g; 72 ÷ 6 = 12 teaspoons. 250 g: 2.5 × 36 = 90 g. 50 g: 0.5 × 36 = 18 g. Slider: 0–48 g in 4 g steps (36 = 9 × 4); at 48 g, 48 − 36 = 12 g stays at the bottom. Practice: 200 + 30 = 230 g; 45 − 36 = 9 g; 300 − 200 = 100 g.

## Storyboard

### Step 1 · Twelve spoons · problem

**Title:** Where does the salt go, and why does it stop?

**Scene:** Left: a `glass` beaker of clear water (base (200, 330), 150 × 170) labelled "teaspoons 1 to 11: vanish". Right: the same beaker (base (560, 330)) with a white layer of salt at the bottom (`solid`), labelled "teaspoon 13: stays at the bottom". Between them a big "?" (tone `unknown`) at (380, 230). Top: `text` "Stirring teaspoons of salt into a glass of water (200 g)".

**Body:**

Stir a teaspoon of salt into a glass of water. It vanishes. Add another, and another: they vanish too.

But at about the twelfth teaspoon, the salt <b>stops vanishing</b>. However long you stir, the extra salt sits at the bottom. Where did the first salt go, and why does it stop?

**Callout (concept):** You met particles spreading on their own (diffusion) and uniform mixtures. Dissolving puts the two together.

**Changes:** `+ a glass where the salt vanishes` · `+ a glass with salt at the bottom` · `+ the question`

**Metrics:** parts = ? · mass = ? · limit = ?

### Step 2 · Knocked loose · explore

**Title:** Water particles knock the salt apart

**Scene:** The beakers go. Left: a container (`polygon`, open top, x 60–440, y 80–370) with 46 blue water particles (`counter`, r 12) on a loose, jumbled grid and a salt crystal of 9 orange particles (`counter`, r 10) packed in a 3 × 3 block at the bottom middle. A slider "Stirring" moves on in 4 stops: at each stop 3 more salt particles leave the crystal (top row first) and slide into gaps between water particles all over the container. Right: three lines of `text` (x 600): "salt: the solute", "water: the solvent", "salt water: a solution" (tone `result`).

**Body:**

Drag the slider. Moving water particles bump into the crystal and <b>knock salt particles loose</b>, one by one. The loose salt particles then wander off between the water particles, as in diffusion, until they are spread evenly.

The substance that dissolves (salt) is the <b>solute</b>. The liquid it dissolves in (water) is the <b>solvent</b>. The uniform mixture they make is a <b>solution</b>.

**Callout (insight):** Stirring and warming help, because they move the loose particles away faster and bring fresh water to the crystal.

**Changes:** `− the two glasses` · `+ water particles and a salt crystal` · `+ solute, solvent, solution` · `+ slider: stirring`

**Metrics:** parts = salt in water · mass = ? · limit = ?

**Interaction:** `slider`: "Stirring", 0–3 in steps of 1 (starts at 0). Each stop moves 3 more salt particles out of the crystal into the gaps.

### Step 3 · Weigh it · predict

**Title:** 100 g of water plus 10 g of salt weighs…?

**Scene:** The particles go. Three kitchen scales (each a `rect` platform on a `rect` body with a reading in `text`): left (centre x 150) a `glass` beaker of water reading "100 g"; middle (x 360) a small heap of salt (`polygon`, white) reading "10 g"; an arrow `segment` (x 430–500, y 280) labelled "stir in"; right (x 620) the beaker of salt water, reading "? g" (tone `unknown`). Labels above: "water", "salt", "salt water". After the reveal the right reading is "110 g" (tone `result`), and `text` at the top: "Every salt particle is still there".

**Body:**

A beaker of water weighs 100 g on a kitchen scale (not counting the beaker). You stir in 10 g of salt until it has all dissolved. What does the salt water weigh now?

After the reveal:

It weighs <b>110 g</b>. The salt hasn’t gone anywhere. Its particles are spread out between the water particles, far too small to see, but every one of them is still there and still has its mass.

You can prove it: leave the salt water in the sun until the water evaporates, and 10 g of salt is left behind.

**Callout (warn):** Dissolved does not mean disappeared. Mass is never lost when something dissolves: mass of solution = mass of solute + mass of solvent.

**Changes:** `− the particles` · `+ water, salt and the solution on three scales` · `~ (after you answer) the reading: 110 g`

**Metrics:** parts = salt in water · mass = ? (after the reveal: 110 g) · limit = ?

**Interaction:** `predict`: "100 g of water + 10 g of dissolved salt weighs…" Choices: (a) "100 g: the dissolved salt weighs nothing" (b) "a bit less than 110 g: dissolving makes it lighter" (c) "110 g" ✔ (d) "more than 110 g". Hint for (a): "The water tastes salty, so the salt particles are still in it. Do particles lose their mass when they spread out?" Hint for (b): "Nothing escapes from the glass when salt dissolves. Count the particles: all of them are still in the beaker." Hint for (d): "Nothing new was added. Only the salt and the water are in the beaker."

### Step 4 · Not melting · insight

**Title:** Dissolving is not melting

**Scene:** The scales go. Left: a `glass` beaker of salt water (base (200, 340)) with a thermometer reading (`text`) "25 °C", labelled "dissolving" and under it "salt + water, no heating needed". Right: a `burner` (Bunsen, base (590, 420)) under a small dish (`polygon`, a crucible) holding glowing molten salt (tone `accent`), with `text` "801 °C" beside it; labelled "melting" and "salt on its own, very hot".

**Body:**

When salt <b>dissolves</b>, two substances are involved: water particles pull the salt particles apart and carry them off. It happens in cool water, with no heating.

When salt <b>melts</b>, only salt is involved. You have to heat it to 801 °C, so hot it glows, before its particles shake free of each other and the salt becomes a liquid.

**Callout (warn):** People often say sugar “melts” in tea. It dissolves. Melting needs one substance and enough heat; dissolving needs a solute and a solvent.

**Changes:** `− the scales` · `+ salt dissolving at 25 °C` · `+ salt melting at 801 °C`

**Metrics:** parts = salt in water · mass = 110 g · limit = ?

### Step 5 · Full up · explore

**Title:** A saturated solution can’t take any more

**Scene:** The burner goes. Left: a `glass` beaker (base (220, 360), 180 × 200) of water labelled "100 g of water at 20 °C". A slider adds salt, 0–48 g in 4 g steps; up to 36 g it all dissolves; beyond that the extra shows as a white layer at the bottom (`solid`). Right: a meter (`rect` outline, x 470–520, y 110–350) filling with the dissolved salt, a dashed `segment` at 36 g labelled "limit: 36 g", and three lines of `text` (x 640): "added: … g", "dissolved: … g", "at the bottom: … g", plus "saturated!" (tone `result`) once 36 g is reached.

**Body:**

Drag the slider to add salt to 100 g of water at room temperature (20 °C). Up to 36 g, every grain dissolves. After that, the extra salt <b>stays at the bottom</b>, however much you stir.

A solution that can’t dissolve any more of the solute is <b>saturated</b>. The most that dissolves in 100 g of solvent at a given temperature is the <b>solubility</b>: for salt in water at 20 °C, about 36 g.

**Callout (insight):** In a saturated solution particles still leave the crystal at the bottom, but just as many stick back on, so the amount dissolved stays the same.

**Changes:** `− burner and molten salt` · `+ 100 g of water` · `+ dissolved-salt meter` · `+ slider: salt added`

**Metrics:** parts = salt in water · mass = 110 g · limit = ? (live: 36 g once the slider reaches 36 g)

**Interaction:** `slider`: "Salt added (g)", 0–48 in steps of 4 (starts at 0). The meter fills to 36 g and stops; any extra appears at the bottom of the beaker; the three readings update.

### Step 6 · Scale it up · derive

**Title:** Twice the water dissolves twice the salt

**Scene:** The meter goes. Left: two `glass` beakers: 100 g of water (base (140, 330), 110 × 130) labelled "100 g of water" / "holds 36 g of salt" and 200 g (base (340, 330), 150 × 170) labelled "200 g of water" / "holds 72 g". Right: a `panel` (x 450, w 320) titled "Scaling", with lines "100 g of water: 36 g of salt", "200 g of water: 2 × 36 = 72 g", "1 teaspoon of salt ≈ 6 g", "72 ÷ 6 = 12 teaspoons" (highlighted). After the reveal a last line: "250 g: 2.5 × 36 = 90 g".

**Body:**

Each bit of water can hold only so much salt, so <b>twice the water holds twice the salt</b>. A glass of 200 g of water holds 2 × 36 = 72 g.

A teaspoon of salt is about 6 g, and 72 ÷ 6 = 12. That is why the salt stopped vanishing at about the twelfth teaspoon.

How much salt can 250 g of water at 20 °C dissolve?

After the reveal:

250 g is 2.5 times 100 g, so it holds 2.5 × 36 = <b>90 g</b> of salt.

**Changes:** `− the meter` · `+ 100 g and 200 g of water` · `+ scaling panel` · `~ (after you answer) the 250 g line`

**Metrics:** parts = salt in water · mass = 110 g · limit = 36 g

**Interaction:** `input`: "Salt that 250 g of water can dissolve (g)"; answer 90 (tolerance 0.5). Hint for 36: "That is for 100 g of water. 250 g is 2.5 times as much." Hint for 72: "That is for 200 g of water. You have 250 g." Other answers: "Multiply 36 g by 250 ÷ 100."

### Step 7 · Hot and cold · explore

**Title:** Each solute has its own solubility

**Scene:** The beakers and panel go. A `chart` (x 120, y 110, w 480, h 250, max 600) of grams that dissolve in 100 g of water for "salt", "sugar" and "sand", with the value written above each bar. A toggle switches "Cool water (20 °C)" / "Hot water (100 °C)": salt 36 → 39 g, sugar about 200 → about 490 g, sand 0 → 0. Right of the chart (x 700): `text` lines naming the temperature.

**Body:**

Switch between cool and hot water. Every solute has its own solubility. About 200 g of sugar dissolves in 100 g of cool water, but only 36 g of salt. Sand doesn’t dissolve at all: it is <b>insoluble</b>.

In hot water, more than twice as much sugar dissolves, about 490 g. That is how a cook makes thick chashni (sugar syrup). But hot water dissolves <b>only a little more salt</b>: 39 g instead of 36 g.

**Callout (tip):** Water is not the only solvent. Nail-polish remover dissolves nail polish, which water can’t touch.

**Changes:** `− beakers and panel` · `+ solubility chart for salt, sugar and sand` · `+ switch: cool or hot water`

**Metrics:** parts = salt, sugar, sand in water · mass = 110 g · limit = 36 g (hot water: 39 g)

**Interaction:** `toggle`: "Cool water (20 °C)" / "Hot water (100 °C)". The bars grow or shrink and their values update; the `limit` metric changes for salt.

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The chart goes. Left: the container of water particles with the salt particles spread through it (as at the end of step 2), captioned "solute + solvent → solution". Right: three lines of `text`: "mass is never lost", "saturated: can’t take more", "salt at 20 °C: 36 g per 100 g".

**Body:**

- Dissolving: solvent particles knock <b>solute</b> particles loose and they spread out evenly, making a <b>solution</b>.
- Nothing is lost: mass of solution = mass of solute + mass of <b>solvent</b>.
- Dissolving is not melting: it needs a solute and a solvent, not great heat.
- A <b>saturated</b> solution can’t dissolve any more. The most that dissolves in 100 g of solvent is the <b>solubility</b> (salt at 20 °C: about 36 g).
- Twice the solvent dissolves twice as much; hot water dissolves much more sugar but only a little more salt.

**Callout (next):** Next: how do you get the salt, or the pure water, back out of salt water?

**Changes:** `− the chart` · `+ the finished solution` · `+ three rules`

**Metrics:** parts = salt in water · mass = 110 g · limit = 36 g

## Recap

- The solute dissolves in the solvent to make a solution.
- Solvent particles knock solute particles loose; they spread out evenly.
- Mass of solution = mass of solute + mass of solvent.
- Dissolving needs two substances; melting needs one and enough heat.
- A saturated solution can’t dissolve more; the solubility is the most that dissolves in 100 g of solvent.
- Salt: about 36 g per 100 g of water at 20 °C; sugar: about 200 g.

## Practice

1. In nimbu pani (lemon, sugar and water), what is the solvent? — **Answer:** water — _Why:_ the sugar and lemon juice dissolve in the water, so water does the dissolving.
2. You dissolve 30 g of sugar in 200 g of water. What does the solution weigh? — **Answer:** 230 g — _Why:_ mass of solution = 200 g + 30 g = 230 g; dissolving loses no mass.
3. You stir 45 g of salt into 100 g of water at 20 °C. How much stays at the bottom? — **Answer:** about 9 g — _Why:_ only about 36 g dissolves, so 45 − 36 = 9 g is left over.
4. What is the most salt that 50 g of water at 20 °C can dissolve? — **Answer:** about 18 g — _Why:_ half the water holds half the salt: 0.5 × 36 = 18 g.
5. A cook dissolves 300 g of sugar in 100 g of boiling water to make chashni. Could all that sugar dissolve in 100 g of water at 20 °C? — **Answer:** no, about 100 g would not dissolve — _Why:_ at 20 °C only about 200 g of sugar dissolves in 100 g of water, and 300 − 200 = 100 g; in hot water up to about 490 g dissolves.

## Visuals needed

- `counter`: water particles and 9 salt particles that keep their ids as they leave the crystal for the gaps.
- `glass`: beakers with and without undissolved salt (`solid`), beakers on scales, a 100 g and a 200 g beaker.
- `rect` + `text`: kitchen scales with readings; the dissolved-salt meter; `segment` for the limit line and arrows.
- `burner` and a `polygon` crucible of glowing molten salt.
- `chart`: solubility of salt, sugar and sand in cool and hot water.
- `panel`: scaling working.

## Next up

`separating-mixtures`: filtering, evaporating and distilling get the sand, the salt and the pure water back out of a mixture.
