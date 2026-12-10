---
id: conservation-of-mass
module: 04-reactions-and-equations
title: 'Nothing is lost: conservation of mass'
summary: A fizzing bottle seems to lose mass and burning magnesium gains it. Catch every atom and the scale tells the truth.
level: beginner
minutes: 8
requires: [word-equations, atoms]
curricula: [CBSE 9, ICSE 9, TN 9, IGCSE]
---

# Nothing is lost: conservation of mass

## Why this matters

Put vinegar and baking soda on a kitchen scale and let them fizz: the reading goes down. Burn a magnesium ribbon and catch the ash: the reading goes up. It looks as if reactions destroy and create matter. They never do. Atoms are only rearranged, so the total mass stays the same, and this one rule is why every chemical equation must balance.

## Goals

1. Explain where "missing" mass goes when a gas escapes (ticks at step 2)
2. Show that a sealed reaction keeps the same mass (ticks at step 3)
3. Prove the law from atoms: they are rearranged, never made or destroyed (ticks at step 4)
4. Use "mass of reactants = mass of products" to find a missing mass (ticks at step 6)

## Misconceptions this lesson fixes

- **Matter is destroyed in a reaction** → the lost mass is a gas that escaped; a capped bottle keeps every gram (steps 2 and 3).
- **Gases have no mass** → 1 litre of carbon dioxide has a mass of about 1.8 g (step 2).
- **Mass is lost when something burns** → burning magnesium gains the mass of the oxygen it joins (step 5); a candle's products are gases that fly away (step 7).

## Metrics (HUD)

| key    | label       | meaning                 |
| ------ | ----------- | ----------------------- |
| before | Mass before | total mass at the start |
| after  | Mass after  | total mass at the end   |

Checked values (python3, masses from the kit: Na 23.0, H 1.0, C 12.0, O 16.0, Mg 24.3, Ca 40.1): baking soda $\ce{NaHCO3}$ = 84.0, so 0.84 g gives 0.84 × 44.0 ÷ 84.0 = 0.44 g of carbon dioxide (0.24 L at RTP, safe in a capped fizzy-drink bottle): 150.00 g → 149.56 g. Carbon dioxide: 44.0 g per 24 dm³ at RTP = 1.83 g per litre (about 1.8 g). Carbon: 12.0 + 2 × 16.0 = 44.0. Magnesium: 1.2 g joins 1.2 × 16.0 ÷ 24.3 = 0.79 g (about 0.8 g) of oxygen, making 1.99 g (about 2.0 g) of magnesium oxide. Calcium carbonate: 10.0 g → 5.6 g calcium oxide + 4.4 g carbon dioxide (100.1 : 56.1 : 44.0).

## Storyboard

### Step 1 · The missing mass · problem

**Title:** Where did 0.44 g go?

**Scene:** Two copies of the same set-up side by side, each a plastic bottle (`glass` round, x 200 and 600, base y 330) on a digital scale (built from `rect`s, with the reading as `text` in its display). Inside each bottle: vinegar, and a small test tube (`glass` tube) standing in it. Left, labelled "Before": the little tube holds white baking soda; scale "150.00 g". Right, labelled "After the fizzing": the little tube is empty; scale "149.56 g". At the bottom: `text` "0.44 g is missing. Where did it go?" (tone `unknown`).

**Body:**

Stand a small tube of 0.84 g of baking soda inside an open bottle of vinegar, on a digital scale: 150.00 g. Tip the bottle so they mix. It fizzes hard, then stops.

The scale now reads <b>149.56 g</b>. 0.44 g has gone. Did the reaction destroy some matter?

**Callout (concept):** Mass is the amount of matter in something, measured in grams (g) with a scale.

**Changes:** `+ bottle on a scale, before` · `+ the same bottle after fizzing` · `+ the missing 0.44 g`

**Metrics:** before = 150.00 g · after = 149.56 g

### Step 2 · Where did it go? · predict

**Title:** What happened to the 0.44 g?

**Scene:** The "Before" set-up goes; the "After" set-up slides to the middle (x 400). A "?" (tone `unknown`) floats above the open neck. After the reveal: the "?" goes, two arrows (`segment`s) rise from the neck, and `text` "carbon dioxide escapes" appears above them.

**Body:**

The scale lost 0.44 g while the bottle fizzed. What happened to that mass?

After the reveal:

The fizz is <b>carbon dioxide gas</b>. It bubbled out of the open bottle and mixed into the air, taking its mass with it.

The scale weighs only what is on it. To test the idea, you have to catch the gas.

**Callout (insight):** Gases have mass. One litre of carbon dioxide at room temperature has a mass of about 1.8 g.

**Changes:** `− the "before" set-up` · `~ the "after" set-up moves to the middle` · `~ (after you answer) gas arrows rise from the bottle`

**Metrics:** before = 150.00 g · after = 149.56 g

**Interaction:** `predict`: "Where did the 0.44 g go?" Choices: (a) "The reaction destroyed it" (b) "A gas escaped into the air" ✔ (c) "The fizzing used it up as energy" (d) "Nowhere: gases weigh nothing, so the scale is wrong". Hint for (a): "Matter is never destroyed in a reaction. What could leave an open bottle?" Hint for (c): "The fizz is bubbles of gas, and a gas is matter. It has mass." Hint for (d): "Gases do have mass: a litre of carbon dioxide is about 1.8 g. The scale is right."

### Step 3 · Catch the gas · explore

**Title:** Cap the bottle and nothing is lost

**Scene:** One bottle on a scale (x 250, base y 330) with a label above it. On the right a `table` (x 470, y 170): "| Before | After", "Open | 150.00 g | 149.56 g", "Capped | 180.00 g | 180.00 g", with the row you are looking at highlighted. A `toggle` picks one of four pictures:

- **Open, before:** no cap, baking soda in the little tube, "150.00 g".
- **Open, after:** no cap, empty tube, gas arrows rising, "149.56 g".
- **Capped, before:** the bottle's cap on (`stopper`), baking soda in the tube, "180.00 g" (a heavier bottle).
- **Capped, after:** cap on, empty tube, a few bubbles, "180.00 g".

**Body:**

Now use a strong fizzy-drink bottle with its <b>cap screwed on</b>. Tip it to mix, and the gas has nowhere to go.

Switch between the four pictures. With the cap off, the reading drops by 0.44 g. With the cap on, it stays at <b>180.00 g</b> before and after. Not one gram is lost.

**Callout (tip):** This is a safe experiment with small amounts. Use a bottle made for fizzy drinks, and only 0.84 g of baking soda, so the gas can't burst it.

**Changes:** `− the floating gas` · `+ a table of readings` · `+ switch: open or capped, before or after`

**Metrics:** before = 150.00 g · after = ? (open, after: 149.56 g; capped: 180.00 g · ? and 180.00 g · 180.00 g)

**Interaction:** `toggle`: "Open, before", "Open, after", "Capped, before", "Capped, after". The cap, the baking soda, the gas, the reading, the highlighted row and the metrics change.

### Step 4 · Count the atoms · prove

**Title:** Atoms are rearranged, never made or destroyed

**Scene:** The bottle and table go. Top: one ball-and-stick `molecule` of three atoms (C, O, O). A `toggle` picks Before or After: before, a carbon atom on its own (x 220, y 150) and an oxygen molecule O=O (x 330–385); after, the atoms slide together into O=C=O (x 545–655). Labels under them: "carbon + oxygen" or "carbon dioxide". Below: a `table` (x 240, y 245, columns 140, 110, 110) "Atoms | Before | After": "C | 1 | 1", "O | 2 | 2", "Mass | 12 + 32 = 44 g | 44 g" (the After column shows "?" until you switch).

**Body:**

Why must the mass stay the same? Look at carbon burning in oxygen. Before: 1 carbon atom and 2 oxygen atoms. After: the same <b>1 carbon and 2 oxygen</b>, joined as carbon dioxide.

Each atom keeps its own mass. A carbon atom is 12 times as heavy as a hydrogen atom, an oxygen atom 16 times. So 12 g of carbon and 32 g of oxygen make exactly <b>44 g</b> of carbon dioxide.

**Callout (concept):** This is the law of conservation of mass: in a reaction, the total mass of the products equals the total mass of the reactants.

**Changes:** `− bottle and table` · `+ carbon and oxygen atoms` · `+ atom and mass table` · `+ switch: before or after`

**Metrics:** before = 44 g · after = ? (After: 44 g)

**Interaction:** `toggle`: "Before", "After". The atoms slide together, the bonds change, and the After column fills in.

### Step 5 · Burning magnesium · predict

**Title:** Does burning make things lighter?

**Scene:** The atoms and table go. Left: a crucible with a lid (`polygon` and `rect`) on a tripod (`segment`s) over a Bunsen `burner` (x 300, base y 410). Inside the crucible: a grey coil of magnesium (`rect`, tone `muted`). Right: a `panel` (x 460, y 130, w 310) titled "Masses": "magnesium: 1.2 g", "white ash: ? g". After the reveal: the grey coil becomes a bigger heap of white ash, and the panel reads "magnesium: 1.2 g", "+ oxygen from the air: 0.8 g", "= magnesium oxide: 2.0 g" (highlighted).

**Body:**

Heat 1.2 g of magnesium ribbon in a crucible. It burns with a blinding white light and turns to white ash. The lid is lifted a little now and then to let air in, and no ash escapes. What is the mass of the ash?

After the reveal:

The ash is heavier: <b>2.0 g</b>. Magnesium joined with oxygen from the air: magnesium + oxygen → magnesium oxide. The 0.8 g of oxygen was always there, as a gas you couldn't see on the scale.

**Callout (warn):** Burning does not destroy mass. When wood or a candle seems to get lighter, its products are gases that fly away. When the product is a solid you can catch, like magnesium oxide, the mass goes up.

**Changes:** `− atoms and table` · `+ magnesium in a crucible over a burner` · `+ masses panel` · `~ (after you answer) white ash, and the oxygen that joined`

**Metrics:** before = 1.2 g · after = ? (after the reveal: 2.0 g)

**Interaction:** `predict`: "1.2 g of magnesium burns and all the ash is kept. The ash has a mass of…" Choices: (a) "less than 1.2 g: burning uses some up" (b) "exactly 1.2 g: nothing is added or lost" (c) "more than 1.2 g: something joins it" ✔. Hint for (a): "Nothing escapes from the crucible. Burning does not destroy matter." Hint for (b): "Burning needs something from the air. Where does it end up?"

### Step 6 · Find the missing mass · technique

**Title:** Mass of reactants = mass of products

**Scene:** The crucible goes. A `balance` (x 400, y 120, w 420): left pan "10.0 g calcium carbonate", right pan "5.6 g calcium oxide" with a dashed slot "?" (tilted towards the left). Below: `text` "10.0 g = 5.6 g + ?" (y 370, size 24). After the answer: the slot fills, the balance levels with "=", and the text becomes "10.0 g = 5.6 g + 4.4 g" (tone `result`).

**Body:**

Heat 10.0 g of calcium carbonate (marble chips, or limestone) strongly. It breaks down into 5.6 g of calcium oxide (quicklime, chuna) and carbon dioxide gas, which escapes.

calcium carbonate → calcium oxide + carbon dioxide

The mass of the reactants equals the mass of the products. What mass of carbon dioxide was made?

**Callout (tip):** Write the masses under the word equation, then make both sides add up to the same total.

**Changes:** `− crucible` · `+ a balance: reactants against products` · `+ the missing mass` · `~ (after you answer) the balance levels`

**Metrics:** before = 10.0 g · after = 5.6 g + ? (after the answer: 10.0 g)

**Interaction:** `input`: "Mass of carbon dioxide made, in grams" Answer 4.4 (tolerance 0.05). Hint for 15.6: "Carbon dioxide is a product, so it goes on the same side as the calcium oxide: 10.0 = 5.6 + ?" Hint for 5.6: "That is the calcium oxide. What must you add to 5.6 to get 10.0?" Any other answer: "Subtract: 10.0 − 5.6."

### Step 7 · The shrinking candle · insight

**Title:** Where does a candle go?

**Scene:** The balance goes. A short, lit `burner` candle (x 260, base y 380) with three wavy-ish arrows (`segment`s) rising from the flame, labelled "carbon dioxide + water vapour". On the right: `text` "wax + oxygen → carbon dioxide + water" (x 560, y 170) and a `panel` (x 390, y 230, w 380): "The wax burns away: lighter", "The gases fly off into the room", "Catch them all: heavier than the wax" (highlighted).

**Body:**

A candle gets shorter as it burns, so it seems to lose mass. But wax + oxygen → carbon dioxide + water, and both products are <b>gases</b> at flame temperature. They spread into the room.

Catch every bit of gas and its mass would be more than the wax that burned, because oxygen from the air joined in. The total mass never changes.

**Callout (insight):** Every "lost" or "gained" mass in a reaction is a gas leaving or joining. Keep everything in a closed container and the mass stays the same.

**Changes:** `− balance` · `+ a burning candle with its gases` · `+ the word equation and what happens`

**Metrics:** before = wax + oxygen · after = the same total, as gases

### Step 8 · Recap · recap

**Title:** Recap

**Scene:** The candle goes. A level `balance` (x 400, y 120, w 420) with "reactants" on the left pan and "products" on the right, and "=" on the stand. At the bottom: `text` "Atoms are rearranged, never made or destroyed." (y 380).

**Body:**

- In any reaction, the <b>total mass of the products equals the total mass of the reactants</b>.
- That is because atoms are only rearranged: none are made or destroyed.
- If the mass seems to drop, a gas escaped. If it seems to rise, a gas from the air joined in.
- In a closed container, the mass stays exactly the same.
- To find a missing mass: mass before = mass after.

**Callout (next):** Next: if every atom is kept, an equation must show the same atoms on both sides. Time to balance equations.

**Changes:** `− candle` · `+ a level balance: reactants = products`

**Metrics:** before = reactants · after = the same mass

## Recap

- Law of conservation of mass: total mass of products = total mass of reactants.
- Atoms are rearranged in a reaction; none are created or destroyed, and each keeps its mass.
- Mass "lost" in an open container is a gas that escaped; mass "gained" is a gas (often oxygen) that joined.
- In a closed container the mass does not change.
- Use mass before = mass after to work out a missing mass.

## Practice

1. 12 g of carbon burns completely in 32 g of oxygen. What mass of carbon dioxide is made? — **Answer:** 44 g — _Why:_ mass of products = mass of reactants: 12 + 32 = 44 g.
2. A marble chip in acid fizzes in an open flask, and the reading drops by 2.2 g. Why? — **Answer:** 2.2 g of carbon dioxide escaped into the air — _Why:_ no mass is destroyed; the gas left the flask and the scale.
3. 5.6 g of iron reacts with 3.2 g of sulfur. What mass of iron sulfide forms? — **Answer:** 8.8 g — _Why:_ 5.6 + 3.2 = 8.8 g.
4. An iron nail of mass 10.0 g rusts and is now 10.6 g. Has the law been broken? — **Answer:** no — _Why:_ oxygen and water from the air joined the iron; the 0.6 g came from them.
5. Heating 25.0 g of calcium carbonate gives 14.0 g of calcium oxide. What mass of carbon dioxide escapes, and what would the scale show if the gas were trapped? — **Answer:** 11.0 g escapes; the scale would still show 25.0 g — _Why:_ 25.0 − 14.0 = 11.0 g; in a closed container the total stays 25.0 g.

## Visuals needed

- Digital scale (new, built from `rect`s with the reading as `text`).
- `glass`: plastic bottle (round, with and without a cap) holding vinegar and a small test tube of baking soda.
- `molecule`: one three-atom entity (C, O, O) sliding from C + O=O to O=C=O.
- Crucible with lid and tripod (new, built from `polygon`, `rect` and `segment`s) over a Bunsen `burner`.
- `balance`: reactants against products, with an unknown slot that fills.
- `burner`: a short candle with gas arrows.
- `table` and `panel`: readings, atoms and masses.

## Next up

`balancing-equations`: since atoms are never lost, an equation must show the same number of each atom on both sides; next you learn to balance one.
